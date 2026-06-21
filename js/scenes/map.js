/* ============================================================
   Sloptropica — scenes/map.js
   The blimp travel map: pick an island to visit.
   ============================================================ */
(function (SLOP) {
  "use strict";
  const D = SLOP.Draw, C = SLOP.color, UI = SLOP.UI, Input = SLOP.Input, M = SLOP.M;

  function MapScene() {}
  MapScene.prototype.music = "map";

  MapScene.prototype.enter = function (game) {
    this.game = game; this.W = game.W; this.H = game.H;
    this.t = 0;
    this.islands = SLOP.Islands.list();
    SLOP.Audio.playMusic("map");
    // blimp starts at last island
    const last = SLOP.State.data.lastIsland || (this.islands[0] && this.islands[0].id);
    const li = this.islands.find(i => i.id === last) || this.islands[0];
    this.blimp = { x: li.mapPos.x, y: li.mapPos.y - 46, tx: li.mapPos.x, ty: li.mapPos.y - 46 };
    this.travel = null;
    this.hover = null;
    this.waves = [];
    const rng = SLOP.makeRNG(777);
    for (let i = 0; i < 26; i++) this.waves.push({ x: rng.range(0, this.W), y: rng.range(120, this.H - 30), p: rng.range(0, 6) });
    this.clouds = [];
    for (let i = 0; i < 5; i++) this.clouds.push({ x: rng.range(0, this.W), y: rng.range(20, 90), s: rng.range(60, 120), spd: rng.range(6, 14) });
  };

  MapScene.prototype.unlocked = function (island) {
    if (!island.requires || !island.requires.length) return true;
    return island.requires.every(r => SLOP.State.hasMedallion(r));
  };

  MapScene.prototype.update = function (dt) {
    this.t += dt;
    for (const cl of this.clouds) { cl.x += cl.spd * dt; if (cl.x > this.W + 130) cl.x = -130; }
    // blimp ease toward target
    this.blimp.x = M.lerp(this.blimp.x, this.blimp.tx, 0.08);
    this.blimp.y = M.lerp(this.blimp.y, this.blimp.ty, 0.08);
    if (this.travel) {
      this.travel.t -= dt;
      if (Math.abs(this.blimp.x - this.blimp.tx) < 6 && this.travel.t <= 0) {
        const id = this.travel.id; this.travel = null;
        this.game.setScene(new SLOP.WorldScene(id, "fromMap"));
      }
    }
  };

  MapScene.prototype.go = function (island) {
    if (this.travel) return;
    if (!this.unlocked(island)) {
      const need = island.requires.map(r => (SLOP.Islands.get(r) || {}).name || r).join(", ");
      SLOP.Audio.play("error");
      this._toast = { msg: "Locked. Earn this first: " + need, t: 2.4 };
      return;
    }
    SLOP.Audio.play("portal");
    this.blimp.tx = island.mapPos.x; this.blimp.ty = island.mapPos.y - 46;
    this.travel = { id: island.id, t: 0.9 };
  };

  MapScene.prototype.draw = function (ctx) {
    const W = this.W, H = this.H;
    UI.frameBegin();
    // ocean
    ctx.fillStyle = D.linearGradient(ctx, 0, 0, 0, H, [[0, "#bfeaff"], [0.28, "#7cc6ee"], [1, "#2f7fb5"]]);
    ctx.fillRect(0, 0, W, H);
    // title banner
    D.text(ctx, "Sloptropica Map", W / 2, 40, { size: 30, align: "center", baseline: "middle", fill: "#fff7e6", outline: "#1b4a6b", outlineW: 6 });

    // clouds
    for (const cl of this.clouds) SLOP.Sprites.draw(ctx, { type: "cloud", x: cl.x, y: cl.y, w: cl.s }, {});
    // waves
    ctx.strokeStyle = C.rgba("#fff", 0.4); ctx.lineWidth = 2;
    for (const w of this.waves) { const yy = w.y; ctx.beginPath(); ctx.arc(w.x + Math.sin(this.t + w.p) * 4, yy, 6, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }

    // travel routes (dotted) between consecutive islands
    ctx.strokeStyle = C.rgba("#fff", 0.5); ctx.lineWidth = 3; ctx.setLineDash([6, 8]);
    for (let i = 0; i < this.islands.length - 1; i++) {
      const a = this.islands[i].mapPos, b = this.islands[i + 1].mapPos;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    ctx.setLineDash([]);

    // island nodes
    this.hover = null;
    for (const isl of this.islands) {
      const node = this.drawNode(ctx, isl);
      if (node.hover) this.hover = isl;
    }

    // blimp with player
    this.drawBlimp(ctx);

    // hover info
    if (this.hover) {
      const isl = this.hover;
      const locked = !this.unlocked(isl);
      const lines = [isl.name, locked ? "🔒 Locked" : (SLOP.State.hasMedallion(isl.id) ? "★ Done" : (SLOP.State.hasVisited(isl.id) ? "Still working on it" : "Never been"))];
      const bx = M.clamp(Input.pointer.x + 14, 0, W - 200), by = M.clamp(Input.pointer.y - 10, 60, H - 80);
      ctx.fillStyle = C.rgba("#2b2118", 0.92); D.roundRect(ctx, bx, by, 200, 56, 10); ctx.fill();
      D.text(ctx, lines[0], bx + 12, by + 22, { size: 16, fill: "#fff7e6" });
      D.text(ctx, lines[1] + (isl.subtitle ? "" : ""), bx + 12, by + 42, { size: 13, fill: locked ? "#e8a0a0" : "#bdf08a" });
    }

    // buttons
    UI.button(ctx, { x: 20, y: H - 52, w: 150, h: 40 }, { label: "◂ Title", color: "#fff7e6", onClick: () => { SLOP.State.save(); this.game.setScene(new SLOP.TitleScene()); } });
    // medallion tally
    ctx.fillStyle = C.rgba("#2b2118", 0.8); D.roundRect(ctx, W / 2 - 90, H - 50, 180, 34, 10); ctx.fill();
    UI.drawIcon(ctx, "medallion", W / 2 - 66, H - 33, 22);
    D.text(ctx, SLOP.State.medallionCount() + " / " + this.islands.length + " medallions", W / 2 - 48, H - 33, { size: 15, baseline: "middle", fill: "#fff7e6" });

    D.text(ctx, "Pick an island and the blimp flies you over", W / 2, 66, { size: 14, align: "center", fill: C.rgba("#1b4a6b", 0.9) });

    if (this._toast) {
      this._toast.t -= 1 / 60;
      if (this._toast.t > 0) { ctx.fillStyle = C.rgba("#e84d5b", 0.95); const tw = ctx.measureText(this._toast.msg).width; D.roundRect(ctx, W / 2 - 160, 86, 320, 34, 10); ctx.fill(); D.text(ctx, this._toast.msg, W / 2, 103, { size: 14, align: "center", baseline: "middle", fill: "#fff" }); }
      else this._toast = null;
    }

    // Champion: gold border + ribbon once every medallion is collected
    if (SLOP.State.getFlag("beat_game")) {
      ctx.save();
      ctx.lineWidth = 8; ctx.strokeStyle = C.rgba("#ffce4a", 0.9 + Math.sin(this.t * 3) * 0.1);
      D.roundRect(ctx, 6, 6, W - 12, H - 12, 10); ctx.stroke();
      ctx.lineWidth = 2; ctx.strokeStyle = "#b8860b"; D.roundRect(ctx, 6, 6, W - 12, H - 12, 10); ctx.stroke();
      ctx.restore();
      ctx.font = '800 14px "Trebuchet MS", system-ui, sans-serif';
      const lbl = "★ CHAMPION", lw = ctx.measureText(lbl).width + 24;
      ctx.fillStyle = "#ffce4a"; D.roundRect(ctx, 16, 12, lw, 26, 10); ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = "#b8860b"; ctx.stroke();
      D.text(ctx, lbl, 16 + lw / 2, 25, { size: 14, align: "center", baseline: "middle", fill: "#7a4a00" });
    }
  };

  MapScene.prototype.drawNode = function (ctx, isl) {
    const p = isl.mapPos, r = 34;
    const locked = !this.unlocked(isl);
    const done = SLOP.State.hasMedallion(isl.id);
    const hover = M.dist(Input.pointer.x, Input.pointer.y, p.x, p.y) < r + 8 && !this.travel;
    // click
    if (hover && Input.pointer.justDown && !UI._consumedClick) { UI._consumedClick = true; Input.pointer.justDown = false; this.go(isl); }

    ctx.save();
    if (hover) { ctx.shadowColor = "#fff"; ctx.shadowBlur = 16; }
    // shadow on water
    ctx.fillStyle = C.rgba("#1b4a6b", 0.3); D.ellipse(ctx, p.x, p.y + r * 0.5, r * 1.2, r * 0.4); ctx.fill();
    // island land
    const col = isl.mapColor || "#6fae3e";
    ctx.fillStyle = "#e6cf9a"; D.ellipse(ctx, p.x, p.y + r * 0.4, r * 1.15, r * 0.5); ctx.fill(); // beach
    ctx.fillStyle = locked ? "#9aa0aa" : col;
    ctx.beginPath(); ctx.ellipse(p.x, p.y, r, r * 0.7, 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = locked ? "#828892" : C.shade(col, 0.12);
    D.ellipse(ctx, p.x, p.y, r * 0.85, r * 0.45); ctx.fill();
    ctx.restore();

    // a little landmark
    if (!locked) SLOP.Sprites.draw(ctx, { type: isl.mapIcon || "tree", x: p.x, y: p.y - 2, h: 40, variant: isl.mapVariant || 0, color: isl.mapColor }, { t: this.t });
    else { ctx.fillStyle = "#2b2118"; UI.drawIcon(ctx, "key", p.x, p.y - 6, 26, "#5a5f6a"); }

    // medallion ring if done
    if (done) { SLOP.Sprites.medallion(ctx, p.x + r * 0.7, p.y - r * 0.5, 12, isl.medalColor); }

    // name
    const nameY = p.y + r * 0.7 + 14;
    ctx.font = '700 14px "Trebuchet MS", system-ui, sans-serif';
    const nw = ctx.measureText(isl.name).width + 16;
    ctx.fillStyle = C.rgba("#2b2118", hover ? 0.95 : 0.7);
    D.roundRect(ctx, p.x - nw / 2, nameY - 12, nw, 20, 8); ctx.fill();
    D.text(ctx, isl.name, p.x, nameY - 1, { size: 13, align: "center", baseline: "middle", fill: locked ? "#bbb" : "#fff7e6" });

    return { hover };
  };

  MapScene.prototype.drawBlimp = function (ctx) {
    const b = this.blimp, by = b.y + Math.sin(this.t * 1.6) * 4;
    ctx.save();
    // balloon
    ctx.fillStyle = "#e84d5b"; D.ellipse(ctx, b.x, by, 30, 22); ctx.fill();
    for (let i = -1; i <= 1; i++) { ctx.fillStyle = i % 2 ? "#fff7e6" : "#c83d4b"; ctx.save(); ctx.globalAlpha = 0.6; D.ellipse(ctx, b.x + i * 14, by, 7, 22); ctx.fill(); ctx.restore(); }
    // basket with player
    ctx.strokeStyle = "#5a3a1f"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(b.x - 12, by + 16); ctx.lineTo(b.x - 8, by + 30); ctx.moveTo(b.x + 12, by + 16); ctx.lineTo(b.x + 8, by + 30); ctx.stroke();
    ctx.fillStyle = "#8a5a2a"; D.roundRect(ctx, b.x - 12, by + 28, 24, 16, 5); ctx.fill();
    SLOP.Avatar.drawPortrait(ctx, SLOP.State.avatar, b.x, by + 24, 30);
    ctx.restore();
  };

  SLOP.MapScene = MapScene;
  console.log("[SLOP] map scene loaded");
})(window.SLOP);
