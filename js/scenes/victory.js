/* ============================================================
   Sloptropica — scenes/victory.js
   The 100% finale: shown once every Island Medallion is collected.
   Fireworks, the win theme, your slob on a podium with all the
   medallions. Reached from WorldScene.awardMedallion when complete.
   ============================================================ */
(function (SLOP) {
  "use strict";
  const D = SLOP.Draw, C = SLOP.color, UI = SLOP.UI, M = SLOP.M;

  function VictoryScene() {}
  VictoryScene.prototype.music = "win";

  VictoryScene.prototype.enter = function (game) {
    this.game = game; this.W = game.W; this.H = game.H;
    this.t = 0;
    this.fwT = 0;
    this.fx = new SLOP.Particles(700);
    this.islands = SLOP.Islands.list();
    SLOP.Audio.playMusic("win");
    SLOP.Audio.play("medallion");
  };

  VictoryScene.prototype.firework = function (x, y) {
    const colors = ["#e84d5b", "#4a90d9", "#7ec850", "#ffce4a", "#7c5cbf", "#ff7fb0", "#fff7e6"];
    const col = colors[(SLOP.rand() * colors.length) | 0];
    this.fx.burst(x, y, { count: 34, color: col, speed: 230, life: 1.3, g: 130, shape: "star", size: 3.2, drag: 0.9, shrink: false });
    this.fx.burst(x, y, { count: 20, color: "#fff7e6", speed: 140, life: 0.9, g: 120, shape: "circle", size: 2 });
    SLOP.Audio.play("pop");
  };

  VictoryScene.prototype.update = function (dt) {
    this.t += dt;
    this.fwT -= dt;
    if (this.fwT <= 0) {
      this.fwT = 0.45 + SLOP.rand() * 0.5;
      this.firework(SLOP.rand.range(this.W * 0.12, this.W * 0.88), SLOP.rand.range(70, 250));
    }
    // confetti drizzle
    if (SLOP.rand() < 0.7) this.fx.spawn({ x: SLOP.rand.range(0, this.W), y: -10, vx: (SLOP.rand() - 0.5) * 40, vy: 50 + SLOP.rand() * 70, g: 60, life: 3, size: 3 + SLOP.rand() * 3, color: ["#e84d5b", "#4a90d9", "#7ec850", "#ffce4a", "#7c5cbf"][(SLOP.rand() * 5) | 0], shape: SLOP.rand() < 0.5 ? "square" : "star", spin: (SLOP.rand() - 0.5) * 14, shrink: false });
    this.fx.update(dt);
  };

  VictoryScene.prototype.draw = function (ctx) {
    const W = this.W, H = this.H, t = this.t;
    UI.frameBegin();
    // festive night sky so fireworks pop
    ctx.fillStyle = D.linearGradient(ctx, 0, 0, 0, H, [[0, "#1a2348"], [0.6, "#3a2a5a"], [1, "#5a3a6a"]]);
    ctx.fillRect(0, 0, W, H);
    // starfield
    for (let i = 0; i < 40; i++) { const x = (i * 137.5) % W, y = (i * 89.3) % (H * 0.6); ctx.globalAlpha = 0.4 + 0.4 * Math.sin(t * 2 + i); ctx.fillStyle = "#fff7e6"; D.circle(ctx, x, y, 1.2); ctx.fill(); }
    ctx.globalAlpha = 1;

    // fireworks + confetti behind everything
    this.fx.draw(ctx);

    // ground glow
    ctx.fillStyle = C.rgba("#2a1d3a", 0.9); ctx.fillRect(0, H - 70, W, 70);

    // ---- podium ----
    const cx = W / 2, baseY = H - 70;
    ctx.fillStyle = "#caa05a";
    D.roundRect(ctx, cx - 70, baseY - 60, 140, 60, { tl: 8, tr: 8, br: 0, bl: 0 }); ctx.fill();
    ctx.fillStyle = "#e0c074"; D.roundRect(ctx, cx - 70, baseY - 60, 140, 12, 6); ctx.fill();
    ctx.fillStyle = "#b8860b"; D.text(ctx, "1", cx, baseY - 28, { size: 30, align: "center", baseline: "middle", fill: "#8a6a1a" });
    // side podiums for flair
    ctx.fillStyle = "#9aa0aa";
    D.roundRect(ctx, cx - 150, baseY - 40, 80, 40, { tl: 6, tr: 6, br: 0, bl: 0 }); ctx.fill();
    D.roundRect(ctx, cx + 70, baseY - 32, 80, 32, { tl: 6, tr: 6, br: 0, bl: 0 }); ctx.fill();

    // ---- your slob on top, with a crown, doing a little victory bob ----
    const bob = Math.sin(t * 3) * 3;
    const model = SLOP.util.clone(SLOP.State.avatar); model.hat = 3; model.hatColor = "#ffce4a"; // crown
    SLOP.Avatar.draw(ctx, model, cx, baseY - 60 + bob, { scale: 2.6, facing: 1, state: "idle", t: t });

    // ---- arc of all medallions above ----
    const n = this.islands.length, arcY = 150, arcR = 150;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (i - (n - 1) / 2) * 0.34;
      const mx = cx + Math.cos(a) * arcR, my = arcY + Math.sin(a) * 40 + Math.sin(t * 2 + i) * 5;
      ctx.save(); ctx.globalAlpha = 0.5 + Math.sin(t * 3 + i) * 0.2; ctx.fillStyle = "#ffe9a8"; D.circle(ctx, mx, my, 24); ctx.fill(); ctx.restore();
      SLOP.Sprites.medallion(ctx, mx, my, 17, (this.islands[i] || {}).medalColor || "#ffce4a");
    }

    // ---- title text ----
    D.text(ctx, "YOU BEAT SLOPTROPICA!", cx, 70, { size: 42, align: "center", baseline: "middle", fill: "#ffce4a", outline: "#2b2118", outlineW: 7 });
    const name = SLOP.State.data.name || "Champion";
    D.text(ctx, name + ", Champion of all " + n + " islands.", cx, 110, { size: 18, align: "center", baseline: "middle", fill: "#fff7e6", outline: "#3a2a5a", outlineW: 4 });
    D.text(ctx, "A Champion Crown has been added to your backpack.", cx, baseY - 86, { size: 14, align: "center", baseline: "middle", fill: "#e8d9ff" });

    // ---- buttons ----
    UI.button(ctx, { x: cx - 220, y: H - 56, w: 200, h: 44 }, { label: "Back to the Map", color: "#7ec850", onClick: () => { SLOP.State.save(); this.game.setScene(new SLOP.MapScene()); } });
    UI.button(ctx, { x: cx + 20, y: H - 56, w: 200, h: 44 }, { label: "Title Screen", color: "#fff7e6", onClick: () => { SLOP.State.save(); this.game.setScene(new SLOP.TitleScene()); } });
  };

  SLOP.VictoryScene = VictoryScene;
  console.log("[SLOP] victory scene loaded");
})(window.SLOP);
