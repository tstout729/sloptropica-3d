// ============================================================
// AVATAR — the player and every townsperson.
// drawAvatar(c, look, opts) draws with feet at (0,0), ~84px tall
// at scale 1. The engine draws people at AV scale (≈1.32).
// ------------------------------------------------------------
// look fields (all optional except skin/shirt/pants):
//  skin, hair: tuft|bob|curly|spiky|long|bald|ponytail|bun|mohawk|wavy
//  hairColor, hat: none|cap|beanie|flower|crown|tophat|bandana|chef|ranger|goggles|
//                  pirate|wizard|helmet|bow|headphones|fez|sunhat|hood
//  hatColor, shirt, pattern: plain|stripe|star|dots|plaid|heart
//  pants, shoes, scarf (color|null)
//  extra: none|cape|backpack|apron|labcoat|vest|overalls|tie|bowtie|necklace|wings
//  extraColor, glasses: false|'round'|'shades'|'monocle', beard (color|null)
//  mustache (color|null), freckles: bool, eyes: round|sleepy|happy|wide,
//  brows: bool, body: kid|tall|round|small, lips: bool, eyeColor
// opts: facing (±1), walk (phase), moving, air, t, mood: happy|sad|wow|angry|smug,
//       talking (bool), look:{x,y} world-relative pupil target, seed, noShadow, spin
// ============================================================
const BODY = { kid: [1, 1], tall: [0.95, 1.14], round: [1.22, 0.96], small: [0.95, 0.86] };

function drawAvatar(c, L, o = {}) {
  const softWas = SHADE.soft; SHADE.soft = true;
  try { drawAvatarInner(c, L, o); } finally { SHADE.soft = softWas; }
}
function drawAvatarInner(c, L, o = {}) {
  const f = o.facing || 1;
  const moving = !!o.moving;
  const ph = o.walk || 0;
  const sw = moving ? Math.sin(ph) : 0;
  const t = o.t || 0;
  const [bw, bh] = BODY[L.body || 'kid'] || BODY.kid;
  c.save();
  c.lineJoin = 'round'; c.lineCap = 'round';
  if (!o.noShadow) { c.fillStyle = 'rgba(20,10,40,.22)'; ell(c, 0, 0, 19 * bw, 4.5); c.fill(); }
  const bob = moving ? -Math.abs(Math.cos(ph)) * 3 : Math.sin(t * 2.2 + (o.seed || 0)) * 0.8;
  c.translate(0, (o.air ? -2 : bob));
  if (o.squash) c.scale(1 + o.squash * 0.25, 1 - o.squash * 0.25);
  if (o.spin) { c.translate(0, -45); c.rotate(o.spin); c.translate(0, 45); }
  c.scale(1, bh);

  const shirt = L.shirt, pants = L.pants, skin = L.skin;
  const ex = L.extra || 'none', exC = L.extraColor || '#e8524a';

  // --- back layers: cape, wings, backpack, long hair
  if (ex === 'cape') {
    const fl = Math.sin(t * 4) * 3 + (moving ? 6 : 0) + (o.air ? 8 : 0);
    c.beginPath(); c.moveTo(-11 * bw, -50); c.quadraticCurveTo(-f * (24 + fl), -28, -f * (20 + fl), -8); c.lineTo(f * 6, -10); c.lineTo(11 * bw, -50); c.closePath(); fs(c, exC);
  }
  if (ex === 'wings') {
    for (const k of [-1, 1]) { c.save(); c.translate(-f * 6, -40); c.scale(k, 1); c.rotate(Math.sin(t * 8) * 0.15); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(26, -26, 30, -4); c.quadraticCurveTo(22, 6, 0, 4); fs(c, 'rgba(230,248,255,.9)'); c.restore(); }
  }
  if (ex === 'backpack') { rr(c, -f * 22 - 8, -48, 16, 26, 5); fs(c, exC); }
  if (L.hair === 'long' || L.hair === 'wavy') { rr(c, -18, -78, 36, 44, 15); fs(c, L.hairColor); }
  if (L.hair === 'ponytail') { c.beginPath(); c.moveTo(-f * 12, -78); c.quadraticCurveTo(-f * 30, -74 + Math.sin(t * 5) * 2, -f * 24, -52); c.quadraticCurveTo(-f * 18, -64, -f * 8, -72); c.closePath(); fs(c, L.hairColor); }

  // --- legs
  for (const k of [-1, 1]) {
    const lx = k * 6 * bw + (o.air ? k * 3 : sw * k * 7);
    const ly = o.air ? -3 * (k === f ? 1 : 0) : 0;
    rr(c, lx - 5, -20 + ly, 10, 16, 3.5); fs(c, ex === 'overalls' ? exC : pants);
    rr(c, lx - 5.5 + f * 2, -8 + ly, 13, 8, 3.8); fs(c, L.shoes || '#3b2f4a');
    c.fillStyle = 'rgba(255,255,255,.75)'; c.fillRect(lx - 4.5 + f * 2, -2.2 + ly, 11, 1.8);
  }
  // --- arms
  const armSwing = (k) => o.air ? -1.1 : (moving ? sw * k * 0.9 : 0.15 + Math.sin(t * 2) * 0.03);
  const arm = (k, front) => {
    const a = armSwing(k);
    const sx = k * 11 * bw, sy = -44;
    const len = 20;
    const hx = sx + Math.sin(a) * len * (front ? -f : f) * (o.air ? -k * f : 1) + k * 3, hy = sy + Math.cos(a) * len * (o.air ? -0.7 : 1);
    c.beginPath(); c.moveTo(sx, sy); c.lineTo(hx, hy);
    c.lineWidth = 9; c.strokeStyle = INK; c.stroke();
    c.lineWidth = 5.5; c.strokeStyle = ex === 'labcoat' ? '#f4f6fb' : shirt; c.stroke();
    const cx2 = sx + (hx - sx) * 0.78, cy2 = sy + (hy - sy) * 0.78;
    c.beginPath(); c.moveTo(cx2, cy2); c.lineTo(sx + (hx - sx) * 0.86, sy + (hy - sy) * 0.86); c.lineWidth = 6; c.strokeStyle = shade(ex === 'labcoat' ? '#f4f6fb' : shirt, -0.22); c.stroke();
    circ(c, hx, hy, 4.5); fs(c, skin, 2);
    return [hx, hy];
  };
  arm(-f, false);
  // --- torso
  const tw = 28 * bw;
  rr(c, -tw / 2, -51, tw, 34, 12); fs(c, ex === 'labcoat' ? '#f4f6fb' : shirt);
  c.save(); rr(c, -tw / 2, -51, tw, 34, 12); c.clip();
  if (ex === 'labcoat') { c.fillStyle = shirt; c.beginPath(); c.moveTo(-5, -51); c.lineTo(0, -36); c.lineTo(5, -51); c.fill(); c.fillStyle = 'rgba(34,28,53,.25)'; c.fillRect(-1, -40, 2, 22); }
  const pat = L.pattern || 'plain', pc = shade(shirt, shirt === '#fff3d6' ? -0.3 : 0.38);
  if (ex !== 'labcoat') {
    if (pat === 'stripe') { c.fillStyle = pc; for (let y = -46; y < -17; y += 9) c.fillRect(-tw, y, tw * 2, 4); }
    if (pat === 'dots') { c.fillStyle = pc; for (let y = -46; y < -18; y += 8) for (let x = -tw / 2 + 3 + ((y / 8) & 1) * 4; x < tw / 2; x += 8) { circ(c, x, y, 1.8); c.fill(); } }
    if (pat === 'plaid') { c.fillStyle = hexA2(pc, 0.6); for (let x = -tw / 2; x < tw / 2; x += 9) c.fillRect(x, -51, 3, 34); for (let y = -50; y < -17; y += 9) c.fillRect(-tw, y, tw * 2, 3); }
    if (pat === 'star') { c.fillStyle = pc; star(c, f * 2, -35, 7, 3.2); c.fill(); }
    if (pat === 'heart') { c.fillStyle = pc; c.beginPath(); c.moveTo(f * 2, -29); c.bezierCurveTo(f * 2 - 9, -36, f * 2 - 5, -44, f * 2, -39); c.bezierCurveTo(f * 2 + 5, -44, f * 2 + 9, -36, f * 2, -29); c.fill(); }
  }
  if (ex === 'apron') { c.fillStyle = exC; rr(c, -9, -40, 18, 24, 3); c.fill(); }
  if (ex === 'vest') { c.fillStyle = exC; c.fillRect(-tw / 2, -51, 8, 34); c.fillRect(tw / 2 - 8, -51, 8, 34); }
  if (ex === 'overalls') { c.fillStyle = exC; c.fillRect(-9, -40, 18, 24); c.fillRect(-9, -51, 3, 12); c.fillRect(6, -51, 3, 12); }
  c.restore(); rr(c, -tw / 2, -51, tw, 34, 12); fs(c, null);
  // collar + belt
  if (ex !== 'labcoat' && ex !== 'overalls') {
    c.beginPath(); c.moveTo(-7, -51); c.lineTo(0, -45); c.lineTo(7, -51); c.lineWidth = 2.2; c.strokeStyle = shade(shirt, -0.4); c.stroke();
    c.fillStyle = shade(pants, -0.25); c.fillRect(-tw / 2 + 2, -21, tw - 4, 3.5); rr(c, -3, -22, 6, 5, 1); fs(c, '#e0b04e', 1.2);
  }
  if (ex === 'tie') { c.beginPath(); c.moveTo(0, -49); c.lineTo(-3, -45); c.lineTo(0, -30); c.lineTo(3, -45); c.closePath(); fs(c, exC, 1.5); }
  if (ex === 'bowtie') { c.beginPath(); c.moveTo(0, -47); c.lineTo(-7, -51); c.lineTo(-7, -43); c.closePath(); c.moveTo(0, -47); c.lineTo(7, -51); c.lineTo(7, -43); c.closePath(); fs(c, exC, 1.5); }
  if (ex === 'necklace') { c.beginPath(); c.arc(0, -52, 9, 0.4, Math.PI - 0.4); c.lineWidth = 2; c.strokeStyle = '#ffd25a'; c.stroke(); circ(c, 0, -43.5, 3); fs(c, exC, 1.2); }
  if (ex === 'backpack') { c.lineWidth = 3; c.strokeStyle = shade(exC, -0.3); c.beginPath(); c.moveTo(-f * 6, -51); c.lineTo(-f * 2, -26); c.stroke(); }
  // scarf
  if (L.scarf) {
    rr(c, -13, -54, 26, 8, 4); fs(c, L.scarf, 2);
    const flap = Math.sin(t * 6) * 3 + (moving ? 4 : 0);
    c.beginPath(); c.moveTo(-f * 8, -50); c.quadraticCurveTo(-f * 20, -44 + flap, -f * (22 + (moving ? 4 : 0)), -34 + flap); c.lineTo(-f * 15, -34); c.closePath(); fs(c, L.scarf, 2);
  }
  arm(f, true);
  c.restore(); c.save(); // head is not vertically stretched
  c.translate(0, (o.air ? -2 : bob));
  if (o.squash) c.scale(1 + o.squash * 0.25, 1 - o.squash * 0.25);
  if (o.spin) { c.translate(0, -45); c.rotate(o.spin); c.translate(0, 45); }
  c.lineJoin = 'round'; c.lineCap = 'round';
  const hy = -51 * bh - 20;
  drawHead(c, L, f, hy, t, o);
  c.restore();
}
function hexA2(col, a) { if (col.startsWith('#')) return hexA(col, a); return col.replace('rgb(', 'rgba(').replace(')', `,${a})`); }

function drawHead(c, L, f, hy, t, o) {
  const skin = L.skin;
  // ears
  rr(c, -5, hy + 14, 10, 10, 3); fs(c, shade(skin, -0.12), 1.5);
  circ(c, -f * 17, hy + 3, 4.6); fs(c, skin, 2);
  c.beginPath(); c.moveTo(0, hy - 19.5); c.bezierCurveTo(13, hy - 19.5, 20, hy - 10, 19.6, hy + 1); c.bezierCurveTo(19.2, hy + 13, 11, hy + 19.5, 0, hy + 19.5); c.bezierCurveTo(-11, hy + 19.5, -19.2, hy + 13, -19.6, hy + 1); c.bezierCurveTo(-20, hy - 10, -13, hy - 19.5, 0, hy - 19.5); c.closePath(); fs(c, skin);
  c.beginPath(); c.arc(-f * 17, hy + 3, 2, 0, TAU); c.fillStyle = shade(skin, -0.2); c.fill();
  drawHair(c, L, f, hy);
  if (L.hair && L.hair !== 'bald' && L.hair !== 'mohawk' && L.hair !== 'curly') { c.beginPath(); c.arc(-f * 4, hy - 4, 14.5, Math.PI * 1.28, Math.PI * 1.58); c.lineWidth = 2.6; c.strokeStyle = 'rgba(255,255,255,.38)'; c.stroke(); }
  // eyes
  const mood = o.mood;
  const blink = Math.sin(t * 1.3 + (o.seed || 0) * 3) > 0.988 || L.eyes === 'sleepy' && Math.sin(t * 0.6) > 0.7;
  let lx = f * 1.4, ly = 0.6;
  if (o.look) { const d = Math.hypot(o.look.x, o.look.y) || 1; lx = o.look.x / d * 1.8; ly = o.look.y / d * 1.6; }
  for (const k of [-1, 1]) {
    const ex = f * 4.5 + k * 7, ey = hy + 1;
    if (L.eyes === 'happy' || mood === 'happy') { c.beginPath(); c.arc(ex, ey + 2, 3.6, Math.PI + 0.25, -0.25); c.lineWidth = 2.3; c.strokeStyle = INK; c.stroke(); continue; }
    const ry = blink ? 0.8 : (L.eyes === 'sleepy' ? 3 : L.eyes === 'wide' || mood === 'wow' ? 6.4 : 5.4);
    const erx = L.eyes === 'wide' ? 5.4 : 4.8;
    c.fillStyle = '#fff'; ell(c, ex, ey, erx, ry); c.fill(); c.lineWidth = 1.5; c.strokeStyle = INK; c.stroke();
    if (!blink) {
      c.save(); ell(c, ex, ey, erx, ry); c.clip();
      const ir = L.eyes === 'sleepy' ? 2.6 : 3.3, ix = ex + lx, iy = ey + ly + (L.eyes === 'sleepy' ? 0.8 : 0);
      const ec = L.eyeColor || '#5b3a24';
      const ig = c.createRadialGradient(ix, iy + 1, 0.3, ix, iy, ir); ig.addColorStop(0, shade(ec, 0.35)); ig.addColorStop(1, shade(ec, -0.25));
      c.fillStyle = ig; circ(c, ix, iy, ir); c.fill();
      c.fillStyle = INK; circ(c, ix, iy, ir * 0.48); c.fill();
      c.fillStyle = 'rgba(40,20,70,.16)'; c.fillRect(ex - erx, ey - ry, erx * 2, ry * 0.45);
      c.restore();
      c.fillStyle = '#fff'; circ(c, ix + 1.2, iy - 1.3, 1.15); c.fill(); circ(c, ix - 1, iy + 1.2, 0.55); c.fill();
      c.beginPath(); c.ellipse(ex, ey, erx + 0.3, ry + 0.3, 0, Math.PI * 1.08, Math.PI * 1.92); c.lineWidth = 2.2; c.strokeStyle = INK; c.stroke();
      if (L.eyes === 'sleepy') { c.fillStyle = skin; c.fillRect(ex - 5, ey - ry - 1, 10, ry * 0.9); c.beginPath(); c.moveTo(ex - 5, ey - ry * 0.15); c.lineTo(ex + 5, ey - ry * 0.15); c.lineWidth = 1.6; c.stroke(); }
    }
    // brows
    if (L.brows !== false) {
      const bc = L.hair === 'bald' ? shade(skin, -0.45) : (L.hairColor || INK);
      const tilt = mood === 'angry' ? 0.45 : mood === 'sad' ? -0.35 : mood === 'wow' ? -0.1 : 0;
      c.save(); c.translate(ex, ey - 8 - (mood === 'wow' ? 2 : 0)); c.rotate(k * tilt * f);
      c.beginPath(); c.moveTo(-4, 0); c.lineTo(4, -0.6); c.lineWidth = 2.4; c.strokeStyle = bc; c.stroke(); c.restore();
    }
  }
  // nose
  c.beginPath(); c.arc(f * 8, hy + 5, 2.2, f > 0 ? -0.6 : Math.PI - 1.6, f > 0 ? 1.6 : Math.PI + 0.6); c.lineWidth = 1.6; c.strokeStyle = shade(skin, -0.38); c.stroke();
  // cheeks + freckles
  c.fillStyle = 'rgba(255,110,120,.3)'; ell(c, f * 4.5 - 12, hy + 9, 3.6, 2.2); c.fill(); ell(c, f * 4.5 + 12, hy + 9, 3.6, 2.2); c.fill();
  if (L.freckles) { c.fillStyle = shade(skin, -0.35); for (const [dx, dy] of [[-13, 6], [-10, 8], [-14, 9], [10, 6], [13, 8], [11, 9]]) { circ(c, f * 4.5 + dx, hy + dy, 0.9); c.fill(); } }
  // mouth
  const mx = f * 5, my = hy + 9;
  c.lineWidth = 2.1; c.strokeStyle = INK;
  if (o.talking && Math.sin(t * 22) > -0.2) {
    c.beginPath(); c.ellipse(mx, my + 1.5, 3.6, 2.4 + Math.abs(Math.sin(t * 22)) * 1.6, 0, 0, TAU); fs(c, '#7a2a3a', 1.8);
  } else if (mood === 'sad') { c.beginPath(); c.arc(mx, my + 5, 3.6, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
  else if (mood === 'wow') { circ(c, mx, my + 2, 2.8); fs(c, '#7a2a3a', 1.8); }
  else if (mood === 'angry') { c.beginPath(); c.moveTo(mx - 4, my + 3); c.lineTo(mx + 4, my + 2); c.stroke(); }
  else if (mood === 'smug') { c.beginPath(); c.moveTo(mx - 4, my + 1); c.quadraticCurveTo(mx + 1, my + 4, mx + 5, my - 1); c.stroke(); }
  else { c.beginPath(); c.arc(mx, my, 4.2, 0.25, Math.PI - 0.25); c.stroke(); }
  if (L.lips) { c.fillStyle = 'rgba(214,70,100,.55)'; ell(c, mx, my + 3, 3, 1.3); c.fill(); }
  if (L.mustache) { c.beginPath(); c.moveTo(mx, my - 1); c.quadraticCurveTo(mx - 8, my - 5, mx - 11, my + 1); c.quadraticCurveTo(mx - 6, my, mx, my + 0.5); c.quadraticCurveTo(mx + 6, my, mx + 11, my + 1); c.quadraticCurveTo(mx + 8, my - 5, mx, my - 1); fs(c, L.mustache, 1.5); }
  if (L.beard) { c.beginPath(); c.moveTo(-15, hy + 4); c.quadraticCurveTo(-12, hy + 30, 0, hy + 32); c.quadraticCurveTo(12, hy + 30, 15, hy + 4); c.quadraticCurveTo(f * 5, hy + 16, -15, hy + 4); fs(c, L.beard, 2); }
  // glasses
  if (L.glasses) {
    c.lineWidth = 2; c.strokeStyle = INK;
    if (L.glasses === 'shades') { for (const k of [-1, 1]) { rr(c, f * 4.5 + k * 7 - 6, hy - 4, 12, 9, 3); fs(c, '#221c35', 2); } c.beginPath(); c.moveTo(f * 4.5 - 1, hy); c.lineTo(f * 4.5 + 1, hy); c.stroke(); }
    else if (L.glasses === 'monocle') { circ(c, f * 4.5 + f * 7, hy + 1, 6.5); c.stroke(); c.beginPath(); c.moveTo(f * 4.5 + f * 7, hy + 7.5); c.quadraticCurveTo(f * 14, hy + 18, f * 10, hy + 26); c.lineWidth = 1; c.stroke(); }
    else { circ(c, f * 4.5 - 7, hy + 1, 6); c.stroke(); circ(c, f * 4.5 + 7, hy + 1, 6); c.stroke(); c.beginPath(); c.moveTo(f * 4.5 - 1, hy + 1); c.lineTo(f * 4.5 + 1, hy + 1); c.stroke(); }
  }
  drawHat(c, L, f, hy, t);
}
function drawHair(c, L, f, hy) {
  const col = L.hairColor;
  switch (L.hair) {
    case 'tuft':
      c.beginPath(); c.moveTo(-17, hy - 6); c.quadraticCurveTo(-9, hy - 27, 0, hy - 20); c.quadraticCurveTo(4, hy - 31, 10, hy - 19); c.quadraticCurveTo(19, hy - 22, 18, hy - 6); c.quadraticCurveTo(0, hy - 14, -17, hy - 6); fs(c, col, 2); break;
    case 'bob':
      c.beginPath(); c.moveTo(-20, hy + 8); c.quadraticCurveTo(-24, hy - 23, 0, hy - 23); c.quadraticCurveTo(24, hy - 23, 20, hy + 8); c.lineTo(14, hy + 6); c.quadraticCurveTo(15, hy - 9, f * 7, hy - 10); c.quadraticCurveTo(-13, hy - 10, -14, hy + 6); c.closePath(); fs(c, col, 2); break;
    case 'curly':
      for (let i = 0; i < 8; i++) { const a = Math.PI * 0.95 + i * Math.PI / 6.6; circ(c, Math.cos(a) * 17, hy + Math.sin(a) * 15 - 3, 7); fs(c, col, 2); }
      break;
    case 'spiky':
      c.beginPath(); c.moveTo(-18, hy - 4);
      for (let i = 0; i <= 6; i++) { const x = -18 + i * 6; c.lineTo(x, hy - 15); c.lineTo(x + 3, hy - 30 + Math.abs(i - 3) * 2.6); }
      c.lineTo(18, hy - 4); c.quadraticCurveTo(0, hy - 13, -18, hy - 4); fs(c, col, 2); break;
    case 'long': case 'wavy':
      c.beginPath(); c.moveTo(-20, hy + 3); c.quadraticCurveTo(-22, hy - 24, 0, hy - 23); c.quadraticCurveTo(22, hy - 24, 20, hy + 3); c.quadraticCurveTo(f * 9, hy - 13, -20, hy + 3); fs(c, col, 2); break;
    case 'ponytail': case 'bun':
      c.beginPath(); c.moveTo(-19, hy); c.quadraticCurveTo(-21, hy - 23, 0, hy - 22); c.quadraticCurveTo(21, hy - 23, 19, hy); c.quadraticCurveTo(f * 8, hy - 14, -19, hy); fs(c, col, 2);
      if (L.hair === 'bun') { circ(c, 0, hy - 26, 8.5); fs(c, col, 2); }
      break;
    case 'mohawk':
      c.beginPath(); c.moveTo(-5, hy - 14); for (let i = 0; i < 5; i++) { c.lineTo(-6 + i * 3, hy - 36 + i * 1.5); c.lineTo(-3 + i * 3, hy - 20); } c.lineTo(8, hy - 15); c.closePath(); fs(c, col, 2); break;
    case 'bald': default: break;
  }
}
function drawHat(c, L, f, hy, t) {
  const h = L.hat, hc = L.hatColor || '#e8524a';
  if (!h || h === 'none') return;
  if (h === 'cap') {
    c.beginPath(); c.arc(0, hy - 6, 19, Math.PI, 0); c.closePath(); fs(c, hc);
    rr(c, f > 0 ? 5 : -29, hy - 9, 24, 5.5, 2.7); fs(c, shade(hc, -0.25));
    circ(c, 0, hy - 25, 2.6); fs(c, shade(hc, 0.3), 1.5);
  } else if (h === 'beanie') {
    c.beginPath(); c.arc(0, hy - 5, 20, Math.PI, 0); c.closePath(); fs(c, hc);
    rr(c, -20, hy - 10, 40, 8, 3); fs(c, shade(hc, 0.3));
    circ(c, 0, hy - 27, 5.5); fs(c, '#fff');
  } else if (h === 'flower') {
    for (let i = 0; i < 5; i++) { const a = i * TAU / 5 + t * 0.2; circ(c, 11 * f + Math.cos(a) * 5.5, hy - 14 + Math.sin(a) * 5.5, 4.4); fs(c, hc, 1.5); }
    circ(c, 11 * f, hy - 14, 3.2); fs(c, '#ffd84a', 1.5);
  } else if (h === 'crown') {
    c.beginPath(); c.moveTo(-14, hy - 13); c.lineTo(-14, hy - 28); c.lineTo(-7, hy - 20); c.lineTo(0, hy - 31); c.lineTo(7, hy - 20); c.lineTo(14, hy - 28); c.lineTo(14, hy - 13); c.closePath(); fs(c, '#ffcf3f');
    circ(c, 0, hy - 18, 2.6); fs(c, hc === '#ffcf3f' ? '#e8524a' : hc, 1.2);
  } else if (h === 'tophat') {
    rr(c, -21, hy - 18, 42, 6, 3); fs(c, hc);
    rr(c, -13, hy - 44, 26, 28, 3); fs(c, hc);
    c.fillStyle = '#e8524a'; c.fillRect(-12, hy - 24, 24, 4);
  } else if (h === 'bandana') {
    c.beginPath(); c.arc(0, hy - 4, 20, Math.PI * 1.02, -0.02); c.closePath(); fs(c, hc);
    c.beginPath(); c.moveTo(-f * 18, hy - 6); c.lineTo(-f * 28, hy - 2 + Math.sin(t * 5) * 2); c.lineTo(-f * 24, hy + 5); c.closePath(); fs(c, hc, 2);
    c.fillStyle = '#fff'; circ(c, -6, hy - 15, 1.7); c.fill(); circ(c, 4, hy - 18, 1.7); c.fill(); circ(c, 11, hy - 12, 1.7); c.fill();
  } else if (h === 'chef') {
    rr(c, -15, hy - 20, 30, 11, 3); fs(c, '#fff');
    circ(c, -9, hy - 28, 10); fs(c, '#fff'); circ(c, 9, hy - 28, 10); fs(c, '#fff'); circ(c, 0, hy - 34, 11); fs(c, '#fff');
  } else if (h === 'ranger') {
    ell(c, 0, hy - 13, 28, 6.5); fs(c, hc);
    c.beginPath(); c.moveTo(-13, hy - 14); c.quadraticCurveTo(-12, hy - 36, 0, hy - 33); c.quadraticCurveTo(12, hy - 36, 13, hy - 14); c.closePath(); fs(c, hc);
    c.fillStyle = '#e9d08a'; c.fillRect(-12, hy - 20, 24, 4);
  } else if (h === 'goggles') {
    c.lineWidth = 4.5; c.strokeStyle = '#5a4a3a'; c.beginPath(); c.arc(0, hy - 4, 20, Math.PI * 1.1, -0.1); c.stroke();
    for (const k of [-1, 1]) { circ(c, k * 7.5, hy - 16, 6.5); fs(c, '#9fe3ff'); }
  } else if (h === 'pirate') {
    c.beginPath(); c.moveTo(-24, hy - 10); c.quadraticCurveTo(0, hy - 46, 24, hy - 10); c.quadraticCurveTo(0, hy - 18, -24, hy - 10); fs(c, hc);
    c.fillStyle = '#fff'; circ(c, 0, hy - 24, 4); c.fill(); c.lineWidth = 1.5; c.strokeStyle = INK; c.stroke();
  } else if (h === 'wizard') {
    ell(c, 0, hy - 12, 26, 6); fs(c, hc);
    c.beginPath(); c.moveTo(-14, hy - 13); c.quadraticCurveTo(-4, hy - 40, -f * 10, hy - 56); c.quadraticCurveTo(6, hy - 36, 14, hy - 13); c.closePath(); fs(c, hc);
    c.fillStyle = '#ffd25a'; star(c, 2, hy - 26, 4, 1.8); c.fill();
  } else if (h === 'helmet') {
    c.beginPath(); c.arc(0, hy - 2, 22, Math.PI, 0); c.closePath(); fs(c, hc);
    rr(c, -23, hy - 5, 46, 6, 3); fs(c, shade(hc, -0.25)); c.fillStyle = 'rgba(255,255,255,.4)'; ell(c, -8, hy - 14, 5, 3); c.fill();
  } else if (h === 'bow') {
    c.save(); c.translate(f * 12, hy - 18);
    c.beginPath(); c.moveTo(0, 0); c.lineTo(-9, -6); c.lineTo(-9, 6); c.closePath(); c.moveTo(0, 0); c.lineTo(9, -6); c.lineTo(9, 6); c.closePath(); fs(c, hc, 2); circ(c, 0, 0, 2.6); fs(c, shade(hc, -0.2), 1.5); c.restore();
  } else if (h === 'headphones') {
    c.lineWidth = 4; c.strokeStyle = INK; c.beginPath(); c.arc(0, hy - 2, 21, Math.PI * 1.05, -0.05); c.stroke();
    c.lineWidth = 2.5; c.strokeStyle = hc; c.stroke(); rr(c, -24, hy - 6, 8, 14, 3); fs(c, hc); rr(c, 16, hy - 6, 8, 14, 3); fs(c, hc);
  } else if (h === 'fez') {
    c.beginPath(); c.moveTo(-10, hy - 16); c.lineTo(-8, hy - 32); c.lineTo(8, hy - 32); c.lineTo(10, hy - 16); c.closePath(); fs(c, hc);
    c.beginPath(); c.moveTo(0, hy - 32); c.quadraticCurveTo(-f * 8, hy - 30, -f * 10, hy - 20); c.lineWidth = 2; c.strokeStyle = '#ffd25a'; c.stroke();
  } else if (h === 'sunhat') {
    ell(c, 0, hy - 12, 32, 7); fs(c, hc);
    c.beginPath(); c.arc(0, hy - 14, 14, Math.PI, 0); c.closePath(); fs(c, hc); c.fillStyle = '#e8524a'; c.fillRect(-14, hy - 19, 28, 4);
  } else if (h === 'hood') {
    c.beginPath(); c.arc(0, hy - 1, 24, Math.PI * 0.9, Math.PI * 0.1, false); c.quadraticCurveTo(0, hy - 8, -23, hy + 6); fs(c, hc);
  }
}

// A look with every field filled (used by the creator, shop and copy-outfit)
const LOOK_DEFAULT = { skin: '#f2c9a0', hair: 'tuft', hairColor: '#6a3a22', hat: 'none', hatColor: '#e8524a', shirt: '#4a7bd8', pattern: 'plain', pants: '#3a3350', shoes: '#3b2f4a', scarf: null, extra: 'none', extraColor: '#e8524a', glasses: false, beard: null, mustache: null, freckles: false, eyes: 'round', brows: true, body: 'kid', lips: false, eyeColor: '#5b3a24' };
function fullLook(L) { return { ...LOOK_DEFAULT, ...L }; }
