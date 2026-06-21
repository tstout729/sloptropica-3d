/* ============================================================
   Sloptropica — state.js
   The single source of truth for the player's progress.
   Serializable to localStorage. Emits events on SLOP.bus.
   ============================================================ */
(function (SLOP) {
  "use strict";

  const bus = SLOP.bus;

  function freshState() {
    return {
      version: 1,
      name: "Slob",
      avatar: SLOP.Avatar.defaultModel(),
      inventory: [],          // [{id,name,icon,desc,island}]
      flags: {},              // arbitrary string->value
      quests: {},             // islandId -> {step:int, done:bool}
      medallions: [],         // islandId[]
      visited: [],            // islandId[]
      coins: 0,
      lastIsland: "home",
      settings: { muted: false },
      playtime: 0,
    };
  }

  const State = {
    data: freshState(),

    /* ---------- lifecycle ---------- */
    newGame(name, avatar) {
      this.data = freshState();
      if (name) this.data.name = name;
      if (avatar) this.data.avatar = SLOP.Avatar.normalize(avatar);
      this.save();
      bus.emit("state:new", this.data);
      return this.data;
    },
    load() {
      const s = SLOP.Storage.loadSave();
      if (!s || typeof s !== "object") return false;
      try {
        // merge with fresh to tolerate older saves
        const d = Object.assign(freshState(), s);
        // coerce structural fields back to safe types in case the save is corrupt/edited
        if (!Array.isArray(d.inventory)) d.inventory = [];
        if (!Array.isArray(d.medallions)) d.medallions = [];
        if (!Array.isArray(d.visited)) d.visited = [];
        if (!d.flags || typeof d.flags !== "object") d.flags = {};
        if (!d.quests || typeof d.quests !== "object") d.quests = {};
        if (typeof d.coins !== "number" || !isFinite(d.coins)) d.coins = 0;
        if (typeof d.name !== "string" || !d.name) d.name = "Slob";
        d.avatar = SLOP.Avatar.normalize(d.avatar);
        d.settings = Object.assign({ muted: false }, (s.settings && typeof s.settings === "object") ? s.settings : {});
        this.data = d;
      } catch (e) {
        console.warn("[SLOP] save load failed, starting fresh", e);
        this.data = freshState();
        return false;
      }
      bus.emit("state:loaded", this.data);
      return true;
    },
    save() {
      const ok = SLOP.Storage.writeSave(this.data);
      bus.emit("state:saved", this.data);
      return ok;
    },
    reset() {
      SLOP.Storage.clearSave();
      this.data = freshState();
      bus.emit("state:reset");
    },

    /* ---------- avatar / identity ---------- */
    get avatar() { return this.data.avatar; },
    setAvatar(model) { this.data.avatar = SLOP.Avatar.normalize(model); this.save(); },
    setName(n) { this.data.name = n; this.save(); },

    /* ---------- inventory ---------- */
    hasItem(id) { return this.data.inventory.some(i => i.id === id); },
    addItem(item) {
      if (!item || !item.id) return false;
      if (this.hasItem(item.id)) return false;
      this.data.inventory.push({
        id: item.id, name: item.name || SLOP.util.titleCase(item.id),
        icon: item.icon || "gem", desc: item.desc || "", island: item.island || this.data.lastIsland,
        color: item.color,
      });
      this.save();
      bus.emit("inventory:add", item);
      return true;
    },
    removeItem(id) {
      const before = this.data.inventory.length;
      this.data.inventory = this.data.inventory.filter(i => i.id !== id);
      const removed = this.data.inventory.length < before;
      if (removed) { this.save(); bus.emit("inventory:remove", id); }
      return removed;
    },
    getItem(id) { return this.data.inventory.find(i => i.id === id); },
    get inventory() { return this.data.inventory; },

    /* ---------- coins ---------- */
    addCoins(n) { this.data.coins += n; this.save(); bus.emit("coins:change", this.data.coins); },
    get coins() { return this.data.coins; },

    /* ---------- flags ---------- */
    getFlag(key, dflt) { return key in this.data.flags ? this.data.flags[key] : (dflt !== undefined ? dflt : false); },
    setFlag(key, val) {
      this.data.flags[key] = val === undefined ? true : val;
      this.save();
      bus.emit("flag:set", key, this.data.flags[key]);
    },

    /* ---------- quests ---------- */
    quest(islandId) {
      if (!this.data.quests[islandId]) this.data.quests[islandId] = { step: 0, done: false };
      return this.data.quests[islandId];
    },
    questStep(islandId) { return this.quest(islandId).step; },
    questDone(islandId) { return this.quest(islandId).done; },
    setQuestStep(islandId, step) {
      const q = this.quest(islandId);
      if (step > q.step) { q.step = step; this.save(); bus.emit("quest:advance", islandId, step); }
    },
    advanceQuest(islandId, toStep) {
      const q = this.quest(islandId);
      if (toStep != null) { if (toStep > q.step) { q.step = toStep; this.save(); bus.emit("quest:advance", islandId, q.step); } }
      else { q.step += 1; this.save(); bus.emit("quest:advance", islandId, q.step); }
      return q.step;
    },
    completeQuest(islandId) {
      const q = this.quest(islandId);
      if (q.done) return false;
      q.done = true;
      this.save();
      bus.emit("quest:complete", islandId);
      return true;
    },

    /* ---------- medallions & visited ---------- */
    hasMedallion(islandId) { return this.data.medallions.includes(islandId); },
    awardMedallion(islandId) {
      if (this.hasMedallion(islandId)) return false;
      this.data.medallions.push(islandId);
      this.completeQuest(islandId);
      this.save();
      bus.emit("medallion:award", islandId);
      return true;
    },
    medallionCount() { return this.data.medallions.length; },

    markVisited(islandId) {
      if (!this.data.visited.includes(islandId)) { this.data.visited.push(islandId); this.save(); }
      this.data.lastIsland = islandId;
    },
    hasVisited(islandId) { return this.data.visited.includes(islandId); },

    /* ---------- settings ---------- */
    setMuted(m) {
      this.data.settings.muted = m;
      SLOP.Audio.setMuted(m);
      this.save();
    },
    isMuted() { return !!this.data.settings.muted; },
  };

  SLOP.State = State;
  console.log("[SLOP] state loaded");
})(window.SLOP);
