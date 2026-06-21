/* ============================================================
   Sloptropica — particles.js
   Lightweight particle pool for dust, sparkles, splashes, confetti.
   ============================================================ */
(function (SLOP) {
  "use strict";

  function Particles(max) {
    this.max = max || 400;
    this.list = [];
  }

  Particles.prototype.spawn = function (cfg) {
    if (this.list.length >= this.max) this.list.shift();
    this.list.push({
      x: cfg.x, y: cfg.y,
      vx: cfg.vx || 0, vy: cfg.vy || 0,
      g: cfg.g != null ? cfg.g : 0,
      life: cfg.life || 0.6, maxLife: cfg.life || 0.6,
      size: cfg.size || 3,
      color: cfg.color || "#fff",
      shape: cfg.shape || "circle", // circle | square | star | streak
      spin: cfg.spin || 0, rot: cfg.rot || 0,
      fade: cfg.fade !== false,
      shrink: cfg.shrink !== false,
      drag: cfg.drag != null ? cfg.drag : 1,
    });
  };

  Particles.prototype.burst = function (x, y, opt) {
    opt = opt || {};
    const n = opt.count || 12;
    const rng = SLOP.rand;
    for (let i = 0; i < n; i++) {
      const a = opt.angle != null ? opt.angle + (rng() - 0.5) * (opt.spread || Math.PI * 2)
                                  : rng() * Math.PI * 2;
      const sp = (opt.speed || 120) * (0.4 + rng() * 0.8);
      this.spawn({
        x, y,
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - (opt.lift || 0),
        g: opt.g != null ? opt.g : 300,
        life: (opt.life || 0.6) * (0.6 + rng() * 0.8),
        size: (opt.size || 4) * (0.6 + rng() * 0.8),
        color: Array.isArray(opt.color) ? opt.color[(rng() * opt.color.length) | 0] : (opt.color || "#fff"),
        shape: opt.shape || "circle",
        spin: (rng() - 0.5) * 12,
        drag: opt.drag != null ? opt.drag : 0.92,
      });
    }
  };

  // gentle ambient sparkle
  Particles.prototype.sparkle = function (x, y, color) {
    this.spawn({
      x, y, vx: (SLOP.rand() - 0.5) * 20, vy: -10 - SLOP.rand() * 30,
      g: 10, life: 0.8, size: 2 + SLOP.rand() * 2, color: color || "#ffce4a",
      shape: "star", spin: 4,
    });
  };

  Particles.prototype.update = function (dt) {
    const l = this.list;
    for (let i = l.length - 1; i >= 0; i--) {
      const p = l[i];
      p.life -= dt;
      if (p.life <= 0) { l.splice(i, 1); continue; }
      p.vy += p.g * dt;
      if (p.drag < 1) { p.vx *= Math.pow(p.drag, dt * 60); p.vy *= Math.pow(p.drag, dt * 60); }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.spin * dt;
    }
  };

  Particles.prototype.draw = function (ctx) {
    const l = this.list;
    for (let i = 0; i < l.length; i++) {
      const p = l[i];
      const t = p.life / p.maxLife;
      const a = p.fade ? Math.min(1, t * 1.5) : 1;
      const s = p.shrink ? p.size * (0.3 + t * 0.7) : p.size;
      ctx.globalAlpha = a;
      ctx.fillStyle = p.color;
      if (p.shape === "circle") {
        ctx.beginPath(); ctx.arc(p.x, p.y, s, 0, Math.PI * 2); ctx.fill();
      } else if (p.shape === "square") {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillRect(-s, -s, s * 2, s * 2); ctx.restore();
      } else if (p.shape === "streak") {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(Math.atan2(p.vy, p.vx));
        ctx.fillRect(-s * 2, -s * 0.4, s * 4, s * 0.8); ctx.restore();
      } else if (p.shape === "star") {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        SLOP.Draw.star(ctx, 0, 0, 4, s * 1.6, s * 0.6); ctx.fill();
        ctx.restore();
      }
    }
    ctx.globalAlpha = 1;
  };

  Particles.prototype.clear = function () { this.list.length = 0; };
  Particles.prototype.count = function () { return this.list.length; };

  SLOP.Particles = Particles;
  console.log("[SLOP] particles loaded");
})(window.SLOP);
