/* ============================================================
   Sloptropica — renderer.js
   Canvas convenience helpers + a side-scrolling Camera.
   ============================================================ */
(function (SLOP) {
  "use strict";

  const Draw = {
    roundRect(ctx, x, y, w, h, r) {
      if (typeof r === "number") r = { tl: r, tr: r, br: r, bl: r };
      r = r || { tl: 0, tr: 0, br: 0, bl: 0 };
      r.tl = Math.min(r.tl, w / 2, h / 2); r.tr = Math.min(r.tr, w / 2, h / 2);
      r.br = Math.min(r.br, w / 2, h / 2); r.bl = Math.min(r.bl, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + r.tl, y);
      ctx.lineTo(x + w - r.tr, y);
      ctx.arcTo(x + w, y, x + w, y + r.tr, r.tr);
      ctx.lineTo(x + w, y + h - r.br);
      ctx.arcTo(x + w, y + h, x + w - r.br, y + h, r.br);
      ctx.lineTo(x + r.bl, y + h);
      ctx.arcTo(x, y + h, x, y + h - r.bl, r.bl);
      ctx.lineTo(x, y + r.tl);
      ctx.arcTo(x, y, x + r.tl, y, r.tl);
      ctx.closePath();
    },
    // filled + stroked rounded rect "panel"
    panel(ctx, x, y, w, h, opt) {
      opt = opt || {};
      Draw.roundRect(ctx, x, y, w, h, opt.r != null ? opt.r : 14);
      ctx.fillStyle = opt.fill || "#fff7e6";
      ctx.fill();
      if (opt.shadow) { /* caller can do their own */ }
      if (opt.stroke !== false) {
        ctx.lineWidth = opt.lw || 4;
        ctx.strokeStyle = opt.stroke || "#2b2118";
        ctx.stroke();
      }
    },
    circle(ctx, x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.closePath(); },
    ellipse(ctx, x, y, rx, ry) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.closePath(); },

    // crisp pixel-ish text with outline
    text(ctx, str, x, y, opt) {
      opt = opt || {};
      ctx.font = `${opt.weight || 700} ${opt.size || 18}px ${opt.font || '"Trebuchet MS", system-ui, sans-serif'}`;
      ctx.textAlign = opt.align || "left";
      ctx.textBaseline = opt.baseline || "alphabetic";
      if (opt.outline) {
        ctx.lineWidth = opt.outlineW || 4;
        ctx.strokeStyle = opt.outline;
        ctx.lineJoin = "round";
        ctx.strokeText(str, x, y);
      }
      ctx.fillStyle = opt.fill || "#2b2118";
      ctx.fillText(str, x, y);
    },

    linearGradient(ctx, x0, y0, x1, y1, stops) {
      const g = ctx.createLinearGradient(x0, y0, x1, y1);
      stops.forEach(s => g.addColorStop(s[0], s[1]));
      return g;
    },

    star(ctx, cx, cy, spikes, outer, inner) {
      let rot = -Math.PI / 2;
      const step = Math.PI / spikes;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(rot) * outer, cy + Math.sin(rot) * outer);
      for (let i = 0; i < spikes; i++) {
        rot += step; ctx.lineTo(cx + Math.cos(rot) * inner, cy + Math.sin(rot) * inner);
        rot += step; ctx.lineTo(cx + Math.cos(rot) * outer, cy + Math.sin(rot) * outer);
      }
      ctx.closePath();
    },
  };
  SLOP.Draw = Draw;

  /* ---------------- Camera ---------------- */
  function Camera(viewW, viewH) {
    this.x = 0; this.y = 0;
    this.vw = viewW; this.vh = viewH;
    this.worldW = viewW; this.worldH = viewH;
    this.targetX = 0; this.targetY = 0;
    this.shakeT = 0; this.shakeMag = 0;
    this._sx = 0; this._sy = 0;
    this.lerpSpeed = 0.12;
  }
  Camera.prototype.setBounds = function (w, h) { this.worldW = w; this.worldH = h; };
  Camera.prototype.follow = function (tx, ty) {
    this.targetX = tx - this.vw / 2;
    this.targetY = ty - this.vh * 0.58;
  };
  Camera.prototype.snap = function () { this.x = this.clampX(this.targetX); this.y = this.clampY(this.targetY); };
  Camera.prototype.clampX = function (x) { return SLOP.M.clamp(x, 0, Math.max(0, this.worldW - this.vw)); };
  Camera.prototype.clampY = function (y) { return SLOP.M.clamp(y, -200, Math.max(0, this.worldH - this.vh)); };
  Camera.prototype.shake = function (mag, dur) { this.shakeMag = Math.max(this.shakeMag, mag); this.shakeT = Math.max(this.shakeT, dur); };
  Camera.prototype.update = function (dt) {
    // frame-rate independent smoothing: lerpSpeed is tuned for 60Hz, scale by dt
    const k = 1 - Math.pow(1 - this.lerpSpeed, Math.max(0, dt) * 60);
    this.x = SLOP.M.lerp(this.x, this.clampX(this.targetX), k);
    this.y = SLOP.M.lerp(this.y, this.clampY(this.targetY), k);
    if (this.shakeT > 0) {
      this.shakeT -= dt;
      const m = this.shakeMag * (this.shakeT > 0 ? 1 : 0);
      this._sx = (SLOP.rand() * 2 - 1) * m;
      this._sy = (SLOP.rand() * 2 - 1) * m;
      if (this.shakeT <= 0) { this._sx = 0; this._sy = 0; this.shakeMag = 0; }
    } else { this._sx = 0; this._sy = 0; }
  };
  Camera.prototype.apply = function (ctx) {
    ctx.translate(Math.round(-this.x + this._sx), Math.round(-this.y + this._sy));
  };
  SLOP.Camera = Camera;

  console.log("[SLOP] renderer loaded");
})(window.SLOP);
