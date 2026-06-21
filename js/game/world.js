/* ============================================================
   Sloptropica — world.js
   WorldScene: the data-driven island gameplay scene.
   Consumes an island config (see ISLAND SCHEMA below) and runs
   platforming, NPCs, items, dialogue, minigames, quests, exits.

   ===================== ISLAND SCHEMA =========================
   {
     id, name, medalColor,
     music: 'home'|'shores'|'goop'|'sewer'|...,
     width: <world px>, groundY: <surface y>, worldH?,
     theme: { skyTop, skyBottom, sun, cloud, hillFar, hillNear,
              ground, groundTop, accent, night? },
     spawns: { default:{x,y}, fromMap:{x}, ... },   // y optional
     platforms: [ {x,y,w,h, type?:'ground'|'platform'|'wall', oneway?} ],
     groundSegments?: [[x0,x1], ...],   // convenience for floor at groundY
     decor: [ {type, x, y, layer?:'back'|'front', ...spriteProps} ],
     npcs:  [ npcCfg ],     // see entities.NPC
     items: [ itemCfg ],    // see entities.Item
     exits: [ {x, w, to:'map'|<islandId>, spawn?, label?, kind?, requires?} ],
     quest: { id, name, steps:[ "step text", ... ] },
     catalog?: { itemId: itemDef },   // items NPCs can hand out
     onEnter?(scene), onAward?(scene)
   }
   ============================================================ */
(function (SLOP) {
  "use strict";
  const D = SLOP.Draw, C = SLOP.color, M = SLOP.M, Input = SLOP.Input, UI = SLOP.UI;

  /* ---------------- island registry ----------------
     Island data files (loaded after this) call SLOP.defineIsland({...}).
     registry.js runs last and finalizes/validates. */
  SLOP.Islands = {
    _list: [], _by: {},
    define(def) { if (this._by[def.id]) { const i = this._list.indexOf(this._by[def.id]); if (i >= 0) this._list.splice(i, 1); } this._by[def.id] = def; this._list.push(def); },
    get(id) { return this._by[id]; },
    list() { return this._list.slice(); },
  };
  SLOP.defineIsland = function (def) { SLOP.Islands.define(def); };

  const DEFAULT_THEME = {
    skyTop: "#8ed0ff", skyBottom: "#d8f0ff", sun: "#fff6c8", cloud: "rgba(255,255,255,0.92)",
    hillFar: "#a9d49a", hillNear: "#7ec06a", ground: "#9b6a3a", groundTop: "#6fae3e", accent: "#4f8a2e",
  };

  function WorldScene(islandId, spawnKey) {
    this.islandId = islandId;
    this.spawnKey = spawnKey || "default";
  }

  WorldScene.prototype.enter = function (game) {
    this.game = game;
    this.W = game.W; this.H = game.H;
    const island = SLOP.Islands.get(this.islandId);
    if (!island) { console.error("Unknown island", this.islandId); game.setScene(new SLOP.MapScene()); return; }
    this.island = island;
    this.theme = Object.assign({}, DEFAULT_THEME, island.theme || {});
    this.worldW = island.width || 3000;
    this.groundY = island.groundY != null ? island.groundY : 430;
    this.worldH = island.worldH || (this.groundY + 220);

    SLOP.State.markVisited(island.id);
    SLOP.State.data.lastIsland = island.id;
    SLOP.State.save();

    // ---- build solids ----
    this.solids = [];
    if (island.groundSegments) {
      for (const seg of island.groundSegments) {
        this.solids.push({ x: seg[0], y: this.groundY, w: seg[1] - seg[0], h: this.worldH - this.groundY, type: "ground" });
      }
    }
    (island.platforms || []).forEach(p => {
      const type = p.type || "platform";
      const oneway = p.oneway != null ? p.oneway : (type === "platform");
      this.solids.push({ x: p.x, y: p.y, w: p.w, h: p.h || (type === "ground" ? this.worldH - p.y : 18), oneway, type });
    });

    // ---- decor split into layers ----
    this.decorBack = (island.decor || []).filter(d => d.layer === "back");
    this.decorMid = (island.decor || []).filter(d => !d.layer || d.layer === "mid");
    this.decorFront = (island.decor || []).filter(d => d.layer === "front");

    // ---- entities ----
    this.npcs = (island.npcs || []).map(cfg => {
      const npc = new SLOP.NPC(cfg);
      if (cfg.y == null) npc.y = this.groundYAt(npc.x);
      return npc;
    });
    this.items = (island.items || []).map(cfg => {
      const it = new SLOP.Item(cfg);
      if (cfg.y == null) it.y = this.groundYAt(it.x) - 46;
      return it;
    });
    this.exits = (island.exits || []).map(e => Object.assign({}, e));

    // ---- moving platforms / hazards / checkpoints (platforming features) ----
    this.movers = (island.movers || []).map(m => {
      const amp = (m.range || 120) / 2;
      const off0 = Math.sin((m.phase || 0) * Math.PI * 2) * amp;
      const ax = m.axis || "x";
      const s = {
        x0: m.x, y0: m.y, axis: ax, range: m.range || 120, speed: m.speed || 45, phase: m.phase || 0,
        x: m.x + (ax === "x" ? off0 : 0), y: m.y + (ax === "y" ? off0 : 0),
        w: m.w, h: m.h || 16, oneway: m.oneway != null ? m.oneway : true,
        type: "platform", color: m.color || "#cf8a4a", mover: true, _dx: 0, _dy: 0,
      };
      this.solids.push(s);
      return s;
    });
    this.hazards = (island.hazards || []).map(h => Object.assign({ type: "spike" }, h));
    this.checkpoints = (island.checkpoints || []).map(c => ({ x: c.x, y: c.y != null ? c.y : this.groundYAt(c.x), reached: false }));

    // ---- player ----
    const sp = (island.spawns && island.spawns[this.spawnKey]) || (island.spawns && island.spawns.default) || island.spawn || { x: 120 };
    const spx = sp.x != null ? sp.x : 120;
    const spy = sp.y != null ? sp.y : this.groundYAt(spx);
    this.player = new SLOP.Player(spx, spy);

    // ---- camera ----
    this.camera = new SLOP.Camera(this.W, this.H);
    this.camera.setBounds(this.worldW, this.worldH);
    this.camera.follow(this.player.centerX(), this.player.feetY());
    this.camera.snap();

    this.particles = new SLOP.Particles(500);
    this.t = 0;
    this.dialogue = null;
    this.minigame = null;
    this.ui = null;           // 'inventory'|'quest'|'pause'|null
    this.paused = false;
    this.toasts = [];
    this._flash = 0; this._flashColor = "#fff";
    this._next = null;
    this._afterDialogue = null;
    this._celebrate = 0;
    this._intro = 1.2;        // island name title card timer
    this._prompt = null;

    // backdrop clouds
    this.clouds = [];
    const crng = SLOP.makeRNG(island.id.length * 131 + 7);
    for (let i = 0; i < 8; i++) this.clouds.push({ x: crng.range(0, this.worldW), y: crng.range(30, 160), s: crng.range(50, 120), spd: crng.range(4, 12) });

    SLOP.Audio.playMusic(island.music || "home");
    SLOP.bus.emit("scene:island", island.id);
    if (island.onEnter) try { island.onEnter(this); } catch (e) { console.error(e); }
    console.log("[SLOP] entered island", island.id);
  };

  WorldScene.prototype.exit = function () { /* music handled by next scene */ };

  /* ---------------- helpers ---------------- */
  WorldScene.prototype.groundYAt = function (x) {
    // topmost ground/platform surface under x; defaults to main groundY
    let best = this.groundY;
    let found = false;
    for (const s of this.solids) {
      if (s.type === "wall") continue;
      if (x >= s.x && x <= s.x + s.w) {
        if (!found || s.y < best) { /* prefer ground type for npc footing */ }
        if (s.type === "ground") { best = s.y; found = true; }
      }
    }
    return best;
  };
  WorldScene.prototype.itemDef = function (id) {
    if (this.island.catalog && this.island.catalog[id]) return Object.assign({ id }, this.island.catalog[id]);
    const f = (this.island.items || []).find(i => i.id === id);
    return f ? Object.assign({}, f) : { id };
  };
  WorldScene.prototype.toast = function (msg, color) { this.toasts.push(new UI.Toast(msg, color)); };
  WorldScene.prototype.flash = function (a, color) { this._flash = a; this._flashColor = color || "#fff"; };
  WorldScene.prototype.closePanel = function () { SLOP.Audio.play("back"); this.ui = null; };

  // advance moving platforms and carry a rider standing on one
  WorldScene.prototype.updateMovers = function (dt) {
    for (const mv of this.movers) {
      const amp = mv.range / 2;
      const ang = this.t * (mv.speed / Math.max(8, amp)) + mv.phase * Math.PI * 2;
      const off = Math.sin(ang) * amp;
      const nx = mv.axis === "x" ? mv.x0 + off : mv.x0;
      const ny = mv.axis === "y" ? mv.y0 + off : mv.y0;
      mv._dx = nx - mv.x; mv._dy = ny - mv.y;
      mv.x = nx; mv.y = ny;
    }
    const gp = this.player._groundPlatform;
    if (gp && gp.mover && this.player.onGround) {
      this.player.x += gp._dx;
      this.player.y += gp._dy;
    }
  };

  /* ---------------- transitions (deferred) ---------------- */
  WorldScene.prototype.exitToMap = function () { this._next = () => { SLOP.State.save(); this.game.setScene(new SLOP.MapScene()); }; };
  WorldScene.prototype.travelTo = function (id, spawn) { this._next = () => { SLOP.State.save(); this.game.setScene(new WorldScene(id, spawn)); }; };
  WorldScene.prototype.toTitle = function () { this._next = () => { this.game.setScene(new SLOP.TitleScene()); }; };

  /* ---------------- minigame ---------------- */
  WorldScene.prototype.startMinigame = function (key, opts) {
    const self = this;
    const merged = Object.assign({}, opts, {
      onWin: () => { self.minigame = null; if (opts && opts.onWin) opts.onWin(self.makeApi()); },
      onLose: () => { self.minigame = null; if (opts && opts.onLose) opts.onLose(self.makeApi()); },
    });
    this.minigame = SLOP.Minigames.create(key, merged, this);
    if (!this.minigame) console.warn("minigame failed", key);
  };
  WorldScene.prototype.makeApi = function () { return SLOP.Dialogue.makeApi(this, {}); };

  /* ---------------- medallion award ---------------- */
  WorldScene.prototype.awardMedallion = function () {
    if (SLOP.State.hasMedallion(this.island.id)) return;
    SLOP.State.awardMedallion(this.island.id);
    this._celebrate = 5;
    SLOP.Audio.playMusic("win");
    SLOP.Audio.play("medallion");
    this.toast("Medallion in the bag!", "#ffce4a");
    if (this.island.onAward) try { this.island.onAward(this); } catch (e) { console.error(e); }

    // ---- 100% completion: every island medallion collected ----
    const total = SLOP.Islands.list().length;
    if (SLOP.State.medallionCount() >= total && !SLOP.State.getFlag("beat_game")) {
      SLOP.State.setFlag("beat_game", true);
      SLOP.State.addItem({ id: "champion_crown", name: "Champion Crown", icon: "crown", color: "#ffce4a", island: this.island.id, desc: "For collecting every Island Medallion. You are, officially, the slop." });
      this._victoryPending = 2.6; // let the medallion moment land, then roll the finale
    } else {
      const self = this;
      setTimeout0(() => { if (self.game.scene === self) SLOP.Audio.playMusic(self.island.music || "home"); }, 5200);
    }
  };

  /* ---------------- main update ---------------- */
  WorldScene.prototype.update = function (dt, game) {
    // process deferred transition first
    if (this._next) { const n = this._next; this._next = null; n(); return; }

    // 100% finale: hold on the medallion celebration, then roll the victory scene
    if (this._victoryPending != null) {
      this.t += dt;
      this._victoryPending -= dt;
      if (this._celebrate > 0) this._celebrate -= dt;
      if (Math.random() < 0.6) this.particles.spawn({ x: this.camera.x + Math.random() * this.W, y: this.camera.y - 10, vx: (Math.random() - 0.5) * 60, vy: 60 + Math.random() * 80, g: 120, life: 2.4, size: 4 + Math.random() * 3, color: ["#e84d5b", "#4a90d9", "#7ec850", "#ffce4a", "#7c5cbf"][(Math.random() * 5) | 0], shape: Math.random() < 0.5 ? "square" : "star", spin: (Math.random() - 0.5) * 16, shrink: false });
      this.particles.update(dt);
      this.toasts = this.toasts.filter(t => t.update(dt));
      if (this._victoryPending <= 0) { this._victoryPending = null; this.game.setScene(new SLOP.VictoryScene()); }
      return;
    }

    this.t += dt;
    if (this._intro > 0) this._intro -= dt;
    if (this._celebrate > 0) {
      this._celebrate -= dt;
      if (Math.random() < 0.5) this.particles.spawn({
        x: this.camera.x + Math.random() * this.W, y: this.camera.y - 10,
        vx: (Math.random() - 0.5) * 60, vy: 60 + Math.random() * 80, g: 120,
        life: 2.4, size: 4 + Math.random() * 3, color: ["#e84d5b", "#4a90d9", "#7ec850", "#ffce4a", "#7c5cbf"][(Math.random() * 5) | 0],
        shape: Math.random() < 0.5 ? "square" : "star", spin: (Math.random() - 0.5) * 16, shrink: false,
      });
    }

    this.particles.update(dt);
    for (const cl of this.clouds) { cl.x += cl.spd * dt; if (cl.x > this.worldW + 150) cl.x = -150; }
    this.toasts = this.toasts.filter(t => t.update(dt));
    if (this._flash > 0) this._flash = Math.max(0, this._flash - dt * 1.5);

    // ---- modal layers ----
    if (this.minigame) { this.minigame.update(dt, this); if (this.minigame && this.minigame.done) this.minigame = null; return; }
    if (this.ui) { return; } // panels handled in draw (button clicks); allow Esc to close
    if (this.dialogue) {
      this.dialogue.update(dt);
      // keep NPC facing player; animate ambiently
      for (const npc of this.npcs) npc.t += dt;
      if (this.dialogue.done) {
        this.dialogue = null;
        if (this._talkingNpc) { this._talkingNpc._talking = false; this._talkingNpc = null; }
        const after = this._afterDialogue; this._afterDialogue = null;
        if (after) after();
      }
      return;
    }

    // ---- normal world ----
    this.paused = false;

    // moving platforms first, carrying any rider, then run player physics
    this.updateMovers(dt);
    this.player.update(dt, this);
    for (const npc of this.npcs) npc.update(dt, this);
    for (const it of this.items) it.update(dt);

    // hazards: touching a spike/goo sends you back to the last checkpoint
    if (this.hazards.length) {
      const hb = { x: this.player.x, y: this.player.y, w: this.player.w, h: this.player.h };
      for (const hz of this.hazards) { if (SLOP.util.aabb(hb, hz)) { this.player.respawn(this); break; } }
    }
    // checkpoints: standing near one banks it as your respawn point
    for (const cp of this.checkpoints) {
      if (!cp.reached && Math.abs(this.player.centerX() - cp.x) < 36 && Math.abs(this.player.feetY() - cp.y) < 100) {
        cp.reached = true; this.player.setSpawn(cp.x, cp.y);
        SLOP.Audio.play("coin"); this.toast("Checkpoint reached!", "#7ec850");
        this.particles.burst(cp.x, cp.y - 30, { count: 14, color: ["#7ec850", "#ffce4a"], speed: 110, life: 0.6, shape: "star", g: 120 });
      }
    }

    // auto-pickup items
    const pb = this.player;
    const pbox = { x: pb.x - 8, y: pb.y - 8, w: pb.w + 16, h: pb.h + 16 };
    for (const it of this.items) {
      if (!it.isAvailable()) continue;
      const ibox = { x: it.x - it.size / 2, y: it.y - it.size / 2, w: it.size, h: it.size };
      if (SLOP.util.aabb(pbox, ibox)) this.collectItem(it);
    }

    // determine current interactable + handle interact
    this._prompt = this.findInteractable();
    if (this._prompt && Input.consume("interact")) this.trigger(this._prompt);

    // HUD shortcuts via keys
    if (Input.consume("inventory")) { this.ui = "inventory"; SLOP.Audio.play("select"); }
    // Escape maps to both pause+cancel; consume cancel here so the close-path in draw() can't fire same frame
    if (Input.consume("pause")) { Input.consume("cancel"); this.ui = "pause"; SLOP.Audio.play("select"); }
    if (Input.consume("map")) this.exitToMap();

    // camera
    this.camera.follow(this.player.centerX(), this.player.feetY() - 20);
    this.camera.update(dt);
  };

  WorldScene.prototype.collectItem = function (it) {
    if (SLOP.State.addItem({ id: it.id, name: it.name, icon: it.icon, desc: it.desc, color: it.color, island: this.island.id })) {
      SLOP.Audio.play("collect");
      this.particles.burst(it.x, it.y, { count: 14, color: ["#ffce4a", "#fff7e6", it.color || "#ffce4a"], speed: 130, life: 0.6, g: 200, shape: "star", size: 3 });
      this.toast("Got " + it.name + "!", "#7ec850");
      if (it.onCollect) try { it.onCollect(this.makeApi()); } catch (e) { console.error(e); }
    }
  };

  WorldScene.prototype.findInteractable = function () {
    const px = this.player.centerX();
    let best = null, bestD = 1e9;
    for (const npc of this.npcs) {
      if (npc.isHidden()) continue;
      const d = Math.abs(npc.x - px);
      const dy = Math.abs(npc.y - this.player.feetY());
      if (d < npc.r && dy < 90 && d < bestD) { best = { kind: "npc", npc, x: npc.x, y: npc.y - 70 }; bestD = d; }
    }
    for (const ex of this.exits) {
      if (px > ex.x && px < ex.x + ex.w) {
        const d = Math.abs((ex.x + ex.w / 2) - px);
        if (d < bestD) { best = { kind: "exit", exit: ex, x: ex.x + ex.w / 2, y: this.groundYAt(ex.x + ex.w / 2) - 80 }; bestD = d; }
      }
    }
    return best;
  };

  WorldScene.prototype.trigger = function (target) {
    if (target.kind === "npc") {
      const npc = target.npc;
      npc._talking = true; this._talkingNpc = npc;
      const dx = this.player.centerX() - npc.x;
      npc.facing = dx >= 0 ? 1 : -1;
      this.player.facing = dx >= 0 ? -1 : 1;
      const runner = SLOP.Dialogue.start(this, npc);
      this.dialogue = new UI.DialogueBox(runner, this);
      SLOP.Audio.play("blip");
    } else if (target.kind === "exit") {
      const ex = target.exit;
      if (ex.requires && !ex.requires(SLOP.State)) { this.toast(ex.lockedMsg || "Locked tight. Not yet.", "#e84d5b"); SLOP.Audio.play("error"); return; }
      SLOP.Audio.play("portal");
      if (ex.to === "map") this.exitToMap(); else this.travelTo(ex.to, ex.spawn || "default");
    }
  };

  /* ===================================================================
     DRAW
     =================================================================== */
  WorldScene.prototype.draw = function (ctx) {
    const cam = this.camera, th = this.theme;
    UI.frameBegin();

    // ---- sky ----
    ctx.fillStyle = D.linearGradient(ctx, 0, 0, 0, this.H, [[0, th.skyTop], [1, th.skyBottom]]);
    ctx.fillRect(0, 0, this.W, this.H);

    // ---- sun/moon ----
    ctx.save(); ctx.globalAlpha = 0.9;
    ctx.fillStyle = th.sun;
    D.circle(ctx, this.W - 120 - cam.x * 0.05, 90, 46); ctx.fill();
    ctx.restore();

    // ---- parallax hills ----
    drawHills(ctx, this, th.hillFar, 0.25, 120, 0);
    drawHills(ctx, this, th.hillNear, 0.5, 80, 40);

    // ---- clouds (parallax) ----
    ctx.save();
    for (const cl of this.clouds) {
      const sx = cl.x - cam.x * 0.4, sy = cl.y - cam.y * 0.2;
      SLOP.Sprites.draw(ctx, { type: "cloud", x: sx, y: sy, w: cl.s, color: th.cloud }, { t: this.t });
    }
    ctx.restore();

    // ---- world space ----
    ctx.save();
    cam.apply(ctx);

    // back decor
    for (const d of this.decorBack) SLOP.Sprites.draw(ctx, d, { t: this.t });

    // platforms + ground
    this.drawPlatforms(ctx);

    // mid decor
    for (const d of this.decorMid) SLOP.Sprites.draw(ctx, d, { t: this.t });

    // hazards + checkpoints (platforming)
    if (this.hazards.length) this.drawHazards(ctx);
    if (this.checkpoints.length) this.drawCheckpoints(ctx);

    // exits (visual markers)
    for (const ex of this.exits) this.drawExit(ctx, ex);

    // items
    for (const it of this.items) it.draw(ctx);

    // npcs
    for (const npc of this.npcs) npc.draw(ctx);

    // player
    this.player.draw(ctx);

    // particles
    this.particles.draw(ctx);

    // front decor
    for (const d of this.decorFront) SLOP.Sprites.draw(ctx, d, { t: this.t });

    // interaction prompt
    if (this._prompt && !this.dialogue && !this.minigame && !this.ui) {
      const label = this._prompt.kind === "exit" ? (this._prompt.exit.label || "Travel") : null;
      UI.interactPrompt(ctx, this._prompt.x, this._prompt.y, label || (Input.touch ? "Talk" : "E"), this.t);
    }

    ctx.restore();

    // ---- screen-space overlays ----
    // flash
    if (this._flash > 0) { ctx.save(); ctx.globalAlpha = Math.min(0.7, this._flash); ctx.fillStyle = this._flashColor; ctx.fillRect(0, 0, this.W, this.H); ctx.restore(); }

    // HUD — only interactive during free roam (not while a dialogue/panel/minigame is up)
    if (!this.minigame && !this.dialogue && !this.ui) {
      const action = UI.drawHUD(ctx, this);
      if (action) this.handleHud(action);
    } else if (this.dialogue && !this.minigame) {
      // show HUD chrome behind a conversation; clicks on it are harmlessly swallowed (panels cover their own area)
      UI.drawHUD(ctx, this);
    }

    // touch controls (only in free roam)
    if (!this.dialogue && !this.minigame && !this.ui) UI.drawTouchControls(ctx);
    else Input.touchControls = null;

    // dialogue
    if (this.dialogue) this.dialogue.draw(ctx);

    // minigame
    if (this.minigame) this.minigame.draw(ctx);

    // panels
    if (this.ui === "inventory") UI.drawInventory(ctx, this);
    else if (this.ui === "quest") UI.drawQuestLog(ctx, this);
    else if (this.ui === "pause") UI.drawPause(ctx, this);

    // Esc closes panels
    if (this.ui && (Input.consume("cancel") || Input.consume("pause"))) this.closePanel();

    // toasts
    let ty = 96;
    for (const t of this.toasts) { t.draw(ctx, ty); ty += 44; }

    // intro title card
    if (this._intro > 0) this.drawIntro(ctx);

    // celebration banner
    if (this._celebrate > 0) this.drawCelebrate(ctx);
  };

  WorldScene.prototype.handleHud = function (action) {
    if (action === "pause") this.ui = "pause";
    else if (action === "inventory") this.ui = "inventory";
    else if (action === "map") this.exitToMap();
    else if (action === "mute") SLOP.State.setMuted(!SLOP.State.isMuted());
  };

  WorldScene.prototype.drawPlatforms = function (ctx) {
    const th = this.theme;
    for (const s of this.solids) {
      if (s.type === "ground") {
        // dirt body
        ctx.fillStyle = th.ground;
        ctx.fillRect(s.x, s.y, s.w, s.h);
        // texture specks
        ctx.fillStyle = C.shade(th.ground, -0.12);
        const seed = SLOP.makeRNG(Math.floor(s.x) * 7 + 3);
        for (let i = 0; i < s.w / 26; i++) { const rx = s.x + seed.range(0, s.w), ry = s.y + 18 + seed.range(0, Math.min(120, s.h - 20)); ctx.fillRect(rx, ry, 4, 4); }
        // grass top
        ctx.fillStyle = th.groundTop;
        ctx.fillRect(s.x, s.y, s.w, 12);
        ctx.fillStyle = C.shade(th.groundTop, -0.12);
        ctx.fillRect(s.x, s.y + 10, s.w, 3);
        // grass blades
        ctx.fillStyle = th.groundTop;
        const g2 = SLOP.makeRNG(Math.floor(s.x) * 11 + 5);
        for (let gx = s.x + 4; gx < s.x + s.w; gx += 9) { const hh = 3 + g2.range(0, 4); ctx.beginPath(); ctx.moveTo(gx, s.y); ctx.lineTo(gx + 2, s.y - hh); ctx.lineTo(gx + 4, s.y); ctx.fill(); }
      } else if (s.type === "wall") {
        ctx.fillStyle = C.shade(th.ground, -0.18); ctx.fillRect(s.x, s.y, s.w, s.h);
        ctx.fillStyle = C.shade(th.ground, -0.3); for (let yy = s.y; yy < s.y + s.h; yy += 18) ctx.fillRect(s.x, yy, s.w, 2);
      } else {
        // floating platform (wood/stone ledge)
        const col = s.color || th.accent;
        ctx.fillStyle = C.shade(col, -0.25);
        D.roundRect(ctx, s.x, s.y, s.w, Math.max(14, s.h), 6); ctx.fill();
        ctx.fillStyle = col;
        D.roundRect(ctx, s.x, s.y, s.w, 8, { tl: 6, tr: 6, br: 0, bl: 0 }); ctx.fill();
        ctx.fillStyle = C.shade(col, 0.2); ctx.fillRect(s.x + 3, s.y + 2, s.w - 6, 2);
        // plank lines
        ctx.strokeStyle = C.shade(col, -0.35); ctx.lineWidth = 1.5;
        for (let px = s.x + 14; px < s.x + s.w; px += 18) { ctx.beginPath(); ctx.moveTo(px, s.y + 2); ctx.lineTo(px, s.y + Math.max(14, s.h) - 2); ctx.stroke(); }
      }
    }
  };

  WorldScene.prototype.drawHazards = function (ctx) {
    const t = this.t;
    for (const hz of this.hazards) {
      if (hz.type === "goo" || hz.type === "lava") {
        const col = hz.color || (hz.type === "lava" ? "#ff7a3c" : "#86c232");
        ctx.fillStyle = C.rgba(col, 0.95);
        ctx.beginPath(); ctx.moveTo(hz.x, hz.y + 6);
        for (let i = 0; i <= 12; i++) { const px = hz.x + hz.w * i / 12; ctx.lineTo(px, hz.y + Math.sin(t * 3 + i) * 3); }
        ctx.lineTo(hz.x + hz.w, hz.y + hz.h); ctx.lineTo(hz.x, hz.y + hz.h); ctx.closePath(); ctx.fill();
        ctx.fillStyle = C.shade(col, 0.25);
        for (let i = 0; i < 4; i++) { const bx = hz.x + ((t * 18 + i * 40) % hz.w); D.circle(ctx, bx, hz.y + 4 + Math.sin(t * 4 + i) * 2, 2 + (i % 2)); ctx.fill(); }
      } else { // spikes
        const col = hz.color || "#9aa6b2";
        const n = Math.max(2, Math.floor(hz.w / 16)), sw = hz.w / n;
        ctx.strokeStyle = C.shade(col, -0.3); ctx.lineWidth = 1.5;
        for (let i = 0; i < n; i++) {
          const x0 = hz.x + i * sw;
          ctx.fillStyle = col;
          ctx.beginPath(); ctx.moveTo(x0, hz.y + hz.h); ctx.lineTo(x0 + sw / 2, hz.y); ctx.lineTo(x0 + sw, hz.y + hz.h); ctx.closePath(); ctx.fill();
          ctx.fillStyle = C.shade(col, 0.3);
          ctx.beginPath(); ctx.moveTo(x0 + sw * 0.42, hz.y + hz.h * 0.55); ctx.lineTo(x0 + sw / 2, hz.y + hz.h * 0.15); ctx.lineTo(x0 + sw * 0.5, hz.y + hz.h * 0.55); ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = C.shade(col, -0.2); ctx.fillRect(hz.x, hz.y + hz.h - 3, hz.w, 3);
      }
    }
  };

  WorldScene.prototype.drawCheckpoints = function (ctx) {
    const t = this.t;
    for (const cp of this.checkpoints) {
      ctx.strokeStyle = "#5a5f6a"; ctx.lineWidth = 4; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(cp.x, cp.y); ctx.lineTo(cp.x, cp.y - 56); ctx.stroke();
      if (cp.reached) { ctx.save(); ctx.globalAlpha = 0.3 + Math.sin(t * 3) * 0.1; ctx.fillStyle = "#7ec850"; D.circle(ctx, cp.x, cp.y - 50, 16); ctx.fill(); ctx.restore(); }
      const col = cp.reached ? "#7ec850" : "#9aa0aa";
      const wav = cp.reached ? Math.sin(t * 6) * 3 : 0;
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.moveTo(cp.x, cp.y - 56); ctx.lineTo(cp.x + 26 + wav, cp.y - 50); ctx.lineTo(cp.x, cp.y - 44); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#3a3f4a"; D.circle(ctx, cp.x, cp.y - 58, 3); ctx.fill();
    }
  };

  WorldScene.prototype.drawExit = function (ctx, ex) {
    const gx = ex.x + ex.w / 2, gy = this.groundYAt(gx);
    const kind = ex.kind || (ex.to === "map" ? "blimp" : "door");
    if (kind === "blimp") {
      // a parked blimp / hot-air balloon to leave the island
      const by = gy - 130 + Math.sin(this.t * 1.5) * 4;
      ctx.fillStyle = ex.color || "#e84d5b";
      D.ellipse(ctx, gx, by, 56, 40); ctx.fill();
      ctx.fillStyle = C.shade(ex.color || "#e84d5b", 0.18);
      for (let i = -2; i <= 2; i++) { ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = i % 2 ? "#fff7e6" : (ex.color || "#e84d5b"); D.ellipse(ctx, gx + i * 22, by, 11, 40); ctx.fill(); ctx.restore(); }
      ctx.strokeStyle = "#5a3a1f"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(gx - 20, by + 30); ctx.lineTo(gx - 14, by + 56); ctx.moveTo(gx + 20, by + 30); ctx.lineTo(gx + 14, by + 56); ctx.stroke();
      ctx.fillStyle = "#8a5a2a"; D.roundRect(ctx, gx - 18, by + 54, 36, 22, 6); ctx.fill();
      // sign
      SLOP.Sprites.draw(ctx, { type: "sign", x: gx + 70, y: gy, label: ex.label || "Map" }, {});
    } else if (kind === "cave") {
      ctx.fillStyle = "#1a1410"; D.roundRect(ctx, gx - 34, gy - 64, 68, 64, { tl: 30, tr: 30, br: 0, bl: 0 }); ctx.fill();
      ctx.fillStyle = "#3a2a1a"; D.roundRect(ctx, gx - 40, gy - 70, 80, 12, 6); ctx.fill();
    } else {
      SLOP.Sprites.draw(ctx, { type: "door", x: gx, y: gy, color: ex.color, glow: ex.glow }, { t: this.t });
    }
  };

  WorldScene.prototype.drawIntro = function (ctx) {
    const a = Math.min(1, this._intro / 0.4) * Math.min(1, (1.2 - this._intro) / 0.2 + 0.001);
    ctx.save(); ctx.globalAlpha = Math.min(1, this._intro * 2);
    D.text(ctx, this.island.name, this.W / 2, this.H / 2 - 30, { size: 44, align: "center", baseline: "middle", fill: "#fff7e6", outline: "#2b2118", outlineW: 7 });
    if (this.island.quest) D.text(ctx, this.island.quest.name, this.W / 2, this.H / 2 + 12, { size: 18, align: "center", baseline: "middle", fill: "#ffce4a", outline: "#2b2118", outlineW: 4 });
    ctx.restore();
  };

  WorldScene.prototype.drawCelebrate = function (ctx) {
    ctx.save();
    const a = Math.min(1, this._celebrate / 1) * Math.min(1, (5 - this._celebrate) / 0.3);
    ctx.globalAlpha = Math.max(0, a);
    const cy = 150;
    SLOP.Sprites.medallion(ctx, this.W / 2, cy, 46, this.island.medalColor || "#ffce4a");
    D.text(ctx, "MEDALLION EARNED!", this.W / 2, cy + 76, { size: 30, align: "center", baseline: "middle", fill: "#ffce4a", outline: "#2b2118", outlineW: 6 });
    D.text(ctx, "You cleaned up " + this.island.name, this.W / 2, cy + 108, { size: 16, align: "center", baseline: "middle", fill: "#fff7e6", outline: "#2b2118", outlineW: 3 });
    ctx.restore();
  };

  /* hill drawing helper */
  function drawHills(ctx, scene, color, factor, amp, yOff) {
    const cam = scene.camera, H = scene.H, W = scene.W;
    const baseY = H - 90 + yOff - cam.y * factor * 0.3;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, H);
    const off = cam.x * factor;
    for (let x = -100; x <= W + 100; x += 20) {
      const wx = x + (off % 400);
      const y = baseY - Math.sin((x + off) * 0.006) * amp - Math.sin((x + off) * 0.013) * amp * 0.4;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  }

  // setTimeout wrapper kept isolated (so scripts that ban Date/timers in workflows don't choke on parse)
  function setTimeout0(fn, ms) { try { return window.setTimeout(fn, ms); } catch (e) { return 0; } }

  SLOP.WorldScene = WorldScene;
  console.log("[SLOP] world loaded");
})(window.SLOP);
