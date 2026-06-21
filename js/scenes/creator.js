/* ============================================================
   Sloptropica — scenes/creator.js
   Character creator. Customize avatar + name, then start.
   ============================================================ */
(function (SLOP) {
  "use strict";
  const D = SLOP.Draw, C = SLOP.color, UI = SLOP.UI, Input = SLOP.Input, P = SLOP.palettes, A = SLOP.Avatar;

  function idxOf(palette, val) { const i = palette.indexOf(val); return i < 0 ? 0 : i; }

  function CreatorScene(opts) { this.opts = opts || {}; }
  CreatorScene.prototype.music = "title";

  CreatorScene.prototype.enter = function (game) {
    this.game = game; this.W = game.W; this.H = game.H;
    this.t = 0;
    this.edit = !!this.opts.edit;
    if (this.edit) {
      this.model = SLOP.util.clone(SLOP.State.avatar);
      this.name = SLOP.State.data.name || "";
    } else {
      this.model = A.randomize(SLOP.rand);
      this.name = "";
    }
    this.cursorOn = true; this.cursorT = 0;
    SLOP.Audio.playMusic("title");

    // keyboard capture for the name field
    const self = this;
    this._keyHandler = function (e) {
      if (e.key === "Backspace") { self.name = self.name.slice(0, -1); SLOP.Audio.play("blip"); e.preventDefault(); return; }
      if (e.key === "Enter") { if (self.name.trim()) self.start(); return; }
      if (e.key.length === 1 && self.name.length < 12 && /[\w !'\-]/.test(e.key)) { self.name += e.key; SLOP.Audio.play("talk"); }
    };
    window.addEventListener("keydown", this._keyHandler);
  };
  CreatorScene.prototype.exit = function () { if (this._keyHandler) window.removeEventListener("keydown", this._keyHandler); };

  CreatorScene.prototype.update = function (dt) {
    this.t += dt; this.cursorT += dt;
    if (this.cursorT > 0.5) { this.cursorT = 0; this.cursorOn = !this.cursorOn; }
  };

  /* cyclers */
  CreatorScene.prototype.cycleColor = function (key, palette, dir) {
    const i = (idxOf(palette, this.model[key]) + dir + palette.length) % palette.length;
    this.model[key] = palette[i];
  };
  CreatorScene.prototype.cycleNum = function (key, count, dir, min) {
    min = min || 0;
    const span = count - min;
    this.model[key] = min + (((this.model[key] - min) + dir + span) % span);
  };

  CreatorScene.prototype.draw = function (ctx) {
    const W = this.W, H = this.H;
    UI.frameBegin();
    // bg
    ctx.fillStyle = D.linearGradient(ctx, 0, 0, 0, H, [[0, "#7c5cbf"], [1, "#bda8e6"]]);
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 30; i++) { const x = (i * 137 + this.t * 10) % W, y = (i * 89) % H; ctx.fillStyle = C.rgba("#fff", 0.15); D.star(ctx, x, y, 4, 3, 1); ctx.fill(); }

    D.text(ctx, this.edit ? "Change Your Look" : "Create Your Slop", W / 2, 50, { size: 34, align: "center", baseline: "middle", fill: "#fff7e6", outline: "#3a2a5a", outlineW: 6 });

    // ---- preview panel (left) ----
    const pp = { x: 40, y: 90, w: 320, h: 380 };
    D.panel(ctx, pp.x, pp.y, pp.w, pp.h, { fill: "#fff7e6", r: 20, lw: 5 });
    // pedestal
    ctx.fillStyle = "#e6d8b8"; D.ellipse(ctx, pp.x + pp.w / 2, pp.y + 300, 90, 22); ctx.fill();
    A.draw(ctx, this.model, pp.x + pp.w / 2, pp.y + 300, { scale: 3.2, facing: 1, state: "idle", t: this.t });
    // name field
    const nf = { x: pp.x + 40, y: pp.y + 320, w: pp.w - 80, h: 40 };
    ctx.fillStyle = "#fff"; D.roundRect(ctx, nf.x, nf.y, nf.w, nf.h, 10); ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = "#7c5cbf"; ctx.stroke();
    const shown = this.name + (this.cursorOn ? "|" : "");
    D.text(ctx, shown || "name your slop", nf.x + 14, nf.y + nf.h / 2, { size: 18, baseline: "middle", fill: this.name ? "#2b2118" : "#b0a0c0" });

    // ---- options panel (right) ----
    const ox = 400, oy = 100, ow = W - ox - 40;
    let y = oy;
    const rowH = 38;
    this.row(ctx, ox, y, ow, "Skin", () => this.cycleColor("skin", P.skin, -1), () => this.cycleColor("skin", P.skin, 1), { swatch: this.model.skin }); y += rowH;
    this.row(ctx, ox, y, ow, "Hairstyle", () => this.cycleNum("hairStyle", A.HAIR_STYLES, -1), () => this.cycleNum("hairStyle", A.HAIR_STYLES, 1), { text: "#" + this.model.hairStyle }); y += rowH;
    this.row(ctx, ox, y, ow, "Hair Color", () => this.cycleColor("hair", P.hair, -1), () => this.cycleColor("hair", P.hair, 1), { swatch: this.model.hair }); y += rowH;
    this.row(ctx, ox, y, ow, "Face", () => this.cycleNum("face", A.FACE_STYLES, -1), () => this.cycleNum("face", A.FACE_STYLES, 1), { text: faceName(this.model.face) }); y += rowH;
    this.row(ctx, ox, y, ow, "Shirt", () => this.cycleNum("shirtStyle", A.SHIRT_STYLES, -1), () => this.cycleNum("shirtStyle", A.SHIRT_STYLES, 1), { text: shirtName(this.model.shirtStyle) }); y += rowH;
    this.row(ctx, ox, y, ow, "Shirt Color", () => this.cycleColor("shirt", P.shirt, -1), () => this.cycleColor("shirt", P.shirt, 1), { swatch: this.model.shirt }); y += rowH;
    this.row(ctx, ox, y, ow, "Pants Color", () => this.cycleColor("pants", P.pants, -1), () => this.cycleColor("pants", P.pants, 1), { swatch: this.model.pants }); y += rowH;
    this.row(ctx, ox, y, ow, "Hat", () => this.cycleNum("hat", A.HAT_STYLES, -1), () => this.cycleNum("hat", A.HAT_STYLES, 1), { text: hatName(this.model.hat) }); y += rowH;
    this.row(ctx, ox, y, ow, "Hat Color", () => this.cycleColor("hatColor", P.shirt, -1), () => this.cycleColor("hatColor", P.shirt, 1), { swatch: this.model.hatColor, dim: this.model.hat === 0 }); y += rowH + 8;

    // randomize + start
    UI.button(ctx, { x: ox, y: y, w: ow / 2 - 8, h: 46 }, { label: "Randomize", color: "#ffce4a", onClick: () => { this.model = A.randomize(SLOP.rand); SLOP.Audio.play("pop"); } });
    UI.button(ctx, { x: ox + ow / 2 + 8, y: y, w: ow / 2 - 8, h: 46 }, { label: this.edit ? "Save Look ✓" : "Start! ▸", color: "#7ec850", textColor: "#2b2118", disabled: !this.name.trim(), onClick: () => this.start() });

    // back
    UI.button(ctx, { x: 40, y: H - 50, w: 120, h: 38 }, { label: "◂ Back", color: "#fff7e6", onClick: () => this.leave() });
    D.text(ctx, this.edit ? "Tweak your slop, then save" : "Give it a name, then hit Start", W - 40, H - 30, { size: 14, align: "right", fill: C.rgba("#fff", 0.85) });
  };

  CreatorScene.prototype.row = function (ctx, x, y, w, label, onPrev, onNext, val) {
    D.text(ctx, label, x, y + 16, { size: 16, fill: "#fff7e6", outline: C.rgba("#3a2a5a", 0.6), outlineW: 3 });
    const bw = 34, vx = x + w - 150;
    UI.button(ctx, { x: vx, y: y, w: bw, h: 30 }, { label: "◀", size: 16, r: 8, onClick: onPrev });
    // value display
    const vw = 78;
    ctx.fillStyle = "#fff7e6"; D.roundRect(ctx, vx + bw + 4, y, vw, 30, 8); ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = "#2b2118"; ctx.stroke();
    if (val.swatch) {
      ctx.save(); if (val.dim) ctx.globalAlpha = 0.3;
      ctx.fillStyle = val.swatch; D.roundRect(ctx, vx + bw + 12, y + 6, vw - 16, 18, 6); ctx.fill();
      ctx.lineWidth = 1.5; ctx.strokeStyle = "#2b2118"; ctx.stroke(); ctx.restore();
    } else {
      D.text(ctx, val.text, vx + bw + 4 + vw / 2, y + 15, { size: 13, align: "center", baseline: "middle", fill: "#2b2118" });
    }
    UI.button(ctx, { x: vx + bw + 4 + vw + 4, y: y, w: bw, h: 30 }, { label: "▶", size: 16, r: 8, onClick: onNext });
  };

  CreatorScene.prototype.start = function () {
    if (!this.name.trim()) return;
    if (this.edit) {
      SLOP.State.setName(this.name.trim());
      SLOP.State.setAvatar(this.model);
      SLOP.Audio.play("success");
      this.leave();
    } else {
      SLOP.State.newGame(this.name.trim(), this.model);
      SLOP.Audio.play("success");
      this.game.setScene(new SLOP.WorldScene("home", "intro"));
    }
  };

  CreatorScene.prototype.leave = function () {
    const r = this.opts.returnTo;
    if (this.edit && r) {
      if (r === "map") this.game.setScene(new SLOP.MapScene());
      else this.game.setScene(new SLOP.WorldScene(r, "default"));
    } else {
      this.game.setScene(new SLOP.TitleScene());
    }
  };

  function faceName(i) { return ["Normal", "Happy", "Surprised", "Sad", "Grumpy", "Cool"][i] || "Face " + i; }
  function shirtName(i) { return ["Plain", "Stripes", "Hoodie", "Jacket", "Tank"][i] || "Shirt " + i; }
  function hatName(i) { return ["None", "Cap", "Beanie", "Crown", "Party"][i] || "Hat " + i; }

  SLOP.CreatorScene = CreatorScene;
  console.log("[SLOP] creator scene loaded");
})(window.SLOP);
