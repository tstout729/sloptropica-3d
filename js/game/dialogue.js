/* ============================================================
   Sloptropica — dialogue.js
   Conversation model + runner + the action API authors use.

   An NPC supplies a conversation via either:
     npc.talk = function(api) { return [ ...entries ]; }   (preferred — can branch on state)
     npc.dialogue = [ ...entries ]                          (static)

   Entry forms:
     "a string"                          -> NPC line
     { text, by:'npc'|'me', face, do }   -> a spoken line; `do(api)` runs on show
     { choices: [ {label, do, then, end} ] }  -> player picks; `then` is a sub-conversation

   text may be a string or function(api)->string (resolved at display time).
   ============================================================ */
(function (SLOP) {
  "use strict";

  const Dialogue = {};

  // Build the API authors call inside talk()/do()
  Dialogue.makeApi = function (scene, npc) {
    const S = SLOP.State;
    const island = scene.island ? scene.island.id : S.data.lastIsland;
    const api = {
      scene, npc,
      state: S,
      playerName: S.data.name,
      // inventory
      has: (id) => S.hasItem(id),
      give: (item) => { const ok = S.addItem(typeof item === "string" ? scene.itemDef(item) : item); if (ok) SLOP.Audio.play("collect"); return ok; },
      take: (id) => S.removeItem(id),
      coins: (n) => S.addCoins(n),
      // flags
      flag: (k, v) => S.setFlag(k, v),
      getFlag: (k, d) => S.getFlag(k, d),
      // quest
      step: () => S.questStep(island),
      atStep: (n) => S.questStep(island) === n,
      questDone: () => S.questDone(island),
      advance: (to) => S.advanceQuest(island, to),
      setStep: (n) => S.setQuestStep(island, n),
      completeQuest: () => S.completeQuest(island),
      award: () => scene.awardMedallion && scene.awardMedallion(),
      // world actions (deferred until dialogue closes)
      startMinigame: (key, opts) => { scene._afterDialogue = () => scene.startMinigame(key, opts); },
      goToMap: () => { scene._afterDialogue = () => scene.exitToMap(); },
      goToIsland: (id, spawn) => { scene._afterDialogue = () => scene.travelTo(id, spawn); },
      run: (fn) => { scene._afterDialogue = () => fn(api); },
      sfx: (name) => SLOP.Audio.play(name),
      toast: (msg, color) => scene.toast && scene.toast(msg, color),
    };
    return api;
  };

  function normalize(entry) {
    if (typeof entry === "string") return { kind: "line", text: entry, by: "npc" };
    if (entry.choices) return { kind: "choices", choices: entry.choices };
    return { kind: "line", text: entry.text, by: entry.by || "npc", face: entry.face, do: entry.do };
  }

  // Runner drives one conversation. UI reads current() and calls advance()/choose().
  function Runner(scene, npc) {
    this.scene = scene;
    this.npc = npc;
    this.api = Dialogue.makeApi(scene, npc);
    let src = npc.talk ? npc.talk(this.api) : (npc.dialogue || ["..."]);
    if (!Array.isArray(src)) src = [src];
    this.queue = src.map(normalize);
    this.index = -1;
    this.done = false;
    this._ran = new Set();
  }

  Runner.prototype.current = function () {
    if (this.index < 0 || this.index >= this.queue.length) return null;
    return this.queue[this.index];
  };

  Runner.prototype.resolveText = function (node) {
    if (!node) return "";
    let t = node.text;
    if (typeof t === "function") t = t(this.api);
    return t == null ? "" : String(t);
  };

  // returns the new current node, or null when conversation ends
  Runner.prototype.advance = function () {
    this.index++;
    const node = this.current();
    if (!node) { this.done = true; return null; }
    if (node.kind === "line" && node.do && !this._ran.has(this.index)) {
      this._ran.add(this.index);
      try { node.do(this.api); } catch (e) { console.error("dialogue do() error", e); }
    }
    return node;
  };

  // choose option i of a choices node; splices `then` after current and advances
  Runner.prototype.choose = function (i) {
    const node = this.current();
    if (!node || node.kind !== "choices") return this.advance();
    const c = node.choices[i];
    if (!c) return this.advance();
    if (c.do) { try { c.do(this.api); } catch (e) { console.error(e); } }
    if (c.end) { this.done = true; this.index = this.queue.length; return null; }
    if (c.then) {
      const sub = (Array.isArray(c.then) ? c.then : [c.then]).map(normalize);
      this.queue.splice(this.index + 1, 0, ...sub);
    }
    return this.advance();
  };

  Dialogue.start = function (scene, npc) { return new Runner(scene, npc); };
  Dialogue.Runner = Runner;

  SLOP.Dialogue = Dialogue;
  console.log("[SLOP] dialogue loaded");
})(window.SLOP);
