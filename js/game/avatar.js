/* ============================================================
   Sloptropica — avatar.js
   Procedural "Sloptropican" character renderer.
   A character is a plain data model; Avatar.draw() renders it
   at any size with walk / idle / jump animation.
   All art is drawn with canvas primitives — no image assets.
   ============================================================ */
(function (SLOP) {
  "use strict";

  const C = SLOP.color;

  const HAIR_STYLES = 10; // 0..9  (0 = none/bald)
  const FACE_STYLES = 6;  // expressions
  const SHIRT_STYLES = 5;
  const HAT_STYLES = 5;   // 0 = none

  function clampIdx(v, n) { return ((v % n) + n) % n; }

  // Offset (in local avatar units) that points a pupil at the mouse cursor.
  // Reads the live canvas transform so it works in any scene, zoom, or facing
  // (m.a carries the facing sign). Returns ZERO when unavailable (headless tests).
  const ZERO = { x: 0, y: 0 };
  function pupilLook(ctx, lx, ly, maxOff) {
    const P = SLOP.Input && SLOP.Input.pointer;
    if (!P || typeof ctx.getTransform !== "function") return ZERO;
    let m; try { m = ctx.getTransform(); } catch (e) { return ZERO; }
    if (!m || typeof m.a !== "number" || !m.a || !m.d) return ZERO;
    const ex = m.a * lx + m.c * ly + m.e;     // eye position in canvas pixels
    const ey = m.b * lx + m.d * ly + m.f;
    const ldx = (P.x - ex) / m.a;             // direction back in local space
    const ldy = (P.y - ey) / m.d;
    const len = Math.hypot(ldx, ldy);
    if (len < 0.001) return ZERO;
    const off = Math.min(maxOff, len * 0.12);
    return { x: (ldx / len) * off, y: (ldy / len) * off };
  }

  const Avatar = {
    HAIR_STYLES, FACE_STYLES, SHIRT_STYLES, HAT_STYLES,

    defaultModel() {
      return {
        skin: "#f8d2a8",
        hair: "#4a2f1a", hairStyle: 1,
        shirt: "#4a90d9", shirtStyle: 0,
        pants: "#3a4a6b",
        face: 0,
        hat: 0, hatColor: "#e84d5b",
      };
    },

    randomize(rng) {
      rng = rng || SLOP.rand;
      const P = SLOP.palettes;
      return {
        skin: rng.pick(P.skin),
        hair: rng.pick(P.hair), hairStyle: rng.int(1, HAIR_STYLES - 1),
        shirt: rng.pick(P.shirt), shirtStyle: rng.int(0, SHIRT_STYLES - 1),
        pants: rng.pick(P.pants),
        face: rng.int(0, FACE_STYLES - 1),
        hat: rng.chance(0.35) ? rng.int(1, HAT_STYLES - 1) : 0,
        hatColor: rng.pick(P.shirt),
      };
    },

    normalize(m) {
      const d = Avatar.defaultModel();
      m = m || {};
      return {
        skin: m.skin || d.skin,
        hair: m.hair || d.hair,
        hairStyle: clampIdx(m.hairStyle == null ? d.hairStyle : m.hairStyle, HAIR_STYLES),
        shirt: m.shirt || d.shirt,
        shirtStyle: clampIdx(m.shirtStyle == null ? d.shirtStyle : m.shirtStyle, SHIRT_STYLES),
        pants: m.pants || d.pants,
        face: clampIdx(m.face == null ? d.face : m.face, FACE_STYLES),
        hat: clampIdx(m.hat || 0, HAT_STYLES),
        hatColor: m.hatColor || d.hatColor,
      };
    },

    /* -----------------------------------------------------------
       draw(ctx, model, x, y, opts)
       x,y = feet anchor (ground point, centered horizontally)
       opts:
         scale   overall scale (1 ≈ 56px tall)
         facing  +1 right, -1 left
         state   'idle' | 'walk' | 'jump' | 'fall'
         phase   walk cycle 0..1
         t       time seconds (idle bob / blink)
         talk    bool (mouth opens)
         alpha
       ----------------------------------------------------------- */
    draw(ctx, model, x, y, opts) {
      const m = Avatar.normalize(model);
      opts = opts || {};
      const scale = opts.scale || 1;
      const facing = opts.facing >= 0 ? 1 : -1;
      const state = opts.state || "idle";
      const t = opts.t || 0;
      const phase = opts.phase || 0;
      const alpha = opts.alpha != null ? opts.alpha : 1;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(x, y);
      ctx.scale(scale * facing, scale);

      // ---- animation parameters ----
      let bodyBob = 0, legSwing = 0, armSwing = 0, legSplit = 0;
      let armUp = 0, legTuck = 0;
      let lean = 0;
      if (state === "walk") {
        const s = Math.sin(phase * Math.PI * 2);
        legSwing = s * 7;
        armSwing = -s * 6;
        bodyBob = -Math.abs(Math.cos(phase * Math.PI * 2)) * 2.2;
        lean = 2;
      } else if (state === "jump") {
        legTuck = 5; armUp = -8; bodyBob = -1; lean = 3;
      } else if (state === "fall") {
        legSplit = 4; armUp = -10; lean = 1;
      } else { // idle
        bodyBob = Math.sin(t * 2.2) * 1.0;
        armSwing = Math.sin(t * 2.2) * 1.2;
      }

      // ---- shadow ----
      ctx.save();
      ctx.globalAlpha = alpha * 0.25;
      ctx.fillStyle = "#000";
      ctx.beginPath();
      ctx.ellipse(0, 1, 13, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // anchor: feet at 0, build upward (negative y)
      const legLen = 14;
      const hipY = -legLen + bodyBob;
      const torsoH = 17;
      const torsoTopY = hipY - torsoH;
      const headR = 12.5;
      const headCY = torsoTopY - headR + 4;

      const skinDk = C.shade(m.skin, -0.18);
      const shirtDk = C.shade(m.shirt, -0.22);
      const shirtLt = C.shade(m.shirt, 0.18);
      const pantsDk = C.shade(m.pants, -0.22);

      // ---- legs ----
      drawLeg(ctx, -5, hipY, legLen - legTuck, legSwing, m.pants, pantsDk, m.skin);
      drawLeg(ctx, 5, hipY, legLen - legTuck, -legSwing + legSplit, m.pants, pantsDk, m.skin);

      // ---- back arm (behind torso) ----
      drawArm(ctx, -8 + lean, torsoTopY + 5, armSwing + armUp, m.skin, skinDk, m.shirt, m.shirtStyle, true);

      // ---- torso (shirt) ----
      drawTorso(ctx, hipY, torsoTopY, m, shirtDk, shirtLt, lean);

      // ---- front arm ----
      drawArm(ctx, 8 + lean, torsoTopY + 5, -armSwing + armUp, m.skin, skinDk, m.shirt, m.shirtStyle, false);

      // ---- head ----
      ctx.save();
      ctx.translate(lean, 0);
      drawHead(ctx, headCY, headR, m, t, state, opts.talk, skinDk);
      ctx.restore();

      ctx.restore();
    },

    // head & shoulders portrait (for dialogue / creator preview)
    drawPortrait(ctx, model, x, y, size) {
      const m = Avatar.normalize(model);
      const s = (size || 80) / 70;
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s, s);
      // shoulders
      const shirtDk = C.shade(m.shirt, -0.22);
      ctx.fillStyle = m.shirt;
      SLOP.Draw.roundRect(ctx, -26, 14, 52, 30, { tl: 18, tr: 18, br: 6, bl: 6 });
      ctx.fill();
      ctx.fillStyle = shirtDk; ctx.fillRect(-26, 40, 52, 6);
      // head
      drawHead(ctx, -8, 16, m, 0, "idle", false, C.shade(m.skin, -0.18), true);
      ctx.restore();
    },
  };

  /* ============================ parts ============================ */

  function drawLeg(ctx, x, hipY, len, swing, pants, pantsDk, skin) {
    const footX = x + swing * 0.6;
    const kneeX = x + swing * 0.3;
    const kneeY = hipY + len * 0.55;
    const footY = hipY + len;
    ctx.lineCap = "round";
    // upper (pants)
    ctx.strokeStyle = pants; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(x, hipY); ctx.lineTo(kneeX, kneeY); ctx.stroke();
    ctx.strokeStyle = pantsDk; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(kneeX, kneeY); ctx.lineTo(footX, footY - 2); ctx.stroke();
    // shoe
    ctx.fillStyle = "#2b2118";
    ctx.beginPath();
    ctx.ellipse(footX + 1.5, footY, 5.5, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawArm(ctx, x, shoulderY, swing, skin, skinDk, shirt, shirtStyle, back) {
    const handX = x + swing * 0.7;
    const elbowX = x + swing * 0.4;
    const elbowY = shoulderY + 9;
    const handY = shoulderY + 17;
    ctx.lineCap = "round";
    // sleeve (shirt) upper portion
    const sleeveLen = shirtStyle === 4 ? 4 : 8; // tank top = short sleeve
    ctx.strokeStyle = back ? C.shade(shirt, -0.12) : shirt;
    ctx.lineWidth = 6.5;
    ctx.beginPath(); ctx.moveTo(x, shoulderY); ctx.lineTo(elbowX, shoulderY + sleeveLen); ctx.stroke();
    // forearm (skin)
    ctx.strokeStyle = back ? skinDk : skin;
    ctx.lineWidth = 5.5;
    ctx.beginPath(); ctx.moveTo(elbowX, shoulderY + sleeveLen); ctx.lineTo(handX, handY); ctx.stroke();
    // hand
    ctx.fillStyle = back ? skinDk : skin;
    ctx.beginPath(); ctx.arc(handX, handY, 3.4, 0, Math.PI * 2); ctx.fill();
  }

  function drawTorso(ctx, hipY, topY, m, shirtDk, shirtLt, lean) {
    const w = 20, h = hipY - topY;
    ctx.save();
    ctx.translate(lean * 0.5, 0);
    // shirt body
    ctx.fillStyle = m.shirt;
    SLOP.Draw.roundRect(ctx, -w / 2, topY, w, h + 4, { tl: 9, tr: 9, br: 5, bl: 5 });
    ctx.fill();
    // shading
    ctx.fillStyle = shirtDk;
    SLOP.Draw.roundRect(ctx, -w / 2, topY, w * 0.32, h + 4, { tl: 9, tr: 0, br: 0, bl: 5 });
    ctx.fill();
    // style detailing
    if (m.shirtStyle === 1) { // horizontal stripes
      ctx.fillStyle = shirtLt;
      for (let i = 0; i < 3; i++) ctx.fillRect(-w / 2, topY + 4 + i * 6, w, 3);
    } else if (m.shirtStyle === 2) { // hoodie pocket + drawstrings
      ctx.fillStyle = shirtDk;
      SLOP.Draw.roundRect(ctx, -7, topY + h * 0.5, 14, 8, 3); ctx.fill();
      ctx.strokeStyle = shirtLt; ctx.lineWidth = 1.5; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(-2, topY + 1); ctx.lineTo(-2, topY + 7); ctx.moveTo(2, topY + 1); ctx.lineTo(2, topY + 7); ctx.stroke();
    } else if (m.shirtStyle === 3) { // jacket: open front + collar
      ctx.fillStyle = shirtDk;
      ctx.beginPath(); ctx.moveTo(-2, topY); ctx.lineTo(-5, hipY + 4); ctx.lineTo(0, hipY + 4); ctx.lineTo(0, topY); ctx.fill();
      ctx.beginPath(); ctx.moveTo(2, topY); ctx.lineTo(5, hipY + 4); ctx.lineTo(0, hipY + 4); ctx.lineTo(0, topY); ctx.fill();
      ctx.fillStyle = "#fff7e6";
      ctx.fillRect(-2.5, topY + 2, 5, h); // inner shirt
    } else if (m.shirtStyle === 4) { // tank top straps
      ctx.fillStyle = m.skin;
      ctx.fillRect(-w / 2, topY, w, 3);
      ctx.fillStyle = m.shirt;
      ctx.fillRect(-7, topY, 3, 5); ctx.fillRect(4, topY, 3, 5);
    }
    // collar highlight
    ctx.fillStyle = shirtLt;
    SLOP.Draw.roundRect(ctx, -w / 2 + 1, topY + 1, w - 2, 3, 2); ctx.fill();
    ctx.restore();
  }

  function drawHead(ctx, cy, r, m, t, state, talk, skinDk, isPortrait) {
    // neck
    ctx.fillStyle = skinDk;
    ctx.fillRect(-4, cy + r - 4, 8, 7);
    // head
    ctx.fillStyle = m.skin;
    ctx.beginPath(); ctx.arc(0, cy, r, 0, Math.PI * 2); ctx.fill();
    // soft cheek shade
    ctx.fillStyle = SLOP.color.rgba(skinDk, 0.5);
    ctx.beginPath(); ctx.arc(-r * 0.45, cy + r * 0.3, r * 0.45, 0, Math.PI * 2); ctx.fill();
    // ear
    ctx.fillStyle = m.skin;
    ctx.beginPath(); ctx.arc(r - 1, cy + 1, 3, 0, Math.PI * 2); ctx.fill();

    // hair BEFORE face so framing styles (bob/long) that re-show a skin oval
    // can't paint over the eyes/mouth; face always draws on top of hair.
    drawHair(ctx, cy, r, m);
    drawFace(ctx, cy, r, m, t, state, talk);
    if (m.hat) drawHat(ctx, cy, r, m);
  }

  function drawFace(ctx, cy, r, m, t, state, talk) {
    const eyeY = cy - 1;
    const eyeX = 4.5;
    // blink: short closure every few seconds
    const blink = (t % 3.6) > 3.45;
    const browDk = SLOP.color.shade(m.hair, -0.2);
    ctx.fillStyle = "#2b2118";
    ctx.strokeStyle = "#2b2118";
    ctx.lineCap = "round";

    const exp = m.face;
    if (blink && state !== "jump") {
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-eyeX - 2, eyeY); ctx.lineTo(-eyeX + 2, eyeY);
      ctx.moveTo(eyeX - 2, eyeY); ctx.lineTo(eyeX + 2, eyeY); ctx.stroke();
    } else {
      // eyes by expression — pupils track the cursor
      const eR = exp === 2 ? 3 : 2.2; // surprised bigger
      const maxOff = eR * 0.95;
      const lL = pupilLook(ctx, -eyeX, eyeY, maxOff);
      const lR = pupilLook(ctx, eyeX, eyeY, maxOff);
      ctx.beginPath();
      ctx.arc(-eyeX + lL.x, eyeY + lL.y, eR, 0, Math.PI * 2);
      ctx.arc(eyeX + lR.x, eyeY + lR.y, eR, 0, Math.PI * 2);
      ctx.fill();
      // highlight (tracks with the pupil)
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(-eyeX + lL.x + 0.8, eyeY + lL.y - 0.8, 0.8, 0, Math.PI * 2);
      ctx.arc(eyeX + lR.x + 0.8, eyeY + lR.y - 0.8, 0.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#2b2118";
    }

    // eyebrows
    ctx.strokeStyle = browDk; ctx.lineWidth = 1.4;
    if (exp === 4) { // angry
      ctx.beginPath(); ctx.moveTo(-eyeX - 2.5, eyeY - 4.5); ctx.lineTo(-eyeX + 1.5, eyeY - 3);
      ctx.moveTo(eyeX + 2.5, eyeY - 4.5); ctx.lineTo(eyeX - 1.5, eyeY - 3); ctx.stroke();
    } else if (exp === 3) { // sad
      ctx.beginPath(); ctx.moveTo(-eyeX - 2, eyeY - 3); ctx.lineTo(-eyeX + 2, eyeY - 4.5);
      ctx.moveTo(eyeX + 2, eyeY - 3); ctx.lineTo(eyeX - 2, eyeY - 4.5); ctx.stroke();
    } else if (exp === 1 || exp === 5) { // happy/cool raised
      ctx.beginPath(); ctx.moveTo(-eyeX - 2, eyeY - 4.5); ctx.lineTo(-eyeX + 2, eyeY - 4.8);
      ctx.moveTo(eyeX - 2, eyeY - 4.8); ctx.lineTo(eyeX + 2, eyeY - 4.5); ctx.stroke();
    }

    // sunglasses for 'cool'
    if (exp === 5) {
      ctx.fillStyle = "#2b2118";
      SLOP.Draw.roundRect(ctx, -eyeX - 3.4, eyeY - 2.6, 6.8, 5, 2); ctx.fill();
      SLOP.Draw.roundRect(ctx, eyeX - 3.4, eyeY - 2.6, 6.8, 5, 2); ctx.fill();
      ctx.fillRect(-eyeX + 3, eyeY - 1, eyeX * 2 - 6, 1.2);
    }

    // mouth
    ctx.strokeStyle = "#7a3b2e"; ctx.lineWidth = 1.6; ctx.fillStyle = "#7a3b2e";
    const my = cy + 5.5;
    if (talk) {
      ctx.fillStyle = "#5a241c";
      ctx.beginPath(); ctx.ellipse(0, my, 2.6, 2.2, 0, 0, Math.PI * 2); ctx.fill();
    } else if (exp === 3) { // sad frown
      ctx.beginPath(); ctx.arc(0, my + 3, 3.5, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    } else if (exp === 4) { // angry flat
      ctx.beginPath(); ctx.moveTo(-3, my); ctx.lineTo(3, my); ctx.stroke();
    } else if (exp === 2) { // surprised o
      ctx.beginPath(); ctx.arc(0, my, 2, 0, Math.PI * 2); ctx.stroke();
    } else { // smile
      ctx.beginPath(); ctx.arc(0, my - 1, 3.6, Math.PI * 0.12, Math.PI * 0.88); ctx.stroke();
    }
  }

  function drawHair(ctx, cy, r, m) {
    const hc = m.hair, hd = SLOP.color.shade(hc, -0.18);
    ctx.fillStyle = hc;
    ctx.strokeStyle = hd;
    switch (m.hairStyle) {
      case 0: break; // bald
      case 1: // short round cap
        ctx.beginPath();
        ctx.arc(0, cy - 1, r + 0.5, Math.PI * 1.02, Math.PI * 1.98);
        ctx.lineTo(r * 0.7, cy - r * 0.2);
        ctx.quadraticCurveTo(0, cy - r * 0.9, -r * 0.7, cy - r * 0.2);
        ctx.fill();
        break;
      case 2: // spiky
        ctx.beginPath();
        for (let i = -3; i <= 3; i++) {
          const x = i * (r / 3.2);
          ctx.moveTo(x - 2.4, cy - r * 0.55);
          ctx.lineTo(x, cy - r * 1.35);
          ctx.lineTo(x + 2.4, cy - r * 0.55);
        }
        ctx.arc(0, cy - 1, r, Math.PI * 1.05, Math.PI * 1.95);
        ctx.fill();
        break;
      case 3: // bob (frames face)
        ctx.beginPath();
        ctx.arc(0, cy - 1, r + 1.5, Math.PI * 0.78, Math.PI * 2.22, false);
        ctx.lineTo(r * 0.9, cy + r * 0.8);
        ctx.lineTo(-r * 0.9, cy + r * 0.8);
        ctx.fill();
        // re-show face area
        ctx.fillStyle = m.skin;
        ctx.beginPath(); ctx.ellipse(0, cy + 1, r * 0.78, r * 0.85, 0, 0, Math.PI * 2); ctx.fill();
        break;
      case 4: // afro / curly
        ctx.beginPath();
        for (let a = -0.1; a < Math.PI + 0.1; a += 0.5) {
          ctx.arc(Math.cos(a) * (r + 1), cy - 2 - Math.sin(a) * (r + 1), r * 0.42, 0, Math.PI * 2);
        }
        ctx.arc(0, cy - 3, r * 0.9, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 5: // ponytail
        ctx.beginPath(); ctx.arc(0, cy - 1, r + 0.5, Math.PI * 1.0, Math.PI * 2.0); ctx.fill();
        ctx.beginPath(); ctx.ellipse(-r - 1, cy + 2, 4, 9, 0.3, 0, Math.PI * 2); ctx.fill();
        break;
      case 6: // long flowing
        ctx.beginPath();
        ctx.arc(0, cy - 1, r + 2, Math.PI * 0.7, Math.PI * 2.3, false);
        ctx.lineTo(r + 1, cy + r * 1.6);
        ctx.lineTo(-r - 1, cy + r * 1.6);
        ctx.fill();
        ctx.fillStyle = m.skin;
        ctx.beginPath(); ctx.ellipse(0, cy + 1, r * 0.8, r * 0.88, 0, 0, Math.PI * 2); ctx.fill();
        break;
      case 7: // mohawk
        ctx.beginPath();
        ctx.moveTo(-2.5, cy - r * 0.4);
        ctx.lineTo(0, cy - r * 1.6);
        ctx.lineTo(2.5, cy - r * 0.4);
        ctx.fill();
        ctx.beginPath(); ctx.arc(0, cy - 1, r, Math.PI * 1.1, Math.PI * 1.9); ctx.lineWidth = 2; ctx.stroke();
        break;
      case 8: // side part swoop
        ctx.beginPath();
        ctx.moveTo(-r, cy - 2);
        ctx.quadraticCurveTo(-r, cy - r * 1.4, r * 0.4, cy - r * 1.2);
        ctx.quadraticCurveTo(r + 1, cy - r * 0.9, r * 0.6, cy - 2);
        ctx.quadraticCurveTo(0, cy - r * 0.6, -r, cy - 2);
        ctx.fill();
        break;
      case 9: // buzzcut (thin)
        ctx.fillStyle = SLOP.color.rgba(hc, 0.85);
        ctx.beginPath(); ctx.arc(0, cy - 1, r, Math.PI * 1.05, Math.PI * 1.95); ctx.fill();
        break;
    }
  }

  function drawHat(ctx, cy, r, m) {
    const col = m.hatColor;
    ctx.fillStyle = col;
    ctx.strokeStyle = SLOP.color.shade(col, -0.25);
    switch (m.hat) {
      case 1: // ball cap
        ctx.beginPath(); ctx.arc(0, cy - 2, r + 0.5, Math.PI, Math.PI * 2); ctx.fill();
        ctx.fillRect(-r, cy - 2.5, r + 9, 3); // brim
        ctx.fillStyle = SLOP.color.shade(col, 0.2);
        ctx.beginPath(); ctx.arc(0, cy - 8, 1.6, 0, Math.PI * 2); ctx.fill();
        break;
      case 2: // beanie
        ctx.beginPath(); ctx.arc(0, cy - 2, r + 1, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
        ctx.fillStyle = SLOP.color.shade(col, -0.2);
        ctx.fillRect(-r - 1, cy - 4, (r + 1) * 2, 4);
        ctx.fillStyle = SLOP.color.shade(col, 0.25);
        ctx.beginPath(); ctx.arc(0, cy - r - 2, 2.2, 0, Math.PI * 2); ctx.fill();
        break;
      case 3: // crown
        ctx.fillStyle = "#ffce4a"; ctx.strokeStyle = "#b8860b";
        ctx.beginPath();
        ctx.moveTo(-r, cy - r * 0.6);
        ctx.lineTo(-r, cy - r * 1.5); ctx.lineTo(-r * 0.5, cy - r * 0.9);
        ctx.lineTo(0, cy - r * 1.7); ctx.lineTo(r * 0.5, cy - r * 0.9);
        ctx.lineTo(r, cy - r * 1.5); ctx.lineTo(r, cy - r * 0.6);
        ctx.closePath(); ctx.fill(); ctx.lineWidth = 1; ctx.stroke();
        ctx.fillStyle = "#e84d5b";
        ctx.beginPath(); ctx.arc(0, cy - r * 0.85, 1.6, 0, Math.PI * 2); ctx.fill();
        break;
      case 4: // party hat
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.moveTo(-r * 0.7, cy - r * 0.4);
        ctx.lineTo(0, cy - r * 1.9);
        ctx.lineTo(r * 0.7, cy - r * 0.4);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.beginPath(); ctx.arc(0, cy - r * 1.9, 2, 0, Math.PI * 2); ctx.fill();
        // stripes
        ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-r * 0.45, cy - r * 0.9); ctx.lineTo(r * 0.45, cy - r * 0.9);
        ctx.moveTo(-r * 0.25, cy - r * 1.4); ctx.lineTo(r * 0.25, cy - r * 1.4);
        ctx.stroke();
        break;
    }
  }

  SLOP.Avatar = Avatar;
  console.log("[SLOP] avatar loaded");
})(window.SLOP);
