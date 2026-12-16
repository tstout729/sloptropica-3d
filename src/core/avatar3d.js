// ============================================================
// AVATAR3D — the islanders as real 3D figures (three.js r170).
//
//   buildAvatar3D(look) -> { root, look, update(opts), dispose() }
//     root origin = feet, +Y up, faces +Z at rest. Built at in-game size:
//     ~110px tall for body 'kid' (tall/round/small follow the 2D BODY table).
//     update(opts) takes the same opts as drawAvatar plus opts.dt (seconds):
//     facing, walk, moving, air, climb, t, mood, talking, squash, spin, look:{x,y}, seed,
//     and optional viewYaw = Math.atan2(cameraX - x, cameraDistance) to keep the 3/4 view near screen edges.
//   avatarSnapshot(look, opts) -> { canvas, fx, fy, ppu }  cached offscreen render
//   avatarPortrait(look, mood) -> canvas                   head-and-shoulders, 3/4 view
//   drawAvatar(c, look, opts) is replaced so every 2D call site (comics, closet, shop,
//   creator, captions) shows the 3D figure. The old painter stays as drawAvatar2D.
//
// Soft sculpture with hand-painted faces, enamel eyes and layered flight clothing.
// Face paint uses a frontal projection in head space so it stays on the skin as the
// head turns. All accessories are attached to the same rig as the story characters.
//
// Draw calls: build() records every rigid piece against its rig node, then bakes them into ~5-8
// SkinnedMeshes (see BATCHING), one of them the outline. To animate a piece on its own, give it
// its own group() node.
//
// Sizes are game pixels. Head space: origin at the head centre, the face looks +Z.
// Hair and hats are modelled on a round "authoring" head (HX/HY/HZ) and then warped onto the real
// wide head (warpGeo), so every style keeps hugging it. Eyes, brows, mouth and glasses are placed
// directly on the real head with surfN().
// Anything asymmetric (monocle, flower, bow, smirk) is built on local -X, which is
// the camera side for facing +1; facing -1 mirrors the whole figure.
// ============================================================
const drawAvatar2D = typeof drawAvatar === 'function' ? drawAvatar : null;

const AV3 = (() => {
  const T3 = window.THREE;
  if (!T3 || typeof M3 === 'undefined') return null;
  const V3 = T3.Vector3, TAU3 = Math.PI * 2, DS = T3.DoubleSide;
  const BODY3 = { kid: [1.1, 1.02], tall: [1.02, 1.18], round: [1.31, 0.98], small: [1, 0.88] };
  const clamp3 = (v, a, b) => (v < a ? a : v > b ? b : v);
  const lerp3 = (a, b, t) => a + (b - a) * t;
  const smooth3 = (a, b, x) => { const t = clamp3((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  // authoring head (hair + hats are modelled on it)
  const HX = 21.7, HY = 20.2, HZ = 20.7;            // head radii
  const SC = [0, 2.0, -3.2], SR = [22.8, 22.2, 21.8];  // hair shell centre + radii (authoring space)
  const surfZ = (x, y) => HZ * Math.sqrt(Math.max(0, 1 - (x / HX) ** 2 - (y / HY) ** 2));
  const shellZ = (x, y) => SC[2] + SR[2] * Math.sqrt(Math.max(0, 1 - (x / SR[0]) ** 2 - ((y - SC[1]) / SR[1]) ** 2));
  // the real head: authoring space warped wider (fuller at the cheeks and jaw, a little narrower on top,
  // flatter under the chin). Separable: x' = x·Ax(y), y' = Fy(y), z' = z·Bz(y).
  const WX = 1.12, WY = 1.19, WZ = 1.075, CHIN = 0.048 / HY;
  const bulge = (y) => Math.exp(-(((y + 8) / 9.5) ** 2));
  const Ax = (y) => WX * (1 + 0.062 * bulge(y) - 0.10 * smooth3(-9, -21, y));
  const Bz = (y) => WZ * (1 + 0.05 * bulge(y));
  const Fy = (y) => WY * (y < 0 ? y + CHIN * y * y : y);
  const FyInv = (y2) => { const v = y2 / WY; return v >= 0 ? v : (-1 + Math.sqrt(Math.max(0, 1 + 4 * CHIN * v))) / (2 * CHIN); };
  const warpP = (p) => [p[0] * Ax(p[1]), Fy(p[1]), p[2] * Bz(p[1])];
  // face depth of the real head at (x, y), and its half-width at height y
  const surfN = (x2, y2) => { const y = FyInv(y2); return surfZ(x2 / Ax(y), y) * Bz(y); };
  const halfW = (y2) => { const y = FyInv(y2); return Ax(y) * HX * Math.sqrt(Math.max(0, 1 - (y / HY) ** 2)); };
  const HEAD_UP = 23.7;
  const ER = 7.2, EX = 10.1, EY = 0.35;
  const MY = -11.5, EYE_Z = surfN(EX, EY) - 1.35;
  const YAW = 0.75, HEAD_YAW = 0.36;
  const COVER = new Set(['cap', 'beanie', 'tophat', 'bandana', 'chef', 'ranger', 'pirate', 'wizard', 'helmet', 'fez', 'sunhat', 'hood']);
  const HAIRS3 = new Set(['tuft', 'bob', 'curly', 'spiky', 'long', 'wavy', 'ponytail', 'bun', 'mohawk']);
  const HATS3 = new Set(['cap', 'beanie', 'tophat', 'bandana', 'chef', 'ranger', 'pirate', 'wizard', 'helmet', 'fez', 'sunhat', 'hood', 'crown', 'goggles', 'bow', 'flower', 'headphones']);
  const LOW_HATS = new Set(['cap', 'beanie', 'bandana', 'chef', 'ranger', 'pirate', 'wizard', 'helmet', 'sunhat', 'goggles']);
  const INK3 = '#241b33';

  // ---------- colour helpers ----------
  const shC = new Map();
  function sh(hex, a) {
    const k = hex + '|' + a; let v = shC.get(k); if (v) return v;
    const c = new T3.Color(hex); c.lerp(a > 0 ? new T3.Color(1, 1, 1) : new T3.Color(0, 0, 0), Math.abs(a));
    v = '#' + c.getHexString(); shC.set(k, v); return v;
  }
  function lum(hex) { const c = new T3.Color(hex); return 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b; }

  // ---------- geometry helpers ----------
  const _m = new T3.Matrix4(), _q = new T3.Quaternion(), _e = new T3.Euler(), _v = new V3(), _s = new V3(), _up = new V3(0, 1, 0), _fz = new V3(0, 0, 1);
  const G = (key, make) => M3.geo('av3:' + key, make);
  const SPH = () => G('sph', () => new T3.SphereGeometry(1, 16, 12));
  const SPH_LO = () => G('sphLo', () => new T3.SphereGeometry(1, 12, 9));
  function prep(g) {
    const h = g.index ? g.toNonIndexed() : g.clone();
    for (const a of Object.keys(h.attributes)) if (!['position', 'normal', 'uv'].includes(a)) h.deleteAttribute(a);
    if (!h.attributes.uv) h.setAttribute('uv', new T3.Float32BufferAttribute(new Float32Array(h.attributes.position.count * 2), 2));
    if (!h.attributes.normal) h.computeVertexNormals();
    h.clearGroups();
    return h;
  }
  function xf(g, p = [0, 0, 0], s = 1, r = [0, 0, 0], order = 'XYZ') {
    const h = prep(g);
    _e.set(r[0], r[1], r[2], order); _q.setFromEuler(_e);
    _m.compose(_v.set(p[0], p[1], p[2]), _q, typeof s === 'number' ? _s.set(s, s, s) : _s.set(s[0], s[1], s[2]));
    h.applyMatrix4(_m); return h;
  }
  // orient the shape's +Y axis along dir
  function xfDir(g, p, s, dir, roll = 0) {
    const h = prep(g); const d = new V3(dir[0], dir[1], dir[2]).normalize();
    _q.setFromUnitVectors(_up, d); if (roll) _q.multiply(new T3.Quaternion().setFromAxisAngle(_up, roll));
    _m.compose(_v.set(p[0], p[1], p[2]), _q, typeof s === 'number' ? _s.set(s, s, s) : _s.set(s[0], s[1], s[2]));
    h.applyMatrix4(_m); return h;
  }
  const E = (p, s, r) => xf(SPH(), p, s, r);
  // parts: geometry or [geometry, slot]; result has one group per slot (materialIndex = slot)
  function merge(parts) {
    const by = new Map();
    for (const p of parts) { if (!p) continue; const [g, s] = Array.isArray(p) ? p : [p, 0]; const h = g.index || g.groups.length ? prep(g) : g; if (!by.has(s)) by.set(s, []); by.get(s).push(h.index ? prep(h) : h); }
    const slots = [...by.keys()].sort((a, b) => a - b);
    const per = slots.map((s) => { const l = by.get(s); return l.length === 1 ? l[0] : T3.BufferGeometryUtils.mergeGeometries(l, false); });
    if (slots.length === 1 && slots[0] === 0) return per[0];
    const g = T3.BufferGeometryUtils.mergeGeometries(per, true);
    g.groups.forEach((gr, i) => { gr.materialIndex = slots[i]; });
    return g;
  }
  // authoring head space -> real head space (positions, and normals by the inverse-transpose Jacobian)
  const _J = new T3.Matrix3();
  function warpGeo(g) {
    const h = g.clone(), p = h.attributes.position, n = h.attributes.normal, e = 0.01;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Ax(y), b = Bz(y);
      if (n) {
        const da = (Ax(y + e) - Ax(y - e)) / (2 * e), db = (Bz(y + e) - Bz(y - e)) / (2 * e), df = (Fy(y + e) - Fy(y - e)) / (2 * e);
        _J.set(a, x * da, 0, 0, df, 0, 0, z * db, b).invert().transpose();
        _v.set(n.getX(i), n.getY(i), n.getZ(i)).applyMatrix3(_J).normalize(); n.setXYZ(i, _v.x, _v.y, _v.z);
      }
      p.setXYZ(i, x * a, Fy(y), z * b);
    }
    h.computeBoundingSphere(); return h;
  }
  const v2 = (pts) => pts.map(([x, y]) => new T3.Vector2(x, y));
  const tube = (pts, r, seg = 16, rs = 6) => new T3.TubeGeometry(new T3.CatmullRomCurve3(pts.map(([x, y, z]) => new V3(x, y, z))), seg, r, rs, false);
  // closed flat ring (brims): runs counter-clockwise so normals face out; droop bends the outer edge down
  function ringGeo(rIn, rOut, th, droop = 0, segs = 44) {
    const P = [], n = 10, dy = (r) => -droop * ((r - rIn) / (rOut - rIn)) ** 2;
    for (let i = 0; i <= n; i++) { const r = lerp3(rIn, rOut, i / n); P.push([r, dy(r) - th / 2]); }
    for (let i = 1; i < 6; i++) { const a = -Math.PI / 2 + (i / 6) * Math.PI; P.push([rOut + Math.cos(a) * th * 0.55, dy(rOut) + Math.sin(a) * th / 2]); }
    for (let i = n; i >= 0; i--) { const r = lerp3(rIn, rOut, i / n); P.push([r, dy(r) + th / 2]); }
    return new T3.LatheGeometry(v2(P), segs);
  }
  // a tapered, rounded spike (hair clumps), unit height along +Y, bends toward +Z
  function spikeGeo(bend = 0) {
    return G('spike' + bend, () => {
      const g = new T3.LatheGeometry(v2([[0, -0.32], [0.5, -0.27], [0.86, -0.12], [1, 0.08], [0.95, 0.3], [0.78, 0.52], [0.52, 0.74], [0.27, 0.9], [0.08, 0.99], [0, 1]]), 12);
      if (bend) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setZ(i, p.getZ(i) + bend * Math.max(0, y) ** 2); } g.computeVertexNormals(); }
      return g;
    });
  }
  const SP = (p, len, rad, dir, bend = 0, flat = 1, roll = 0) => xfDir(spikeGeo(bend), p, [rad * flat, len, rad], dir, roll);

  // ============================================================
  // SCULPTING — soft forms (head, hair, hands, beards) are modelled as blobs that melt into each other
  // (signed distance fields joined by a smooth union) and meshed once per shape with surface nets.
  // A blob is { c: centre, R: bounding radius, f(x, y, z): distance to its surface (negative inside) }.
  // ============================================================
  const _rm = new T3.Matrix4();
  const rotOf = (q) => { const e = _rm.makeRotationFromQuaternion(q).elements; return [e[0], e[1], e[2], e[4], e[5], e[6], e[8], e[9], e[10]]; };
  // an ellipsoid; same arguments as E(p, s, r)
  function sdE(c, s, r) {
    const S = typeof s === 'number' ? [s, s, s] : s, m = r && (r[0] || r[1] || r[2]) ? rotOf(_q.setFromEuler(_e.set(r[0], r[1], r[2], 'XYZ'))) : null, mn = Math.min(S[0], S[1], S[2]);
    return { c, R: Math.max(S[0], S[1], S[2]), f(x, y, z) {
      let dx = x - c[0], dy = y - c[1], dz = z - c[2];
      if (m) { const lx = dx * m[0] + dy * m[1] + dz * m[2], ly = dx * m[3] + dy * m[4] + dz * m[5]; dz = dx * m[6] + dy * m[7] + dz * m[8]; dx = lx; dy = ly; }
      const ax = dx / S[0], ay = dy / S[1], az = dz / S[2], k0 = Math.sqrt(ax * ax + ay * ay + az * az); if (k0 < 1e-5) return -mn;
      const bx = ax / S[0], by = ay / S[1], bz = az / S[2];
      return (k0 * (k0 - 1)) / Math.sqrt(bx * bx + by * by + bz * bz);
    } };
  }
  // a rounded, tapering lock of hair; same arguments as SP(p, len, rad, dir, bend, flat, roll)
  const SPK = [[-0.32, 0], [-0.27, 0.5], [-0.12, 0.86], [0.08, 1], [0.3, 0.95], [0.52, 0.78], [0.74, 0.52], [0.9, 0.27], [0.99, 0.08], [1, 0]]; // [height, radius]
  function spkR(y) { for (let i = 1; i < SPK.length; i++) if (y <= SPK[i][0]) { const a = SPK[i - 1], b = SPK[i]; return a[1] + ((b[1] - a[1]) * (y - a[0])) / (b[0] - a[0]); } return 0; }
  function sdSP(p, len, rad, dir, bend = 0, flat = 1, roll = 0) {
    const d = new V3(dir[0], dir[1], dir[2]).normalize(), q = new T3.Quaternion().setFromUnitVectors(_up, d); if (roll) q.multiply(new T3.Quaternion().setFromAxisAngle(_up, roll));
    const m = rotOf(q), sx = rad * flat, sc = Math.min(sx, rad);
    return { c: [p[0] + d.x * len * 0.34, p[1] + d.y * len * 0.34, p[2] + d.z * len * 0.34], R: len * 0.7 + rad * (1 + Math.abs(bend)), f(x, y, z) {
      const dx = x - p[0], dy = y - p[1], dz = z - p[2];
      const uy = (dx * m[3] + dy * m[4] + dz * m[5]) / len, ux = (dx * m[0] + dy * m[1] + dz * m[2]) / sx, uz = (dx * m[6] + dy * m[7] + dz * m[8]) / rad - bend * (uy > 0 ? uy * uy : 0);
      const rr = Math.sqrt(ux * ux + uz * uz);
      if (uy < -0.32) return Math.hypot(rr * sc, (-0.32 - uy) * len);
      if (uy > 1) return Math.hypot(rr * sc, (uy - 1) * len);
      return (rr - spkR(uy)) * sc * 0.9;
    } };
  }
  // the scalp: the hair shell above a cut height, with a rounded edge
  function sdShell(th) {
    const cut = SC[1] + SR[1] * Math.cos(th), e = sdE(SC, SR);
    return { c: SC, R: e.R, f(x, y, z) { const a = e.f(x, y, z), b = cut - y, h = Math.max(1.6 - Math.abs(a - b), 0) / 1.6; return Math.max(a, b) + h * h * 0.4; } };
  }
  // smooth union of blobs: k is how far they melt into each other
  function sdField(prims, k) {
    return (x, y, z) => {
      let d = 1e9;
      for (let i = 0; i < prims.length; i++) {
        const p = prims[i], bx = x - p.c[0], by = y - p.c[1], bz = z - p.c[2], lim = d + k + p.R;
        if (lim > 0 && bx * bx + by * by + bz * bz > lim * lim) continue;
        const v = p.f(x, y, z), h = Math.max(k - Math.abs(d - v), 0) / k; d = Math.min(d, v) - h * h * k * 0.25;
      }
      return d;
    };
  }
  const SN_CO = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]], SN_ED = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  // mesh the surface f = 0 inside the box lo..hi. Normals come from the field's gradient, so shading is smooth at any
  // cell size; the 'ao' attribute says how open each point is (creases between blobs come out darker).
  // o.cull(x, y, z) -> true for points that can never be seen (triangles made only of those are dropped).
  function sculpt(f, lo, hi, cell, o = {}) {
    const nx = Math.ceil((hi[0] - lo[0]) / cell) + 1, ny = Math.ceil((hi[1] - lo[1]) / cell) + 1, nz = Math.ceil((hi[2] - lo[2]) / cell) + 1, nxy = nx * ny;
    const val = new Float32Array(nxy * nz);
    for (let z = 0, i = 0; z < nz; z++) for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++, i++) val[i] = f(lo[0] + x * cell, lo[1] + y * cell, lo[2] + z * cell);
    const vid = new Int32Array(nxy * nz).fill(-1), P = [], cv = new Float32Array(8);
    for (let z = 0; z < nz - 1; z++) for (let y = 0; y < ny - 1; y++) for (let x = 0; x < nx - 1; x++) {
      const i0 = x + y * nx + z * nxy; let mask = 0;
      for (let c = 0; c < 8; c++) { const v = val[i0 + SN_CO[c][0] + SN_CO[c][1] * nx + SN_CO[c][2] * nxy]; cv[c] = v; if (v < 0) mask |= 1 << c; }
      if (mask === 0 || mask === 255) continue;
      let sx = 0, sy = 0, sz = 0, n = 0;
      for (let e = 0; e < 12; e++) {
        const a = SN_ED[e][0], b = SN_ED[e][1]; if ((cv[a] < 0) === (cv[b] < 0)) continue;
        const t = cv[a] / (cv[a] - cv[b]), A = SN_CO[a], B = SN_CO[b];
        sx += A[0] + (B[0] - A[0]) * t; sy += A[1] + (B[1] - A[1]) * t; sz += A[2] + (B[2] - A[2]) * t; n++;
      }
      vid[i0] = P.length / 3; P.push(lo[0] + (x + sx / n) * cell, lo[1] + (y + sy / n) * cell, lo[2] + (z + sz / n) * cell);
    }
    const nv = P.length / 3, nrm = new Float32Array(nv * 3), ao = new Float32Array(nv), hid = o.cull ? new Uint8Array(nv) : null;
    const e = cell * 0.5, h1 = o.ao1 ?? 2.5, h2 = o.ao2 ?? 6, aoMin = o.aoMin ?? 0.5;
    for (let i = 0; i < nv; i++) {
      const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2];
      let gx = f(x + e, y, z) - f(x - e, y, z), gy = f(x, y + e, z) - f(x, y - e, z), gz = f(x, y, z + e) - f(x, y, z - e);
      const l = Math.hypot(gx, gy, gz) || 1; gx /= l; gy /= l; gz /= l;
      nrm[i * 3] = gx; nrm[i * 3 + 1] = gy; nrm[i * 3 + 2] = gz;
      const a = 0.5 * clamp3(f(x + gx * h1, y + gy * h1, z + gz * h1) / h1, 0, 1) + 0.5 * clamp3(f(x + gx * h2, y + gy * h2, z + gz * h2) / h2, 0, 1);
      ao[i] = lerp3(aoMin, 1, a * a * (3 - 2 * a));
      if (hid) hid[i] = o.cull(x, y, z) ? 1 : 0;
    }
    // one quad across every grid edge the surface crosses, wound to face out of the solid
    const idx = [];
    const quad = (a, b, c, d) => {
      if (a < 0 || b < 0 || c < 0 || d < 0) return;
      if (hid && hid[a] && hid[b] && hid[c] && hid[d]) return;
      const ux = P[b * 3] - P[a * 3], uy = P[b * 3 + 1] - P[a * 3 + 1], uz = P[b * 3 + 2] - P[a * 3 + 2], vx = P[d * 3] - P[a * 3], vy = P[d * 3 + 1] - P[a * 3 + 1], vz = P[d * 3 + 2] - P[a * 3 + 2];
      const dot = (uy * vz - uz * vy) * (nrm[a * 3] + nrm[c * 3]) + (uz * vx - ux * vz) * (nrm[a * 3 + 1] + nrm[c * 3 + 1]) + (ux * vy - uy * vx) * (nrm[a * 3 + 2] + nrm[c * 3 + 2]);
      if (dot >= 0) idx.push(a, b, c, a, c, d); else idx.push(a, c, b, a, d, c);
    };
    for (let z = 1; z < nz - 1; z++) for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) {
      const i0 = x + y * nx + z * nxy, in0 = val[i0] < 0;
      if (in0 !== (val[i0 + 1] < 0)) quad(vid[i0 - nx - nxy], vid[i0 - nxy], vid[i0], vid[i0 - nx]);
      if (in0 !== (val[i0 + nx] < 0)) quad(vid[i0 - 1 - nxy], vid[i0 - nxy], vid[i0], vid[i0 - 1]);
      if (in0 !== (val[i0 + nxy] < 0)) quad(vid[i0 - 1 - nx], vid[i0 - nx], vid[i0], vid[i0 - 1]);
    }
    // keep only the vertices that are used
    const map = new Int32Array(nv).fill(-1); let m = 0;
    for (let i = 0; i < idx.length; i++) { const v = idx[i]; if (map[v] < 0) map[v] = m++; idx[i] = map[v]; }
    const pos2 = new Float32Array(m * 3), nrm2 = new Float32Array(m * 3), ao2 = new Float32Array(m);
    for (let i = 0; i < nv; i++) { const j = map[i]; if (j < 0) continue; pos2[j * 3] = P[i * 3]; pos2[j * 3 + 1] = P[i * 3 + 1]; pos2[j * 3 + 2] = P[i * 3 + 2]; nrm2[j * 3] = nrm[i * 3]; nrm2[j * 3 + 1] = nrm[i * 3 + 1]; nrm2[j * 3 + 2] = nrm[i * 3 + 2]; ao2[j] = ao[i]; }
    const g = new T3.BufferGeometry();
    g.setAttribute('position', new T3.BufferAttribute(pos2, 3)); g.setAttribute('normal', new T3.BufferAttribute(nrm2, 3));
    g.setAttribute('uv', new T3.BufferAttribute(new Float32Array(m * 2), 2)); g.setAttribute('ao', new T3.BufferAttribute(ao2, 1));
    g.setIndex(new T3.BufferAttribute(m > 65535 ? new Uint32Array(idx) : new Uint16Array(idx), 1));
    g.computeBoundingSphere(); return g;
  }
  // mesh a list of blobs; the box is taken from the blobs unless o.lo / o.hi say otherwise
  function sculptOf(prims, k, cell, o = {}) {
    const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], pad = k + cell * 2;
    for (const p of prims) for (let a = 0; a < 3; a++) { lo[a] = Math.min(lo[a], p.c[a] - p.R - pad); hi[a] = Math.max(hi[a], p.c[a] + p.R + pad); }
    return sculpt(o.f || sdField(prims, k), o.lo || lo, o.hi || hi, cell, o);
  }

  // ---------- motion helpers ----------
  // damped spring, implicit so it never blows up at low frame rates: s = [value, velocity]
  function spring(s, target, dt, hz, damp) {
    const w = TAU3 * hz, f = 1 + 2 * dt * damp * w, hoo = dt * w * w, hhoo = dt * hoo, di = 1 / (f + hhoo);
    const x = (f * s[0] + dt * s[1] + hhoo * target) * di, v = (s[1] + hoo * (target - s[0])) * di;
    s[0] = x; s[1] = v; return x;
  }
  // two-bone leg: the ankle goes to (dz forward, dy up) from the hip. out = [hip pitch, knee bend] as rotation.x values
  function legIK(dz, dy, l1, l2, out) {
    const d = clamp3(Math.hypot(dz, dy), Math.abs(l1 - l2) + 0.6, (l1 + l2) * 0.9995);
    const a = Math.atan2(dz, -dy), b = Math.acos(clamp3((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
    out[0] = -(a + b); out[1] = Math.PI - Math.acos(clamp3((l1 * l1 + l2 * l2 - d * d) / (2 * l1 * l2), -1, 1));
  }
  // jump poses as [rising, hanging at the top, falling]. Legs: [forward px, down as a share of leg length, foot pitch]; arms: [swing, spread, elbow]
  const AIR_LEAD = [[3, -0.86, 0.5], [7.5, -0.5, 0.1], [5, -0.8, -0.15]], AIR_TRAIL = [[-5, -0.97, 0.9], [-3.5, -0.66, 0.7], [-5.5, -0.9, 0.5]];
  // (a big head hides anything raised above the shoulders, so the arms stay out to the sides and below it)
  const AIR_UP = [[-1.3, 0.5, -0.55], [-0.5, 1.2, -0.3], [-0.35, 1.38, -0.4]], AIR_LOW = [[0.95, 0.4, -0.3], [0.1, 1.15, -0.35], [-0.2, 1.35, -0.45]];
  const LOOSE_HATS = new Set(['cap', 'crown', 'tophat', 'chef', 'ranger', 'pirate', 'wizard', 'helmet', 'fez', 'sunhat']);

  // ---------- materials ----------
  // the outline colour of a part comes from its material colour, or from the colour a textured material stands for
  const INKOF = new WeakMap();
  const inked = (m, hex) => { INKOF.set(m, hex); return m; };
  const skinM = (s) => M3.std(s, { rough: 0.7, glow: 0.035 });
  const clothM = (c, rough = 0.86) => M3.std(c, { rough, tex: 'fabric' });
  const hatM = (c, o = {}) => M3.std(c, { rough: o.rough ?? 0.72, metal: o.metal, glow: o.glow, emissive: o.emissive, tex: o.tex, map: o.map, side: DS });
  const GOLD = () => M3.std('#ffcf3f', { rough: 0.32, metal: 0.45, glow: 0.14, emissive: '#ffb21a' });
  const xmats = new Map();
  function decalM(color, o = {}) { // small face decals: no shadow, polygon offset against the skin
    const k = color + JSON.stringify(o); let m = xmats.get(k); if (m) return m;
    m = new T3.MeshStandardMaterial({ color: new T3.Color(color), roughness: o.rough ?? 0.5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    if (o.glow) { m.emissive = new T3.Color(color); m.emissiveIntensity = o.glow; }
    xmats.set(k, m); return m;
  }

  // ---------- textures ----------
  // Projected across the sculpt, never floating geometry. Back vertices sample
  // the plain bottom margin. Multiplicative colour also works on dark complexions.
  function complexion(freckles) {
    return M3.canvasTex('complexion:' + freckles, 512, 512, (c) => {
      c.fillStyle = '#fff'; c.fillRect(0, 0, 512, 512);
      c.translate(256, 256); c.scale(8, -8);
      function wash(x, y, w, h, rgb, strength) {
        c.save(); c.translate(x, y); c.scale(w, h);
        const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
        g.addColorStop(0, 'rgba(' + rgb + ',' + strength + ')');
        g.addColorStop(1, 'rgba(' + rgb + ',0)');
        c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore();
      }
      for (const k of [-1, 1]) {
        wash(k * 14, -6.6, 9.4, 5.2, '255,72,96', 0.56);
        wash(k * EX, EY + 2, 9.8, 8.6, '108,35,56', 0.47);
        if (freckles) for (const [x, y, r] of [[10.5,-6.2,.63],[13.4,-7.8,.72],[16.6,-6.1,.81],[13.8,-5.4,.43],[18,-8.3,.46]]) {
          c.fillStyle = 'rgba(99,37,26,.65)'; c.beginPath(); c.arc(k * x, y, r, 0, TAU3); c.fill();
        }
      }
      wash(0, -6, 3.6, 3.1, '255,87,72', 0.58);
      wash(0, -14.1, 5, 1.25, '167,58,47', 0.34);
    });
  }
  const hairTex = () => M3.canvasTex('combed', 256, 256, (c, w, h) => {
    const gloss = c.createLinearGradient(0, 0, 0, h);
    for (const [v, color] of [[0,'#ccc'],[.24,'#f7f4ef'],[.4,'#fff'],[.53,'#d4c9cb'],[.8,'#baabb8'],[1,'#8f8796']]) gloss.addColorStop(v, color);
    c.fillStyle = gloss; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 105; i++) {
      const x = M3.hsh(i) * w, bend = (x - 128) * 0.22;
      c.strokeStyle = i % 3 ? 'rgba(52,26,55,.18)' : 'rgba(255,244,215,.38)';
      c.lineWidth = 0.7 + M3.hsh(i * 7) * 3;
      c.beginPath(); c.moveTo(x - bend, 0); c.bezierCurveTo(x + 9, 88, x - 14, 166, x + bend, h); c.stroke();
    }
  });
  function shirtTex(col, pat) {
    return M3.canvasTex(`av3shirt4|${col}|${pat}`, 256, 128, (c, w, h) => {
      const pc = lum(col) > 0.62 ? sh(col, -0.3) : sh(col, 0.38);
      c.fillStyle = col; c.fillRect(0, 0, w, h);
      c.fillStyle = pc;
      if (pat === 'stripe') for (let y = 8; y < h; y += 26) c.fillRect(0, y, w, 11);
      else if (pat === 'dots') { for (let r = 0, y = 10; y < h; y += 22, r++) for (let x = (r % 2) * 12; x < w + 12; x += 24) { c.beginPath(); c.arc(x, y, 4.6, 0, TAU3); c.fill(); } }
      else if (pat === 'plaid') {
        c.globalAlpha = 0.55; for (let x = 0; x < w; x += 28) c.fillRect(x, 0, 10, h); for (let y = 4; y < h; y += 28) c.fillRect(0, y, w, 10);
        c.globalAlpha = 0.35; c.fillStyle = sh(col, -0.35); for (let x = 20; x < w; x += 28) c.fillRect(x, 0, 3, h); for (let y = 22; y < h; y += 28) c.fillRect(0, y, w, 3);
        c.globalAlpha = 1;
      } else if (pat === 'star') {
        const x = w * 0.5, y = h * 0.52, R = 24, r = 10; c.beginPath();
        for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r : R; c.lineTo(x + Math.cos(a) * rr * 0.62, y + Math.sin(a) * rr); }
        c.closePath(); c.fill();
      } else if (pat === 'heart') {
        const x = w * 0.5, y = h * 0.36; c.beginPath(); c.moveTo(x, y + 38);
        c.bezierCurveTo(x - 22, y + 18, x - 20, y - 7, x, y + 6); c.bezierCurveTo(x + 20, y - 7, x + 22, y + 18, x, y + 38); c.fill();
      }
      // Over-under weave and sewn lines along the lower edge.
      c.fillStyle = 'rgba(30,13,57,.14)';
      for (let y = 0; y < h; y += 3) for (let x = y % 2 * 3; x < w; x += 6) c.fillRect(x, y, 3, 1.5);
      c.fillStyle = 'rgba(255,245,209,.68)';
      for (let x = 0; x < w; x += 7) c.fillRect(x, h - 19, 4, 1.7);
      const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(0,0,0,.2)'); g.addColorStop(0.22, 'rgba(0,0,0,0)'); g.addColorStop(0.93, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.12)');
      c.fillStyle = g; c.fillRect(0, 0, w, h);
    });
  }
  const dotsTex = (col) => M3.canvasTex('av3dots|' + col, 256, 128, (c, w, h) => {
    c.fillStyle = col; c.fillRect(0, 0, w, h); c.fillStyle = '#fffaf0';
    for (let r = 0, y = 8; y < h; y += 18, r++) for (let x = (r % 2) * 11; x < w + 11; x += 22) { c.beginPath(); c.arc(x, y, 3.6, 0, TAU3); c.fill(); }
  });
  // six stitched panels for the cap crown (sphere UV: u runs round the head)
  const capTex = (col) => M3.canvasTex('av3cap|' + col, 256, 128, (c, w, h) => {
    c.fillStyle = col; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(0,0,0,.05)'; for (let i = 0; i < w; i += 3) c.fillRect(i, 0, 1, h);
    for (let k = 0; k < 6; k++) {
      const x = ((k + 0.5) / 6) * w;
      c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(x - 1.5, 0, 3, h);
      c.fillStyle = 'rgba(255,255,255,.35)'; for (let y = 6; y < h; y += 8) { c.fillRect(x - 5, y, 1.5, 4); c.fillRect(x + 3.5, y, 1.5, 4); }
    }
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,255,255,.08)'); g.addColorStop(1, 'rgba(0,0,0,.12)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  });
  const wingTex = () => M3.canvasTex('av3wing', 128, 128, (c, w, h) => {
    const g = c.createLinearGradient(0, h, w, 0); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(0.5, 'rgba(190,240,255,.65)'); g.addColorStop(1, 'rgba(255,200,250,.5)');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 3;
    for (const [x, y] of [[0.95, 0.75], [0.8, 0.3], [0.5, 0.05]]) { c.beginPath(); c.moveTo(0, h); c.quadraticCurveTo(w * x * 0.4, h * (y + 0.3), w * x, h * y); c.stroke(); }
  });

  // ---------- body dimensions ----------
  // small shirt: a soft rounded block, a touch wider at the hem than at the shoulders
  const PROF = [[10.7, 0], [11.6, 0.1], [10.7, 0.32], [10.9, 0.56], [11.6, 0.72], [11.7, 0.85], [10.2, 0.95], [7.2, 1]];
  function profR(t) {
    if (t <= 0) return PROF[0][0] - t * 9;
    if (t >= 1) return PROF[PROF.length - 1][0];
    let i = 0; while (i < PROF.length - 2 && PROF[i + 1][1] < t) i++;
    const p1 = PROF[i], p2 = PROF[i + 1], a = PROF[Math.max(0, i - 1)][0], d = PROF[Math.min(PROF.length - 1, i + 2)][0], b = p1[0], c = p2[0];
    const u = (t - p1[1]) / (p2[1] - p1[1]);
    return 0.5 * (2 * b + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (-a + 3 * b - 3 * c + d) * u * u * u);
  }
  function dims(L) {
    const key = BODY3[L.body] ? L.body : 'kid', [bw, bh] = BODY3[key];
    const hipY = 28 * bh, shY = hipY + 22 * bh, hem = hipY - 2.5;
    const D = { key, bw, bh, hipY, shY, hem, Ht: shY + 2.5 - hem, legW: bw > 1.2 ? 1.14 : 1, ankle: 4.4 };
    D.rAt = (y) => profR((y - D.hem) / D.Ht) * bw;
    D.zAt = (y) => D.rAt(y) * 0.8;
    D.headPivot = shY + 1; D.headY = D.headPivot + HEAD_UP;
    return D;
  }
  // lathe around the torso; t0..t1 are profile fractions (negative = below the hem), off = radial offset
  function torsoLathe(D, key, off, t0, t1, ph0 = Math.PI, phL = TAU3, segs = 36) {
    return G(`torso2:${D.key}:${key}`, () => {
      const P = [], n = 24;
      for (let i = 0; i <= n; i++) { const t = lerp3(t0, t1, i / n); P.push([profR(t) * D.bw + off, D.hem + t * D.Ht]); }
      const g = new T3.LatheGeometry(v2(P), segs, ph0, phL); g.scale(1, 1, 0.8); return g;
    });
  }

  // ============================================================
  // HAIR (authoring head space; warped onto the real head by hairW). Returns merged geometry; covering hats drop the 'top' clumps.
  // ============================================================
  const TH_SHORT = Math.acos(-5.2 / SR[1]);
  const HAIR_K = { tuft: 2.2, bob: 2.6, curly: 2.4, spiky: 1.2, long: 3, wavy: 2.4, ponytail: 2.4, bun: 2.6, mohawk: 1.8 }; // how far the clumps melt together
  function hairPrims(style, hatted) {
    const P = [], add = (g) => P.push(g), top = (g) => { if (!hatted) P.push(g); };
    const shell = (th = TH_SHORT) => add(sdShell(th));
    // fringe clumps sit on the forehead; a covering hat hides them: [x, y, sx, sy, sz, roll]
    const fringe = (list) => list.forEach(([x, y, sx, sy, sz, rz]) => { if (hatted) return; add(sdE([x, y, Math.max(surfZ(x, y), shellZ(x, y) - 2) - sz * 0.25], [sx, sy, sz], [0.35, (x / HX) * 0.7, rz])); });
    const back = (y0, y1, wide = 1) => { // long back + side curtains
      add(sdE([0, (y0 + y1) / 2, -11], [21 * wide, (y0 - y1) / 2 + 4, 13]));
      for (const k of [-1, 1]) add(sdE([k * 19.5 * wide, (y0 + y1) / 2 + 2, -3], [7.5, (y0 - y1) / 2 + 3, 13], [0, 0, k * 0.06]));
    };
    switch (style) {
      case 'tuft':
        shell();
        fringe([[-11, 14.5, 7, 4.4, 4.2, 0.6], [-3.5, 16.5, 7, 4.6, 4.4, 0.15], [5, 16, 6.6, 4.4, 4.2, -0.35], [12.5, 13.5, 5.4, 4.2, 3.8, -0.75]]);
        top(sdSP([-5, 21, 4], 13, 5.8, [-0.35, 1, 0.65], 0.45)); top(sdSP([3, 22.5, 2], 16, 6.4, [0.15, 1, 0.45], 0.55)); top(sdSP([10, 20, 1], 11, 5, [0.75, 1, 0.35], 0.35));
        break;
      case 'bob':
        shell(Math.acos(-14 / SR[1]));
        for (const k of [-1, 1]) add(sdE([k * 19.6, -4, -1], [7.2, 15.5, 14.5], [0, 0, -k * 0.08]));
        add(sdE([0, -3, -12], [21.5, 16.5, 13]));
        if (!hatted) add(sdE([0, 17, 12.5], [18.5, 6.4, 8.5], [0.45, 0, 0]));
        break;
      case 'curly': {
        shell(Math.acos(-2 / SR[1]));
        const N = 34;
        for (let i = 0; i < N; i++) {
          const yN = 1 - ((i + 0.5) / N) * 1.3, r = Math.sqrt(Math.max(0, 1 - yN * yN)), a = i * 2.39996;
          const px = Math.cos(a) * r * SR[0] * 0.97, py = SC[1] + yN * SR[1] * 0.97, pz = SC[2] + Math.sin(a) * r * SR[2] * 0.97;
          if (pz > 4 && py < 13) continue;
          const g = sdE([px, py, pz], 5.6 + M3.hsh(i) * 1.6);
          if (py > 3) top(g); else add(g);
        }
        fringe([[-9, 15.5, 5.5, 5, 5, 0], [0, 17, 5.8, 5.2, 5, 0], [9, 15.5, 5.5, 5, 5, 0]]);
        break;
      }
      case 'spiky':
        shell();
        fringe([[-9, 15.5, 6, 4, 4, 0.5], [0, 17, 6, 4.2, 4, 0], [9, 15.5, 6, 4, 4, -0.5]]);
        // swept-back clumps: rings of rounded spikes, longest on the crown
        for (const [el, n, len, rad, az0] of [[0.25, 3, 13, 4.6, 0.3], [0.62, 6, 12, 4.4, 0], [1.0, 7, 10, 4.2, 0.45], [1.35, 6, 8, 3.8, 0.1]]) {
          for (let i = 0; i < n; i++) {
            const az = az0 + (i / n) * TAU3, nx = Math.sin(el) * Math.sin(az), ny = Math.cos(el), nz = Math.sin(el) * Math.cos(az);
            if (nz > 0.55 && ny < 0.75) continue; // keep the face clear
            const px = SC[0] + nx * SR[0] * 0.9, py = SC[1] + ny * SR[1] * 0.9, pz = SC[2] + nz * SR[2] * 0.9;
            const L2 = len * (0.85 + M3.hsh(i * 3 + el * 10) * 0.3);
            top(sdSP([px, py, pz], L2, rad, [nx * 0.85, ny + 0.45, nz * 0.85 - 0.45], 0, 1, az));
          }
        }
        top(sdSP([-4, 19, 12], 9, 4.2, [-0.3, 0.7, 0.9])); top(sdSP([5, 20, 11], 10, 4.4, [0.35, 0.8, 0.8]));
        break;
      case 'long':
      case 'wavy':
        shell(Math.acos(-10 / SR[1]));
        if (style === 'long') back(4, -38);
        else {
          for (let i = 0; i < 4; i++) {
            const y = 2 - i * 11.5, o = i % 2 ? 2.2 : 0;
            add(sdE([0, y, -12 - o * 0.5], [20 + o, 8.5, 12.5]));
            for (const k of [-1, 1]) add(sdE([k * (19.5 + o - i * 0.4), y + 1, -2.5 - i * 0.6], [7.4, 8.4, 11.5], [0, 0, k * (o ? -0.25 : 0.2)]));
          }
        }
        if (!hatted) { add(sdE([-7, 17, 13], [12, 6, 7.5], [0.45, -0.3, 0.42])); add(sdE([8.5, 17.5, 12.5], [10.5, 5.6, 7.5], [0.45, 0.35, -0.45])); }
        break;
      case 'ponytail':
        shell();
        fringe([[-8, 15.5, 8, 4.6, 4.2, 0.35], [6, 16.5, 9, 4.6, 4.3, -0.25]]);
        break;
      case 'bun':
        shell();
        fringe([[-8, 15.5, 8, 4.4, 4.2, 0.35], [7, 16, 8.5, 4.4, 4.2, -0.3]]);
        if (hatted === 'hood') { /* tucked inside the hood */ } else if (hatted) add(sdE([0, -2, -26.5], [8.5, 8, 7.5])); else add(sdE([0, 25, -12], [9.8, 8.8, 9.8]));
        break;
      case 'mohawk':
        for (let i = 0; i < 9; i++) {
          const th = 0.62 - i * 0.3, dir = [0, Math.cos(th) / HY + 0.012, Math.sin(th) / HZ - 0.01], len = 15 - Math.abs(i - 2.5) * 0.9;
          add(sdSP([0, Math.cos(th) * HY * 0.84, Math.sin(th) * HZ * 0.84], len, 6, dir, 0, 0.62));
        }
        add(sdE([0, 14, -6], [6.5, 11, 18], [0.5, 0, 0]));
        break;
      default: return null;
    }
    return P;
  }
  // anything deep inside the (authoring) head can never be seen
  const sdSkullA = sdE([0, 0, 0], [HX, HY, HZ]), inSkullA = (x, y, z) => sdSkullA.f(x, y, z) < -1.8;
  function hairGeo(style, hatted) {
    return G('hairS:' + style + (hatted ? ':' + hatted : ''), () => {
      const P = hairPrims(style, hatted); if (!P || !P.length) return null;
      const k = HAIR_K[style] || 2.2, u = sdField(P, k), cap = sdE(SC, [SR[0] + 0.5, SR[1] + 0.5, SR[2] + 0.5]);
      // under a hat nothing above the hat line may stand proud of the scalp, so the hat covers it
      const f = hatted ? (x, y, z) => { const d = u(x, y, z), w = smooth3(6, 10, y); return w ? Math.max(d, lerp3(d, cap.f(x, y, z), w)) : d; } : u;
      return sculptOf(P, k, style === 'spiky' || style === 'tuft' || style === 'mohawk' ? 1.25 : 1.5, { f, cull: inSkullA, aoMin: 0.4, ao1: 2.4, ao2: 6.5 });
    });
  }
  // ponytail hangs from a pivot so it can swing; [geometry with slot 1 = hair tie]
  const tailGeo = () => G('tail', () => {
    const P = []; for (let i = 0; i <= 12; i++) { const t = i / 12; P.push([Math.sin(Math.min(1, t * 1.6 + 0.12) * Math.PI * 0.62) * 5.6 * (1 - t * 0.65) + 0.3, -t * 27]); }
    const g = new T3.LatheGeometry(v2(P.reverse()), 14); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setZ(i, p.getZ(i) - 0.012 * y * y); } g.computeVertexNormals();
    return merge([g, [xf(G('tieTorus', () => new T3.TorusGeometry(3.2, 1.3, 8, 16)), [0, -0.5, 0], 1, [Math.PI / 2, 0, 0]), 1]]);
  });

  // ============================================================
  // HATS (authoring head space; warped onto the real head by hatW). Returns { geo, slots:[material...] }
  // ============================================================
  function dome(k, cutY, segs = 40) {
    const r = SR.map((v) => v * k), th = Math.acos(clamp3((cutY - SC[1]) / r[1], -1, 1));
    const g = new T3.SphereGeometry(1, segs, 16, 0, TAU3, 0, th); g.scale(r[0], r[1], r[2]); g.translate(SC[0], SC[1], SC[2]); return g;
  }
  const domeR = (k, y) => { const f = Math.sqrt(Math.max(0, 1 - ((y - SC[1]) / (SR[1] * k)) ** 2)); return [SR[0] * k * f, SR[2] * k * f]; };
  // an elliptical open band around the dome at height y (h tall)
  function band(k, y, h, out = 0.5, segs = 40) { const [rx, rz] = domeR(k, y); const g = new T3.CylinderGeometry(1, 1, h, segs, 1, true); g.scale(rx + out, 1, rz + out); g.translate(SC[0], y, SC[2]); return g; }
  function hatGeo(kind) {
    return G('hat:' + kind, () => {
      const P = [];
      const add = (g, s = 0) => P.push([g, s]);
      switch (kind) {
        case 'cap': {
          add(dome(1.06, 10.2)); add(band(1.06, 11.2, 2.4, 0.25), 1);
          add(E([0, SC[1] + SR[1] * 1.06 - 0.6, SC[2]], [2.6, 1.5, 2.6]), 1);
          const s = new T3.Shape(); s.moveTo(-14, 0); s.absellipse(0, 0, 14, 13.5, Math.PI, 0, true); s.lineTo(-14, 0);
          const brim = new T3.ExtrudeGeometry(s, { depth: 1.0, bevelEnabled: true, bevelThickness: 0.6, bevelSize: 0.7, bevelSegments: 3, curveSegments: 24 });
          brim.rotateX(-Math.PI / 2); brim.scale(1, 1, -1);
          add(xf(brim, [0, 10.6, 15.5], 1, [0.26, 0, 0]), 1);
          break;
        }
        case 'beanie': {
          add(dome(1.09, 9));
          const [rx, rz] = domeR(1.09, 12);
          const c = new T3.LatheGeometry(v2([[0, -3.4], [1.6, -3.6], [2.6, -2], [2.8, 0], [2.6, 2], [1.6, 3.6], [0, 3.4]].map(([a, y]) => [rx - 0.8 + a, y])), 44);
          c.scale(1, 1, rz / rx); c.translate(SC[0], 12, SC[2]); add(c, 1);
          add(E([0, SC[1] + SR[1] * 1.09 + 3.2, SC[2] - 1], 6.2), 2);
          break;
        }
        case 'tophat': {
          add(xf(ringGeo(15, 25.5, 2, -1.6), [0, 20.5, -3], [1, 1, 0.93]));
          add(xf(new T3.CylinderGeometry(18.6, 17.4, 26, 36, 1, false), [0, 33.5, -3], [1, 1, 0.93]));
          add(xf(new T3.CylinderGeometry(17.9, 17.6, 5, 36, 1, true), [0, 24.2, -3], [1, 1, 0.93]), 1);
          break;
        }
        case 'bandana': {
          add(dome(1.045, 10)); add(band(1.045, 11, 2.6, 0.3));
          add(E([0, 9, -27.5], [4, 3.4, 3]));
          add(E([-3.5, 3, -28], [3.2, 7.5, 1.4], [0.3, 0, 0.55])); add(E([3.8, 2, -27.8], [3, 7, 1.4], [0.3, 0, -0.65]));
          break;
        }
        case 'chef': {
          add(band(1.03, 15.5, 9, 0.8));
          add(E([0, 31, -4], 12.5)); add(E([-11, 27, -3], 10)); add(E([11, 27, -3], 10)); add(E([0, 27, 7], 10)); add(E([0, 27, -14], 10));
          add(E([-8, 28, 6], 8.5)); add(E([8, 28, 6], 8.5)); add(E([-8, 28, -12], 8.5)); add(E([8, 28, -12], 8.5));
          break;
        }
        case 'ranger': {
          add(xf(ringGeo(19, 31, 1.6, 2.2), [0, 14, -3.5], [1, 1, 0.95]));
          const cr = dome(1.08, 12.5, 40); const p = cr.attributes.position;
          for (let i = 0; i < p.count; i++) { const x = p.getX(i); let y = p.getY(i); if (y > 14) y = 14 + (y - 14) * 1.35; p.setY(i, y - 4.5 * Math.exp(-((x / 7.5) ** 2)) * smooth3(22, 32, y)); }
          cr.computeVertexNormals(); add(cr);
          add(band(1.08, 16.5, 4.2, 0.35), 1);
          break;
        }
        case 'pirate': {
          // a three-cornered captain's hat: round brim turned up into a triangular wall
          add(dome(1.05, 11));
          const R0 = 18, R1 = 31, Y0 = 11.5, seg = TAU3 / 3;
          const tri = (a) => { const m = Math.abs((((a + seg / 2) % seg) + seg) % seg - seg / 2); return lerp3(1, Math.cos(Math.PI / 3) / Math.cos(Math.PI / 3 - m), 0.6); };
          const warp = (x, y, z) => { const r = Math.hypot(x, z), a = Math.atan2(x, z), t = clamp3((r - R0) / (R1 - R0), 0, 1), r2 = R0 + (r - R0) * tri(a); const cn = clamp3((tri(a) - 0.6) / 0.4, 0, 1); return [Math.sin(a) * r2, y + t ** 1.2 * lerp3(19, 9, cn), Math.cos(a) * r2 * 0.95]; };
          const br = ringGeo(R0, R1, 2, 0, 72), p = br.attributes.position;
          for (let i = 0; i < p.count; i++) { const [x, y, z] = warp(p.getX(i), p.getY(i), p.getZ(i)); p.setXYZ(i, x, y, z); }
          br.computeVertexNormals(); br.translate(0, Y0, SC[2]); add(br);
          const rim = []; for (let i = 0; i <= 72; i++) { const a = (i / 72) * TAU3, [x, y, z] = warp(Math.sin(a) * (R1 + 0.6), 0.4, Math.cos(a) * (R1 + 0.6)); rim.push([x, y + Y0, z + SC[2]]); }
          add(tube(rim, 0.9, 96, 6), 3);
          const ea = -seg / 2, [ex2, ey2, ez2] = warp(Math.sin(ea) * 25, 0, Math.cos(ea) * 25);
          const nrm = new V3(Math.sin(ea), 0.75, Math.cos(ea)).normalize();
          const disc = prep(G('pirDisc', () => new T3.CylinderGeometry(4, 4, 1, 24))); _q.setFromUnitVectors(_up, nrm); _m.compose(_v.set(ex2, ey2 + Y0 + 1, ez2 + SC[2]), _q, _s.set(1, 1, 1)); disc.applyMatrix4(_m); add(disc, 2);
          const rg = prep(G('pirRing', () => new T3.TorusGeometry(4, 0.55, 6, 24).rotateX(Math.PI / 2))); rg.applyMatrix4(_m); add(rg, 3);
          break;
        }
        case 'wizard': {
          add(xf(ringGeo(16, 28, 1.6, 1.6), [0, 13, -3.5], [1, 1, 0.94]));
          const cone = new T3.CylinderGeometry(0.4, 22.8, 46, 32, 12, false); cone.translate(0, 23, 0);
          const p = cone.attributes.position;
          for (let i = 0; i < p.count; i++) { const t = p.getY(i) / 46; p.setX(i, p.getX(i) + 9 * t ** 2.2); p.setZ(i, p.getZ(i) * 0.94 - 7 * t ** 2); }
          cone.computeVertexNormals(); add(xf(cone, [0, 12.5, -3.5]));
          add(xf(new T3.CylinderGeometry(21.6, 22.6, 4.2, 36, 1, true), [0, 15.5, -3.5], [1, 1, 0.94]), 1);
          const st = new T3.Shape(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 2.2 : 5; (i ? st.lineTo : st.moveTo).call(st, Math.cos(a) * r, -Math.sin(a) * r); } st.closePath();
          add(xf(new T3.ExtrudeGeometry(st, { depth: 0.8, bevelEnabled: true, bevelThickness: 0.4, bevelSize: 0.4, bevelSegments: 2 }), [1.5, 26, 12.6], 1, [-0.42, 0, 0]), 2);
          break;
        }
        case 'helmet': {
          add(dome(1.12, 10));
          const [rx, rz] = domeR(1.12, 10.5);
          const rim = new T3.LatheGeometry(v2([[0, -1.6], [1.9, -1.5], [2.6, 0], [1.9, 1.5], [0, 1.6]].map(([a, y]) => [rx - 0.8 + a, y])), 44); rim.scale(1, 1, rz / rx); rim.translate(SC[0], 10.5, SC[2]); add(rim, 1);
          add(E([0, SC[1] + SR[1] * 1.12 + 0.6, SC[2]], [3, 2.2, 3]), 1);
          add(xf(G('helmBadge', () => new T3.CylinderGeometry(3.4, 3.4, 1.2, 6)), [0, 18, shellZ(0, 18) * 1.0 + 2.6], 1, [Math.PI / 2 - 0.62, 0, 0]), 2);
          break;
        }
        case 'fez': {
          const fz = new T3.CylinderGeometry(9.6, 12.2, 15, 28, 1, false); fz.translate(0, 7.5, 0);
          add(xf(fz, [0, 20.5, -3.5], 1, [-0.08, 0, 0.12]));
          add(xf(tube([[0, 15.4, 0], [-3, 16.2, -3], [-8.5, 14, -6], [-10.5, 6.5, -6.5]], 0.6, 16, 5), [0, 20.5, -3.5], 1, [-0.08, 0, 0.12]), 1);
          add(xf(E([0, 0, 0], [1.8, 2.6, 1.8]), [-10.2, 4.2 + 20.5, -10], 1), 1);
          break;
        }
        case 'sunhat': {
          add(xf(ringGeo(17, 34, 1.3, 4.5), [0, 14, -3.5], [1, 1, 0.94]));
          add(dome(1.07, 12)); add(band(1.07, 15.5, 4.4, 0.35), 1);
          break;
        }
        case 'hood': {
          const op = 1.02;
          const g = new T3.SphereGeometry(1, 40, 22, Math.PI / 2 + op, TAU3 - op * 2, 0, Math.PI * 0.8);
          g.scale(27.2, 27.2, 27.2); g.translate(0, 1.5, -2.5); add(g);
          const edge = []; for (let i = 0; i <= 20; i++) { const th = Math.PI * 0.8 * (1 - Math.abs(i - 10) / 10), ph = Math.PI / 2 + (i < 10 ? op : -op); edge.push([-27.2 * Math.cos(ph) * Math.sin(th), 1.5 + 27.2 * Math.cos(th), -2.5 + 27.2 * Math.sin(ph) * Math.sin(th)]); }
          add(tube(edge, 2.1, 48, 8), 1);
          const dr = new T3.LatheGeometry(v2([[21.8, -20], [20.5, -24], [17, -27]]), 32, Math.PI / 2 + op + Math.PI / 2, TAU3 - op * 2);
          dr.translate(0, 1.5, -2.5); add(dr);
          break;
        }
        case 'crown': {
          const cr = new T3.CylinderGeometry(13, 12.2, 12, 60, 1, true); cr.translate(0, 6, 0);
          const p = cr.attributes.position;
          for (let i = 0; i < p.count; i++) if (p.getY(i) > 6) { const a = Math.atan2(p.getX(i), p.getZ(i)), tri = Math.abs(((a / TAU3) * 5 + 10.5) % 1 - 0.5) * 2; p.setY(i, 4 + 9 * (1 - tri)); }
          cr.computeVertexNormals();
          add(xf(cr, [0, 20.5, -4], 1, [-0.05, 0, 0.12]));
          add(xf(G('crownBand', () => new T3.TorusGeometry(12.8, 1.1, 6, 40)), [0, 21.5, -4], 1, [Math.PI / 2 - 0.05, 0.12, 0], 'XZY'));
          for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU3; add(xf(E([Math.sin(a) * 13, 12.3, Math.cos(a) * 13], 1.45), [0, 20.5, -4], 1, [-0.05, 0, 0.12]), 1); }
          add(xf(E([0, 3.2, 13.6], [2.2, 2.2, 1.3]), [0, 20.5, -4], 1, [-0.05, 0, 0.12]), 1);
          break;
        }
        case 'goggles': {
          const [rx, rz] = domeR(1.06, 13.5);
          const st = new T3.CylinderGeometry(1, 1, 3.4, 44, 1, true); st.scale(rx + 1, 1, rz + 1); add(xf(st, [0, 13.5, SC[2]], 1, [-0.12, 0, 0]), 1);
          for (const k of [-1, 1]) {
            const x = k * 7.8, y = 16.1, z = shellZ(x, y) + 3.2;
            add(xf(G('gogCup', () => new T3.CylinderGeometry(5.5, 6, 3.6, 22)), [x, y, z], 1, [Math.PI / 2 - 0.55, 0, -k * 0.28], 'YXZ'));
            add(xf(G('gogLens', () => new T3.CylinderGeometry(4.4, 4.4, 0.6, 22)), [x, y + 1.0, z + 1.6], 1, [Math.PI / 2 - 0.55, 0, -k * 0.28], 'YXZ'), 2);
            add(xf(new T3.TorusGeometry(5.16, .8, 8, 30), [x, y+1.05, z+1.75], 1, [-.55, k*.25, 0]), 3);
            add(E([x-1.55, y+2.55, z+1.82], [1.52,.65,.48], [0,0,.6]), 4);
          }
          add(xf(G('gogBridge', () => new T3.BoxGeometry(5, 1.6, 2)), [0, 17.3, shellZ(0, 17) + 1.6], 1, [-0.4, 0, 0]), 1);
          break;
        }
        case 'bow': {
          for (const k of [-1, 1]) add(xf(E([k * 5.6, 0, 0], [6.4, 4.4, 2.6], [0, 0, k * 0.32]), [-12.5, 22, 4.5], 1, [-0.6, -0.55, 0.62], 'YXZ'));
          add(xf(E([0, 0, 0.6], [2.6, 2.8, 2.4]), [-12.5, 22, 4.5], 1, [-0.6, -0.55, 0.62], 'YXZ'), 1);
          break;
        }
        case 'flower': {
          const n = [-0.6, 0.62, 0.5], c = [-15.5, 17.5, 9];
          for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU3; add(E([Math.cos(a) * 3.8, Math.sin(a) * 3.8, 0], [3.6, 3.2, 1.3], [0, 0, a])); }
          add(E([0, 0, 0.8], [2.4, 2.4, 1.6]), 1);
          // orient the whole flower along n
          const q = new T3.Quaternion().setFromUnitVectors(_fz, new V3(...n).normalize()), M = new T3.Matrix4().compose(new V3(...c), q, new V3(1, 1, 1));
          for (const [g] of P) g.applyMatrix4(M);
          add(xf(E([0, 0, 0], [1.8, 4.5, 0.8]), [c[0] + 3, c[1] - 4, c[2] - 1], 1, [0.3, -0.6, -0.7]), 2);
          break;
        }
        case 'headphones': {
          add(xf(G('hpBand', () => new T3.TorusGeometry(27.6, 1.9, 8, 36, Math.PI)), [0, 0.5, -2.5]));
          add(xf(G('hpPad', () => new T3.TorusGeometry(26.2, 1.4, 6, 20, Math.PI * 0.36)), [0, 0.5, -2.5], 1, [0, 0, Math.PI * 0.32]), 1);
          for (const k of [-1, 1]) {
            add(xf(G('hpCup', () => new T3.CylinderGeometry(6.6, 6.6, 4.2, 24)), [k * 25.4, 0, -2.5], 1, [0, 0, Math.PI / 2]));
            add(xf(G('hpCush', () => new T3.TorusGeometry(4.9, 1.7, 8, 20)), [k * 23.2, 0, -2.5], 1, [0, Math.PI / 2, 0]), 1);
          }
          break;
        }
        default: return null;
      }
      return merge(P);
    });
  }
  function hatSlots(kind, hc) {
    switch (kind) {
      case 'cap': return [inked(hatM('#ffffff', { map: capTex(hc) }), hc), hatM(sh(hc, -0.22), { tex: 'fabric' })];
      case 'beanie': return [hatM(hc, { tex: 'fabric', rough: 0.95 }), hatM(sh(hc, 0.25), { tex: 'fabric', rough: 0.95 }), hatM('#fff8ee', { tex: 'fabric', rough: 1 })];
      case 'tophat': return [hatM(hc, { rough: 0.5 }), hatM('#e8524a', { rough: 0.6 })];
      case 'bandana': return [inked(hatM('#ffffff', { map: dotsTex(hc), rough: 0.85 }), hc)];
      case 'chef': return [hatM('#fbfaf6', { tex: 'fabric', rough: 0.9 })];
      case 'ranger': return [hatM(hc, { rough: 0.8, tex: 'fabric' }), hatM('#e9d08a', { rough: 0.7 })];
      case 'pirate': return [hatM(hc, { rough: 0.75, tex: 'fabric' }), hatM(sh(hc, -0.2), { rough: 0.75 }), hatM('#fffaf0', { rough: 0.6 }), GOLD()];
      case 'wizard': return [hatM(hc, { rough: 0.85, tex: 'fabric' }), hatM(sh(hc, -0.3), { rough: 0.85 }), GOLD()];
      case 'helmet': return [hatM(hc, { rough: 0.3, metal: 0.1 }), hatM(sh(hc, -0.25), { rough: 0.45 }), GOLD()];
      case 'fez': return [hatM(hc, { rough: 0.85, tex: 'fabric' }), M3.std('#ffd25a', { rough: 0.6, glow: 0.08 })];
      case 'sunhat': return [hatM(hc, { rough: 0.9, tex: 'fabric' }), hatM('#e8524a', { rough: 0.7 })];
      case 'hood': return [hatM(hc, { rough: 0.9, tex: 'fabric' }), hatM(sh(hc, 0.12), { rough: 0.9, tex: 'fabric' })];
      case 'crown': return [GOLD(), hatM(hc === '#ffcf3f' ? '#e8524a' : hc, { rough: 0.15, glow: 0.2 })];
      case 'goggles': return [hatM(hc, { rough: 0.35, metal: 0.4 }), hatM('#5a4a3a', { rough: 0.8 }), M3.std('#17617d', { rough: .16, metal: .26 }), GOLD(), M3.std('#ccffff', { glow: .82 })];
      case 'bow': return [hatM(hc, { rough: 0.55 }), hatM(sh(hc, -0.2), { rough: 0.55 })];
      case 'flower': return [hatM(hc, { rough: 0.6 }), hatM('#ffd84a', { rough: 0.6, glow: 0.1 }), hatM('#4fb06a', { rough: 0.7 })];
      case 'headphones': return [hatM(hc, { rough: 0.35 }), hatM('#2a2438', { rough: 0.8 })];
    }
    return [hatM(hc)];
  }

  // hair and hats warped onto the real head
  const hairW = (style, hatted) => G('hairW:' + style + ':' + hatted, () => {
    const g = warpGeo(hairGeo(style, hatted)), { position: p, uv } = g.attributes;
    // A continuous projection avoids a seam on the back of sculpted hair.
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      uv.setXY(i, .5 + (x + z * .28 + 1.1 * Math.sin(y * .25 + x * .16)) / 88, (y + 44) / 86);
    }
    return g;
  });
  const hatW = (kind) => G('hatW:' + kind, () => warpGeo(hatGeo(kind)));

  // ============================================================
  // FACE PIECES (real head space)
  // ============================================================
  // the head in real head space: the wide skull with the ears and a button nose melted into it
  const sdSkull = { c: [0, 0, 0], R: 40, f(x, y, z) { const ya = FyInv(y); return sdSkullA.f(x / Ax(ya), ya, z / Bz(ya)); } };
  const skullGeo = () => G('skullS', () => {
    const P = [sdSkull, sdE([0, -5.8, surfN(0, -5.8) - 0.25], [2.45, 1.9, 2.35])];
    for (const k of [-1, 1]) { const y = -3.5; P.push(sdE([k * (halfW(y) - 0.4), y, -1.5], [2.3, 4.4, 3.4], [0, 0, k * -0.12])); }
    const g = sculptOf(P, 1.6, 1.08, { lo: [-38, -28, -29], hi: [38, 28, 31], aoMin: 0.72, ao1: 1.6, ao2: 4 });
    const { position: p, uv } = g.attributes;
    for (let i = 0; i < p.count; i++) uv.setXY(i, .5 + p.getX(i) / 64, p.getZ(i) > 3 ? .5 + p.getY(i) / 64 : 0);
    return g;
  });
  // Shallow oval eyes. Coloured caps follow a common sphere so the pupils
  // stay behind the lids on blinks, including when looking to either side.
  function eyeCap(radius, offset) {
    return G('eye:' + radius + ':' + offset, () => {
      const r = ER + offset, g = new T3.SphereGeometry(r, 32, 9, 0, TAU3, 0, Math.asin(radius / r));
      return g.rotateX(Math.PI / 2);
    });
  }
  const lidGeo = (up) => G(up ? 'upper' : 'lower', () => {
    const th = 1.14, r = ER + (up ? .57 : .48);
    const cap = new T3.SphereGeometry(r, 32, 11, 0, TAU3, 0, th);
    if (!up) return cap.rotateX(Math.PI);
    const rim = new T3.TorusGeometry(r * Math.sin(th), .39, 6, 36);
    rim.rotateX(Math.PI / 2); rim.translate(0, r * Math.cos(th), 0);
    return merge([cap, [rim, 1]]);
  });
  const browGeo = () => G('brow', () => {
    const g = new T3.CapsuleGeometry(1.25, 5.4, 4, 10); g.rotateZ(Math.PI / 2); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setY(i, p.getY(i) * (1 - 0.32 * (x / 4) ** 2) - 0.07 * x * x + 0.9); }
    g.computeVertexNormals(); return g;
  });
  const earGeo = () => G('ears', () => merge([-1, 1].flatMap(k => {
    const x = k * (halfW(-2) + 1.3);
    return [E([x, -2, 0], [4.4, 5.55, 3.2]), [E([x + k * .9, -2.1, 2.2], [2.4, 3.35, 1.15]), 1]];
  })));
  const z0M = () => surfN(0, MY);
  function bendGeo(g, off) { const p = g.attributes.position, z0 = z0M(); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, p.getZ(i) + surfN(x, y + MY) - z0 + off); } g.computeVertexNormals(); return g; }
  const MSX = 1.35, MSY = 1.05; // the line mouth: a long thin smile
  const MOX = 1.3, MOY = 1.02; // open mouths (talking, grin, oh)
  const LINE = { smile: [[-4.8, 1.5], [-2.6, -0.6], [0, -1.3], [2.6, -0.6], [4.8, 1.5]], sad: [[-4.2, -1.6], [-2, 0.4], [0, 0.9], [2, 0.4], [4.2, -1.6]], angry: [[-4.3, -0.5], [-1.6, 0.2], [1.6, 0.1], [4.3, -0.6]], smug: [[-5.2, 2], [-3.2, 0], [-0.6, -0.9], [2.2, -0.6], [4, 0.2]] };
  function lineMouthGeo(kind, r) {
    return G(`mouthL4:${kind}:${r}`, () => { const z0 = z0M(); const pts = LINE[kind].map(([x, y]) => [x * MSX, y * MSY, surfN(x * MSX, y * MSY + MY) - z0 + 0.7]); return tube(pts, r, 20, 6); });
  }
  const mshape = (s, n) => { const g = new T3.ShapeGeometry(s, n); g.scale(MOX, MOY, 1); return g; };
  function openMouthGeo(kind) {
    return G('mouthO4:' + kind, () => {
      const s = new T3.Shape();
      if (kind === 'D') { s.moveTo(-5.2, 1.4); s.quadraticCurveTo(0, 0.5, 5.2, 1.4); s.bezierCurveTo(4.8, -2.6, 2.4, -4.8, 0, -4.8); s.bezierCurveTo(-2.4, -4.8, -4.8, -2.6, -5.2, 1.4); }
      else if (kind === 'O') s.absellipse(0, -0.8, 2.6, 3.3, 0, TAU3, false);
      else s.absellipse(0, -0.8, 3.7, 3, 0, TAU3, false);
      return bendGeo(mshape(s, 16), 0.55);
    });
  }
  function tongueGeo(kind) {
    return G('tongue4:' + kind, () => { const s = new T3.Shape(); if (kind === 'D') s.absellipse(0, -3.3, 2.8, 1.3, 0, TAU3, false); else if (kind === 'O') s.absellipse(0, -3, 1.6, 0.9, 0, TAU3, false); else s.absellipse(0, -2.6, 2.4, 1.1, 0, TAU3, false); return bendGeo(mshape(s, 12), 0.85); });
  }
  const teethGeo = () => G('teeth4', () => { const s = new T3.Shape(); s.moveTo(-4.5, 1.1); s.quadraticCurveTo(0, 0.4, 4.5, 1.1); s.lineTo(4.1, -0.3); s.quadraticCurveTo(0, -0.9, -4.1, -0.3); s.closePath(); return bendGeo(mshape(s, 10), 0.8); });
  const lipGeo = () => G('lip4', () => { const s = new T3.Shape(); s.absellipse(0, -2.1, 3, 1.25, 0, TAU3, false); return bendGeo(mshape(s, 12), 0.6); });
  // facial hair is modelled on the authoring head and warped like the hair
  const mustacheGeo = () => G('mustacheS', () => warpGeo(sculptOf([
    sdE([-3.9, -7.6, surfZ(-3.9, -7.6) + 0.2], [4.8, 2.2, 2.6], [0, -0.25, 0.3]), sdE([3.9, -7.6, surfZ(3.9, -7.6) + 0.2], [4.8, 2.2, 2.6], [0, 0.25, -0.3]),
    sdE([-8.2, -9, surfZ(-8.2, -9) - 0.3], [2.6, 1.7, 2], [0, -0.5, 0.8]), sdE([8.2, -9, surfZ(8.2, -9) - 0.3], [2.6, 1.7, 2], [0, 0.5, -0.8]),
  ], 1.1, 0.8, { cull: inSkullA, aoMin: 0.6, ao1: 1.2, ao2: 3 })));
  const beardGeo = () => G('beardS', () => warpGeo(sculptOf([
    sdE([0, -20.5, 10.5], [10.5, 8.5, 9]), sdE([0, -16, 2], [18, 8.5, 15]),
    sdE([-13.5, -12.5, 7.5], [7, 9.5, 8], [0, -0.3, 0.25]), sdE([13.5, -12.5, 7.5], [7, 9.5, 8], [0, 0.3, -0.25]),
    sdE([-20, -4, 0], [4.4, 9, 7]), sdE([20, -4, 0], [4.4, 9, 7]),
    sdE([0, -26, 9], [6, 5, 5.5]),
  ], 2.2, 1.4, { cull: inSkullA, aoMin: 0.5 })));
  // glasses ring the big eyes; the temples run round the wide head to its sides
  function glassesGeo(kind) {
    return G('glasses2:' + kind, () => {
      const P = [], RR = ER + 1.7, zc = EYE_Z + 5.65, sc = [0.98, 1, 1];
      const at2 = (g, k, dz = 0) => xf(g, [k * EX, EY, zc + dz], sc, [0, k * 0.2, 0]);
      // short temples that tuck into the side of the head (no long arms across the hair)
      const temple = (k) => {
        const x0 = EX + RR * 0.96, y = EY + 1.2, pts = [[k * x0, y, zc - 0.8]];
        for (const [dx, dz] of [[2.4, 0.6], [4.8, 0.2], [7, -3]]) { const x = x0 + dx; pts.push([k * x, y, Math.min(surfN(x, y) + dz, zc - 0.8)]); }
        return tube(pts, 0.55, 12, 5);
      };
      if (kind === 'monocle') {
        P.push(at2(G('glRing2', () => new T3.TorusGeometry(RR, 0.8, 8, 36)), -1));
        P.push([at2(G('glLens2', () => new T3.CircleGeometry(RR - 0.4, 28)), -1, -0.2), 1]);
        P.push(tube([[-EX - 2.5, EY - RR, zc - 0.6], [-EX - 6, EY - 15, zc - 2], [-EX - 4.5, EY - 22, zc - 5], [-EX - 2, EY - 28, zc - 8]], 0.32, 20, 4));
        return merge(P);
      }
      for (const k of [-1, 1]) {
        if (kind === 'shades') {
          const s = new T3.Shape(); s.absellipse(0, 0, RR, RR * 0.88, 0, TAU3, false);
          const lens = new T3.ExtrudeGeometry(s, { depth: 0.8, bevelEnabled: true, bevelThickness: 0.5, bevelSize: 0.6, bevelSegments: 2, curveSegments: 24 });
          P.push([xf(lens, [k * EX, EY + 0.4, zc + 0.4], 1, [0, k * 0.24, 0]), 1]);
        } else {
          P.push(at2(G('glRing2', () => new T3.TorusGeometry(RR, 0.8, 8, 36)), k));
          P.push([at2(G('glLens2', () => new T3.CircleGeometry(RR - 0.4, 28)), k, -0.2), 1]);
        }
        P.push(temple(k));
      }
      P.push(tube([[-EX + RR * 0.9, EY + 1.5, zc + 0.2], [0, EY + 2.6, zc + 0.9], [EX - RR * 0.9, EY + 1.5, zc + 0.2]], 0.7, 8, 5));
      return merge(P);
    });
  }

  // ============================================================
  // BATCHING — every rig node (hip, knee, elbow, head, eyelid, brow, mouth shape...) is a bone.
  // All parts are baked into a handful of SkinnedMeshes, one per material family, each vertex
  // bound rigidly to its node. Opaque standard materials that differ only in colour, roughness,
  // metalness, emissive and fabric/hair texture share one "uber" material that reads those from
  // vertex attributes. Every outlined part is baked once more into a single outline batch
  // (inverted hull: back faces pushed out along smoothed normals, in a darker shade of the part).
  // Result: ~5-8 draw calls per figure.
  // ============================================================
  // rigid skinning: one bone per vertex; normals use the inverse-transpose so scaled nodes (eyes) shade right
  const SKIN_BASE = '#ifdef USE_SKINNING\n\tmat4 boneMatX = getBoneMatrix( skinIndex.x );\n#endif';
  const SKIN_NRM = '#ifdef USE_SKINNING\n\tmat4 skinMatrix = bindMatrixInverse * boneMatX * bindMatrix;\n\tobjectNormal = inverse( transpose( mat3( skinMatrix ) ) ) * objectNormal;\n\t#ifdef USE_TANGENT\n\t\tobjectTangent = mat3( skinMatrix ) * objectTangent;\n\t#endif\n#endif';
  const SKIN_POS = '#ifdef USE_SKINNING\n\ttransformed = ( bindMatrixInverse * boneMatX * bindMatrix * vec4( transformed, 1.0 ) ).xyz;\n#endif';
  const skinVS = (vs) => vs.replace('#include <skinbase_vertex>', SKIN_BASE).replace('#include <skinnormal_vertex>', SKIN_NRM).replace('#include <skinning_vertex>', SKIN_POS);
  // shading: soft clay. Each light wraps round the form instead of stopping dead at the edge (a little further in
  // red, so the shadow edge turns warm, like skin or wax), and a soft sheen lifts grazing edges like felt.
  // Figures do not take the sun's shadow map (it is far too coarse for a face); the creases are shaded in at
  // bake time instead (see aoAt).
  let CLAYC = null;
  function toon(s) {
    if (CLAYC === null) {
      const c = T3.ShaderChunk.lights_physical_pars_fragment || '';
      const a = 'reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );', b = 'void RE_Direct_Physical(';
      CLAYC = c.includes(a) && c.includes(b)
        ? c.replace(b, 'vec3 clayWrap( float nl ) { vec3 w = vec3( 0.6, 0.46, 0.38 ); vec3 v = clamp( ( nl + w ) / ( 1.0 + w ), 0.0, 1.0 ); return v * v; }\n' + b)
          .replace(a, 'reflectedLight.directDiffuse += directLight.color * clayWrap( dot( geometryNormal, directLight.direction ) ) * BRDF_Lambert( material.diffuseColor );')
        : '';
    }
    if (CLAYC) s.fragmentShader = s.fragmentShader.replace('#include <lights_physical_pars_fragment>', CLAYC);
    s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight += totalDiffuse * pow( 1.0 - saturate( dot( normal, normalize( vViewPosition ) ) ), 3.0 ) * SHEEN_K;\n\t#include <opaque_fragment>'.replace('SHEEN_K', SHEEN.toFixed(2)));
  }
  const SHEEN = 0.5;
  // ---------- baked crease shading ----------
  // zone: 'torso' and 'arm' darken under the big head, 'leg' under the body, 'skin' round the eyes and under the chin.
  // x, y, z and the normal are in the figure's rest pose (feet at the origin).
  function aoAt(zone, x, y, z, ny, D) {
    if (zone === 'torso' || zone === 'arm') {
      const hb = D.headY - HY * WY * 0.94, t = clamp3((y - (hb - 15)) / 15, 0, 1);
      return 1 - (zone === 'arm' ? 0.42 : 0.56) * t ** 1.6;
    }
    if (zone === 'leg') { const t = clamp3((y - (D.hipY - 11)) / 9, 0, 1); return 1 - 0.4 * t * t; }
    if (zone === 'skin') {
      const hx = x, hy = y - D.headY, hz = z - 1.2;
      let ao = 1 - 0.3 * clamp3((-ny - 0.25) / 0.75, 0, 1); // the underside of the head
      for (const k of [-1, 1]) { const d = Math.hypot(hx - k * EX, hy - EY, hz - EYE_Z) / ER; ao *= 1 - 0.14 * smooth3(1.5, 1.02, d); }
      return ao;
    }
    return 1;
  }
  function rigidCompile(s) { s.vertexShader = skinVS(s.vertexShader); toon(s); }
  function uberCompile(s) {
    s.uniforms.hairMap = { value: hairTex() };
    s.vertexShader = skinVS(s.vertexShader)
      .replace('#include <common>', '#include <common>\nattribute vec4 pbr;\nattribute vec3 emi;\nvarying vec4 vPbr;\nvarying vec3 vEmi;\nvarying vec2 vHairUv;')
      .replace('#include <color_vertex>', '#include <color_vertex>\n\tvPbr = pbr; vEmi = emi; vHairUv = uv;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform sampler2D hairMap;\nvarying vec4 vPbr;\nvarying vec3 vEmi;\nvarying vec2 vHairUv;')
      .replace('#include <map_fragment>', 'diffuseColor.rgb *= mix( vec3( 1.0 ), texture2D( map, vMapUv ).rgb, vPbr.z * 0.55 ) * mix( vec3( 1.0 ), texture2D( hairMap, vHairUv ).rgb, vPbr.w * 0.91 );')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vPbr.x;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vPbr.y;')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance = vEmi;');
    toon(s);
  }
  const UBER = {};
  function uberMat(kind) { // 'fs' | 'ds' | 'decal'
    let m = UBER[kind]; if (m) return m;
    m = new T3.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, map: M3.tex('fabric'), roughness: 1, metalness: 0, side: kind === 'ds' ? DS : T3.FrontSide, envMapIntensity: 0.7 });
    if (kind === 'decal') Object.assign(m, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    m.onBeforeCompile = uberCompile; m.name = 'av3uber:' + kind;
    return (UBER[kind] = m);
  }
  const rigidMats = new Map();
  function rigidMat(src) { let m = rigidMats.get(src); if (!m) { m = src.clone(); m.vertexColors = true; m.onBeforeCompile = rigidCompile; rigidMats.set(src, m); } return m; }
  // shadow pass: parts baked with nocast = 1 (eyes, glasses, brows) are pushed out of the clip volume
  function depthCompile(s) {
    s.vertexShader = skinVS(s.vertexShader).replace('#include <common>', '#include <common>\nattribute float nocast;')
      .replace('#include <project_vertex>', '#include <project_vertex>\n\tif ( nocast > 0.5 ) gl_Position = vec4( 0.0, 0.0, -2.0, 1.0 );');
  }
  let depthM = null;
  const rigidDepth = () => depthM || (depthM = Object.assign(new T3.MeshDepthMaterial({ depthPacking: T3.RGBADepthPacking }), { onBeforeCompile: depthCompile }));
  // outline: unlit back faces, each vertex pushed out along its (smoothed, skinned) normal by its own width
  function lineCompile(s) {
    s.vertexShader = skinVS(s.vertexShader).replace('#include <common>', '#include <common>\nattribute float lw;')
      .replace(SKIN_POS, SKIN_POS + '\n\ttransformed += normalize( objectNormal ) * lw;');
  }
  let lineM = null;
  const lineMat = () => lineM || (lineM = Object.assign(new T3.MeshBasicMaterial({ color: 0xffffff, vertexColors: true, side: T3.BackSide }), { onBeforeCompile: lineCompile, name: 'av3line' }));
  // which family a material joins: the shared uber material, or (unique textures, transparency, unlit) its own
  function famOf(m) {
    const fab = M3.tex('fabric'), hair = hairTex();
    if (m.isMeshStandardMaterial && !m.transparent && (!m.map || m.map === fab || m.map === hair)) return m.polygonOffset ? 'u:decal' : m.side === DS ? 'u:ds' : 'u:fs';
    return 'm:' + m.uuid;
  }
  // outline width for one material range of a part (0 = none)
  const INKC = new T3.Color('#1a1020');
  const LINE_K = 0.42; // a restrained ink contour makes the silhouette read at game scale
  function lineOf(p, m) {
    if (!LINE_K || p.lw === false || !m.isMeshStandardMaterial || m.transparent || m.polygonOffset) return null;
    const hex = INKOF.get(m) || '#' + m.color.getHexString(), c = new T3.Color(hex);
    if (0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b < 0.016) return null; // already darker than its outline would be
    c.multiplyScalar(0.2).lerp(INKC, 0.35);
    return { w: (p.lw ?? 0.8) * LINE_K, c };
  }
  // source geometry -> { pos, nrm, uv, index, n }; non-indexed sources are re-indexed once (exact duplicates only)
  const IDX = new WeakMap();
  const _f = new Float32Array(1), _u = new Uint32Array(_f.buffer);
  const fbits = (x) => { _f[0] = x; return _u[0]; };
  function indexed(g) {
    let r = IDX.get(g); if (r) return r;
    const P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, n = P.count;
    const pos = new Float32Array(n * 3), nrm = new Float32Array(n * 3), uv = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) {
      pos[i * 3] = P.getX(i); pos[i * 3 + 1] = P.getY(i); pos[i * 3 + 2] = P.getZ(i);
      if (N) { nrm[i * 3] = N.getX(i); nrm[i * 3 + 1] = N.getY(i); nrm[i * 3 + 2] = N.getZ(i); }
      if (U) { uv[i * 2] = U.getX(i); uv[i * 2 + 1] = U.getY(i); }
    }
    if (g.index) r = { pos, nrm, uv, index: g.index.array, n, ao: g.attributes.ao ? g.attributes.ao.array : null };
    else {
      const seen = new Map(), remap = new Uint32Array(n); let m = 0;
      for (let i = 0; i < n; i++) {
        let h = 0;
        for (let k = 0; k < 3; k++) h = Math.imul(h ^ fbits(pos[i * 3 + k]), 0x9e3779b1) ^ Math.imul(fbits(nrm[i * 3 + k]), 0x85ebca6b);
        h = Math.imul(h ^ fbits(uv[i * 2]), 0xc2b2ae35) ^ fbits(uv[i * 2 + 1]);
        let list = seen.get(h), hit = -1;
        if (list) for (const j of list) if (pos[j * 3] === pos[i * 3] && pos[j * 3 + 1] === pos[i * 3 + 1] && pos[j * 3 + 2] === pos[i * 3 + 2] && nrm[j * 3] === nrm[i * 3] && nrm[j * 3 + 1] === nrm[i * 3 + 1] && nrm[j * 3 + 2] === nrm[i * 3 + 2] && uv[j * 2] === uv[i * 2] && uv[j * 2 + 1] === uv[i * 2 + 1]) { hit = j; break; }
        if (hit < 0) {
          hit = m++;
          if (hit !== i) { pos.copyWithin(hit * 3, i * 3, i * 3 + 3); nrm.copyWithin(hit * 3, i * 3, i * 3 + 3); uv.copyWithin(hit * 2, i * 2, i * 2 + 2); }
          if (list) list.push(hit); else seen.set(h, [hit]);
        }
        remap[i] = hit;
      }
      r = { pos: pos.slice(0, m * 3), nrm: nrm.slice(0, m * 3), uv: uv.slice(0, m * 2), index: remap, n: m };
    }
    IDX.set(g, r); return r;
  }
  const _nm = new T3.Matrix3(), _c3 = new T3.Color(), _pv = new V3();
  // bake one family: parts [{ bone, src, start, count, mtx, mat, nocast, line }] -> indexed BufferGeometry with skin attributes
  // mode: 'uber' (per-vertex colour/pbr/emissive/nocast), 'rigid' (own material) or 'line' (outline: colour + width, smoothed normals)
  function bakeFamily(list, mode, D) {
    const uber = mode === 'uber', line = mode === 'line';
    let nv = 0, ni = 0;
    const plan = list.map((p) => {
      const s = indexed(p.src), tri = p.count == null ? s.index : s.index.subarray(p.start, p.start + p.count);
      let local = null, cnt = s.n;
      if (p.count != null) { local = new Int32Array(s.n).fill(-1); cnt = 0; for (let i = 0; i < tri.length; i++) if (local[tri[i]] < 0) local[tri[i]] = cnt++; }
      const q = { s, tri, local, cnt, v0: nv }; nv += cnt; ni += tri.length; return q;
    });
    const pos = new Float32Array(nv * 3), nrm = new Float32Array(nv * 3), uv = line ? null : new Float32Array(nv * 2);
    const sIdx = new Uint8Array(nv * 4), sW = new Uint8Array(nv * 4), index = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
    const col = new Uint16Array(nv * 3).fill(65535), pbr = uber ? new Uint8Array(nv * 4) : null, emi = uber ? new Float32Array(nv * 3) : null;
    const ao = line ? null : new Float32Array(nv).fill(1);
    const noc = uber ? new Uint8Array(nv) : null, lw = line ? new Float32Array(nv) : null;
    let ii = 0;
    list.forEach((p, k) => {
      const { s, tri, local, cnt, v0 } = plan[k], M = p.mtx, flip = M && M.determinant() < 0;
      if (M) _nm.getNormalMatrix(M);
      for (let i = 0; i < s.n; i++) {
        const o = local ? local[i] : i; if (o < 0) continue;
        const d = v0 + o;
        _pv.set(s.pos[i * 3], s.pos[i * 3 + 1], s.pos[i * 3 + 2]); if (M) _pv.applyMatrix4(M); pos[d * 3] = _pv.x; pos[d * 3 + 1] = _pv.y; pos[d * 3 + 2] = _pv.z;
        _pv.set(s.nrm[i * 3], s.nrm[i * 3 + 1], s.nrm[i * 3 + 2]); if (M) _pv.applyMatrix3(_nm).normalize(); nrm[d * 3] = _pv.x; nrm[d * 3 + 1] = _pv.y; nrm[d * 3 + 2] = _pv.z;
        if (uv) { uv[d * 2] = s.uv[i * 2]; uv[d * 2 + 1] = s.uv[i * 2 + 1]; }
        sIdx[d * 4] = p.bone; sW[d * 4] = 255;
        if (ao && s.ao) ao[d] = s.ao[i];
        if (ao && p.zone && p.rest) {
          const px = pos[d * 3], py = pos[d * 3 + 1], pz = pos[d * 3 + 2], e = p.rest.elements;
          _pv.set(nrm[d * 3], nrm[d * 3 + 1], nrm[d * 3 + 2]).transformDirection(p.rest);
          ao[d] *= aoAt(p.zone, e[0] * px + e[4] * py + e[8] * pz + e[12], e[1] * px + e[5] * py + e[9] * pz + e[13], e[2] * px + e[6] * py + e[10] * pz + e[14], _pv.y, D);
        }
      }
      for (let i = 0; i < tri.length; i += 3) {
        const a = v0 + (local ? local[tri[i]] : tri[i]), b = v0 + (local ? local[tri[i + 1]] : tri[i + 1]), c = v0 + (local ? local[tri[i + 2]] : tri[i + 2]);
        index[ii++] = a; index[ii++] = flip ? c : b; index[ii++] = flip ? b : c;
      }
      if (uber) {
        const m = p.mat, fab = m.map && m.map === M3.tex('fabric') ? 255 : 0, hr = m.map && m.map === hairTex() ? 255 : 0;
        const r = Math.round(clamp3(m.roughness, 0, 1) * 255), mt = Math.round(clamp3(m.metalness, 0, 1) * 255);
        _c3.copy(m.emissive).multiplyScalar(m.emissiveIntensity);
        const cr = Math.round(clamp3(m.color.r, 0, 1) * 65535), cg = Math.round(clamp3(m.color.g, 0, 1) * 65535), cb = Math.round(clamp3(m.color.b, 0, 1) * 65535);
        for (let d = v0; d < v0 + cnt; d++) {
          col[d * 3] = cr * ao[d]; col[d * 3 + 1] = cg * ao[d]; col[d * 3 + 2] = cb * ao[d];
          pbr[d * 4] = r; pbr[d * 4 + 1] = mt; pbr[d * 4 + 2] = fab; pbr[d * 4 + 3] = hr;
          emi[d * 3] = _c3.r; emi[d * 3 + 1] = _c3.g; emi[d * 3 + 2] = _c3.b;
          noc[d] = p.nocast ? 1 : 0;
        }
      }
      if (!uber && !line) for (let d = v0; d < v0 + cnt; d++) col[d * 3] = col[d * 3 + 1] = col[d * 3 + 2] = Math.round(65535 * ao[d]);
      if (line) {
        const c = p.line.c, cr = Math.round(clamp3(c.r, 0, 1) * 65535), cg = Math.round(clamp3(c.g, 0, 1) * 65535), cb = Math.round(clamp3(c.b, 0, 1) * 65535);
        // smooth the normals over coincident vertices so hard edges don't split the hull
        const acc = new Map();
        for (let d = v0; d < v0 + cnt; d++) {
          col[d * 3] = cr; col[d * 3 + 1] = cg; col[d * 3 + 2] = cb; lw[d] = p.line.w;
          const key = (Math.round(pos[d * 3] * 64) + 32768) * 4294967296 + (Math.round(pos[d * 3 + 1] * 64) + 32768) * 65536 + (Math.round(pos[d * 3 + 2] * 64) + 32768);
          let a = acc.get(key); if (!a) acc.set(key, (a = [0, 0, 0, []]));
          a[0] += nrm[d * 3]; a[1] += nrm[d * 3 + 1]; a[2] += nrm[d * 3 + 2]; a[3].push(d);
        }
        for (const a of acc.values()) { if (a[3].length < 2) continue; const l = Math.hypot(a[0], a[1], a[2]) || 1; for (const d of a[3]) { nrm[d * 3] = a[0] / l; nrm[d * 3 + 1] = a[1] / l; nrm[d * 3 + 2] = a[2] / l; } }
      }
    });
    const g = new T3.BufferGeometry();
    g.setAttribute('position', new T3.BufferAttribute(pos, 3)); g.setAttribute('normal', new T3.BufferAttribute(nrm, 3));
    if (uv) g.setAttribute('uv', new T3.BufferAttribute(uv, 2));
    g.setAttribute('skinIndex', new T3.BufferAttribute(sIdx, 4)); g.setAttribute('skinWeight', new T3.BufferAttribute(sW, 4, true));
    g.setAttribute('color', new T3.BufferAttribute(col, 3, true));
    if (uber) { g.setAttribute('pbr', new T3.BufferAttribute(pbr, 4, true)); g.setAttribute('emi', new T3.BufferAttribute(emi, 3)); g.setAttribute('nocast', new T3.BufferAttribute(noc, 1)); }
    if (line) g.setAttribute('lw', new T3.BufferAttribute(lw, 1));
    g.setIndex(new T3.BufferAttribute(index, 1));
    return g;
  }
  // baked geometry is shared by every live figure with the same look (scene NPCs, snapshot figures)
  const BAKED = new Map();
  const IDENT = new T3.Matrix4(), BSPHERE = new T3.Sphere(new V3(0, 62, 0), 125);
  function zoneOf(p) { if (p.zone) return p.zone === 'none' ? null : p.zone; for (let n = p.node; n; n = n.parent) if (n.userData.zone) return n.userData.zone === 'none' ? null : n.userData.zone; return null; }
  function assemble(parts, attach, key, D) {
    const bones = [], bi = new Map();
    for (const p of parts) if (!bi.has(p.node)) { bi.set(p.node, bones.length); bones.push(p.node); }
    let entry = BAKED.get(key);
    if (!entry) {
      const fams = new Map(), lines = [];
      for (const p of parts) {
        const mats = Array.isArray(p.mat) && p.geo.groups.length ? p.mat : null;
        const ranges = mats ? p.geo.groups.map((g) => [g.start, g.count, mats[g.materialIndex]]) : [[null, null, Array.isArray(p.mat) ? p.mat[0] : p.mat]];
        for (const [start, count, mat] of ranges) {
          if (!mat || count === 0) continue;
          const fam = famOf(mat), uber = fam.startsWith('u:');
          // uber families mix casting and non-casting parts (nocast attribute); the others split on it
          const fk = uber ? fam : fam + '|' + (p.cast ? 1 : 0) + (p.recv ? 1 : 0);
          let f = fams.get(fk); if (!f) fams.set(fk, (f = { fk, mat, cast: false, recv: false, list: [] }));
          f.cast = f.cast || !!p.cast; f.recv = f.recv || !!p.recv;
          const zone = zoneOf(p); if (zone) p.node.updateWorldMatrix(true, false);
          const item = { bone: bi.get(p.node), src: p.geo, start, count: count === Infinity ? null : count, mtx: p.mtx, mat, nocast: !p.cast, zone, rest: zone ? p.node.matrixWorld.clone() : null };
          f.list.push(item);
          const ln = lineOf(p, mat); if (ln) lines.push({ ...item, line: ln });
        }
      }
      const out = [...fams.values()].map((f) => { const uber = f.fk.startsWith('u:'); return { uber: uber ? f.fk.slice(2) : null, mat: f.mat, cast: f.cast, recv: f.recv, geo: bakeFamily(f.list, uber ? 'uber' : 'rigid', D) }; });
      if (lines.length) out.push({ line: true, cast: false, recv: false, geo: bakeFamily(lines, 'line', D) });
      entry = { refs: 0, fams: out };
      BAKED.set(key, entry);
    }
    entry.refs++;
    const skel = new T3.Skeleton(bones, bones.map(() => IDENT));
    const meshes = entry.fams.map((f) => {
      const m = new T3.SkinnedMesh(f.geo, f.line ? lineMat() : f.uber ? uberMat(f.uber) : rigidMat(f.mat));
      m.bind(skel, IDENT); m.boundingSphere = BSPHERE; m.castShadow = f.cast; m.receiveShadow = false;
      if (f.cast) m.customDepthMaterial = rigidDepth();
      attach.add(m); return m;
    });
    return {
      meshes, skel,
      release() { skel.dispose(); if (--entry.refs <= 0 && BAKED.get(key) === entry) { BAKED.delete(key); for (const f of entry.fams) f.geo.dispose(); } },
    };
  }

  // ============================================================
  // BUILD
  // ============================================================
  function group(parent, x = 0, y = 0, z = 0) { const g = new T3.Group(); g.position.set(x, y, z); if (parent) parent.add(g); return g; }
  const at = (p, s = 1) => new T3.Matrix4().compose(new V3(p[0], p[1], p[2]), new T3.Quaternion(), typeof s === 'number' ? new V3(s, s, s) : new V3(s[0], s[1], s[2]));
  const capsule = (key, r, len) => G(key + 's', () => xf(new T3.CapsuleGeometry(r, len, 6, 18), [0, -len / 2, 0]));

  function build(look) {
    const L = look || {}, D = dims(L);
    const skin = L.skin || '#f2c9a0', shirt = L.shirt || '#4a7bd8', ex = L.extra || 'none', exC = L.extraColor || '#e8524a';
    const pantsC = ex === 'overalls' ? exC : L.pants || '#3a3350', shoeC = L.shoes || '#3b2f4a';
    const hat = L.hat && L.hat !== 'none' && HATS3.has(L.hat) ? L.hat : null, hc = L.hatColor || '#e8524a';
    const hairStyle = L.hair && L.hair !== 'bald' ? (HAIRS3.has(L.hair) ? L.hair : 'tuft') : null;
    const coat = ex === 'labcoat', coatC = '#f4f6fb';
    const own = [];                       // per-avatar geometry to dispose
    const parts = [];                     // rigid pieces: baked into skinned batches at the end
    // mat: one material, or one per geometry group; mtx: optional placement inside the node; lw: outline width (false = none)
    const part = (node, geo, mat, cast = true, recv = true, mtx = null, lw = null, zone = null) => { parts.push({ node, geo, mat, cast, recv, mtx, lw, zone }); };
    const root = new T3.Group(); root.name = 'avatar3d';
    const squash = group(root), spin = group(squash, 0, 55), spinIn = group(spin, 0, -55);
    const turn = group(spinIn), mirror = group(turn), body = group(mirror);
    const sk = skinM(skin);

    // ---- legs: shaped legs in layered sneakers ----
    const legLen = (D.hipY - 2 - D.ankle) / 2, lr = 4.45 * D.legW;
    const legs = [];
    const shoeM = M3.std(shoeC, { rough: 0.58, tex: 'fabric' }), soleM = M3.std('#f4efe4', { rough: 0.78 });
    for (const k of [-1, 1]) {
      const hip = group(body, k * 5.2 * D.bw, D.hipY - 2, 0); hip.rotation.order = 'ZXY'; hip.userData.zone = 'leg';
      part(hip, capsule(`thigh2:${D.key}`, lr, legLen), clothM(pantsC), true, true, null, 0.6);
      const knee = group(hip, 0, -legLen, 0);
      part(knee, capsule(`shin2:${D.key}`, lr * 0.86, legLen), clothM(pantsC), true, true, null, 0.6);
      const ankle = group(knee, 0, -legLen, 0);
      // Cuffed high-tops. The outsole sits on the IK contact plane.
      part(ankle, G('highTop', () => {
        const welt = new T3.LatheGeometry(v2([[0,0],[.93,0],[1,.5],[1,1.7],[.95,2.3],[0,2.3]]), 24);
        welt.scale(5.65, 1, 8.35); welt.translate(0, -D.ankle, 2.4);
        const upper = E([0, -.6, 2.35], [5.4, 3.45, 7.98]);
        const collar = new T3.CylinderGeometry(5.1, 4.85, 6, 18).translate(0, 2.3, -.4);
        const cuff = new T3.TorusGeometry(4.56, 1, 8, 20).rotateX(Math.PI / 2).translate(0, 5.3, -.4);
        const laces = [3.5, 5.6].map(z => tube([[-3.5,1.8,z],[0,3.1 - (z-3.5)*.15,z+.3],[3.5,1.8,z]], .46, 8, 5));
        return merge([upper, collar, [welt,1], [cuff,2], ...laces.map(g => [g,1])]);
      }), [shoeM, soleM, clothM(sh(shoeC,.15))], true, true, null, .58);
      part(knee, G('knee:' + D.key, () => new T3.TorusGeometry(lr * .83, .67, 6, 18).rotateX(Math.PI / 2).translate(0,-1,0)),
        clothM(sh(pantsC, .09)), true, true, null, false);
      legs.push({ hip, knee, ankle, k });
    }
    part(body, G(`pelvis2:${D.key}`, () => E([0, D.hipY - 1.2, 0], [9.2 * D.bw, 5.2, 7.4 * D.bw])), clothM(pantsC));

    // ---- torso ----
    const torso = group(body, 0, D.hipY, 0); torso.rotation.order = 'YXZ';
    const tw = group(torso, 0, -D.hipY, 0); tw.userData.zone = 'torso'; // torso children use body-space heights
    const tMain = group(tw); // breathes
    part(tMain, torsoLathe(D, 'main', 0, 0, 1), inked(M3.std('#ffffff', { map: shirtTex(shirt, coat ? 'plain' : L.pattern || 'plain'), rough: 0.88 }), shirt));
    const frontZ = (y) => D.zAt(y);
    if (!coat && ex !== 'overalls') {
      const by = D.hem + 1.3, br = D.rAt(by);
      part(tw, G(`belt2:${D.key}`, () => merge([xf(new T3.TorusGeometry(br + 0.15, 1.2, 6, 40), [0, by, 0], [1, 0.8, 1], [Math.PI / 2, 0, 0]), [new T3.RoundedBoxGeometry(4.8, 3.6, 1.5, 2, 0.5).translate(0, by, br * 0.8 + 1.1), 1]])), [M3.std(sh(pantsC, -0.35), { rough: 0.6 }), GOLD()], true, true, null, 0.55);
    }
    if (!coat) { // a neat ribbed neckband under the chin
      part(tw, G(`collar4:${D.key}`, () => merge([
        xf(new T3.TorusGeometry(5.6, 1.25, 10, 32), [0, D.shY + 1.5, 0.4], [1, 0.92, 1], [Math.PI / 2 - 0.22, 0, 0]),
      ])), clothM(sh(shirt, lum(shirt) > 0.62 ? -0.08 : 0.14)), true, true, null, 0.45);
    }
    // Keep the chest clear for patterns and outerwear. A curved seam follows
    // the shirt rather than bridging across it.
    if (!coat && ['none','backpack','wings','cape'].includes(ex)) {
      const y = D.shY - 4;
      part(tw, G('piping:' + D.key, () => tube([-1,-.7,-.35,0,.35,.7,1].map(a => {
        const h = y + a*a*2, r = D.rAt(h) + .26;
        return [r*Math.sin(a), h, r*.8*Math.cos(a)];
      }), .42, 18, 5)), clothM(sh(shirt, .36)), true, true, null, false);
    }
    const hemY = D.hem + 1.15, hemR = D.rAt(hemY) + 0.2;
    part(tw, G(`hem5:${D.key}`, () => xf(new T3.TorusGeometry(hemR, 0.72, 8, 36), [0, hemY, 0], [1, 0.8, 1], [Math.PI / 2, 0, 0])), clothM(sh(shirt, lum(shirt) > 0.58 ? -0.2 : 0.16), 0.95), true, true, null, 0.25);

    // ---- arms: rolled sleeves, wristbands and sculpted hands ----
    const arms = [], sleeveC = coat ? coatC : shirt, ua = 9.9 * Math.sqrt(D.bh), fa = 8.35;
    for (const k of [-1, 1]) {
      const sy = D.shY - 3.4, sx = D.rAt(sy) - 0.9;
      const sho = group(tw, k * sx, sy, 0); sho.rotation.order = 'ZXY'; sho.userData.zone = 'arm';
      part(sho, capsule(`sleeve2:${coat ? 'c' : ''}${D.key}`, 4.25, coat ? ua : 4.8), clothM(sleeveC), true, true, null, 0.6);
      if (!coat) part(sho, capsule(`uarm2:${D.key}`, 2.69, ua), sk, true, true, null, .5);
      part(sho, G('rolledCuff', () => new T3.CylinderGeometry(4.58, 4.4, 2.16, 22).translate(0, -5.65, 0)),
        clothM(sh(sleeveC, lum(sleeveC) > .6 ? -.22 : .27)), true, true, null, .4);
      const elbow = group(sho, 0, -ua, 0);
      part(elbow, capsule(coat ? 'farmC2' : 'farm2', coat ? 3.65 : 2.63, fa), coat ? clothM(coatC) : sk, true, true, null, 0.5);
      part(elbow, G('handS', () => sculptOf([sdE([0, -fa - 3.0, 0.2], [3.2, 3.9, 2.9]), sdE([0, -fa - 2.0, 2.7], [1.45, 2.3, 1.6], [-0.55, 0, 0]), sdE([0, -fa - 0.1, 0], [1.75, 2.2, 1.75])], 1.3, 0.7, { aoMin: 0.72, ao1: 0.8, ao2: 2 })), sk, true, true, null, 0.6);
      if (k < 0) {
        part(elbow, G('watch', () => merge([
          new T3.CylinderGeometry(3.6, 3.7, 3.2, 16).translate(0,-fa+1.6,0),
          [E([-3.2,-fa+1.6,.2],[1.1,2.36,2.36]), 1],
          [E([-3.9,-fa+1.6,.2],[.65,1.7,1.7]), 2],
        ])), [clothM('#572e2e'), GOLD(), M3.std('#4be0d1', {rough: .26})], true, true, null, .35);
      }
      arms.push({ sho, elbow, k });
    }

    // ---- clothing extras ----
    let cape = null, wings = null, scarfTail = null;
    const ribbons = [];
    const backZ = D.zAt(D.hipY + 11 * D.bh);
    if (ex === 'vest') part(tw, torsoLathe(D, 'vest', 0.75, 0.02, 0.95, 0.4, TAU3 - 0.8), M3.std(exC, { rough: 0.8, tex: 'fabric', side: DS }));
    if (ex === 'vest' || ex === 'backpack') {
      part(tw, G('brass:' + D.key + ex, () => merge([-1,1].flatMap(k => {
        const x = k * (ex === 'vest' ? 6.2 : 5.9), y = D.shY - 7.1;
        if (ex === 'backpack') return [new T3.RoundedBoxGeometry(3.65, 3.15, 1.6, 1, .38).translate(x,y,frontZ(y)+1.13)];
        return [0,5.3,10.6].map(d => E([x,y-d,frontZ(y-d)-.18], [1.1,1.1,.75]));
      }))), GOLD(), true, true, null, .3);
    }
    if (coat) {
      part(tw, torsoLathe(D, 'coat', 1.0, -0.5, 0.96, 0.26, TAU3 - 0.52, 40), M3.std(coatC, { rough: 0.8, tex: 'fabric', side: DS }));
      part(tw, G(`lapels2:${D.key}`, () => merge([-1, 1].map((k) => E([k * 3.9, D.shY - 3.5, frontZ(D.shY - 3.5) + 1.4], [2.1, 5.5, 0.9], [0.25, k * 0.3, -k * 0.38])))), M3.std(sh(coatC, -0.06), { rough: 0.8 }), true, true, null, 0.4);
      part(tw, G(`coatPocket2:${D.key}`, () => new T3.RoundedBoxGeometry(4.6, 3.6, 1.2, 2, 0.5).translate(-6 * D.bw, D.hipY + 5 * D.bh, frontZ(D.hipY + 5 * D.bh) + 1.1)), M3.std(sh(coatC, -0.04), { rough: 0.8 }), true, true, null, 0.4);
    }
    if (ex === 'apron') {
      part(tw, torsoLathe(D, 'apron', 0.8, -0.3, 0.72, -1.05, 2.1), M3.std(exC, { rough: 0.85, tex: 'fabric', side: DS }));
      part(tw, G(`apronTie2:${D.key}`, () => { const y = D.hem + 2.6, r = D.rAt(y) + 0.9; return xf(new T3.TorusGeometry(r, 0.75, 6, 40), [0, y, 0], [1, 0.8, 1], [Math.PI / 2, 0, 0]); }), M3.std(exC, { rough: 0.85 }), true, true, null, 0.4);
      part(tw, G(`apronStrap2:${D.key}`, () => { const y = D.hem + 0.72 * D.Ht, z = frontZ(y) + 0.9, x = Math.sin(1.0) * D.rAt(y); return tube([[-x * 0.8, y, z - 1.2], [-4.6, D.shY + 1.6, 4.2], [0, D.shY + 3, -3.2], [4.6, D.shY + 1.6, 4.2], [x * 0.8, y, z - 1.2]], 0.7, 24, 5); }), M3.std(exC, { rough: 0.85 }), true, true, null, 0.3);
      part(tw, G(`apronPocket2:${D.key}`, () => torsoLathe(D, 'apronPocket', 1.5, -0.12, 0.16, -0.5, 1.0)), M3.std(sh(exC, -0.1), { rough: 0.85, side: DS }), true, true, null, 0.4);
    }
    if (ex === 'overalls') {
      part(tw, torsoLathe(D, 'bib', 0.7, 0.02, 0.7, -0.82, 1.64), M3.std(exC, { rough: 0.85, tex: 'fabric', side: DS }));
      const yT = D.hem + 0.7 * D.Ht;
      part(tw, G(`ovStraps2:${D.key}`, () => merge([-1, 1].map((k) => tube([[k * 4.8, yT - 1, frontZ(yT) + 0.6], [k * 5.8, D.shY + 1, 5.4], [k * 6.2, D.shY + 2.2, 0], [k * 5.6, D.shY, -6.4], [k * 4, D.shY - 9, -D.zAt(D.shY - 9) - 0.6]], 1.05, 20, 5)))), M3.std(exC, { rough: 0.85 }), true, true, null, 0.4);
      part(tw, G(`ovButtons2:${D.key}`, () => merge([-1, 1].map((k) => E([k * 4.9, yT - 1.6, frontZ(yT - 1.6) + 1.2], [1.4, 1.4, 0.8])))), GOLD(), true, true, null, 0.3);
    }
    if (ex === 'tie') {
      const ty = D.shY - 1.2;
      part(tw, G(`tie2:${D.key}`, () => {
        const s = new T3.Shape(); s.moveTo(-1.4, 0); s.lineTo(1.4, 0); s.lineTo(2.8, -11.5); s.lineTo(0, -14); s.lineTo(-2.8, -11.5); s.closePath();
        const blade = new T3.ExtrudeGeometry(s, { depth: 0.6, bevelEnabled: true, bevelThickness: 0.3, bevelSize: 0.3, bevelSegments: 1 });
        const z1 = frontZ(ty - 2), z2 = frontZ(ty - 14);
        return merge([xf(blade, [0, ty - 2.2, z1 + 0.5], 1, [-Math.atan2(z2 - z1, 12), 0, 0]), E([0, ty - 1, frontZ(ty) + 1.8], [2.1, 1.9, 1.5])]);
      }), M3.std(exC, { rough: 0.55 }), true, true, null, 0.4);
    }
    if (ex === 'bowtie') {
      part(tw, G(`bowtie2:${D.key}`, () => {
        const z = frontZ(D.shY - 1.6) + 2.6, y = D.shY - 1.6;
        return merge([E([-3.4, y, z], [3.6, 2.6, 1.6], [0, 0, 0.12]), E([3.4, y, z], [3.6, 2.6, 1.6], [0, 0, -0.12]), [E([0, y, z + 0.5], [1.6, 1.8, 1.4]), 1]]);
      }), [M3.std(exC, { rough: 0.5 }), M3.std(sh(exC, -0.2), { rough: 0.5 })], true, true, null, 0.4);
    }
    if (ex === 'necklace') {
      part(tw, G(`necklace2:${D.key}`, () => {
        const r = D.rAt(D.shY - 3) + 1.2;
        return merge([xf(new T3.TorusGeometry(r, 0.55, 6, 40), [0, D.shY - 0.4, 0.5], [1, 0.82, 1], [Math.PI / 2 + 0.42, 0, 0]), [xf(new T3.OctahedronGeometry(2.2, 0), [0, D.shY - 0.4 - Math.sin(0.42) * r - 2.4, Math.cos(0.42) * r * 0.82 + 1.6], [1, 1.3, 0.7]), 1]]);
      }), [GOLD(), M3.std(exC, { rough: 0.15, glow: 0.25, flat: true })], true, true, null, 0.3);
    }
    if (ex === 'backpack') {
      const py = D.hipY + 11 * D.bh;
      part(tw, G(`pack2:${D.key}`, () => merge([
        new T3.RoundedBoxGeometry(14 * D.bw, 15 * D.bh, 6.5, 3, 2.6).translate(0, py, -backZ - 3.2),
        [new T3.RoundedBoxGeometry(14.6 * D.bw, 5.4, 7.2, 2, 2).translate(0, py + 5.6 * D.bh, -backZ - 3.4), 1],
        [new T3.RoundedBoxGeometry(9.4 * D.bw, 6, 3, 2, 1.2).translate(0, py - 3.2 * D.bh, -backZ - 7), 1],
        ...[-1, 1].map((k) => [tube([[k * 4.6, py + 5, -backZ - 0.5], [k * 5.8, D.shY + 1.2, -3.6], [k * 6.1, D.shY + 1, 3.2], [k * 5.9, D.shY - 5.5, frontZ(D.shY - 5.5) + 0.6], [k * 5.8, D.hipY + 4, frontZ(D.hipY + 4) + 0.7]], 1.05, 24, 5), 2]),
      ])), [M3.std(exC, { rough: 0.8, tex: 'fabric' }), M3.std(sh(exC, -0.15), { rough: 0.8, tex: 'fabric' }), M3.std(sh(exC, -0.35), { rough: 0.7 })]);
    }
    if (ex === 'cape') {
      const geo = new T3.PlaneGeometry(1, 1, 6, 9); own.push(geo);
      cape = new T3.Mesh(geo, M3.std(exC, { rough: 0.8, tex: 'fabric', side: DS })); // cloth: per-frame vertices, stays its own mesh
      cape.castShadow = cape.receiveShadow = true; cape.frustumCulled = false; tw.add(cape);
      part(tw, G(`capeCollar2:${D.key}`, () => merge([xf(new T3.TorusGeometry(D.rAt(D.shY - 1) + 0.6, 1.3, 8, 28), [0, D.shY - 0.6, 0.2], [1, 0.82, 1], [Math.PI / 2 - 0.2, 0, 0]), [E([0, D.shY - 2.4, frontZ(D.shY - 2.4) + 1.8], 1.7), 1]])), [M3.std(exC, { rough: 0.8 }), GOLD()], true, true, null, 0.45);
    }
    if (ex === 'wings') {
      const wg = G('wing', () => {
        const s = new T3.Shape(); s.moveTo(0, 0); s.bezierCurveTo(7, 15, 24, 21, 30, 10); s.bezierCurveTo(32, 2, 24, -5, 15, -4); s.bezierCurveTo(21, -11, 15, -19, 6, -12); s.lineTo(0, 0);
        const g = new T3.ShapeGeometry(s, 14); const p = g.attributes.position, uv = g.attributes.uv;
        for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 32, (p.getY(i) + 19) / 40);
        return g;
      });
      const wm = M3.std('#ffffff', { map: wingTex(), opacity: 0.82, depthWrite: false, rough: 0.25, glow: 0.3, emissive: '#d8f4ff', side: DS });
      wings = [];
      // far wing (+X; the camera sees local -X) first: both blend in one draw, back to front
      for (const k of [1, -1]) { const p = group(tw, k * 1.5, D.shY - 6, -D.zAt(D.shY - 6) - 0.5); p.userData.zone = 'none'; part(p, wg, wm, false, false, at([0, 0, 0], [k * 0.85, 0.85, 1])); wings.push({ p, k }); }
    }
    if (L.scarf && typeof L.scarf === 'string') {
      const sc = M3.std(L.scarf, { rough: 0.95, tex: 'fabric' });
      part(tw, G(`scarfRing2:${D.key}`, () => { const y = D.shY - 0.8, r = D.rAt(y) + 1.2; return merge([xf(new T3.TorusGeometry(r, 3.0, 10, 30), [0, y, 0.3], [1, 0.8, 1], [Math.PI / 2 - 0.12, 0, 0]), E([-4.6, y - 2.4, D.zAt(y) + 2.4], [3.6, 3.2, 2.8])]); }), sc, true, true, null, 0.6);
      // Two linked scarf ends, pinned behind the shoulder. Each section
      // follows the preceding angle with its own inertia.
      for (const side of [-1, 1]) {
        let node = group(tw, side * 4.5, D.shY - 1, -D.zAt(D.shY - 1) - 1.8);
        const ribbon = [];
        for (let j = 0; j < (side < 0 ? 6 : 5); j++) {
          const tip = j === (side < 0 ? 4 : 3);
          part(node, G('knit', () => new T3.RoundedBoxGeometry(6.4, 5.95, 1.75, 1, .73).translate(0,-2.48,0)),
            tip ? clothM('#ffe3a4') : sc, true, true, null, .29);
          ribbon.push({ node, spring: [0,0] });
          node = group(node, 0, -4.96, 0);
        }
        ribbons.push({ side, ribbon });
      }
      scarfTail = group(tw, -4.9, D.shY - 3.6, D.zAt(D.shY - 3.6) + 2.6);
      part(scarfTail, G('scarfTail2', () => merge([new T3.RoundedBoxGeometry(5, 11.5, 1.9, 2, 0.9).translate(0, -5.6, 0), ...[-1.6, 0, 1.6].map((x) => xf(new T3.CylinderGeometry(0.5, 0.4, 2.4, 5), [x, -12.2, 0]))])), sc, true, true, null, 0.5);
    }

    // ---- head: a sculpted face with a jaw, ears and inset features ----
    const headPivot = group(tw, 0, D.headPivot, 0); headPivot.rotation.order = 'YXZ';
    const head = group(headPivot, 0, HEAD_UP, 1.2); head.userData.zone = 'none';
    const face = inked(M3.std(skin, { map: complexion(!!L.freckles), rough: .78, glow: .04 }), skin);
    part(head, skullGeo(), face, true, true, null, 1.0, 'skin');
    part(head, earGeo(), [sk, M3.std(new T3.Color(skin).multiply(new T3.Color('#fb9894')).getHex(), { rough: .84 })], true, true, null, .7);
    const eyeStyle = L.eyes || 'round', iris = L.eyeColor || '#754123';
    const ink = M3.std('#241527', { rough: .48 }), shine = M3.std('#fffef4', { glow: .95 });
    const eyes = [], brows = [];
    for (const k of [-1, 1]) {
      const g = group(head, k * EX, EY, EYE_Z); g.rotation.y = k * .36;
      const ball = group(g), up = group(g), lo = group(g);
      ball.rotation.order = 'YXZ'; up.rotation.order = lo.rotation.order = 'ZYX';
      part(ball, G('white', () => new T3.SphereGeometry(ER, 32, 20)), M3.std('#fff9ee', { rough: .44, glow: .13 }), false, true, null, .7);
      part(ball, eyeCap(5.8, .06), ink, false, true, null, false);
      part(ball, eyeCap(5.25, .12), M3.std(iris, { rough: .27, glow: .19 }), false, true, null, false);
      part(ball, eyeCap(3.95, .19), M3.std('#160f26', { rough: .32 }), false, true, null, false);
      part(ball, G('reflections', () => merge([
        E([-1.8, 2.45, 6.83], [1.26, 1.32, .52]), E([1.75, -1.53, 7.08], [.58,.61,.29]),
      ])), shine, false, false, null, false);
      part(up, lidGeo(true), [sk, ink], false, true, null, false);
      part(lo, lidGeo(false), sk, false, true, null, false);
      eyes.push({ g, ball, up, lo, k });
      if (L.brows !== false) {
        const b = group(head); b.rotation.order = 'YXZ';
        part(b, browGeo(), M3.std(sh(hairStyle ? L.hairColor || INK3 : skin, -.79)), false, true, null, false);
        brows.push({ m: b, k });
      }
    }
    // mouth: every shape is baked in on its own node; the current one has scale 1, the rest scale 0
    const mouth = group(head, 0, MY, z0M());
    const openG = group(mouth), lineG = group(mouth), shapes = {};
    for (const kd of ['D', 'O', 'talk']) {
      const v = shapes[kd] = group(openG);
      part(v, openMouthGeo(kd), decalM('#3d1424', { rough: 0.6 }), false, false);
      part(v, tongueGeo(kd), decalM('#e2647a', { rough: 0.5 }), false, false);
      if (kd === 'D') part(v, teethGeo(), decalM('#fffaf2', { rough: 0.4 }), false, false);
    }
    const lipR = L.lips ? .87 : .61;
    for (const kd of Object.keys(LINE)) part(shapes[kd] = group(lineG), lineMouthGeo(kd, lipR), decalM(L.lips ? '#aa304c' : '#542039', { rough: 0.6 }), false, false);
    if (L.lips) part(lineG, lipGeo(), decalM('#d6587a', { rough: 0.4 }), false, false);
    if (L.mustache) part(head, mustacheGeo(), M3.std(L.mustache, { rough: 0.92 }), true, true, null, 0.5);
    if (L.beard) part(head, beardGeo(), M3.std(L.beard, { rough: 0.92 }), true, true, null, 0.8);
    if (L.glasses) {
      const gk = L.glasses === 'shades' || L.glasses === 'monocle' ? L.glasses : 'round';
      const fr = gk === 'monocle' ? GOLD() : M3.std(INK3, { rough: 0.35 });
      const lens = gk === 'shades' ? M3.std('#1d1830', { rough: 0.08, metal: 0.2 }) : M3.std('#dff4ff', { rough: 0.05, opacity: 0.16, depthWrite: false });
      part(head, glassesGeo(gk), [fr, lens], false, true, null, 0.35);
    }
    // hair
    const hatted = hat && COVER.has(hat) ? 'h' : '';
    let tail = null, hairG = null, hatG = null, hatLoose = 0;
    const hairM = M3.std(L.hairColor || '#6a3a22', { rough: 0.54, map: hairTex() });
    if (hairStyle) {
      hairG = group(head);
      part(hairG, hairW(hairStyle, hat === 'hood' ? 'hood' : hatted), hairM, true, true, null, 0.9);
      if (hairStyle === 'ponytail' && hat !== 'hood') {
        const tp = warpP(hatted ? [0, 3, -25] : [0, 13, -23.5]);
        tail = group(head, tp[0], tp[1], tp[2]); tail.rotation.order = 'ZXY';
        part(tail, G('tail2', () => { const g = tailGeo().clone(); g.scale(1.25, 1.2, 1.25); return g; }), [hairM, M3.std('#e8524a', { rough: 0.5 })], true, true, null, 0.7);
      }
    }
    if (hat) {
      // hats that come down over the forehead ride higher than on the authoring head, above the big eyes
      const low = !hairStyle || hairStyle === 'mohawk', lift = LOW_HATS.has(hat) ? (hat === 'goggles' ? 2.4 : 3.8) : 0;
      hatG = group(head); hatLoose = LOOSE_HATS.has(hat) ? 1 : 0.12;   // loose hats lift in a fall and bounce on landing
      part(hatG, hatW(hat), hatSlots(hat, hc), true, true, low || lift ? at([0, lift + (low ? -2.5 : 0), low ? 0.9 : -0.2], low ? [0.97, 1, 0.97] : [0.99, 1, 0.99]) : null, 0.85);
    }

    // ============================================================
    // ANIMATION
    // The engine only says what the figure is doing (facing, moving, in the air, climbing, talking, mood).
    // Everything else is worked out here: the figure reads its own root position each frame to get its real
    // speed, so stride and cadence follow the ground speed, jumps pose by rising / hanging / falling, and
    // landings, starts, stops and turns kick small springs (crouch, lean, head wobble, hat, hair, tail).
    // Legs are placed by foot targets and solved with two-bone IK, so feet stay planted when the body dips.
    // With no dt (snapshots for 2D previews) the pose is a pure function of the options, with no springs.
    // ============================================================
    const LL = legLen * 2, lsc = LL / 20, hipH = D.hipY - 2;
    const st = {
      init: false, live: false, t: 0, yaw: 0, mir: 1, f: 1, px: 0, py: 0, vx: 0, vy: 0, vyS: 0, vyAir: 0,
      amp: 0, spd: 0, gp: 0, stepI: 0, air: 0, cl: 0, grounded: true, wasAir: false, spin: 0,
      crouch: [0, 0], sq: [0, 0], lean: [0, 0], hp: [0, 0], hr: [0, 0], hy: [0, 0], hpi: [0, 0], hat: [0, 0], tl: [0.62, 0], sc: [0.12, 0], hlag: 0, lkP: 0,
      gT: 0.4, gN: 0, gYaw: 0, gPit: 0, eT: 0.3, eN: 0, ex: 0, ey: 0, egx: 0, egy: 0, bT: 1.2, bN: 0, bP: 1,
      up: null, lo: 0, roll: 0, esc: 1, mo: 0, moS: 0, rnd: 0, moodWas: null, wasTalk: false, talkN: 0, gest: 0, gArm: -1,
      arm: [[0, 0.15, -0.3], [0, 0.15, -0.3]], m: { sad: 0, angry: 0, wow: 0, happy: 0, smug: 0 },
      act: { kind: null, t: 0, dur: 0, next: 3, n: 0, far: true, since: 99 }, ch: 0, nT: 0.8, nN: 0, nP: 1,
    };
    // set by the engine: cheer (celebrate for a moment), gaze ({x, y} to something worth looking at), listen (nod along while someone talks)
    const api = { root, look, steps: 0, lands: 0, cheer: 0, gaze: null, listen: false };
    let lastKind = '';
    function setMouth(kind, open) {
      // kind: 'smile'|'sad'|'angry'|'smug' (line) or 'D'|'O'|'talk' (open)
      const isOpen = kind === 'D' || kind === 'O' || kind === 'talk';
      if (kind !== lastKind) {
        lastKind = kind;
        for (const kd in shapes) if ((kd === 'D' || kd === 'O' || kd === 'talk') === isOpen) shapes[kd].scale.setScalar(kd === kind ? 1 : 0);
      }
      lineG.scale.setScalar(isOpen ? 0 : 1);
      if (isOpen) openG.scale.set(0.86 + open * 0.14, open, 1); else openG.scale.setScalar(0);
    }
    const _ik = [0, 0];
    function update(o = {}) {
      const t = o.t || 0, seed = o.seed || 0;
      const first = !st.init; st.init = true;
      const snap = o.dt == null || first;
      const dt = snap ? 0 : Math.min(Math.max(o.dt, 0), 0.05);
      const k = (rate) => (snap ? 1 : 1 - Math.exp(-dt * rate));
      const sp = (s, target, hz, damp) => { if (snap) { s[0] = target; s[1] = 0; return target; } return spring(s, target, dt, hz, damp); };
      const rnd = (n) => { const v = Math.sin(n * 127.1 + seed * 0.731 + 3.3) * 43758.5453; return v - Math.floor(v); };
      const f = (o.facing || 1) < 0 ? -1 : 1, climb = !!o.climb, cheer = !!(o.cheer || api.cheer), mood = o.mood || (cheer ? 'happy' : null), airIn = !!o.air && !climb;

      // ---- real motion of the root (game px/s); a jump of position or time is a cut, not a move ----
      const rx = root.position.x, ry = root.position.y, rs = root.scale.x || 1;
      let vx = 0, vy = 0, cut = snap || !st.live || dt < 1e-4 || Math.abs(t - st.t - dt) > 0.25;
      if (!cut) { vx = (rx - st.px) / dt / rs; vy = (ry - st.py) / dt / rs; if (Math.abs(vx) > 1600 || Math.abs(vy) > 2800) { cut = true; vx = vy = 0; } }
      st.px = rx; st.py = ry; st.t = t; st.live = !snap;
      const dvx = cut ? 0 : clamp3(vx - st.vx, -700, 700);
      st.vx = vx; st.vy = vy;
      st.vyS = cut ? (o.vy || 0) : st.vyS + (vy - st.vyS) * k(20);

      // ---- facing: ease the body round; mirror flips as it passes front-on; the head leads the turn ----
      // viewYaw (optional): angle of the camera ray to this figure, atan2(camX - x, camDist), keeps the 3/4 view at screen edges
      const tgtYaw = (o._yaw != null ? o._yaw : climb ? Math.PI * 0.92 * f : f * YAW) + (o.viewYaw || 0);
      const yawErr = tgtYaw - st.yaw;
      st.yaw += yawErr * k(12);
      if (Math.abs(st.yaw) > 0.02) st.mir = o.yawFree ? 1 : st.yaw < 0 ? -1 : 1;
      turn.rotation.y = st.yaw; mirror.scale.x = st.mir;
      const ay = Math.min(1, Math.abs(st.yaw) / YAW) * (o.yawFree ? 0 : 1);

      // ---- what it is doing, as eased blends ----
      const moving = !!o.moving && !climb && !airIn, still = !o.moving && !airIn && !climb;
      const starting = moving && st.amp < 0.04;
      if (snap) { st.spd = o.moving ? o.speed || 230 : 0; st.amp = o.moving && !climb ? 1 : 0; st.air = airIn ? 1 : 0; st.cl = climb ? 1 : 0; st.gp = (o.walk || 0) / TAU3; }
      else {
        const sT = moving ? clamp3(Math.abs(vx), 40, 440) : 0;
        if (starting) st.spd = sT; else if (moving) st.spd += (sT - st.spd) * k(14);   // when stopping, keep the gait's speed while it fades out
        st.amp += ((moving ? 1 : 0) - st.amp) * k(moving ? 18 : 11);
        st.air += ((airIn ? 1 : 0) - st.air) * k(airIn ? 18 : 28);
        st.cl += ((climb ? 1 : 0) - st.cl) * k(10);
      }
      const M = st.m; for (const kd in M) M[kd] += ((mood === kd ? 1 : 0) - M[kd]) * k(9);
      st.ch += ((cheer ? 1 : 0) - st.ch) * k(11);
      const amp = st.amp * (1 - st.air), air = st.air, idle = (1 - st.amp) * (1 - air) * (1 - st.cl);
      const lookT = o.look || api.gaze, hasLook = !!(lookT && (lookT.x || lookT.y));
      // ---- idle acts: now and then a standing figure taps a foot or rocks on its heels, and perks up when the player walks over ----
      let tapA = 0, rockA = 0, greet = 0;
      if (!snap) {
        const A = st.act, free = idle > 0.95 && !o.talking && !mood, near = o.look && hasLook ? Math.abs(o.look.x) : 1e9;
        A.since += dt; if (near > 330) A.far = true;
        if (A.kind) { A.t += dt; if (A.t >= A.dur || !free) { A.kind = null; A.next = 5 + rnd(++A.n) * 9; } }
        else if (free) {
          if (near < 190 && A.far && A.since > 14) { A.far = false; A.since = 0; A.kind = 'greet'; A.t = 0; A.dur = 0.9; st.bT = Math.min(st.bT, 0.05); }
          else if ((A.next -= dt) <= 0) { A.kind = rnd(++A.n * 3.1) < 0.55 ? 'tap' : 'rock'; A.t = 0; A.dur = A.kind === 'tap' ? 1.5 : 2.3; }
        }
        if (A.kind) { const e = smooth3(0, 0.22, A.t) * (1 - smooth3(A.dur - 0.28, A.dur, A.t)); if (A.kind === 'tap') tapA = e; else if (A.kind === 'rock') rockA = e; else greet = e; }
      }
      const actT = st.act.t, rockS = rockA * Math.sin(actT * TAU3 * 0.85), tapS = tapA * Math.max(0, Math.sin(actT * TAU3 * 3.1));
      const r = smooth3(100, 265, st.spd), rs2 = smooth3(30, 275, st.spd);      // 0 = walk, 1 = run
      const beta = lerp3(0.6, 0.3, r);                                           // share of the cycle each foot spends on the ground
      if (!snap) {
        if (starting) st.gp = Math.floor(st.gp) + beta * 0.98;                    // first move: the lead foot pushes off at once
        st.gp += dt * lerp3(1.45, 2.35, smooth3(40, 290, st.spd)) * (st.amp > 0.02 ? 0.3 + 0.7 * st.amp : 0);
        const si = Math.floor(st.gp * 2); if (si !== st.stepI) { st.stepI = si; if (amp > 0.5) api.steps++; }
      }
      const ph0 = st.gp - Math.floor(st.gp), psi = st.gp * 2 - Math.floor(st.gp * 2);
      const cg = Math.cos(TAU3 * ph0), sg = Math.sin(TAU3 * ph0), sW = Math.sin(o.walk || 0);
      const breath = Math.sin(t * 2.2 + seed);
      const u = clamp3(st.vyS / 520, -1, 1), ur = Math.max(0, u), uf = Math.max(0, -u);   // +1 rising, 0 hanging, -1 falling

      // ---- take-off and landing kick the springs ----
      const grounded = !airIn && !climb;
      if (!cut) {
        if (!st.grounded && grounded && st.wasAir) {
          const hit = clamp3(-st.vyAir / 950, 0.18, 1.15);
          st.crouch[1] += hit * 240; st.sq[1] += hit * 3.0; st.hp[1] += hit * 2.1; st.hat[1] -= hit * 42; api.lands++;
        }
        if (st.grounded && airIn && vy > 150) { st.sq[1] -= 2.8; st.hp[1] += 0.5; st.crouch[0] = 0; st.crouch[1] = 0; }
        const dvf = dvx * f;
        st.lean[1] += dvf * 0.011; st.hp[1] -= dvf * 0.0075;
        if (st.f !== f) st.hr[1] += st.mir * 0.9;
      }
      if (airIn) st.vyAir = cut ? 0 : vy;
      st.grounded = grounded; st.wasAir = airIn; st.f = f;
      const crouch = Math.max(0, sp(st.crouch, 0, 3.3, 0.55));
      const q = sp(st.sq, airIn ? -clamp3(Math.abs(st.vyS) / 1400, 0, 1) * 0.05 : 0, 4.6, 0.5) + Math.max(0, o.squash || 0) * 0.05;
      const lean = sp(st.lean, 0, 2.5, 0.6), hpB = sp(st.hp, 0, 2.3, 0.4), hrB = sp(st.hr, 0, 2.1, 0.42);
      squash.scale.set(1 + q * 0.8, 1 - q, 1 + q * 0.8);
      st.spin += (-(o.spin || 0) - st.spin) * k(14);
      spin.rotation.z = st.spin;

      // ---- pelvis: dips through each footfall, lifts in the flight between steps, sways while standing ----
      const S2 = Math.min(0.98, 2 * beta), pb = lerp3(0.5, 1.15, r) * lsc * amp;
      const bobRun = psi < S2 ? -pb * Math.sin(Math.PI * psi / S2) : Math.min(2 * lsc, pb * 1.5) * Math.sin(Math.PI * (psi - S2) / (1 - S2));
      const bob = lerp3(bobRun, -0.5 * pb * Math.cos(TAU3 * psi), smooth3(0.43, 0.52, beta));
      const shift = lerp3(Math.sin(t * 0.43 + seed * 1.7) * idle, 0.95, tapA), shiftPx = shift * 0.9 * lsc;   // a tapping foot takes the weight off itself
      const hop = M.happy * idle * Math.abs(Math.sin(t * 6.2)) * 1.1 + greet * Math.abs(Math.sin(actT * TAU3 * 2.2)) * 2.4 + st.ch * idle * Math.abs(Math.sin(t * 7.5)) * 2.6;
      const pd = (0.25 + lerp3(0.45, 1.25, r) * amp) * lsc;
      const turnDip = Math.min(1, Math.abs(yawErr) / 1.2) * 1.3;
      const bodyY = (-pd + bob - crouch - turnDip + breath * 0.2 * idle - Math.abs(shift) * 0.3 + hop - M.sad * 0.8) * (1 - air) * (1 - st.cl);
      const twist = 0.17 * amp * (0.45 + 0.55 * r) * cg;
      body.position.set(shiftPx, bodyY + st.cl * Math.abs(sW) * 0.9, rockS * 1.3);
      body.rotation.set(0, twist, -shift * 0.03 + st.cl * sW * 0.05);

      // ---- legs: foot targets (forward, up) relative to the hip, then IK ----
      const zF = lerp3(4.2, 6.6, rs2) * lsc * amp, zB = -lerp3(5, 10.2, rs2) * lsc * amp, lift = lerp3(3, 8.6, r) * lsc * amp;
      for (const Lg of legs) {
        const lead = Lg.k < 0; let ph = ph0 + (lead ? 0 : 0.5); ph -= Math.floor(ph);
        let dz, lf = 0, pit;
        if (ph < beta) { const s1 = ph / beta; dz = lerp3(zF, zB, s1); pit = -0.34 * (1 - smooth3(0, 0.28, s1)) + 0.64 * smooth3(0.58, 1, s1); }
        else {
          const s1 = (ph - beta) / (1 - beta), m = (zB - zF) * (1 - beta) / beta * 0.3, s2 = s1 * s1, s3 = s2 * s1;
          dz = (2 * s3 - 3 * s2 + 1) * zB + (s3 - 2 * s2 + s1) * m + (-2 * s3 + 3 * s2) * zF + (s3 - s2) * m;
          lf = lift * Math.sin(Math.PI * s1) * (1 + 0.4 * Math.cos(Math.PI * s1));
          pit = lerp3(0.64, -0.34, smooth3(0.3, 0.96, s1)) + 0.45 * r * Math.sin(Math.PI * clamp3(s1 / 0.55, 0, 1));
        }
        pit *= amp * (0.55 + 0.45 * r);
        pit += rockS * 0.2 - (lead ? tapS * 0.6 : 0);                             // rocking lifts toes then heels; the tapping foot lifts its toe
        dz += idle * (lead ? 1.1 : -0.9) * lsc - rockS * 1.3 + (lead ? tapA * 1.6 : 0);                                  // standing: one foot a little ahead
        let dy = D.ankle + lf + (pit > 0 ? 8.2 * Math.sin(pit) : 4.2 * Math.sin(-pit)) - (hipH + bodyY);   // the ankle rises as the foot rolls onto toe or heel
        if (air > 0.001) {
          const A = lead ? AIR_LEAD : AIR_TRAIL, B = u >= 0 ? A[0] : A[2], w = Math.abs(u);
          dz = lerp3(dz, lerp3(A[1][0], B[0], w) * lsc, air); dy = lerp3(dy, lerp3(A[1][1], B[1], w) * LL, air); pit = lerp3(pit, lerp3(A[1][2], B[2], w), air);
        }
        legIK(dz, dy, legLen, legLen, _ik);
        let hx = _ik[0], kn = _ik[1], an = pit - hx - kn;
        if (st.cl > 0.01) { const cs = lead ? sW : -sW, ck = 0.9 + cs * 0.45; hx = lerp3(hx, -0.5 - cs * 0.45, st.cl); an = lerp3(an, -ck * 0.35 + (0.5 + cs * 0.45) * 0.2, st.cl); kn = lerp3(kn, ck, st.cl); }
        Lg.hip.rotation.set(hx, 0, Lg.k * (0.04 + air * 0.08) - (shiftPx / LL) * (1 - air));
        Lg.knee.rotation.x = kn; Lg.ankle.rotation.x = clamp3(an, -1.0, 1.3);
      }

      // ---- torso: leans into speed and into every change of speed, counter-turns against the hips ----
      torso.rotation.set(
        (0.03 + 0.16 * r) * amp + lean + rockS * 0.07 + crouch * 0.022 + air * (0.1 - Math.abs(u) * 0.1 - ur * 0.06 + uf * 0.05) + M.sad * 0.1 + M.angry * 0.07 - M.wow * 0.06,
        -twist * 1.75,
        shift * 0.022 + sg * 0.025 * amp);
      tMain.scale.set(1 + breath * 0.006, 1 + breath * 0.009, 1 + breath * 0.007);

      // ---- arms: swing against the legs with the forearm a beat behind; poses for air, landing, climbing, mood and talk ----
      const talkOn = !!o.talking && still;
      if (talkOn && !st.wasTalk) { st.talkN++; st.gArm = rnd(st.talkN * 7.7) < 0.5 ? -1 : 1; }
      st.wasTalk = talkOn;
      st.gest += ((talkOn ? 1 : 0) - st.gest) * k(talkOn ? 9 : 5);
      for (let i = 0; i < 2; i++) {
        const A = arms[i], kk = A.k, back = kk < 0 ? 1 : -1;
        const sw = back * Math.cos(TAU3 * (ph0 - 0.03)), swL = back * Math.cos(TAU3 * (ph0 - 0.09));
        let ax = sw * lerp3(0.4, 0.95, r) * amp + 0.12 * r * amp + Math.sin(t * 1.9 + seed + kk) * 0.03 * idle;
        let az = kk * (0.15 + breath * 0.012 * idle + 0.09 * r * amp);
        let el = -(0.26 + lerp3(0.2, 1.15, r) * amp) - Math.max(0, -swL) * lerp3(0.25, 0.5, r) * amp;
        if (air > 0.001) {
          const P3 = kk > 0 ? AIR_UP : AIR_LOW, B = u >= 0 ? P3[0] : P3[2], w = Math.abs(u);
          ax = lerp3(ax, lerp3(P3[1][0], B[0], w) + uf * Math.sin(t * 17 + kk) * 0.12, air); az = lerp3(az, kk * lerp3(P3[1][1], B[1], w), air); el = lerp3(el, lerp3(P3[1][2], B[2], w), air);
        }
        az += kk * (crouch * 0.07 + greet * 0.55); ax += crouch * 0.03 - rockS * 0.28 - greet * 0.3; el -= crouch * 0.02;
        // climbing: hands out on the rails at shoulder height (anything higher is hidden behind the head), reaching in turn
        if (st.cl > 0.01) { const cs = kk < 0 ? -sW : sW; ax = lerp3(ax, -0.5 - cs * 0.28, st.cl); az = lerp3(az, kk * (1.38 + cs * 0.22), st.cl); el = lerp3(el, -0.55 + cs * 0.3, st.cl); }
        const mi = idle;                                                           // mood poses only while standing
        if (M.wow * mi > 0.01) { const w = M.wow * mi; ax = lerp3(ax, -1.0, w); az = lerp3(az, kk * 0.85, w); el = lerp3(el, -1.35, w); }
        if (M.angry * mi > 0.01) { const w = M.angry * mi; ax = lerp3(ax, 0.2, w); az = lerp3(az, kk * 0.32, w); el = lerp3(el, -0.06, w); }
        if (M.sad * mi > 0.01) { const w = M.sad * mi; ax = lerp3(ax, -0.1, w); el = lerp3(el, -0.05, w); }
        if (M.happy * mi > 0.01) { const w = M.happy * mi; ax -= 0.22 * w; az += kk * 0.24 * w; }
        if (st.ch * mi > 0.01) { const w = st.ch * mi; ax = lerp3(ax, -0.45 + Math.sin(t * 15 + kk) * 0.14, w); az = lerp3(az, kk * 1.32, w); el = lerp3(el, -0.45, w); }   // cheering: both arms flung wide
        if (kk < 0 && M.smug * mi > 0.01) { const w = M.smug * mi; ax = lerp3(ax, 0.42, w); az = lerp3(az, kk * 0.72, w); el = lerp3(el, -1.8, w); }
        if (st.gest > 0.01 && M.wow < 0.5) {
          const g = st.gest * (kk === st.gArm ? 1 : 0.22) * mi;
          ax = lerp3(ax, -0.78 - st.moS * 0.4 + Math.sin(t * 3.1 + seed) * 0.08, g); az = lerp3(az, kk * 0.42, g); el = lerp3(el, -1.4 + st.moS * 0.35, g);
        }
        const S = st.arm[i], ka = k(26), ke = k(18);
        S[0] += (ax - S[0]) * ka; S[1] += (az - S[1]) * ka; S[2] += (el - S[2]) * ke;
        A.sho.rotation.set(S[0], 0, S[1]); A.elbow.rotation.x = S[2];
      }

      // ---- head: glances from pose to pose, looks at who it is talking to, wobbles on its springs, trails the body's bounce ----
      if (snap) { st.gYaw = Math.sin(t * 0.5 + seed * 2) * 0.05; st.gPit = Math.sin(t * 0.7 + seed) * 0.02; }
      else { st.gT -= dt; if (st.gT <= 0) { const n = ++st.gN, w = still && !o.talking ? 1 : 0.25; st.gT = 1.4 + rnd(n) * 3.6; st.gYaw = (rnd(n + 0.31) - 0.5) * 0.5 * w; st.gPit = (rnd(n + 0.67) - 0.45) * 0.14 * w; } }
      const glY = sp(st.hy, hasLook ? st.gYaw * 0.3 : st.gYaw, 1.7, 0.8), glP = sp(st.hpi, st.gPit, 1.7, 0.8);
      st.lkP += ((hasLook ? clamp3(Math.atan2(lookT.y, Math.max(140, Math.abs(lookT.x))) * 0.5, -0.3, 0.2) : 0) - st.lkP) * k(7);
      // listening: a small nod now and then
      let nodL = 0;
      if (!snap && api.listen && still) { st.nT -= dt; if (st.nT <= 0) { st.nT = 1.3 + rnd(++st.nN * 2.9) * 2.4; st.nP = 0; } }
      if (st.nP < 1 && !snap) { st.nP = Math.min(1, st.nP + dt / 0.42); nodL = Math.sin(st.nP * Math.PI) * 0.11; }
      const hy = -HEAD_YAW * ay * (1 - st.cl) + glY + st.mir * clamp3(yawErr * 0.32, -0.45, 0.45);
      const hx = glP + st.lkP + nodL + hpB + (o.talking ? st.moS * 0.07 - 0.02 : 0) - air * (ur * 0.1 - uf * 0.12) + M.sad * 0.16 + M.angry * 0.08 - M.wow * 0.08 - amp * r * 0.03 + crouch * 0.012;
      headPivot.rotation.set(hx, hy, hrB + M.smug * -0.09 + sg * 0.02 * amp + shift * 0.02 + greet * 0.11 - st.cl * sW * 0.045);
      st.hlag += (bodyY - st.hlag) * k(22);
      headPivot.position.y = D.headPivot + clamp3((st.hlag - bodyY) * 0.5, -2, 2);

      // ---- eyes: lids by style + mood (eased), blinks, gaze. Rest lids sit a little over the eyeballs. ----
      // upA: the upper lid's edge sits at cos(76deg + upA) of the eye height (0 = half shut, more negative = wider open)
      let upA = -0.47, loA = 0.93, esc = 1, lidRoll = 0;
      if (eyeStyle === 'wide') { upA = -0.74; esc = 1.07; }
      if (eyeStyle === 'sleepy') upA = 0.14;
      if (eyeStyle === 'happy') loA = 0.18;
      if (mood === 'happy') { loA = Math.min(loA, eyeStyle === 'happy' ? 0.04 : 0.14); upA = Math.min(upA, -0.22); }
      if (mood === 'wow') { upA = -0.74; loA = 1.55; esc = 1.1; }
      if (mood === 'angry') { upA = Math.max(upA, 0.02); lidRoll = 0.34; }
      if (mood === 'sad') { upA = Math.max(upA, -0.02); lidRoll = -0.3; }
      if (mood === 'smug') { upA = Math.max(upA, 0.16); loA = 0.82; }
      if (snap || st.up == null) { st.up = upA; st.lo = loA; st.roll = lidRoll; st.esc = esc; }
      else { const kl = k(18); st.up += (upA - st.up) * kl; st.lo += (loA - st.lo) * kl; st.roll += (lidRoll - st.roll) * kl; st.esc += (esc - st.esc) * kl; }
      let blink;
      if (snap) { const bp = t * 0.31 + seed * 0.618 + 0.3, bph = bp - Math.floor(bp); blink = bph < 0.045 ? Math.sin((bph / 0.045) * Math.PI) : 0; }
      else {
        if (mood !== st.moodWas) { st.moodWas = mood; if (st.bP >= 1) st.bT = 0; }  // a blink covers every change of expression
        st.bT -= dt;
        if (st.bT <= 0 && st.bP >= 1) { const n = ++st.bN; st.bP = 0; st.bT = rnd(n * 5.3 + 0.7) < 0.1 ? 0.3 : 1.9 + rnd(n * 9.1) * 4.4; }
        if (st.bP < 1) st.bP = Math.min(1, st.bP + dt / 0.17);
        blink = st.bP < 0.36 ? smooth3(0, 0.36, st.bP) : 1 - smooth3(0.36, 1, st.bP);
      }
      // gaze direction in head space: at the look target, or small darting glances of its own
      let gx = 0, gy = -0.04, gz = 1;
      if (hasLook) {
        const hw = st.yaw + st.mir * hy; const lx = lookT.x, ly = -lookT.y, lz = 90;
        const cy = Math.cos(-hw), sy = Math.sin(-hw);
        gx = lx * cy + lz * sy; gz = -lx * sy + lz * cy; gy = ly; if (st.mir < 0) gx = -gx;
        const n = Math.hypot(gx, gy, gz) || 1; gx /= n; gy /= n; gz /= n;
      } else if (!snap) {
        st.eT -= dt;
        if (st.eT <= 0) {
          const n = ++st.eN, c = rnd(n * 1.3 + 0.5); st.eT = 0.6 + rnd(n * 1.3) * 2.2;
          st.egx = c < 0.3 ? 0 : (rnd(n * 2.1) - 0.5) * 0.5; st.egy = c < 0.3 ? 0 : (rnd(n * 3.7) - 0.5) * 0.2;
          if (Math.abs(st.egx - st.ex) > 0.22 && st.bP >= 1) st.bT = Math.min(st.bT, 0.02);   // big glances start with a blink
        }
        const ke = k(46);
        st.ex += (st.egx * (1 - amp) * (1 - air) + amp * 0.09 - st.ex) * ke; st.ey += (st.egy * (1 - amp) + air * (ur * 0.14 - uf * 0.26) - st.ey) * ke;
        gx = Math.sin(st.ex); gy = -0.04 + st.ey; gz = Math.cos(st.ex);
      }
      for (const Ey of eyes) {
        const yaw = clamp3(Math.atan2(gx, gz) * .64 - Ey.k * 0.21, -0.42, 0.42), pitch = clamp3(Math.atan2(gy, Math.hypot(gx, gz)), -0.36, 0.36);
        Ey.ball.rotation.set(-pitch, yaw, 0);
        Ey.g.scale.set(.93 * st.esc, 1.08 * st.esc, .48 * st.esc);
        const up2 = lerp3(st.up - (pitch > 0 ? pitch * 0.4 : pitch * 0.25), 0.52, blink), lo2 = lerp3(st.lo, -0.48, blink);
        Ey.up.rotation.set(up2, 0, Ey.k * st.roll); Ey.lo.rotation.set(lo2, 0, 0);
        Ey.lo.scale.setScalar(eyeStyle === 'happy' || mood === 'happy' ? 1 : 0.985); // tuck the lower lid in unless it must close over the upper
      }
      // brows float just above the lids
      for (const B of brows) {
        let by = EY + ER * st.esc + 1.5, roll = 0;
        if (mood === 'happy') by += 1.0;
        if (mood === 'wow') { by += 2.6; roll = -0.08; }
        if (mood === 'sad') { by += 0.4; roll = -0.4; }
        if (mood === 'angry') { by -= 1.6; roll = 0.44; }
        if (mood === 'smug' && B.k < 0) { by += 2.4; roll = -0.15; }
        if (eyeStyle === 'sleepy' && !mood) by -= 1.2;
        if (o.talking) by += Math.max(0, Math.sin(t * 7.3)) * 0.7;
        const bx = B.k * (EX + 0.8);
        B.m.position.set(bx, by, surfN(bx, by) + .5);
        B.m.rotation.set(-.39, B.k * .43, B.k * (roll - .055));
      }

      // ---- mouth: follows the words being spoken (talkViseme, from talk.js) at a speaking pace ----
      let kind = 'smile', open = 1, want = 0, round = 0;
      if (mood === 'sad') kind = 'sad'; else if (mood === 'angry') kind = 'angry'; else if (mood === 'smug') kind = 'smug'; else if (mood === 'wow') kind = 'O'; else if (mood === 'happy') kind = 'D';
      if (o.talking) {
        if (o._flap != null) want = o._flap;
        else if (!snap && typeof talkViseme === 'function') { const v = talkViseme(); want = v.o; round = v.r; }
        else { const sn = Math.sin(t * 22); want = sn > -0.2 ? Math.abs(sn) : 0; }
      }
      st.mo += (want - st.mo) * k(want > st.mo ? 34 : 22); st.moS += (st.mo - st.moS) * k(9);
      if (round && st.mo < 0.3) st.rnd = 1; else if (!round && st.mo < 0.2) st.rnd = 0;   // only change mouth shape while it is nearly shut
      if (o.talking && st.mo > 0.06) { kind = mood === 'happy' ? 'D' : mood === 'wow' || st.rnd ? 'O' : 'talk'; open = 0.3 + st.mo * 0.7; }
      setMouth(kind, open);

      // ---- things that trail behind: ponytail, scarf, hat, hair, wings, cape ----
      const flow = snap ? st.amp + air * 1.4 : clamp3(Math.abs(vx) / 290, 0, 1.4), lift2 = clamp3(-st.vyS / 900, -0.35, 0.9);
      const hb = sp(st.hat, airIn ? lift2 * 1.7 : 0, 3.4, 0.3);
      if (hatG) { hatG.position.y = clamp3(hb, -1.2, 2.6) * hatLoose; hatG.rotation.x = -hpB * 0.5 * hatLoose; }
      if (hairG) { const hs = clamp3(hb * 0.012, -0.015, 0.03); hairG.scale.set(1 - hs * 0.4, 1 + hs, 1 - hs * 0.4); }
      if (tail) tail.rotation.set(sp(st.tl, 0.62 + flow * 0.5 + lift2 * 0.6, 2.4, 0.32) + Math.sin(t * 5 + seed) * 0.05 - Math.sin(TAU3 * psi) * 0.1 * amp, 0, Math.sin(t * 2.6 + seed) * 0.08 + sg * 0.1 * amp);
      if (scarfTail) scarfTail.rotation.set(sp(st.sc, 0.12 + flow * 0.7 + lift2 * 0.5, 2.8, 0.3) + Math.sin(t * 6 + seed) * 0.12 * (0.4 + flow), 0, Math.sin(t * 3.3 + seed) * 0.08);
      for (const { side, ribbon } of ribbons) {
        const force = .48 + flow * .87 + lift2 * .68 + (o.wind || 0);
        let angle = 0;
        for (let i = 0; i < ribbon.length; i++) {
          const { node, spring: state } = ribbon[i];
          const target = i === 0 ? Math.max(.92, force) : .58 * angle + .42 * force + Math.sin(t*7 - i*.88 + side)*.14;
          const next = clamp3(sp(state, target, 3.8 - .3*i, .64), .2, 2.1);
          node.rotation.set(next - angle, 0, i ? .023 * Math.sin(t*4-i) : side*.23);
          angle = next;
        }
      }
      if (wings) for (const Wg of wings) Wg.p.rotation.set(0.1, Wg.k * (0.45 + Math.sin(t * (air > 0.5 ? 16 : 7) + seed) * (air > 0.5 ? 0.5 : 0.25)), Wg.k * -0.2);
      if (cape) updateCape(t + seed, Math.min(1.2, flow), air, sg);
    }
    // cape cloth: hugs the shoulders at the top, flares back with speed
    const CW = 7, CH = 10;
    function updateCape(t, mv, air, s) {
      const p = cape.geometry.attributes.position, top = D.shY - 0.4, bot = Math.max(9, D.hipY * 0.36), rTop = D.rAt(D.shY - 2) + 1.2, zFlat = -(11.3 * D.bw * 0.8 + 2.2);
      const flare = 1.5 + mv * 8 + air * 11 + Math.sin(t * 2.1) * 0.8;
      for (let j = 0; j < CH; j++) {
        const v = j / (CH - 1);
        for (let i = 0; i < CW; i++) {
          const u = i / (CW - 1) - 0.5, w = lerp3(18 * D.bw, 29 * D.bw, v ** 0.8);
          const x = u * w + Math.sin(t * 2.3 + v * 2) * 0.7 * v;
          const y = lerp3(top, bot, v) + air * v * v * 5;
          const zt = -Math.sqrt(Math.max(0, rTop * rTop - x * x)) * 0.8 - 1;
          const z = lerp3(zt, zFlat, smooth3(0, 0.35, v)) - flare * v ** 1.5 - (Math.sin(t * 5 + v * 4 + u * 3) * 0.9 + Math.sin(t * 3.1 + u * 5) * 0.5) * v;
          p.setXYZ(j * CW + i, x, y, z);
        }
      }
      p.needsUpdate = true; cape.geometry.computeVertexNormals();
    }
    const batch = assemble(parts, body, JSON.stringify(L), D);
    parts.length = 0;
    update({});
    root.traverse((o) => { if (o.isMesh) o.userData.avatar = true; });
    let live = true;
    // steps / lands count footfalls and landings (the engine times its sounds and dust to them)
    return Object.assign(api, {
      update,
      dispose() { if (root.parent) root.parent.remove(root); for (const g of own) g.dispose(); own.length = 0; if (live) { live = false; batch.release(); } },
      _meshCount() { let n = 0; root.traverse((o) => { if (o.isMesh) n++; }); return n; },
      _rig: { legs, arms, body, torso, headPivot, head, st },
    });
  }

  // ============================================================
  // SNAPSHOTS — one shared hidden renderer; renders are cached (LRU)
  // ============================================================
  let R = null; // null = untried, false = unavailable
  const SN = { W: 240, H: 336, PPU: 2, CY: 68 };
  function snapRenderer() {
    if (R !== null) return R || null;
    try {
      const cv = document.createElement('canvas');
      const gl = cv.getContext('webgl2', { alpha: true, antialias: true, preserveDrawingBuffer: true, premultipliedAlpha: true });
      if (!gl) throw new Error('no webgl2');
      const r = new T3.WebGLRenderer({ canvas: cv, context: gl, alpha: true, antialias: true, preserveDrawingBuffer: true });
      r.setPixelRatio(1); r.setClearColor(0x000000, 0);
      r.outputColorSpace = T3.SRGBColorSpace; r.toneMapping = T3.ACESFilmicToneMapping; r.toneMappingExposure = 1.0;
      r.shadowMap.enabled = true; r.shadowMap.type = T3.PCFSoftShadowMap;
      const scene = new T3.Scene();
      scene.add(new T3.HemisphereLight('#e4efff', '#9a8470', 1.25));
      const key = new T3.DirectionalLight('#fff0dc', 2.8); key.position.set(-120, 260, 260); key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.0005; key.shadow.normalBias = 0.6;
      Object.assign(key.shadow.camera, { left: -80, right: 80, top: 90, bottom: -90, near: 50, far: 800 });
      key.target.position.set(0, 60, 0); scene.add(key, key.target);
      const fill = new T3.DirectionalLight('#bcd2ff', 0.9); fill.position.set(200, 80, 160); scene.add(fill);
      const rim = new T3.DirectionalLight('#ffffff', 2.4); rim.position.set(90, 200, -260); scene.add(rim);
      const rim2 = new T3.DirectionalLight('#ffe0c0', 1.2); rim2.position.set(-220, 60, -160); scene.add(rim2);
      // soft environment for glossy eyes / metals
      try {
        const es = new T3.Scene(), sg = new T3.SphereGeometry(100, 24, 12), col = [], p = sg.attributes.position;
        for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 100, a = new T3.Color(y > 0 ? '#ffffff' : '#7a6a5a').lerp(new T3.Color('#b8c8e0'), 1 - Math.abs(y)); col.push(a.r, a.g, a.b); }
        sg.setAttribute('color', new T3.Float32BufferAttribute(col, 3));
        es.add(new T3.Mesh(sg, new T3.MeshBasicMaterial({ vertexColors: true, side: T3.BackSide })));
        const pm = new T3.PMREMGenerator(r); scene.environment = pm.fromScene(es, 0.04).texture; scene.environmentIntensity = 0.45; pm.dispose();
      } catch (e) { /* env is optional */ }
      const cam = new T3.PerspectiveCamera(18, SN.W / SN.H, 50, 2000);
      const dist = (SN.H / SN.PPU / 2) / Math.tan((9 * Math.PI) / 180);
      cam.position.set(0, SN.CY + 12, dist); cam.lookAt(0, SN.CY, 0); cam.updateMatrixWorld();
      const pcam = new T3.PerspectiveCamera(20, 1, 50, 2000);
      const feet = new V3(0, 0, 0).project(cam), one = new V3(1, 0, 0).project(cam);
      R = { r, scene, cam, pcam, fx: ((feet.x + 1) / 2) * SN.W, fy: ((1 - feet.y) / 2) * SN.H, ppu: ((one.x - feet.x) / 2) * SN.W };
      cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); R = false; }, false);
    } catch (e) { console.warn('avatar3d: snapshots unavailable, using 2D avatars', e); R = false; }
    return R || null;
  }
  const _sz = new T3.Vector2();
  const insts = new Map(); // look json -> avatar (small LRU)
  function instFor(look, js) {
    let a = insts.get(js);
    if (a) { insts.delete(js); insts.set(js, a); return a; }
    a = build(look); insts.set(js, a);
    if (insts.size > 14) { const [k0, a0] = insts.entries().next().value; insts.delete(k0); a0.dispose(); }
    return a;
  }
  const snaps = new Map();
  const SNAP_CAP = 120;
  function lruGet(key) { const v = snaps.get(key); if (v) { snaps.delete(key); snaps.set(key, v); } return v; }
  function lruSet(key, v) { snaps.set(key, v); if (snaps.size > SNAP_CAP) snaps.delete(snaps.keys().next().value); }
  function renderWith(R0, a, cam, w, h) {
    R0.scene.add(a.root); a.root.position.set(0, 0, 0); a.root.scale.setScalar(1);
    const sz = R0.r.getSize(_sz); if (sz.x !== w || sz.y !== h) R0.r.setSize(w, h, false);
    R0.r.render(R0.scene, cam);
    R0.scene.remove(a.root);
    const out = document.createElement('canvas'); out.width = w; out.height = h;
    out.getContext('2d').drawImage(R0.r.domElement, 0, 0);
    return out;
  }
  function talkFrame(o) { if (!o.talking) return 0; const s = Math.sin((o.t || 0) * 22); return s > -0.2 ? (Math.abs(s) > 0.6 ? 2 : 1) : 0; }
  function snapshot(look, o = {}) {
    const R0 = snapRenderer(); if (!R0 || !look) return null;
    const js = JSON.stringify(look), f = (o.facing || 1) < 0 ? -1 : 1, tf = talkFrame(o);
    const wf = o.moving && !o.air ? Math.round((((o.walk || 0) % TAU3) + TAU3) % TAU3 / TAU3 * 8) % 8 : -1;
    const q = o.live && o.hd && !TOUCH ? 3 : o.hd ? 2 : 1; // hd: twice the pixels, for the big previews (creator, closet)
    if (o.live) {
      // live: drawn fresh every frame with the full animation, so the figure in the character creator breathes, blinks and fidgets
      const a = instFor(look, js), now = performance.now() / 1000, lv = a._live || (a._live = { t: 0, s: null });
      if (lv.s && now - lv.t < 0.008 && lv.s.canvas.width === SN.W * q) return lv.s;                           // asked twice in one frame
      const dt = lv.s ? Math.min(0.05, now - lv.t) : 0; lv.t = now;
      a.update({ facing: f, mood: o.mood, t: now, dt, seed: 0, air: o.air, wind: o.wind, _yaw: o.yaw, yawFree: o.yaw != null });
      const w = SN.W * q, h = SN.H * q, cv = lv.s ? lv.s.canvas : document.createElement('canvas');
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      R0.scene.add(a.root); a.root.position.set(0, 0, 0); a.root.scale.setScalar(1);
      const sz = R0.r.getSize(_sz); if (sz.x !== w || sz.y !== h) R0.r.setSize(w, h, false);
      R0.r.render(R0.scene, R0.cam); R0.scene.remove(a.root);
      const c2 = cv.getContext('2d'); c2.clearRect(0, 0, w, h); c2.drawImage(R0.r.domElement, 0, 0);
      return (lv.s = { canvas: cv, fx: R0.fx * q, fy: R0.fy * q, ppu: R0.ppu * q });
    }
    const key = [js, f, o.mood || '', tf, wf, o.air ? 1 : 0, o.climb ? 1 : 0, q].join('|');
    let s = lruGet(key); if (s) return s;
    const a = instFor(look, js);
    a.update({ facing: f, mood: o.mood, talking: tf > 0, _flap: tf === 2 ? 1 : tf === 1 ? 0.45 : 0, moving: wf >= 0, walk: wf >= 0 ? (wf / 8) * TAU3 : 0, air: !!o.air, climb: !!o.climb, t: 0, seed: 0 });
    s = { canvas: renderWith(R0, a, R0.cam, SN.W * q, SN.H * q), fx: R0.fx * q, fy: R0.fy * q, ppu: R0.ppu * q };
    lruSet(key, s); return s;
  }
  function portrait(look, mood) {
    const R0 = snapRenderer(); if (!R0 || !look) return null;
    const js = JSON.stringify(look), key = 'P|' + js + '|' + (mood || '');
    const s = lruGet(key); if (s) return s.canvas;
    const a = instFor(look, js), D = dims(look);
    a.update({ facing: 1, mood, t: 0, seed: 0, _yaw: 0.62 });
    const tall = look.hat && look.hat !== 'none' ? 5 : 0;
    const cam = R0.pcam, cy = D.headY + 1 + tall * 0.6, dist = (42 + tall) / Math.tan((10 * Math.PI) / 180);
    cam.position.set(-dist * 0.06, cy + 8, dist); cam.lookAt(0, cy, 0); cam.updateMatrixWorld();
    const cv = renderWith(R0, a, cam, 256, 256);
    lruSet(key, { canvas: cv }); return cv;
  }
  function ok() { return !!snapRenderer(); }
  return { build, snapshot, portrait, ok, dims, SN, _snaps: snaps };
})();

function buildAvatar3D(look) { return AV3.build(look); }
function avatarSnapshot(look, opts) { return AV3 ? AV3.snapshot(look, opts || {}) : null; }
function avatarPortrait(look, mood) { return AV3 ? AV3.portrait(look, mood) : null; }

// 2D call sites now get the 3D figure. Feet at (0,0); callers apply AV scale on top, exactly as
// they did for the 2D painter. The full 110px figure maps to 96 units so the top of the head lands
// where the old painter's did (~90 units); lower this to shrink every 2D portrait/preview at once.
const AV3D_2D_HEIGHT = 96;
if (AV3 && drawAvatar2D) {
  // eslint-disable-next-line no-global-assign
  drawAvatar = function (c, L, o = {}) {
    const s = AV3.ok() ? AV3.snapshot(L, o) : null;
    if (!s) return drawAvatar2D(c, L, o);
    const k = AV3D_2D_HEIGHT / 110 / s.ppu, bw = (AV3.dims(L).bw);
    c.save();
    if (!o.noShadow) { c.fillStyle = 'rgba(20,10,40,.22)'; c.beginPath(); c.ellipse(0, 0, 18 * bw, 4.5, 0, 0, Math.PI * 2); c.fill(); }
    if (o.squash) c.scale(1 + o.squash * 0.25, 1 - o.squash * 0.25);
    if (o.spin) { c.translate(0, -40); c.rotate(o.spin); c.translate(0, 40); }
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    c.drawImage(s.canvas, -s.fx * k, -s.fy * k, s.canvas.width * k, s.canvas.height * k);
    c.restore();
  };
}
