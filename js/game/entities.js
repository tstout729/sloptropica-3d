/* ============================================================
   Sloptropica — entities.js
   Player, NPC and Item entities used inside world scenes.
   ============================================================ */
(function (SLOP) {
  "use strict";
  const Physics = SLOP.Physics, Input = SLOP.Input, M = SLOP.M;

  /* ============================ Player ============================ */
  const P = {
    // Jump tuned so a full-hold jump rises ~118px (v^2/2g) and clears ~140px gaps,
    // giving comfortable margin over the island authoring limits (≤105px rise / ≤120px gap).
    RUN: 190, ACCEL: 1500, AIR_ACCEL: 950, FRICTION: 1700,
    JUMP_V: -595, COYOTE: 0.10, BUFFER: 0.12, SCALE: 1.18,
  };

  function Player(x, y) {
    this.w = 20; this.h = 50;
    this.x = x - this.w / 2; this.y = y - this.h;
    this.vx = 0; this.vy = 0;
    this.facing = 1;
    this.onGround = false;
    this.state = "idle";
    this.phase = 0;
    this.coyote = 0; this.buffer = 0;
    this.t = 0;
    this.spawnX = x; this.spawnY = y;
    this.canControl = true;
    this.footT = 0;
    this.talk = false;
  }
  Player.prototype.centerX = function () { return this.x + this.w / 2; };
  Player.prototype.feetY = function () { return this.y + this.h; };
  Player.prototype.setSpawn = function (x, y) { this.spawnX = x; this.spawnY = y; };
  Player.prototype.teleport = function (x, y) {
    this.x = x - this.w / 2; this.y = y - this.h; this.vx = 0; this.vy = 0;
  };

  Player.prototype.update = function (dt, scene) {
    this.t += dt;
    const solids = scene.solids;
    let ax = 0;
    const ctrl = this.canControl && !scene.paused;

    if (ctrl) {
      if (Input.held.left) { ax = -1; this.facing = -1; }
      if (Input.held.right) { ax = 1; this.facing = 1; }
    }

    const accel = this.onGround ? P.ACCEL : P.AIR_ACCEL;
    if (ax !== 0) this.vx = M.approach(this.vx, ax * P.RUN, accel * dt);
    else this.vx = M.approach(this.vx, 0, P.FRICTION * dt);

    // jump buffer + coyote
    if (ctrl && Input.pressed.jump) this.buffer = P.BUFFER;
    this.buffer = Math.max(0, this.buffer - dt);
    this.coyote = Math.max(0, this.coyote - dt);

    if (this.buffer > 0 && (this.onGround || this.coyote > 0)) {
      this.vy = P.JUMP_V; this.buffer = 0; this.coyote = 0; this.onGround = false;
      SLOP.Audio.play("jump");
      scene.particles.burst(this.centerX(), this.feetY(), { count: 6, color: "#fff7e6", speed: 70, life: 0.3, g: 200, size: 3, angle: -Math.PI / 2, spread: Math.PI });
    }
    // variable jump height
    if (!Input.held.jump && this.vy < -160) this.vy = -160;

    Physics.applyGravity(this, dt);
    const wasGround = this.onGround;
    const col = Physics.moveBody(this, solids, dt);
    this.onGround = col.ground;
    this._groundPlatform = col.ground ? col.platform : null; // for moving-platform carry
    if (this.onGround) this.coyote = P.COYOTE;
    if (!wasGround && this.onGround && this.vy === 0) {
      SLOP.Audio.play("land");
      scene.particles.burst(this.centerX(), this.feetY(), { count: 5, color: "#d8c89a", speed: 60, life: 0.3, g: 300, size: 2.5, angle: -Math.PI / 2, spread: Math.PI * 0.8 });
    }

    // clamp to world horizontally
    this.x = M.clamp(this.x, 0, scene.worldW - this.w);

    // animation state
    if (!this.onGround) this.state = this.vy < 0 ? "jump" : "fall";
    else if (Math.abs(this.vx) > 20) this.state = "walk";
    else this.state = "idle";

    if (this.state === "walk") {
      this.phase = (this.phase + Math.abs(this.vx) * dt / 42) % 1;
      this.footT += dt;
      if (this.footT > 0.26) { this.footT = 0; SLOP.Audio.play("step"); scene.particles.burst(this.centerX() - this.facing * 6, this.feetY(), { count: 2, color: "#d8c89a", speed: 30, life: 0.25, g: 150, size: 2 }); }
    } else this.phase = 0;

    // fell off the world -> respawn
    if (this.y > scene.worldH + 160) {
      this.respawn(scene);
    }
  };

  Player.prototype.respawn = function (scene) {
    SLOP.Audio.play("hurt");
    scene.camera.shake(8, 0.3);
    this.teleport(this.spawnX, this.spawnY);
    scene.flash(0.4);
  };

  Player.prototype.draw = function (ctx) {
    SLOP.Avatar.draw(ctx, SLOP.State.avatar, this.centerX(), this.feetY(), {
      scale: P.SCALE, facing: this.facing, state: this.state, phase: this.phase, t: this.t, talk: this.talk,
    });
  };

  /* ============================ NPC ============================ */
  function NPC(cfg) {
    this.id = cfg.id;
    this.name = cfg.name || "Slop";
    this.x = cfg.x;
    this.y = cfg.y; // baseline (feet); may be set by scene
    this.avatar = SLOP.Avatar.normalize(cfg.avatar || SLOP.Avatar.randomize(SLOP.makeRNG((cfg.id || "x").length * 97 + Math.floor(cfg.x))));
    this.facing = cfg.facing || -1;
    this.scale = cfg.scale || 1.12;
    this.talk = cfg.talk;        // function(api)->conversation
    this.dialogue = cfg.dialogue; // static fallback
    this.t = Math.random() * 6;
    this.r = cfg.radius || 64;   // interaction radius
    this.indicator = cfg.indicator; // function(state)-> '!' | '?' | null
    this.bob = 0;
    this.faceTarget = cfg.facePlayer !== false;
    this._talking = false;
    this.hidden = cfg.hidden;    // function(state)->bool
    this.onObj = cfg.onObj;      // object to draw behind/with npc (optional)
    this.wander = cfg.wander;    // {min,max,speed} simple pacing
    this._wanderDir = 1; this._wx = cfg.x; this._wanderT = 0;
    this.color = cfg.color;
  }
  NPC.prototype.isHidden = function () { return this.hidden ? this.hidden(SLOP.State) : false; };
  NPC.prototype.update = function (dt, scene) {
    this.t += dt;
    if (this.wander && !this._talking) {
      this._wanderT -= dt;
      this.x += this._wanderDir * this.wander.speed * dt;
      if (this.x < this.wander.min) { this.x = this.wander.min; this._wanderDir = 1; }
      if (this.x > this.wander.max) { this.x = this.wander.max; this._wanderDir = -1; }
      this.facing = this._wanderDir;
      this.y = scene.groundYAt(this.x);
    }
    if (this.faceTarget && scene.player) {
      const dx = scene.player.centerX() - this.x;
      if (Math.abs(dx) < this.r) this.facing = dx >= 0 ? 1 : -1;
    }
  };
  NPC.prototype.distTo = function (px) { return Math.abs(px - this.x); };
  NPC.prototype.draw = function (ctx) {
    if (this.isHidden()) return;
    const walking = this.wander && !this._talking;
    SLOP.Avatar.draw(ctx, this.avatar, this.x, this.y, {
      scale: this.scale, facing: this.facing,
      state: walking ? "walk" : "idle",
      phase: walking ? (this.t * 1.5 % 1) : 0, t: this.t,
    });
    // name tag
    const ny = this.y - 54 * this.scale - 8;
    ctx.font = '700 12px "Trebuchet MS", system-ui, sans-serif';
    const w = ctx.measureText(this.name).width + 14;
    ctx.fillStyle = SLOP.color.rgba("#2b2118", 0.8);
    SLOP.Draw.roundRect(ctx, this.x - w / 2, ny - 16, w, 18, 8); ctx.fill();
    SLOP.Draw.text(ctx, this.name, this.x, ny - 7, { size: 12, align: "center", baseline: "middle", fill: "#fff7e6" });
    // quest indicator
    const ind = this.indicator ? this.indicator(SLOP.State) : null;
    if (ind) {
      const iy = ny - 30 + Math.sin(this.t * 4) * 3;
      ctx.fillStyle = ind === "!" ? "#ffce4a" : "#7ec850";
      SLOP.Draw.circle(ctx, this.x, iy, 11); ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = "#2b2118"; ctx.stroke();
      SLOP.Draw.text(ctx, ind, this.x, iy + 1, { size: 16, align: "center", baseline: "middle", fill: "#2b2118" });
    }
  };

  /* ============================ Item ============================ */
  function Item(cfg) {
    this.id = cfg.id;
    this.x = cfg.x; this.y = cfg.y; // y = float center
    this.icon = cfg.icon || "gem";
    this.name = cfg.name || SLOP.util.titleCase(cfg.id);
    this.desc = cfg.desc || "";
    this.color = cfg.color;
    this.t = Math.random() * 6;
    this.collected = false;
    this.size = cfg.size || 30;
    this.available = cfg.available;  // function(state)->bool
    this.onCollect = cfg.onCollect;  // function(api)
    this.requiresFlag = cfg.requiresFlag;
  }
  Item.prototype.isAvailable = function () {
    if (SLOP.State.hasItem(this.id)) return false;
    if (this.available) return this.available(SLOP.State);
    return true;
  };
  Item.prototype.update = function (dt) { this.t += dt; };
  Item.prototype.draw = function (ctx) {
    if (this.collected || !this.isAvailable()) return;
    const by = this.y + Math.sin(this.t * 2.5) * 5;
    ctx.save();
    // glow
    ctx.globalAlpha = 0.25 + Math.sin(this.t * 3) * 0.08;
    ctx.fillStyle = this.color || "#ffce4a";
    SLOP.Draw.circle(ctx, this.x, by, this.size * 0.85); ctx.fill();
    ctx.globalAlpha = 1;
    // sparkle ring
    SLOP.UI.drawIcon(ctx, this.icon, this.x, by, this.size, this.color);
    ctx.restore();
  };

  SLOP.Player = Player;
  SLOP.NPC = NPC;
  SLOP.Item = Item;
  console.log("[SLOP] entities loaded");
})(window.SLOP);
