/* ============================================================
   Sloptropica — scenes/title.js
   Animated title screen with Play / Continue.
   ============================================================ */
(function (SLOP) {
  "use strict";
  const D = SLOP.Draw, C = SLOP.color, UI = SLOP.UI, Input = SLOP.Input;

  function TitleScene() {}
  TitleScene.prototype.music = "title";

  TitleScene.prototype.enter = function (game) {
    this.game = game; this.W = game.W; this.H = game.H;
    this.t = 0;
    this.confirm = false;
    SLOP.Audio.playMusic("title");
    // strollers
    const rng = SLOP.makeRNG(12345);
    this.strollers = [];
    for (let i = 0; i < 5; i++) this.strollers.push({
      model: SLOP.Avatar.randomize(rng), x: rng.range(0, this.W), y: this.H - 70 - (i % 2) * 8,
      facing: rng.chance(0.5) ? 1 : -1, spd: rng.range(28, 50), scale: rng.range(0.8, 1.1), phase: rng.range(0, 1),
    });
    this.clouds = [];
    for (let i = 0; i < 6; i++) this.clouds.push({ x: rng.range(0, this.W), y: rng.range(40, 180), s: rng.range(50, 110), spd: rng.range(5, 14) });
    this.hasSave = SLOP.Storage.hasSave();
    if (this.hasSave) { SLOP.State.load(); SLOP.Audio.setMuted(SLOP.State.isMuted()); }
  };

  TitleScene.prototype.update = function (dt) {
    this.t += dt;
    for (const s of this.strollers) {
      s.x += s.facing * s.spd * dt;
      s.phase = (s.phase + s.spd * dt / 42) % 1;
      if (s.x > this.W + 40) { s.x = -40; s.facing = 1; }
      if (s.x < -40) { s.x = this.W + 40; s.facing = -1; }
    }
    for (const cl of this.clouds) { cl.x += cl.spd * dt; if (cl.x > this.W + 120) cl.x = -120; }
  };

  TitleScene.prototype.draw = function (ctx) {
    const W = this.W, H = this.H;
    UI.frameBegin();
    // sky
    ctx.fillStyle = D.linearGradient(ctx, 0, 0, 0, H, [[0, "#5bb6e8"], [0.6, "#9bd6f0"], [1, "#d8f3c0"]]);
    ctx.fillRect(0, 0, W, H);
    // sun
    ctx.fillStyle = "#fff3b0"; D.circle(ctx, W - 130, 110, 56); ctx.fill();
    ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = "#fff3b0"; D.circle(ctx, W - 130, 110, 80); ctx.fill(); ctx.restore();
    // clouds
    for (const cl of this.clouds) SLOP.Sprites.draw(ctx, { type: "cloud", x: cl.x, y: cl.y, w: cl.s }, {});
    // distant islands
    drawFloatIsland(ctx, 160, 250, 1, this.t);
    drawFloatIsland(ctx, W - 220, 300, 0.8, this.t + 1.5);
    // ground
    ctx.fillStyle = "#6fae3e"; ctx.fillRect(0, H - 60, W, 60);
    ctx.fillStyle = "#5a9233"; ctx.fillRect(0, H - 60, W, 8);
    ctx.fillStyle = "#9b6a3a"; ctx.fillRect(0, H - 30, W, 30);
    // strollers
    for (const s of this.strollers) SLOP.Avatar.draw(ctx, s.model, s.x, s.y, { scale: s.scale, facing: s.facing, state: "walk", phase: s.phase, t: this.t });

    // logo
    const bob = Math.sin(this.t * 1.5) * 6;
    ctx.save();
    ctx.translate(W / 2, 150 + bob);
    ctx.font = '900 72px "Trebuchet MS", system-ui, sans-serif';
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    ctx.lineWidth = 14; ctx.strokeStyle = "#2c4a18"; ctx.strokeText("SLOPTROPICA", 0, 6);
    ctx.lineWidth = 8; ctx.strokeStyle = "#3a5f20"; ctx.strokeText("SLOPTROPICA", 0, 0);
    ctx.fillStyle = D.linearGradient(ctx, 0, -40, 0, 40, [[0, "#bdf08a"], [1, "#7ec850"]]);
    ctx.fillText("SLOPTROPICA", 0, 0);
    ctx.restore();
    D.text(ctx, "one player, several islands, lots of slop", W / 2, 210 + bob, { size: 18, align: "center", baseline: "middle", fill: "#2c4a18", weight: 600 });

    // Champion badge once every medallion is collected
    if (this.hasSave && SLOP.State.getFlag("beat_game")) {
      ctx.font = '800 16px "Trebuchet MS", system-ui, sans-serif';
      const label = "★ CHAMPION ★", bw0 = ctx.measureText(label).width + 30;
      const yy = 240 + bob;
      ctx.fillStyle = "#ffce4a"; D.roundRect(ctx, W / 2 - bw0 / 2, yy - 15, bw0, 30, 12); ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = "#b8860b"; ctx.stroke();
      D.text(ctx, label, W / 2, yy, { size: 16, align: "center", baseline: "middle", fill: "#7a4a00" });
    }

    // buttons
    const bw = 280, bx = W / 2 - bw / 2;
    let by = 280;
    if (this.confirm) {
      D.panel(ctx, W / 2 - 220, by - 10, 440, 150, { r: 18 });
      D.text(ctx, "Start a fresh slop?", W / 2, by + 30, { size: 22, align: "center", fill: "#2b2118" });
      D.text(ctx, "Heads up: this wipes your current save.", W / 2, by + 58, { size: 15, align: "center", fill: "#9a6a4a" });
      UI.button(ctx, { x: W / 2 - 150, y: by + 78, w: 140, h: 46 }, { label: "Erase & Go", color: "#e84d5b", textColor: "#fff", onClick: () => this.startNew() });
      UI.button(ctx, { x: W / 2 + 10, y: by + 78, w: 140, h: 46 }, { label: "Cancel", onClick: () => { this.confirm = false; } });
    } else {
      if (this.hasSave) {
        UI.button(ctx, { x: bx, y: by, w: bw, h: 52 }, { label: "Continue", color: "#7ec850", size: 22, onClick: () => this.continueGame() }); by += 64;
        UI.button(ctx, { x: bx, y: by, w: bw, h: 48 }, { label: "New Slop", color: "#ffce4a", onClick: () => { this.confirm = true; } }); by += 60;
      } else {
        UI.button(ctx, { x: bx, y: by, w: bw, h: 56 }, { label: "Play", color: "#7ec850", size: 24, onClick: () => this.startNew() }); by += 70;
      }
    }

    D.text(ctx, "v" + SLOP.VERSION + " · arrow keys to move, E to talk", W / 2, H - 12, { size: 12, align: "center", baseline: "bottom", fill: C.rgba("#2c4a18", 0.7) });
  };

  TitleScene.prototype.startNew = function () { this.game.setScene(new SLOP.CreatorScene()); };
  TitleScene.prototype.continueGame = function () {
    SLOP.State.load();
    const last = SLOP.State.data.lastIsland || "home";
    // go to map if they've earned anything, else straight to last island
    this.game.setScene(new SLOP.MapScene());
  };

  function drawFloatIsland(ctx, x, y, scale, t) {
    ctx.save(); ctx.translate(x, y + Math.sin(t + x) * 5); ctx.scale(scale, scale);
    ctx.fillStyle = "#8a5a2a"; ctx.beginPath();
    ctx.moveTo(-60, 0); ctx.lineTo(60, 0); ctx.lineTo(20, 50); ctx.lineTo(-30, 50); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#6fae3e"; D.ellipse(ctx, 0, 0, 62, 16); ctx.fill();
    SLOP.Sprites.draw(ctx, { type: "tree", x: -20, y: -4, h: 60, variant: 0 }, {});
    SLOP.Sprites.draw(ctx, { type: "tree", x: 24, y: -2, h: 46, variant: 1 }, {});
    ctx.restore();
  }

  SLOP.TitleScene = TitleScene;
  console.log("[SLOP] title scene loaded");
})(window.SLOP);
