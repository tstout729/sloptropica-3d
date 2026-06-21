/* ============================================================
   Sloptropica — sprites.js
   Procedural scenery & prop drawing. Every prop is anchored at
   (p.x, p.y) where y is the GROUND BASELINE the prop sits on,
   and the art is drawn upward. All canvas, no images.
   Call Sprites.draw(ctx, prop, env). env = { t }.
   ============================================================ */
(function (SLOP) {
  "use strict";
  const C = SLOP.color, D = SLOP.Draw;

  function seedOf(p) {
    if (p._seed == null) p._seed = (Math.floor(p.x * 13.7) ^ Math.floor((p.y || 0) * 7.1) ^ ((p.variant || 0) * 101)) >>> 0;
    return p._seed;
  }

  const Sprites = {};

  Sprites.draw = function (ctx, p, env) {
    const fn = REG[p.type];
    if (fn) fn(ctx, p, env || {});
  };

  const REG = {};

  /* --------------------------- trees --------------------------- */
  REG.tree = function (ctx, p) {
    const rng = SLOP.makeRNG(seedOf(p));
    const v = p.variant != null ? p.variant : rng.int(0, 2);
    const h = p.h || (70 + rng() * 30);
    const x = p.x, y = p.y;
    const trunk = p.trunk || "#7a4a2a";
    if (v === 1) { // pine
      ctx.fillStyle = C.shade(trunk, -0.1);
      ctx.fillRect(x - 4, y - h * 0.3, 8, h * 0.3);
      ctx.fillStyle = p.color || "#3f7d3a";
      for (let i = 0; i < 3; i++) {
        const ty = y - h * 0.25 - i * h * 0.22;
        const tw = (h * 0.42) * (1 - i * 0.22);
        ctx.beginPath();
        ctx.moveTo(x, ty - h * 0.28);
        ctx.lineTo(x - tw, ty);
        ctx.lineTo(x + tw, ty);
        ctx.closePath(); ctx.fill();
      }
    } else if (v === 2) { // palm
      ctx.strokeStyle = trunk; ctx.lineWidth = 8; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 6, y - h * 0.6, x + 2, y - h); ctx.stroke();
      ctx.fillStyle = p.color || "#2f9e54";
      const tipX = x + 2, tipY = y - h;
      for (let i = 0; i < 6; i++) {
        const a = Math.PI + (i / 5) * Math.PI;
        const lx = tipX + Math.cos(a) * h * 0.5, ly = tipY - Math.abs(Math.sin(a)) * h * 0.18 - 4;
        ctx.beginPath();
        ctx.moveTo(tipX, tipY);
        ctx.quadraticCurveTo((tipX + lx) / 2, ly - 14, lx, ly);
        ctx.quadraticCurveTo((tipX + lx) / 2, ly - 2, tipX, tipY);
        ctx.fill();
      }
      ctx.fillStyle = "#8a5a2a";
      ctx.beginPath(); ctx.arc(tipX, tipY + 2, 3, 0, Math.PI * 2); ctx.fill();
    } else { // round leafy
      ctx.fillStyle = C.shade(trunk, -0.05);
      ctx.fillRect(x - 5, y - h * 0.45, 10, h * 0.45);
      const leaf = p.color || "#5aa83f";
      ctx.fillStyle = C.shade(leaf, -0.12);
      D.circle(ctx, x - h * 0.22, y - h * 0.55, h * 0.3); ctx.fill();
      D.circle(ctx, x + h * 0.22, y - h * 0.58, h * 0.32); ctx.fill();
      ctx.fillStyle = leaf;
      D.circle(ctx, x, y - h * 0.78, h * 0.36); ctx.fill();
      D.circle(ctx, x - h * 0.18, y - h * 0.6, h * 0.26); ctx.fill();
      ctx.fillStyle = C.shade(leaf, 0.18);
      D.circle(ctx, x + h * 0.08, y - h * 0.86, h * 0.16); ctx.fill();
    }
  };

  REG.slopTree = function (ctx, p) {
    // a drippy, gross tree for goop themes
    const x = p.x, y = p.y, h = p.h || 90;
    ctx.fillStyle = "#5b4a2a"; ctx.fillRect(x - 5, y - h * 0.5, 10, h * 0.5);
    const goo = p.color || "#86c232";
    ctx.fillStyle = goo;
    D.circle(ctx, x, y - h * 0.7, h * 0.34); ctx.fill();
    D.circle(ctx, x - h * 0.22, y - h * 0.55, h * 0.24); ctx.fill();
    D.circle(ctx, x + h * 0.24, y - h * 0.58, h * 0.26); ctx.fill();
    // drips
    ctx.fillStyle = C.shade(goo, -0.18);
    for (let i = 0; i < 4; i++) {
      const dx = x - h * 0.3 + i * h * 0.2;
      const dl = 6 + ((i * 37) % 12);
      ctx.beginPath(); ctx.moveTo(dx, y - h * 0.4); ctx.lineTo(dx - 2, y - h * 0.4 + dl);
      ctx.lineTo(dx + 2, y - h * 0.4 + dl); ctx.fill();
      D.circle(ctx, dx, y - h * 0.4 + dl, 2.4); ctx.fill();
    }
  };

  /* --------------------------- bushes / flora --------------------------- */
  REG.bush = function (ctx, p) {
    const x = p.x, y = p.y, w = p.w || 36;
    const col = p.color || "#5aa83f";
    ctx.fillStyle = C.shade(col, -0.1);
    D.ellipse(ctx, x, y - w * 0.18, w * 0.5, w * 0.32); ctx.fill();
    ctx.fillStyle = col;
    D.circle(ctx, x - w * 0.22, y - w * 0.2, w * 0.26); ctx.fill();
    D.circle(ctx, x + w * 0.22, y - w * 0.22, w * 0.28); ctx.fill();
    D.circle(ctx, x, y - w * 0.34, w * 0.3); ctx.fill();
    ctx.fillStyle = C.shade(col, 0.18);
    D.circle(ctx, x - w * 0.1, y - w * 0.4, w * 0.12); ctx.fill();
  };

  REG.flower = function (ctx, p) {
    const x = p.x, y = p.y, c = p.color || "#ff7fb0";
    ctx.strokeStyle = "#3f7d3a"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 12); ctx.stroke();
    ctx.fillStyle = c;
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      D.circle(ctx, x + Math.cos(a) * 4, y - 12 + Math.sin(a) * 4, 3); ctx.fill();
    }
    ctx.fillStyle = "#ffce4a"; D.circle(ctx, x, y - 12, 2.4); ctx.fill();
  };

  REG.grass = function (ctx, p) {
    const x = p.x, y = p.y, c = p.color || "#4f8a2e";
    ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.lineCap = "round";
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(x + i * 3, y);
      ctx.quadraticCurveTo(x + i * 3 + i, y - 8, x + i * 4, y - 11); ctx.stroke();
    }
  };

  REG.mushroom = function (ctx, p) {
    const x = p.x, y = p.y, h = p.h || 60, c = p.color || "#e84d5b";
    ctx.fillStyle = "#f3ead4";
    ctx.fillRect(x - 6, y - h * 0.6, 12, h * 0.6);
    ctx.fillStyle = c;
    D.ellipse(ctx, x, y - h * 0.6, h * 0.5, h * 0.34); ctx.fill();
    ctx.fillStyle = "#fff7e6";
    for (let i = 0; i < 5; i++) { D.circle(ctx, x - h * 0.3 + i * h * 0.15, y - h * 0.62 - ((i % 2) * 4), 3); ctx.fill(); }
  };

  REG.rock = function (ctx, p) {
    const x = p.x, y = p.y, w = p.w || 30, c = p.color || "#8a8f99";
    ctx.fillStyle = C.shade(c, -0.15);
    ctx.beginPath();
    ctx.moveTo(x - w / 2, y);
    ctx.lineTo(x - w * 0.3, y - w * 0.5);
    ctx.lineTo(x + w * 0.1, y - w * 0.6);
    ctx.lineTo(x + w * 0.45, y - w * 0.35);
    ctx.lineTo(x + w / 2, y);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(x - w * 0.3, y - w * 0.5);
    ctx.lineTo(x + w * 0.1, y - w * 0.6);
    ctx.lineTo(x + w * 0.0, y - w * 0.25);
    ctx.closePath(); ctx.fill();
  };

  /* --------------------------- buildings --------------------------- */
  REG.house = function (ctx, p) {
    const x = p.x, y = p.y, w = p.w || 120, h = p.h || 110;
    const body = p.color || "#f0d9a0";
    const roof = p.roof || "#b5503a";
    // body
    ctx.fillStyle = body;
    ctx.fillRect(x - w / 2, y - h, w, h);
    ctx.fillStyle = C.shade(body, -0.12);
    ctx.fillRect(x - w / 2, y - h, w * 0.12, h);
    // roof
    ctx.fillStyle = roof;
    ctx.beginPath();
    ctx.moveTo(x - w / 2 - 8, y - h);
    ctx.lineTo(x, y - h - h * 0.4);
    ctx.lineTo(x + w / 2 + 8, y - h);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.shade(roof, -0.18);
    ctx.beginPath();
    ctx.moveTo(x, y - h - h * 0.4); ctx.lineTo(x + w / 2 + 8, y - h); ctx.lineTo(x + w * 0.2, y - h); ctx.closePath(); ctx.fill();
    // windows
    ctx.fillStyle = "#bfe6ff"; ctx.strokeStyle = "#2b2118"; ctx.lineWidth = 2;
    const winY = y - h + h * 0.2;
    [[-w * 0.28], [w * 0.28]].forEach(([wx]) => {
      D.roundRect(ctx, x + wx - 12, winY, 24, 22, 3); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + wx, winY); ctx.lineTo(x + wx, winY + 22);
      ctx.moveTo(x + wx - 12, winY + 11); ctx.lineTo(x + wx + 12, winY + 11); ctx.stroke();
    });
    // door (also drawn separately as exit if needed)
    if (p.door !== false) {
      ctx.fillStyle = p.doorColor || "#6b4226";
      D.roundRect(ctx, x - 16, y - h * 0.45, 32, h * 0.45, { tl: 14, tr: 14, br: 0, bl: 0 }); ctx.fill();
      ctx.fillStyle = "#ffce4a"; D.circle(ctx, x + 9, y - h * 0.22, 2); ctx.fill();
    }
    // sign on building
    if (p.label) {
      ctx.fillStyle = "#fff7e6"; ctx.strokeStyle = "#2b2118"; ctx.lineWidth = 2;
      const lw = ctx.measureText ? 0 : 0;
      D.roundRect(ctx, x - w * 0.32, y - h - 6, w * 0.64, 20, 6); ctx.fill(); ctx.stroke();
      D.text(ctx, p.label, x, y - h + 8, { size: 12, align: "center", baseline: "middle", fill: "#2b2118" });
    }
  };

  REG.shop = function (ctx, p) {
    // store with awning
    const x = p.x, y = p.y, w = p.w || 140, h = p.h || 100;
    ctx.fillStyle = p.color || "#e7d3b0"; ctx.fillRect(x - w / 2, y - h, w, h);
    // awning stripes
    const aw = w + 10, ay = y - h * 0.62;
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 ? "#e84d5b" : "#fff7e6";
      ctx.beginPath();
      const x0 = x - aw / 2 + i * (aw / 8);
      ctx.moveTo(x0, ay); ctx.lineTo(x0 + aw / 8, ay);
      ctx.lineTo(x0 + aw / 8 - 4, ay + 16); ctx.lineTo(x0 - 4, ay + 16); ctx.fill();
    }
    ctx.fillStyle = "#5a3a1f"; ctx.fillRect(x - aw / 2, ay - 4, aw, 5);
    // big window
    ctx.fillStyle = "#bfe6ff"; ctx.strokeStyle = "#2b2118"; ctx.lineWidth = 2;
    D.roundRect(ctx, x - w * 0.34, ay + 22, w * 0.42, h * 0.4, 4); ctx.fill(); ctx.stroke();
    // door
    ctx.fillStyle = p.doorColor || "#6b4226";
    D.roundRect(ctx, x + w * 0.12, y - h * 0.5, 34, h * 0.5, { tl: 8, tr: 8, br: 0, bl: 0 }); ctx.fill();
    if (p.label) D.text(ctx, p.label, x, y - h + 18, { size: 14, align: "center", fill: "#5a241c", outline: "#fff", outlineW: 3 });
  };

  REG.door = function (ctx, p, env) {
    // a free-standing door / entrance used as an island exit marker
    const x = p.x, y = p.y, w = p.w || 40, h = p.h || 64;
    ctx.fillStyle = p.frame || "#5a3a1f";
    D.roundRect(ctx, x - w / 2 - 4, y - h - 4, w + 8, h + 4, { tl: 22, tr: 22, br: 0, bl: 0 }); ctx.fill();
    ctx.fillStyle = p.color || "#8a5a2a";
    D.roundRect(ctx, x - w / 2, y - h, w, h, { tl: 18, tr: 18, br: 0, bl: 0 }); ctx.fill();
    ctx.fillStyle = "#ffce4a"; D.circle(ctx, x + w * 0.28, y - h * 0.45, 2.5); ctx.fill();
    if (p.glow) {
      const t = (env.t || 0);
      ctx.save(); ctx.globalAlpha = 0.4 + Math.sin(t * 3) * 0.2;
      ctx.fillStyle = p.glow;
      D.roundRect(ctx, x - w / 2, y - h, w, h, { tl: 18, tr: 18, br: 0, bl: 0 }); ctx.fill();
      ctx.restore();
    }
  };

  /* --------------------------- signs / posts --------------------------- */
  REG.sign = function (ctx, p) {
    const x = p.x, y = p.y;
    ctx.fillStyle = "#6b4226"; ctx.fillRect(x - 2.5, y - 30, 5, 30);
    ctx.fillStyle = p.color || "#caa472"; ctx.strokeStyle = "#3a2414"; ctx.lineWidth = 2.5;
    D.roundRect(ctx, x - 26, y - 52, 52, 24, 5); ctx.fill(); ctx.stroke();
    if (p.label) D.text(ctx, p.label, x, y - 36, { size: 11, align: "center", baseline: "middle", fill: "#3a2414" });
  };

  REG.lamp = function (ctx, p, env) {
    const x = p.x, y = p.y, h = p.h || 70;
    ctx.strokeStyle = "#3a3f4a"; ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - h); ctx.stroke();
    const on = p.on !== false;
    ctx.fillStyle = on ? "#ffe9a8" : "#9aa0aa";
    D.circle(ctx, x, y - h - 2, 7); ctx.fill();
    ctx.strokeStyle = "#3a3f4a"; ctx.lineWidth = 2; ctx.stroke();
    if (on) {
      const t = env.t || 0;
      ctx.save(); ctx.globalAlpha = 0.18 + Math.sin(t * 4) * 0.04;
      ctx.fillStyle = "#ffe9a8"; D.circle(ctx, x, y - h - 2, 26); ctx.fill();
      ctx.restore();
    }
  };

  REG.crate = function (ctx, p) {
    const x = p.x, y = p.y, s = p.w || 30;
    ctx.fillStyle = p.color || "#b98a4e"; ctx.fillRect(x - s / 2, y - s, s, s);
    ctx.strokeStyle = "#6b4226"; ctx.lineWidth = 3;
    ctx.strokeRect(x - s / 2, y - s, s, s);
    ctx.beginPath(); ctx.moveTo(x - s / 2, y - s); ctx.lineTo(x + s / 2, y);
    ctx.moveTo(x + s / 2, y - s); ctx.lineTo(x - s / 2, y); ctx.stroke();
  };

  REG.barrel = function (ctx, p) {
    const x = p.x, y = p.y, w = p.w || 26, h = p.h || 36;
    ctx.fillStyle = p.color || "#8a5a2a";
    D.roundRect(ctx, x - w / 2, y - h, w, h, 6); ctx.fill();
    ctx.strokeStyle = "#3a2414"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x - w / 2, y - h * 0.7); ctx.lineTo(x + w / 2, y - h * 0.7);
    ctx.moveTo(x - w / 2, y - h * 0.3); ctx.lineTo(x + w / 2, y - h * 0.3); ctx.stroke();
  };

  REG.fence = function (ctx, p) {
    const x = p.x, y = p.y, w = p.w || 60;
    ctx.strokeStyle = p.color || "#caa472"; ctx.lineWidth = 4; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x - w / 2, y - 6); ctx.lineTo(x + w / 2, y - 6);
    ctx.moveTo(x - w / 2, y - 18); ctx.lineTo(x + w / 2, y - 18);
    for (let px = x - w / 2; px <= x + w / 2; px += 16) { ctx.moveTo(px, y); ctx.lineTo(px, y - 26); }
    ctx.stroke();
  };

  REG.banner = function (ctx, p) {
    const x = p.x, y = p.y, w = p.w || 120;
    ctx.fillStyle = p.color || "#7c5cbf";
    ctx.beginPath();
    ctx.moveTo(x - w / 2, y); ctx.lineTo(x + w / 2, y);
    ctx.lineTo(x + w / 2, y + 22); ctx.lineTo(x, y + 14); ctx.lineTo(x - w / 2, y + 22);
    ctx.closePath(); ctx.fill();
    if (p.label) D.text(ctx, p.label, x, y + 14, { size: 13, align: "center", baseline: "middle", fill: "#fff7e6", outline: C.shade(p.color || "#7c5cbf", -0.3), outlineW: 3 });
  };

  /* --------------------------- industrial (sewer) --------------------------- */
  REG.pipe = function (ctx, p, env) {
    const x = p.x, y = p.y, w = p.w || 40, h = p.h || 50;
    ctx.fillStyle = p.color || "#5a6470";
    ctx.fillRect(x - w / 2, y - h, w, h);
    ctx.fillStyle = C.shade(p.color || "#5a6470", -0.2);
    ctx.fillRect(x - w / 2, y - h, w * 0.2, h);
    ctx.fillStyle = "#3a3f4a";
    ctx.fillRect(x - w / 2 - 4, y - h, w + 8, 8);
    // drip
    if (p.drip) {
      const t = (env.t || 0) + (p.x % 7) * 0.3;
      const dy = (t * 60) % (h + 20);
      ctx.fillStyle = "#86c232";
      D.circle(ctx, x, y - h + 8 + dy, 2.5); ctx.fill();
    }
  };

  REG.gooPool = function (ctx, p, env) {
    const x = p.x, y = p.y, w = p.w || 80;
    const t = env.t || 0;
    ctx.fillStyle = p.color || "#86c232";
    ctx.beginPath();
    ctx.moveTo(x - w / 2, y);
    for (let i = 0; i <= 10; i++) {
      const px = x - w / 2 + (w * i / 10);
      const py = y - 4 - Math.sin(t * 2 + i) * 2;
      ctx.lineTo(px, py);
    }
    ctx.lineTo(x + w / 2, y + 10); ctx.lineTo(x - w / 2, y + 10); ctx.closePath(); ctx.fill();
    // bubbles
    ctx.fillStyle = C.shade(p.color || "#86c232", 0.25);
    for (let i = 0; i < 3; i++) {
      const bx = x - w * 0.3 + ((t * 10 + i * 30) % w);
      const by = y - 6 - ((t * 20 + i * 40) % 14);
      D.circle(ctx, bx, by, 2 + (i % 2)); ctx.fill();
    }
  };

  /* --------------------------- nature water --------------------------- */
  // water is a region prop {type:'water', x, y, w, h}, x = left edge, y = surface
  REG.water = function (ctx, p, env) {
    const t = env.t || 0;
    const x = p.x, y = p.y, w = p.w, h = p.h || 200;
    const c1 = p.color || "#4aa3d9", c2 = p.color2 || "#2f6fa3";
    const g = D.linearGradient(ctx, 0, y, 0, y + h, [[0, C.rgba(c1, 0.85)], [1, C.rgba(c2, 0.95)]]);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x, y + 6);
    for (let i = 0; i <= 40; i++) {
      const px = x + (w * i / 40);
      const py = y + Math.sin(t * 2 + i * 0.5) * 3;
      ctx.lineTo(px, py);
    }
    ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill();
    // shimmer
    ctx.strokeStyle = C.rgba("#ffffff", 0.25); ctx.lineWidth = 1.5;
    for (let i = 0; i < 6; i++) {
      const sx = x + ((t * 18 + i * w / 6) % w);
      ctx.beginPath(); ctx.moveTo(sx, y + 8 + i * 3); ctx.lineTo(sx + 14, y + 8 + i * 3); ctx.stroke();
    }
  };

  REG.cloud = function (ctx, p) {
    const x = p.x, y = p.y, s = p.w || 60;
    ctx.fillStyle = p.color || "rgba(255,255,255,0.9)";
    D.circle(ctx, x, y, s * 0.32); ctx.fill();
    D.circle(ctx, x - s * 0.3, y + s * 0.06, s * 0.24); ctx.fill();
    D.circle(ctx, x + s * 0.32, y + s * 0.04, s * 0.26); ctx.fill();
    D.ellipse(ctx, x, y + s * 0.16, s * 0.5, s * 0.2); ctx.fill();
  };

  REG.cactus = function (ctx, p) {
    const x = p.x, y = p.y, h = p.h || 60, c = p.color || "#4f8a3e";
    ctx.fillStyle = c; ctx.strokeStyle = C.shade(c, -0.2); ctx.lineWidth = 2;
    D.roundRect(ctx, x - 6, y - h, 12, h, 6); ctx.fill();
    D.roundRect(ctx, x - 18, y - h * 0.6, 8, h * 0.3, 4); ctx.fill();
    D.roundRect(ctx, x - 18, y - h * 0.6, 8, 6, 4); ctx.fill();
    ctx.fillRect(x - 16, y - h * 0.6, 4, h * 0.3);
    D.roundRect(ctx, x + 10, y - h * 0.5, 8, h * 0.25, 4); ctx.fill();
    ctx.fillRect(x + 12, y - h * 0.5, 4, h * 0.25);
  };

  // generic flag/checkpoint
  REG.flag = function (ctx, p, env) {
    const x = p.x, y = p.y, h = p.h || 50, t = env.t || 0;
    ctx.strokeStyle = "#5a5f6a"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - h); ctx.stroke();
    ctx.fillStyle = p.color || "#e84d5b";
    ctx.beginPath();
    ctx.moveTo(x, y - h);
    ctx.lineTo(x + 24 + Math.sin(t * 4) * 2, y - h + 6);
    ctx.lineTo(x, y - h + 14); ctx.closePath(); ctx.fill();
  };

  // pedestal where the island medallion appears
  REG.pedestal = function (ctx, p, env) {
    const x = p.x, y = p.y, t = env.t || 0;
    ctx.fillStyle = "#cfd6df"; D.roundRect(ctx, x - 22, y - 14, 44, 14, 3); ctx.fill();
    ctx.fillStyle = "#aeb6c0"; ctx.fillRect(x - 14, y - 34, 28, 22);
    ctx.fillStyle = "#cfd6df"; D.roundRect(ctx, x - 20, y - 40, 40, 8, 3); ctx.fill();
    // floating medallion
    const my = y - 60 + Math.sin(t * 2) * 4;
    ctx.save(); ctx.globalAlpha = 0.5 + Math.sin(t * 3) * 0.2;
    ctx.fillStyle = "#ffe9a8"; D.circle(ctx, x, my, 22); ctx.fill(); ctx.restore();
    SLOP.Sprites.medallion(ctx, x, my, 14, p.color || "#ffce4a");
  };

  // a reusable medallion icon
  Sprites.medallion = function (ctx, x, y, r, color) {
    ctx.save();
    ctx.fillStyle = color || "#ffce4a"; ctx.strokeStyle = "#b8860b"; ctx.lineWidth = r * 0.18;
    D.circle(ctx, x, y, r); ctx.fill(); ctx.stroke();
    ctx.fillStyle = C.shade(color || "#ffce4a", 0.25);
    D.circle(ctx, x, y, r * 0.62); ctx.fill();
    ctx.fillStyle = "#b8860b";
    D.star(ctx, x, y, 5, r * 0.5, r * 0.22); ctx.fill();
    ctx.restore();
  };

  SLOP.Sprites = Sprites;
  console.log("[SLOP] sprites loaded");
})(window.SLOP);
