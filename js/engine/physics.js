/* ============================================================
   Sloptropica — physics.js
   Simple, robust AABB platformer resolution.
   Units: pixels & seconds. Bodies carry {x,y,w,h,vx,vy}.
   Solids are {x,y,w,h, oneway?:bool, solidId?}.
   ============================================================ */
(function (SLOP) {
  "use strict";

  const Physics = {
    GRAVITY: 1500,
    MAX_FALL: 900,
  };

  function overlap(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  // Integrate body by its velocity and resolve against solids.
  // opts: { dropThrough: bool } — temporarily ignore one-way platforms.
  // returns collision flags.
  Physics.moveBody = function (body, solids, dt, opts) {
    opts = opts || {};
    const res = { ground: false, ceiling: false, left: false, right: false, platform: null };

    // clamp fall speed
    if (body.vy > Physics.MAX_FALL) body.vy = Physics.MAX_FALL;

    const prevBottom = body.y + body.h;

    /* ---- X axis ---- */
    body.x += body.vx * dt;
    for (let i = 0; i < solids.length; i++) {
      const s = solids[i];
      if (s.oneway) continue; // one-way platforms never block horizontally
      if (!overlap(body, s)) continue;
      if (body.vx > 0) { body.x = s.x - body.w; res.right = true; body.vx = 0; }
      else if (body.vx < 0) { body.x = s.x + s.w; res.left = true; body.vx = 0; }
      else {
        // resolve to nearest side if pushed in
        const dl = (body.x + body.w) - s.x, dr = (s.x + s.w) - body.x;
        if (dl < dr) { body.x = s.x - body.w; res.right = true; } else { body.x = s.x + s.w; res.left = true; }
      }
    }

    /* ---- Y axis ---- */
    body.y += body.vy * dt;
    for (let i = 0; i < solids.length; i++) {
      const s = solids[i];
      if (!overlap(body, s)) continue;
      if (s.oneway) {
        // only land on top while moving down and previously above
        if (opts.dropThrough) continue;
        if (body.vy >= 0 && prevBottom <= s.y + 2) {
          body.y = s.y - body.h; body.vy = 0; res.ground = true; res.platform = s;
        }
        continue;
      }
      if (body.vy > 0) { body.y = s.y - body.h; body.vy = 0; res.ground = true; res.platform = s; }
      else if (body.vy < 0) { body.y = s.y + s.h; body.vy = 0; res.ceiling = true; }
    }

    return res;
  };

  // Apply gravity to a body's vy.
  Physics.applyGravity = function (body, dt, g) {
    body.vy += (g != null ? g : Physics.GRAVITY) * dt;
    if (body.vy > Physics.MAX_FALL) body.vy = Physics.MAX_FALL;
  };

  // Find solid the body is standing on (small probe below).
  Physics.groundUnder = function (body, solids) {
    const probe = { x: body.x + 2, y: body.y + body.h, w: body.w - 4, h: 4 };
    for (let i = 0; i < solids.length; i++) {
      if (overlap(probe, solids[i])) return solids[i];
    }
    return null;
  };

  Physics.overlap = overlap;
  SLOP.Physics = Physics;
  console.log("[SLOP] physics loaded");
})(window.SLOP);
