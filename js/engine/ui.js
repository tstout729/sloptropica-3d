/* ============================================================
   Sloptropica — ui.js
   Canvas UI: HUD, dialogue box, inventory, quest log, pause menu,
   toasts, item icons, interaction prompts, on-screen touch pad.
   Immediate-mode buttons hit-test against SLOP.Input.pointer.
   ============================================================ */
(function (SLOP) {
  "use strict";
  const D = SLOP.Draw, Input = SLOP.Input, C = SLOP.color;

  const UI = {
    _consumedClick: false,
    _hot: null,
  };

  UI.frameBegin = function () { UI._consumedClick = false; UI._hot = null; };
  UI.clickConsumed = function () { return UI._consumedClick; };

  /* ---------------- immediate-mode button ---------------- */
  // rect {x,y,w,h}; opts {label, icon, color, textColor, size, r, disabled}
  UI.button = function (ctx, rect, opts) {
    opts = opts || {};
    const p = Input.pointer;
    const hover = !opts.disabled && SLOP.util.pointInRect(p.x, p.y, rect);
    if (hover) UI._hot = rect;
    const pressed = hover && p.down;
    const clicked = !opts.disabled && hover && p.justDown && !UI._consumedClick;
    if (clicked) { UI._consumedClick = true; Input.pointer.justDown = false; SLOP.Audio.play(opts.sfx || "select"); if (opts.onClick) opts.onClick(); }

    const r = opts.r != null ? opts.r : 12;
    const yo = pressed ? 3 : 0;
    // shadow
    if (!opts.flat) {
      ctx.fillStyle = C.rgba("#2b2118", opts.disabled ? 0.2 : 0.9);
      D.roundRect(ctx, rect.x, rect.y + 4, rect.w, rect.h, r); ctx.fill();
    }
    // face
    const base = opts.color || "#fff7e6";
    const top = hover ? C.shade(base, 0.12) : base;
    ctx.fillStyle = D.linearGradient(ctx, 0, rect.y + yo, 0, rect.y + rect.h + yo, [[0, C.shade(top, 0.2)], [1, top]]);
    D.roundRect(ctx, rect.x, rect.y + yo, rect.w, rect.h, r); ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = "#2b2118"; ctx.stroke();
    if (opts.disabled) { ctx.fillStyle = C.rgba("#888", 0.35); D.roundRect(ctx, rect.x, rect.y + yo, rect.w, rect.h, r); ctx.fill(); }

    let tx = rect.x + rect.w / 2;
    if (opts.icon) {
      const iconSize = opts.iconSize || rect.h * 0.5;
      const ix = opts.label ? rect.x + 16 + iconSize / 2 : rect.x + rect.w / 2;
      UI.drawIcon(ctx, opts.icon, ix, rect.y + rect.h / 2 + yo, iconSize, opts.iconColor);
      if (opts.label) tx = ix + iconSize / 2 + 8 + ctx.measureText(opts.label).width / 2;
    }
    if (opts.label) {
      D.text(ctx, opts.label, opts.icon ? tx : rect.x + rect.w / 2, rect.y + rect.h / 2 + yo, {
        size: opts.size || 17, align: "center", baseline: "middle",
        fill: opts.textColor || "#2b2118",
      });
    }
    return clicked;
  };

  /* ---------------- item / HUD icons (procedural) ---------------- */
  UI.drawIcon = function (ctx, name, x, y, s, color) {
    ctx.save();
    ctx.translate(x, y);
    const u = s / 2; // half-size
    ctx.lineWidth = Math.max(1.5, s * 0.08);
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    const col = color || "#444";
    switch (name) {
      case "map":
        ctx.fillStyle = "#e9dcae"; ctx.strokeStyle = "#7a5a2a";
        D.roundRect(ctx, -u, -u * 0.8, s, s * 0.8, 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#b5503a"; ctx.setLineDash([2, 2]);
        ctx.beginPath(); ctx.moveTo(-u * 0.6, u * 0.3); ctx.lineTo(0, -u * 0.2); ctx.lineTo(u * 0.6, u * 0.2); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "#e84d5b"; D.star(ctx, u * 0.6, u * 0.2, 5, u * 0.25, u * 0.1); ctx.fill();
        break;
      case "bag": case "inventory":
        ctx.fillStyle = "#b5793a"; ctx.strokeStyle = "#5a3a1f";
        D.roundRect(ctx, -u * 0.8, -u * 0.4, s * 0.8, s * 0.8, 4); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, -u * 0.4, u * 0.5, Math.PI, 0); ctx.stroke();
        ctx.fillStyle = "#ffce4a"; D.circle(ctx, 0, u * 0.1, u * 0.18); ctx.fill();
        break;
      case "key":
        ctx.strokeStyle = col; ctx.fillStyle = col;
        D.circle(ctx, -u * 0.4, -u * 0.4, u * 0.35); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-u * 0.18, -u * 0.18); ctx.lineTo(u * 0.6, u * 0.6); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(u * 0.4, u * 0.4); ctx.lineTo(u * 0.62, u * 0.18); ctx.stroke();
        break;
      case "gem":
        ctx.fillStyle = col; ctx.strokeStyle = C.shade(col, -0.3);
        ctx.beginPath();
        ctx.moveTo(0, -u * 0.8); ctx.lineTo(u * 0.7, -u * 0.1); ctx.lineTo(0, u * 0.8); ctx.lineTo(-u * 0.7, -u * 0.1);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = C.rgba("#fff", 0.6); ctx.beginPath(); ctx.moveTo(-u * 0.3, -u * 0.1); ctx.lineTo(0, -u * 0.5); ctx.stroke();
        break;
      case "scroll":
        ctx.fillStyle = "#f3ead4"; ctx.strokeStyle = "#a07a3a";
        D.roundRect(ctx, -u * 0.7, -u * 0.7, s * 0.7, s * 0.9, 3); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#a07a3a"; ctx.lineWidth = 1.4;
        for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-u * 0.4, -u * 0.3 + i * u * 0.3); ctx.lineTo(u * 0.3, -u * 0.3 + i * u * 0.3); ctx.stroke(); }
        break;
      case "food": case "sandwich":
        ctx.fillStyle = "#e0a85a"; ctx.strokeStyle = "#8a5a2a";
        ctx.beginPath(); ctx.moveTo(-u * 0.7, u * 0.4); ctx.lineTo(u * 0.7, u * 0.4); ctx.lineTo(0, -u * 0.6); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#7ec850"; ctx.fillRect(-u * 0.6, u * 0.1, s * 0.6, 3);
        ctx.fillStyle = "#e84d5b"; ctx.fillRect(-u * 0.5, u * 0.25, s * 0.5, 3);
        break;
      case "potion": case "bottle":
        ctx.fillStyle = col; ctx.strokeStyle = "#2b2118";
        D.roundRect(ctx, -u * 0.35, -u * 0.2, s * 0.35, s * 0.7, 4); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#7a5a2a"; ctx.fillRect(-u * 0.18, -u * 0.6, u * 0.36, u * 0.45);
        break;
      case "fish":
        ctx.fillStyle = col; ctx.strokeStyle = C.shade(col, -0.3);
        D.ellipse(ctx, 0, 0, u * 0.6, u * 0.4); ctx.fill();
        ctx.beginPath(); ctx.moveTo(u * 0.5, 0); ctx.lineTo(u * 0.8, -u * 0.3); ctx.lineTo(u * 0.8, u * 0.3); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#2b2118"; D.circle(ctx, -u * 0.3, -u * 0.08, u * 0.08); ctx.fill();
        break;
      case "shell":
        ctx.fillStyle = col; ctx.strokeStyle = C.shade(col, -0.3);
        ctx.beginPath(); ctx.arc(0, u * 0.3, u * 0.7, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); for (let i = -2; i <= 2; i++) { ctx.moveTo(0, u * 0.3); ctx.lineTo(i * u * 0.3, -u * 0.4); } ctx.stroke();
        break;
      case "gear":
        ctx.fillStyle = col;
        for (let i = 0; i < 8; i++) { ctx.save(); ctx.rotate(i / 8 * Math.PI * 2); ctx.fillRect(-u * 0.12, -u * 0.8, u * 0.24, u * 0.3); ctx.restore(); }
        D.circle(ctx, 0, 0, u * 0.55); ctx.fill();
        ctx.fillStyle = "#fff7e6"; D.circle(ctx, 0, 0, u * 0.22); ctx.fill();
        break;
      case "coin":
        ctx.fillStyle = "#ffce4a"; ctx.strokeStyle = "#b8860b";
        D.circle(ctx, 0, 0, u * 0.7); ctx.fill(); ctx.stroke();
        D.text(ctx, "$", 0, 1, { size: s * 0.5, align: "center", baseline: "middle", fill: "#b8860b" });
        break;
      case "star":
        ctx.fillStyle = col === "#444" ? "#ffce4a" : col; ctx.strokeStyle = C.shade("#ffce4a", -0.3);
        D.star(ctx, 0, 0, 5, u * 0.8, u * 0.35); ctx.fill(); ctx.stroke();
        break;
      case "medallion":
        SLOP.Sprites.medallion(ctx, 0, 0, u * 0.85, color || "#ffce4a");
        break;
      case "mushroom":
        ctx.fillStyle = "#f3ead4"; ctx.fillRect(-u * 0.2, 0, u * 0.4, u * 0.6);
        ctx.fillStyle = col === "#444" ? "#e84d5b" : col; D.ellipse(ctx, 0, 0, u * 0.7, u * 0.45); ctx.fill();
        ctx.fillStyle = "#fff"; D.circle(ctx, -u * 0.2, -u * 0.05, u * 0.1); ctx.fill(); D.circle(ctx, u * 0.25, 0, u * 0.08); ctx.fill();
        break;
      case "bone":
        ctx.fillStyle = "#f3ead4"; ctx.strokeStyle = "#bbae8a";
        ctx.lineWidth = u * 0.5;
        ctx.beginPath(); ctx.moveTo(-u * 0.4, -u * 0.4); ctx.lineTo(u * 0.4, u * 0.4); ctx.stroke();
        D.circle(ctx, -u * 0.5, -u * 0.5, u * 0.22); ctx.fill(); D.circle(ctx, -u * 0.3, -u * 0.3, u * 0.22); ctx.fill();
        D.circle(ctx, u * 0.5, u * 0.5, u * 0.22); ctx.fill(); D.circle(ctx, u * 0.3, u * 0.3, u * 0.22); ctx.fill();
        break;
      case "battery":
        ctx.fillStyle = "#3a3f4a"; ctx.strokeStyle = "#2b2118";
        D.roundRect(ctx, -u * 0.6, -u * 0.4, s * 0.6, s * 0.8, 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#7ec850"; ctx.fillRect(-u * 0.45, u * 0.0, s * 0.45, u * 0.3);
        ctx.fillStyle = "#3a3f4a"; ctx.fillRect(-u * 0.15, -u * 0.55, u * 0.3, u * 0.18);
        break;
      case "card": case "keycard":
        ctx.fillStyle = col === "#444" ? "#4a90d9" : col; ctx.strokeStyle = "#2b2118";
        D.roundRect(ctx, -u * 0.7, -u * 0.45, s * 0.7, s * 0.55, 3); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#ffce4a"; D.roundRect(ctx, -u * 0.5, -u * 0.25, u * 0.35, u * 0.3, 2); ctx.fill();
        break;
      case "leaf":
        ctx.fillStyle = col === "#444" ? "#5aa83f" : col; ctx.strokeStyle = C.shade("#5aa83f", -0.3);
        ctx.beginPath(); ctx.ellipse(0, 0, u * 0.4, u * 0.7, Math.PI / 4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-u * 0.3, u * 0.3); ctx.lineTo(u * 0.3, -u * 0.3); ctx.stroke();
        break;
      case "torch":
        ctx.strokeStyle = "#7a4a1f"; ctx.lineWidth = u * 0.3;
        ctx.beginPath(); ctx.moveTo(0, u * 0.7); ctx.lineTo(0, -u * 0.1); ctx.stroke();
        ctx.fillStyle = "#ff8a3c"; D.circle(ctx, 0, -u * 0.3, u * 0.3); ctx.fill();
        ctx.fillStyle = "#ffce4a"; D.circle(ctx, 0, -u * 0.35, u * 0.16); ctx.fill();
        break;
      case "crown":
        ctx.fillStyle = "#ffce4a"; ctx.strokeStyle = "#b8860b";
        ctx.beginPath();
        ctx.moveTo(-u * 0.7, u * 0.4); ctx.lineTo(-u * 0.7, -u * 0.3); ctx.lineTo(-u * 0.3, u * 0.0);
        ctx.lineTo(0, -u * 0.5); ctx.lineTo(u * 0.3, u * 0.0); ctx.lineTo(u * 0.7, -u * 0.3);
        ctx.lineTo(u * 0.7, u * 0.4); ctx.closePath(); ctx.fill(); ctx.stroke();
        break;
      case "magnet":
        ctx.strokeStyle = "#e84d5b"; ctx.lineWidth = u * 0.4;
        ctx.beginPath(); ctx.arc(0, -u * 0.1, u * 0.5, Math.PI, 0); ctx.stroke();
        ctx.strokeStyle = "#cfd6df";
        ctx.beginPath(); ctx.moveTo(-u * 0.5, -u * 0.1); ctx.lineTo(-u * 0.5, u * 0.5); ctx.moveTo(u * 0.5, -u * 0.1); ctx.lineTo(u * 0.5, u * 0.5); ctx.stroke();
        break;
      default: // fallback "?" gem
        ctx.fillStyle = "#9aa0aa"; D.circle(ctx, 0, 0, u * 0.7); ctx.fill();
        D.text(ctx, "?", 0, 1, { size: s * 0.6, align: "center", baseline: "middle", fill: "#fff" });
    }
    ctx.restore();
  };

  /* ---------------- interaction prompt bubble ---------------- */
  UI.interactPrompt = function (ctx, x, y, label, t) {
    const bob = Math.sin((t || 0) * 4) * 3;
    ctx.save();
    ctx.translate(x, y - 14 + bob);
    const txt = label || (Input.touch ? "Tap" : "E");
    ctx.font = '700 14px "Trebuchet MS", system-ui, sans-serif';
    const w = Math.max(34, ctx.measureText(txt).width + 22);
    ctx.fillStyle = "#2b2118";
    D.roundRect(ctx, -w / 2, -16, w, 24, 10); ctx.fill();
    ctx.fillStyle = "#ffce4a";
    D.roundRect(ctx, -w / 2, -18, w, 24, 10); ctx.fill();
    D.text(ctx, txt, 0, -3, { size: 14, align: "center", baseline: "middle", fill: "#2b2118" });
    // little arrow
    ctx.fillStyle = "#ffce4a"; ctx.beginPath(); ctx.moveTo(-5, 5); ctx.lineTo(5, 5); ctx.lineTo(0, 12); ctx.fill();
    ctx.restore();
  };

  /* ===================================================================
     DialogueBox — drives a Dialogue.Runner with typewriter + choices
     =================================================================== */
  function DialogueBox(runner, scene) {
    this.runner = runner;
    this.scene = scene;
    this.shown = 0;       // chars revealed
    this.speed = 48;      // chars/sec
    this.done = false;
    this.node = runner.advance();
    this.fullText = runner.resolveText(this.node);
    if (this.node && this.node.kind !== "line") this.fullText = "";
  }
  DialogueBox.prototype.skipOrAdvance = function () {
    if (!this.node) { this.finish(); return; }
    if (this.node.kind === "choices") return; // handled by buttons
    if (this.shown < this.fullText.length) { this.shown = this.fullText.length; return; }
    // next node
    this.node = this.runner.advance();
    this.shown = 0;
    this.fullText = this.node ? this.runner.resolveText(this.node) : "";
    if (!this.node) this.finish();
  };
  DialogueBox.prototype.choose = function (i) {
    SLOP.Audio.play("blip");
    this.node = this.runner.choose(i);
    this.shown = 0;
    this.fullText = this.node ? this.runner.resolveText(this.node) : "";
    if (!this.node) this.finish();
  };
  DialogueBox.prototype.finish = function () { this.done = true; };
  DialogueBox.prototype.update = function (dt) {
    if (this.done) return;
    if (this.node && this.node.kind === "line") {
      if (this.shown < this.fullText.length) {
        const prev = Math.floor(this.shown);
        this.shown = Math.min(this.fullText.length, this.shown + this.speed * dt);
        if (Math.floor(this.shown) > prev && Math.floor(this.shown) % 2 === 0) {
          const ch = this.fullText[Math.floor(this.shown) - 1];
          if (ch && ch !== " ") SLOP.Audio.play("talk");
        }
      }
    }
    // advance input
    if (Input.consume("interact") || Input.consume("jump") || Input.consume("confirm")) {
      if (!this.node || this.node.kind !== "choices") this.skipOrAdvance();
    }
    // click anywhere (outside choices buttons) advances
    if (Input.pointer.justDown && !UI._consumedClick && (!this.node || this.node.kind !== "choices")) {
      Input.pointer.justDown = false;
      this.skipOrAdvance();
    }
  };
  DialogueBox.prototype.draw = function (ctx) {
    const W = ctx.canvas.width, H = ctx.canvas.height;
    const node = this.node;
    if (!node) return;
    const boxH = 150, pad = 24;
    const bx = pad, by = H - boxH - pad, bw = W - pad * 2, bh = boxH;
    // dim
    ctx.fillStyle = C.rgba("#000", 0.25); ctx.fillRect(0, 0, W, H);
    // box
    ctx.fillStyle = C.rgba("#2b2118", 0.95);
    D.roundRect(ctx, bx + 4, by + 6, bw, bh, 18); ctx.fill();
    D.panel(ctx, bx, by, bw, bh, { fill: "#fff7e6", r: 18, lw: 4 });

    const isPlayer = node.by === "me";
    const model = isPlayer ? SLOP.State.avatar : (this.runner.npc.avatar || SLOP.State.avatar);
    const speakerName = isPlayer ? SLOP.State.data.name : (this.runner.npc.name || "???");

    // portrait
    const px = bx + 64, py = by + 60;
    ctx.save();
    D.circle(ctx, px, py, 44); ctx.fillStyle = isPlayer ? "#bde0ff" : "#ffe2b0"; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = "#2b2118"; ctx.stroke();
    ctx.save(); D.circle(ctx, px, py, 42); ctx.clip();
    SLOP.Avatar.drawPortrait(ctx, model, px, py + 18, 92);
    ctx.restore();
    ctx.restore();

    // name tag
    ctx.font = '800 16px "Trebuchet MS", system-ui, sans-serif';
    const nameW = ctx.measureText(speakerName).width + 24;
    ctx.fillStyle = isPlayer ? "#4a90d9" : "#7ec850";
    D.roundRect(ctx, bx + 116, by - 14, nameW, 30, 10); ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = "#2b2118"; ctx.stroke();
    D.text(ctx, speakerName, bx + 116 + nameW / 2, by + 1, { size: 16, align: "center", baseline: "middle", fill: "#fff" });

    // text / choices
    const tx = bx + 124, tyTop = by + 34, tw = bw - 150;
    ctx.font = '600 18px "Trebuchet MS", system-ui, sans-serif';
    if (node.kind === "choices") {
      D.text(ctx, "Choose:", tx, tyTop + 6, { size: 16, fill: "#7a6a52" });
      const startY = tyTop + 24;
      for (let i = 0; i < node.choices.length; i++) {
        const c = node.choices[i];
        const label = typeof c.label === "function" ? c.label(this.runner.api) : c.label;
        const rect = { x: tx, y: startY + i * 30, w: Math.min(tw, 520), h: 26 };
        UI.button(ctx, rect, { label, size: 15, color: "#ffe9b8", r: 9, flat: false, onClick: () => this.choose(i) });
      }
    } else {
      const visible = this.fullText.slice(0, Math.floor(this.shown));
      const lines = SLOP.util.wrapText(ctx, visible, tw);
      for (let i = 0; i < lines.length && i < 4; i++) {
        D.text(ctx, lines[i], tx, tyTop + 18 + i * 26, { size: 18, weight: 600, fill: "#2b2118" });
      }
      // continue indicator
      if (this.shown >= this.fullText.length) {
        const cy = by + bh - 18 + Math.sin(Date.now() / 200) * 2;
        ctx.fillStyle = "#7ec850";
        ctx.beginPath(); ctx.moveTo(bx + bw - 30, cy - 5); ctx.lineTo(bx + bw - 20, cy - 5); ctx.lineTo(bx + bw - 25, cy + 3); ctx.fill();
        D.text(ctx, Input.touch ? "tap" : "▸ space", bx + bw - 40, cy, { size: 12, align: "right", baseline: "middle", fill: "#9a8a6c" });
      }
    }
  };
  UI.DialogueBox = DialogueBox;

  /* ===================================================================
     HUD — top bar (read by world scene). Returns clicked action or null.
     =================================================================== */
  UI.drawHUD = function (ctx, scene) {
    const W = ctx.canvas.width;
    const S = SLOP.State;
    let action = null;
    // island name banner (top-left)
    ctx.font = '800 18px "Trebuchet MS", system-ui, sans-serif';
    const title = scene.island ? scene.island.name : "Sloptropica";
    const tw = ctx.measureText(title).width + 30;
    ctx.fillStyle = C.rgba("#2b2118", 0.8);
    D.roundRect(ctx, 14, 14, tw, 34, 12); ctx.fill();
    D.text(ctx, title, 14 + tw / 2, 31, { size: 18, align: "center", baseline: "middle", fill: "#fff7e6" });

    // right-side buttons
    const bs = 40, gap = 8;
    let x = W - 14 - bs;
    const y = 14;
    const muteIcon = S.isMuted() ? "🔇" : null;
    // pause
    UI.iconBtn(ctx, x, y, bs, "pause", () => { action = "pause"; }); x -= bs + gap;
    UI.iconBtn(ctx, x, y, bs, "bag", () => { action = "inventory"; }); x -= bs + gap;
    UI.iconBtn(ctx, x, y, bs, "map", () => { action = "map"; }); x -= bs + gap;
    UI.iconBtn(ctx, x, y, bs, S.isMuted() ? "muted" : "sound", () => { action = "mute"; }); x -= bs + gap;

    // medallion + coin counters
    const cy = 60;
    ctx.fillStyle = C.rgba("#2b2118", 0.8);
    D.roundRect(ctx, W - 14 - 110, cy, 110, 28, 10); ctx.fill();
    UI.drawIcon(ctx, "medallion", W - 14 - 92, cy + 14, 20);
    D.text(ctx, String(S.medallionCount()), W - 14 - 74, cy + 14, { size: 16, align: "left", baseline: "middle", fill: "#fff7e6" });
    UI.drawIcon(ctx, "coin", W - 14 - 44, cy + 14, 20);
    D.text(ctx, String(S.coins), W - 14 - 28, cy + 14, { size: 16, align: "left", baseline: "middle", fill: "#fff7e6" });

    return action;
  };

  UI.iconBtn = function (ctx, x, y, s, icon, onClick) {
    const rect = { x, y, w: s, h: s };
    const p = Input.pointer;
    const hover = SLOP.util.pointInRect(p.x, p.y, rect);
    const clicked = hover && p.justDown && !UI._consumedClick;
    if (clicked) { UI._consumedClick = true; Input.pointer.justDown = false; SLOP.Audio.play("select"); if (onClick) onClick(); }
    ctx.fillStyle = C.rgba("#2b2118", 0.85);
    D.roundRect(ctx, x, y, s, s, 10); ctx.fill();
    ctx.fillStyle = hover ? "#ffce4a" : "#fff7e6";
    D.roundRect(ctx, x + 2, y + 2, s - 4, s - 4, 8); ctx.fill();
    drawHudGlyph(ctx, icon, x + s / 2, y + s / 2, s * 0.5);
    return clicked;
  };

  function drawHudGlyph(ctx, name, x, y, s) {
    ctx.save(); ctx.translate(x, y);
    const u = s / 2; ctx.fillStyle = "#2b2118"; ctx.strokeStyle = "#2b2118"; ctx.lineWidth = 2.5; ctx.lineCap = "round";
    if (name === "pause") { ctx.fillRect(-u * 0.5, -u * 0.7, u * 0.4, u * 1.4); ctx.fillRect(u * 0.1, -u * 0.7, u * 0.4, u * 1.4); }
    else if (name === "map") { UI.drawIcon(ctx, "map", 0, 0, s, "#2b2118"); }
    else if (name === "bag") { UI.drawIcon(ctx, "bag", 0, 0, s); }
    else if (name === "sound") {
      ctx.beginPath(); ctx.moveTo(-u * 0.6, -u * 0.3); ctx.lineTo(-u * 0.2, -u * 0.3); ctx.lineTo(u * 0.2, -u * 0.7); ctx.lineTo(u * 0.2, u * 0.7); ctx.lineTo(-u * 0.2, u * 0.3); ctx.lineTo(-u * 0.6, u * 0.3); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.arc(u * 0.3, 0, u * 0.4, -0.6, 0.6); ctx.stroke();
    }
    else if (name === "muted") {
      ctx.beginPath(); ctx.moveTo(-u * 0.6, -u * 0.3); ctx.lineTo(-u * 0.2, -u * 0.3); ctx.lineTo(u * 0.2, -u * 0.7); ctx.lineTo(u * 0.2, u * 0.7); ctx.lineTo(-u * 0.2, u * 0.3); ctx.lineTo(-u * 0.6, u * 0.3); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#e84d5b"; ctx.beginPath(); ctx.moveTo(u * 0.1, -u * 0.4); ctx.lineTo(u * 0.7, u * 0.4); ctx.moveTo(u * 0.7, -u * 0.4); ctx.lineTo(u * 0.1, u * 0.4); ctx.stroke();
    }
    ctx.restore();
  }

  /* ---------------- toast ---------------- */
  function Toast(msg, color) { this.msg = msg; this.color = color || "#7ec850"; this.t = 0; this.life = 2.6; }
  Toast.prototype.update = function (dt) { this.t += dt; return this.t < this.life; };
  Toast.prototype.draw = function (ctx, y) {
    const W = ctx.canvas.width;
    const a = this.t < 0.3 ? this.t / 0.3 : this.t > this.life - 0.5 ? (this.life - this.t) / 0.5 : 1;
    ctx.save(); ctx.globalAlpha = Math.max(0, a);
    ctx.font = '700 16px "Trebuchet MS", system-ui, sans-serif';
    const w = ctx.measureText(this.msg).width + 40;
    const x = W / 2 - w / 2;
    ctx.fillStyle = "#2b2118"; D.roundRect(ctx, x, y, w, 36, 12); ctx.fill();
    ctx.fillStyle = this.color; D.roundRect(ctx, x, y, 8, 36, { tl: 12, bl: 12, tr: 0, br: 0 }); ctx.fill();
    D.text(ctx, this.msg, x + 22, y + 18, { size: 16, baseline: "middle", fill: "#fff7e6" });
    ctx.restore();
  };
  UI.Toast = Toast;

  /* ---------------- panel chrome helper ---------------- */
  function panelFrame(ctx, w, h, title) {
    const W = ctx.canvas.width, H = ctx.canvas.height;
    ctx.fillStyle = C.rgba("#000", 0.5); ctx.fillRect(0, 0, W, H);
    const x = (W - w) / 2, y = (H - h) / 2;
    ctx.fillStyle = C.rgba("#2b2118", 0.9); D.roundRect(ctx, x + 6, y + 8, w, h, 20); ctx.fill();
    D.panel(ctx, x, y, w, h, { fill: "#fff7e6", r: 20, lw: 5 });
    // title ribbon
    ctx.fillStyle = "#7ec850"; D.roundRect(ctx, x + w / 2 - 110, y - 18, 220, 40, 14); ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = "#2b2118"; ctx.stroke();
    D.text(ctx, title, x + w / 2, y + 4, { size: 22, align: "center", baseline: "middle", fill: "#fff", outline: "#3a5a1e", outlineW: 3 });
    return { x, y };
  }

  function closeButton(ctx, px, py, w, onClose) {
    const r = { x: px + w - 42, y: py + 12, w: 30, h: 30 };
    UI.button(ctx, r, { label: "✕", color: "#e84d5b", textColor: "#fff", r: 10, size: 18, onClick: onClose });
  }

  /* ---------------- inventory ---------------- */
  UI.drawInventory = function (ctx, scene) {
    const S = SLOP.State;
    const w = 720, h = 440;
    const { x, y } = panelFrame(ctx, w, h, "Backpack");
    closeButton(ctx, x, y, w, () => scene.closePanel());

    const items = S.inventory;
    const cols = 5, cellW = 110, cellH = 110, gx = x + 28, gy = y + 56;
    if (scene._invSel == null) scene._invSel = 0;

    if (items.length === 0) {
      D.text(ctx, "Nothing in here yet.", x + w / 2, y + 150, { size: 20, align: "center", fill: "#9a8a6c" });
      D.text(ctx, "Wander around and chat with the slops. Stuff piles up fast.", x + w / 2, y + 180, { size: 15, align: "center", fill: "#bcae90" });
    }
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const cx = gx + (i % cols) * cellW, cy = gy + Math.floor(i / cols) * cellH;
      const rect = { x: cx, y: cy, w: cellW - 12, h: cellH - 12 };
      const sel = scene._invSel === i;
      UI.button(ctx, rect, { color: sel ? "#ffe9b8" : "#f3ead4", r: 12, onClick: () => { scene._invSel = i; SLOP.Audio.play("blip"); } });
      UI.drawIcon(ctx, it.icon, rect.x + rect.w / 2, rect.y + 36, 46, it.color);
      D.text(ctx, it.name, rect.x + rect.w / 2, rect.y + rect.h - 14, { size: 12, align: "center", baseline: "middle", fill: "#2b2118" });
    }
    // detail strip
    const sel = items[scene._invSel];
    if (sel) {
      const dy = y + h - 84;
      ctx.fillStyle = C.rgba("#2b2118", 0.06); D.roundRect(ctx, x + 24, dy, w - 48, 64, 12); ctx.fill();
      UI.drawIcon(ctx, sel.icon, x + 56, dy + 32, 40, sel.color);
      D.text(ctx, sel.name, x + 90, dy + 22, { size: 18, fill: "#2b2118" });
      ctx.font = '500 14px "Trebuchet MS", system-ui, sans-serif';
      const lines = SLOP.util.wrapText(ctx, sel.desc || "No idea what this does.", w - 180);
      D.text(ctx, lines[0] || "", x + 90, dy + 44, { size: 14, weight: 500, fill: "#6a5a42" });
    }
  };

  /* ---------------- quest log ---------------- */
  UI.drawQuestLog = function (ctx, scene) {
    const S = SLOP.State;
    const w = 640, h = 440;
    const { x, y } = panelFrame(ctx, w, h, "Quest Log");
    closeButton(ctx, x, y, w, () => scene.closePanel());

    const island = scene.island;
    let yy = y + 64;
    if (island && island.quest) {
      const q = island.quest;
      D.text(ctx, island.name + ": " + q.name, x + 36, yy, { size: 20, fill: "#2b2118" });
      yy += 14;
      const step = S.questStep(island.id);
      const done = S.questDone(island.id);
      const steps = q.steps || [];
      for (let i = 0; i < steps.length; i++) {
        yy += 30;
        const reached = i < step || done;
        const current = i === step && !done;
        // checkbox
        ctx.strokeStyle = "#2b2118"; ctx.lineWidth = 2; ctx.fillStyle = reached ? "#7ec850" : "#fff";
        D.roundRect(ctx, x + 40, yy - 14, 18, 18, 4); ctx.fill(); ctx.stroke();
        if (reached) { ctx.strokeStyle = "#fff"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + 44, yy - 5); ctx.lineTo(x + 48, yy - 1); ctx.lineTo(x + 54, yy - 11); ctx.stroke(); }
        const txt = typeof steps[i] === "string" ? steps[i] : steps[i].text;
        D.text(ctx, txt, x + 68, yy, { size: 16, weight: current ? 800 : 500, fill: reached ? "#9a8a6c" : (current ? "#2b2118" : "#6a5a42") });
        if (current) { ctx.fillStyle = "#e84d5b"; D.circle(ctx, x + 30, yy - 5, 4); ctx.fill(); }
      }
      yy += 36;
      if (done) D.text(ctx, "★ Island done. Medallion is yours.", x + 40, yy, { size: 16, fill: "#4f8a2e" });
    } else {
      D.text(ctx, "Nothing to do on this island right now.", x + 36, yy + 20, { size: 18, fill: "#9a8a6c" });
    }

    // medallions earned
    const my = y + h - 70;
    D.text(ctx, "Medallions: " + S.medallionCount(), x + 36, my, { size: 16, fill: "#2b2118" });
    const meds = S.data.medallions;
    for (let i = 0; i < meds.length; i++) {
      SLOP.Sprites.medallion(ctx, x + 180 + i * 38, my - 4, 15, (SLOP.Islands.get(meds[i]) || {}).medalColor || "#ffce4a");
    }
  };

  /* ---------------- pause menu ---------------- */
  UI.drawPause = function (ctx, scene) {
    const S = SLOP.State;
    const w = 380, h = 380;
    const { x, y } = panelFrame(ctx, w, h, "Paused");
    const bw = w - 80, bx = x + 40;
    let by = y + 70;
    const gap = 56;
    UI.button(ctx, { x: bx, y: by, w: bw, h: 44 }, { label: "Resume", color: "#7ec850", onClick: () => scene.closePanel() }); by += gap;
    UI.button(ctx, { x: bx, y: by, w: bw, h: 44 }, { label: S.isMuted() ? "Sound: Off" : "Sound: On", icon: S.isMuted() ? "muted" : "sound", onClick: () => S.setMuted(!S.isMuted()) }); by += gap;
    UI.button(ctx, { x: bx, y: by, w: bw, h: 44 }, { label: "Quest Log", onClick: () => { scene.ui = "quest"; } }); by += gap;
    UI.button(ctx, { x: bx, y: by, w: bw, h: 44 }, { label: "Travel Map", icon: "map", onClick: () => { scene.closePanel(); scene.exitToMap(); } }); by += gap;
    UI.button(ctx, { x: bx, y: by, w: bw, h: 44 }, { label: "Save & Title", color: "#ffce4a", onClick: () => { S.save(); scene.toTitle(); } });
  };

  /* ---------------- touch controls (drawn + registered) ---------------- */
  UI.drawTouchControls = function (ctx) {
    if (!Input.touch) { Input.touchControls = null; return; }
    const W = ctx.canvas.width, H = ctx.canvas.height;
    const s = 64, pad = 18;
    const left = { x: pad, y: H - s - pad, w: s, h: s };
    const right = { x: pad * 2 + s, y: H - s - pad, w: s, h: s };
    const jump = { x: W - pad - s, y: H - s - pad, w: s, h: s };
    const interact = { x: W - pad * 2 - s * 2, y: H - s - pad, w: s, h: s };
    Input.touchControls = { left, right, jump, interact };
    function pad3(r, glyph) {
      ctx.save(); ctx.globalAlpha = 0.6;
      ctx.fillStyle = "#2b2118"; D.circle(ctx, r.x + r.w / 2, r.y + r.h / 2, r.w / 2); ctx.fill();
      ctx.fillStyle = "#fff7e6"; D.circle(ctx, r.x + r.w / 2, r.y + r.h / 2, r.w / 2 - 4); ctx.fill();
      ctx.restore();
      D.text(ctx, glyph, r.x + r.w / 2, r.y + r.h / 2, { size: 26, align: "center", baseline: "middle", fill: "#2b2118" });
    }
    pad3(left, "◀"); pad3(right, "▶"); pad3(jump, "▲"); pad3(interact, "✦");
  };

  SLOP.UI = UI;
  console.log("[SLOP] ui loaded");
})(window.SLOP);
