/* ============================================================
   Sloptropica — minigames.js
   Self-contained modal minigames referenced by islands via key.
   scene.startMinigame(key, opts) creates one; opts.onWin / onLose
   are invoked on completion. Each instance: update(dt), draw(ctx),
   done (bool), result ('win'|'lose').
   ============================================================ */
(function (SLOP) {
  "use strict";
  const D = SLOP.Draw, Input = SLOP.Input, C = SLOP.color, M = SLOP.M, UI = SLOP.UI;

  const Minigames = { _reg: {} };
  Minigames.register = function (key, factory) { Minigames._reg[key] = factory; };
  Minigames.create = function (key, opts, scene) {
    const f = Minigames._reg[key];
    if (!f) { console.warn("no minigame", key); return null; }
    return f(opts || {}, scene);
  };

  /* ---------------- shared modal helpers ---------------- */
  function frame(ctx, title) {
    const W = ctx.canvas.width, H = ctx.canvas.height;
    ctx.fillStyle = C.rgba("#0c0f15", 0.78); ctx.fillRect(0, 0, W, H);
    const x = 60, y = 40, w = W - 120, h = H - 80;
    D.panel(ctx, x, y, w, h, { fill: "#12305a", r: 18, lw: 5, stroke: "#0a1830" });
    ctx.fillStyle = "#ffce4a"; D.roundRect(ctx, W / 2 - 150, y - 16, 300, 38, 12); ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = "#2b2118"; ctx.stroke();
    D.text(ctx, title, W / 2, y + 4, { size: 20, align: "center", baseline: "middle", fill: "#2b2118" });
    return { x, y, w, h };
  }
  function hud(ctx, x, y, w, leftText, rightText) {
    D.text(ctx, leftText, x + 18, y + 32, { size: 18, fill: "#fff7e6" });
    if (rightText) D.text(ctx, rightText, x + w - 18, y + 32, { size: 18, align: "right", fill: "#fff7e6" });
  }
  function resultOverlay(ctx, mg) {
    if (!mg.result) return;
    const W = ctx.canvas.width, H = ctx.canvas.height;
    ctx.fillStyle = C.rgba("#000", 0.5); ctx.fillRect(0, 0, W, H);
    const win = mg.result === "win";
    D.text(ctx, win ? "NICE!" : "So close.", W / 2, H / 2 - 30, { size: 46, align: "center", baseline: "middle", fill: win ? "#7ec850" : "#e84d5b", outline: "#2b2118", outlineW: 6 });
    const r1 = { x: W / 2 - 150, y: H / 2 + 20, w: 140, h: 48 };
    const r2 = { x: W / 2 + 10, y: H / 2 + 20, w: 140, h: 48 };
    if (win) {
      UI.button(ctx, { x: W / 2 - 70, y: H / 2 + 20, w: 140, h: 48 }, { label: "Continue", color: "#7ec850", onClick: () => mg.close(true) });
    } else {
      UI.button(ctx, r1, { label: "Retry", color: "#ffce4a", onClick: () => mg.retry() });
      UI.button(ctx, r2, { label: "Leave", color: "#fff7e6", onClick: () => mg.close(false) });
    }
  }
  function closeBtn(ctx, x, y, w, mg) {
    UI.button(ctx, { x: x + w - 44, y: y + 12, w: 30, h: 30 }, { label: "✕", color: "#e84d5b", textColor: "#fff", r: 10, onClick: () => mg.close(false) });
  }

  function base(opts, scene, title) {
    return {
      opts, scene, title,
      done: false, result: null,
      win() { if (this.result) return; this.result = "win"; SLOP.Audio.play("success"); },
      lose() { if (this.result) return; this.result = "lose"; SLOP.Audio.play("error"); },
      retry() { this.result = null; this.reset && this.reset(); },
      close(success) {
        this.done = true;
        if (success && this.opts.onWin) this.opts.onWin();
        if (!success && this.opts.onLose) this.opts.onLose();
      },
    };
  }

  /* ====================================================================
     MEMORY — repeat the slop sequence (Simon)
     ==================================================================== */
  Minigames.register("memory", function (opts, scene) {
    const mg = base(opts, scene, opts.title || "Slop Memory");
    const len = opts.length || 5;
    const COLORS = ["#e84d5b", "#4a90d9", "#7ec850", "#ffce4a"];
    let seq, phase, showI, showT, inI, lives, flash;
    mg.reset = function () {
      seq = []; for (let i = 0; i < len; i++) seq.push((Math.random() * 4) | 0);
      phase = "show"; showI = 0; showT = 0.6; inI = 0; lives = opts.lives || 3; flash = -1;
    };
    mg.reset();

    function pads(ctx, area) {
      const cx = area.x + area.w / 2, cy = area.y + area.h / 2 + 10, r = Math.min(area.w, area.h) * 0.26;
      const out = [];
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 - Math.PI / 2;
        out.push({ x: cx + Math.cos(a) * r * 1.3, y: cy + Math.sin(a) * r * 1.3, r, i });
      }
      return out;
    }

    mg.update = function (dt) {
      if (mg.result) return;
      if (phase === "show") {
        showT -= dt;
        if (showT <= 0) {
          if (showI < seq.length) { flash = seq[showI]; SLOP.Audio.play("blip"); showI++; showT = 0.55; }
          else { flash = -1; phase = "input"; }
        }
        // turn flash off mid-interval for a visible gap between repeats
        if (showT < 0.25) flash = -1;
      }
      // input clicks are handled against pad geometry in draw()
    };

    // handle clicks during draw (we have pad geometry there)
    mg._clickPad = function (idx) {
      if (phase !== "input" || mg.result) return;
      SLOP.Audio.play("select");
      flash = idx; mg._flashT = 0.18;
      if (seq[inI] === idx) {
        inI++;
        if (inI >= seq.length) { mg.win(); }
      } else {
        lives--; SLOP.Audio.play("error");
        if (lives <= 0) mg.lose();
        else { phase = "show"; showI = 0; showT = 0.6; inI = 0; }
      }
    };

    mg.draw = function (ctx) {
      const area = frame(ctx, mg.title);
      mg._area = area;
      closeBtn(ctx, area.x, area.y, area.w, mg);
      hud(ctx, area.x, area.y, area.w, "Lives: " + "♥".repeat(Math.max(0, lives)),
        phase === "show" ? "Watch…" : "Now you go!");
      D.text(ctx, phase === "show" ? "Watch which pads light up" : "Tap them back in order (" + inI + "/" + seq.length + ")",
        area.x + area.w / 2, area.y + 60, { size: 16, align: "center", fill: "#bcd4ff" });

      if (mg._flashT) { mg._flashT -= 1 / 60; if (mg._flashT <= 0) { mg._flashT = 0; if (phase === "input") flash = -1; } }

      const ps = pads(ctx, area);
      for (const pad of ps) {
        const lit = flash === pad.i;
        ctx.fillStyle = lit ? C.shade(COLORS[pad.i], 0.35) : C.shade(COLORS[pad.i], -0.1);
        D.circle(ctx, pad.x, pad.y, pad.r); ctx.fill();
        ctx.lineWidth = 5; ctx.strokeStyle = lit ? "#fff" : "#0a1830"; ctx.stroke();
        if (lit) { ctx.save(); ctx.globalAlpha = 0.4; ctx.fillStyle = "#fff"; D.circle(ctx, pad.x, pad.y, pad.r); ctx.fill(); ctx.restore(); }
        // click test
        if (phase === "input" && !mg.result && Input.pointer.justDown && !UI._consumedClick &&
          M.dist(Input.pointer.x, Input.pointer.y, pad.x, pad.y) < pad.r) {
          UI._consumedClick = true; Input.pointer.justDown = false; mg._clickPad(pad.i);
        }
      }
      resultOverlay(ctx, mg);
    };
    return mg;
  });

  /* ====================================================================
     CATCH — catch good slop, dodge bad slop
     ==================================================================== */
  Minigames.register("catch", function (opts, scene) {
    const mg = base(opts, scene, opts.title || "Slop Catch");
    const target = opts.target || 8;
    const time = opts.time || 30;
    let basketX, score, timeLeft, drops, spawnT, lives;
    mg.reset = function () { basketX = 0.5; score = 0; timeLeft = time; drops = []; spawnT = 0; lives = opts.lives || 3; };
    mg.reset();

    mg.update = function (dt) {
      if (mg.result) return;
      const area = mg._area; if (!area) return;
      timeLeft -= dt;
      if (timeLeft <= 0) { if (score >= target) mg.win(); else mg.lose(); return; }
      // move basket
      if (Input.held.left) basketX -= dt * 1.1;
      if (Input.held.right) basketX += dt * 1.1;
      if (Input.pointer.down) basketX = M.clamp((Input.pointer.x - area.x) / area.w, 0.05, 0.95);
      basketX = M.clamp(basketX, 0.06, 0.94);
      // spawn
      spawnT -= dt;
      if (spawnT <= 0) {
        spawnT = 0.55 + Math.random() * 0.5;
        const bad = Math.random() < 0.3;
        drops.push({ x: 0.08 + Math.random() * 0.84, y: 0, vy: 0.32 + Math.random() * 0.28, bad, t: Math.random() * 6 });
      }
      // update drops
      const bx = area.x + basketX * area.w, by = area.y + area.h - 50;
      for (let i = drops.length - 1; i >= 0; i--) {
        const dp = drops[i]; dp.y += dp.vy * dt; dp.t += dt;
        const px = area.x + dp.x * area.w, py = area.y + 40 + dp.y * (area.h - 90);
        if (dp.y >= 1) {
          if (Math.abs(px - bx) < 46) {
            if (dp.bad) { lives--; SLOP.Audio.play("hurt"); scene.camera && scene.camera.shake(4, 0.2); if (lives <= 0) mg.lose(); }
            else { score++; SLOP.Audio.play("coin"); }
            mg._pop = { x: px, y: by, bad: dp.bad, t: 0 };
          }
          drops.splice(i, 1);
          if (score >= target) mg.win();
        }
      }
    };

    mg.draw = function (ctx) {
      const area = frame(ctx, mg.title); mg._area = area;
      closeBtn(ctx, area.x, area.y, area.w, mg);
      hud(ctx, area.x, area.y, area.w, "Caught: " + score + "/" + target, "⏱ " + Math.ceil(timeLeft) + "  ♥" + Math.max(0, lives));
      // drops
      for (const dp of drops) {
        const px = area.x + dp.x * area.w, py = area.y + 40 + dp.y * (area.h - 90);
        if (dp.bad) { UI.drawIcon(ctx, "gem", px, py, 30, "#86c232"); }
        else { UI.drawIcon(ctx, Math.floor(dp.t * 3) % 2 ? "food" : "fish", px, py, 30, "#e0a85a"); }
      }
      // basket
      const bx = area.x + basketX * area.w, by = area.y + area.h - 50;
      ctx.fillStyle = "#b5793a"; ctx.strokeStyle = "#5a3a1f"; ctx.lineWidth = 3;
      D.roundRect(ctx, bx - 44, by, 88, 34, { tl: 4, tr: 4, br: 16, bl: 16 }); ctx.fill(); ctx.stroke();
      for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(bx + i * 12, by); ctx.lineTo(bx + i * 12, by + 30); ctx.stroke(); }
      if (mg._pop) { mg._pop.t += 1 / 60; if (mg._pop.t < 0.4) { D.text(ctx, mg._pop.bad ? "-1" : "+1", mg._pop.x, mg._pop.y - mg._pop.t * 40, { size: 20, align: "center", fill: mg._pop.bad ? "#e84d5b" : "#7ec850", outline: "#2b2118", outlineW: 3 }); } }
      D.text(ctx, "Arrow keys or drag to slide the basket. Grab food, dodge the green slop.", area.x + area.w / 2, area.y + area.h - 8, { size: 13, align: "center", fill: "#bcd4ff" });
      resultOverlay(ctx, mg);
    };
    return mg;
  });

  /* ====================================================================
     WHACK — bop the critters popping up from the tubes
     ==================================================================== */
  Minigames.register("whack", function (opts, scene) {
    const mg = base(opts, scene, opts.title || "Bop-a-Slop");
    const target = opts.target || 12;
    const time = opts.time || 25;
    let holes, score, timeLeft, spawnT, misses;
    mg.reset = function () {
      score = 0; timeLeft = time; spawnT = 0; misses = 0;
      holes = [];
      const cols = 4, rows = 2;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) holes.push({ c, r, up: 0, state: "idle", bad: false, t: 0 });
    };
    mg.reset();

    mg.update = function (dt) {
      if (mg.result) return;
      timeLeft -= dt;
      if (timeLeft <= 0) { if (score >= target) mg.win(); else mg.lose(); return; }
      spawnT -= dt;
      if (spawnT <= 0) {
        spawnT = 0.5 + Math.random() * 0.5;
        const idle = holes.filter(h => h.state === "idle");
        if (idle.length) { const h = idle[(Math.random() * idle.length) | 0]; h.state = "up"; h.t = 0; h.bad = Math.random() < 0.25; }
      }
      for (const h of holes) {
        if (h.state === "up") { h.up = Math.min(1, h.up + dt * 5); h.t += dt; if (h.t > 1.3) h.state = "down"; }
        else if (h.state === "down") { h.up = Math.max(0, h.up - dt * 5); if (h.up <= 0) h.state = "idle"; }
        else if (h.state === "hit") { h.up = Math.max(0, h.up - dt * 8); if (h.up <= 0) h.state = "idle"; }
      }
    };

    mg.draw = function (ctx) {
      const area = frame(ctx, mg.title); mg._area = area;
      closeBtn(ctx, area.x, area.y, area.w, mg);
      hud(ctx, area.x, area.y, area.w, "Bopped: " + score + "/" + target, "⏱ " + Math.ceil(timeLeft));
      const cols = 4, rows = 2;
      const gw = area.w - 120, gh = area.h - 150;
      const cw = gw / cols, ch = gh / rows;
      const ox = area.x + 60, oy = area.y + 80;
      for (const h of holes) {
        const cx = ox + h.c * cw + cw / 2, cy = oy + h.r * ch + ch / 2;
        // pipe
        ctx.fillStyle = "#3a3f4a"; D.ellipse(ctx, cx, cy + 26, 42, 16); ctx.fill();
        ctx.fillStyle = "#1d2733"; D.ellipse(ctx, cx, cy + 22, 34, 12); ctx.fill();
        if (h.up > 0.02) {
          const yy = cy + 22 - h.up * 44;
          ctx.save(); ctx.beginPath(); ctx.rect(cx - 36, cy - 40, 72, 62); ctx.clip();
          // critter
          const col = h.bad ? "#ffce4a" : "#86c232";
          ctx.fillStyle = col; D.circle(ctx, cx, yy, 26); ctx.fill();
          ctx.fillStyle = "#fff"; D.circle(ctx, cx - 8, yy - 4, 6); D.circle(ctx, cx + 8, yy - 4, 6); ctx.fill();
          ctx.fillStyle = "#2b2118"; D.circle(ctx, cx - 8, yy - 3, 3); D.circle(ctx, cx + 8, yy - 3, 3); ctx.fill();
          if (h.bad) { ctx.strokeStyle = "#2b2118"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, yy + 8, 6, 0.1, Math.PI - 0.1); ctx.stroke(); }
          else { ctx.strokeStyle = "#2b2118"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, yy + 10, 6, Math.PI + 0.2, -0.2); ctx.stroke(); }
          ctx.restore();
          // click test
          if (!mg.result && h.state === "up" && Input.pointer.justDown && !UI._consumedClick &&
            M.dist(Input.pointer.x, Input.pointer.y, cx, yy) < 30) {
            UI._consumedClick = true; Input.pointer.justDown = false;
            h.state = "hit";
            if (h.bad) { score = Math.max(0, score - 1); SLOP.Audio.play("hurt"); mg._pop = { x: cx, y: yy, bad: true, t: 0 }; }
            else { score++; SLOP.Audio.play("pop"); mg._pop = { x: cx, y: yy, bad: false, t: 0 }; if (score >= target) mg.win(); }
          }
        }
      }
      if (mg._pop) { mg._pop.t += 1 / 60; if (mg._pop.t < 0.4) { D.text(ctx, mg._pop.bad ? "-1" : "+1", mg._pop.x, mg._pop.y - mg._pop.t * 40, { size: 20, align: "center", fill: mg._pop.bad ? "#e84d5b" : "#7ec850", outline: "#2b2118", outlineW: 3 }); } else mg._pop = null; }
      D.text(ctx, "Tap the green slops. Leave the yellow ones alone.", area.x + area.w / 2, area.y + area.h - 8, { size: 13, align: "center", fill: "#bcd4ff" });
      resultOverlay(ctx, mg);
    };
    return mg;
  });

  SLOP.Minigames = Minigames;
  console.log("[SLOP] minigames loaded");
})(window.SLOP);
