// ============================================================
// R3MAP — the sky-sea map (and title backdrop) as a 3D diorama.
// The 2D map logic is unchanged: islands sit at ISLANDS[id].map (screen coords),
// clicks and labels use those screen coords. Here we raycast each screen point onto
// the sea so the 3D island lands exactly under its label.
// An island can supply its own little model: ISLANDS[id].map3d(K, R) builds around the
// origin (y down, sea level at y = 0) at a radius of about R. Otherwise a themed default is used.
// ============================================================
const RM = { scene: null, cam: null, key: null, isl: {}, fish: null, rider: null, riderKey: '', anims: [], sun: null, ray: null, plane: null, wenv: null, v2: null, fp: null };

function rmAt(sx, sy, h = 0, out = new THREE.Vector3()) {
  const T3 = THREE, pl = RM.plane || (RM.plane = new T3.Plane(new T3.Vector3(0, 1, 0), 0));
  RM.ray.setFromCamera((RM.v2 || (RM.v2 = new T3.Vector2())).set(sx / W * 2 - 1, -(sy / H * 2 - 1)), RM.cam);
  pl.constant = -h;
  return RM.ray.ray.intersectPlane(pl, out) || out.set(sx, h, 0);
}
function islandOnMap(id) { return !!(ISLANDS[id] && ISLANDS[id].map); }
// the label's centre x, kept on screen for islands near the edge
function mapLabelX(m, tw) { return Math.max(tw / 2 + 10, Math.min(W - tw / 2 - 10, m.x + (m.lx || 0))); } // map.lx nudges a label sideways
function rmKey() { return Object.keys(ISLANDS).map((id) => id + (ISLANDS[id].locked && ISLANDS[id].locked() ? 'L' : '') + (S && S.stamps && S.stamps.includes(id) ? 'S' : '')).join(','); }

function rmBuild() {
  const T3 = THREE;
  if (!RM.scene) {
    RM.cam = new T3.PerspectiveCamera(34, W / H, 10, 30000);
    RM.cam.position.set(480, 820, 900); RM.cam.lookAt(480, 0, -80); RM.cam.updateMatrixWorld();
    RM.ray = new T3.Raycaster();
  }
  if (RM.scene) { RM.scene.traverse((o) => { if (o.geometry && !o.geometry.userData.shared) o.geometry.dispose(); }); }
  const sc = new T3.Scene(); RM.scene = sc; RM.isl = {}; RM.anims = []; RM.fish = null; RM.rider = null; RM.riderKey = '';
  sc.background = gradTex(['#3d8fd6', '#8fd0f4', '#fde7c8']);
  sc.fog = new T3.Fog('#cfe7f5', 1800, 5200);
  // the same light shape as the scenes: a clear sun over a weaker, cooler fill
  const hemi = new T3.HemisphereLight('#d8efff', '#2a6a9a', 1.0); hemi.groundColor.multiplyScalar(1.3); sc.add(hemi);   // (the map has no sky reflection to fill its shade, so its sky light stays higher)
  const sun = new T3.DirectionalLight('#fff0d0', 3.4); sun.position.set(-500, 1500, 700); sun.target.position.set(480, 0, -150);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); const c = sun.shadow.camera; c.left = -1500; c.right = 1500; c.top = 1200; c.bottom = -1200; c.near = 100; c.far = 4000; sun.shadow.bias = -0.0005; sun.shadow.normalBias = 1;
  sc.add(sun); sc.add(sun.target); RM.sun = sun;
  const saveA = R3.anims, saveC = R3.conds; R3.anims = RM.anims; R3.conds = [];
  const root = new T3.Group(); sc.add(root);
  try {
    K3.into(root, () => {
      // the sea (K.water uses game y-down: y = 0 → sea level). It mirrors this map's own sky, glitters towards the far
      // left, and turns shallow and light round every island that is not hidden in fog
      const E = RM.wenv || (RM.wenv = r3Wenv()), shores = [];
      r3WaterSky(E, ['#3d8fd6', '#8fd0f4', '#fde7c8']); E.uSunDir.value.set(-0.42, 0.56, -0.71).normalize(); E.uSunCol.value.set('#fff0d0').multiplyScalar(0.9);
      for (const id in ISLANDS) { const I = ISLANDS[id], m = I.map; if (!islandOnMap(id) || (I.locked && I.locked()) || id === 'comet') continue; const p = rmAt(m.x, m.y), q = rmAt(m.x + 100, m.y); shores.push([p.x, p.z, p.distanceTo(q) * 1.05]); }
      K3.water({ x1: -2600, x2: 3600, y: 0, z1: -3400, z2: 1200, col: '#2b8fcf', amp: 6, deep: '#0f4f86', env: E, shores, rip: 1.25 });
      K3.motes({ x1: -400, x2: 1400, y1: -6, y2: -2, z1: -1600, z2: 600, n: 260, size: 5, col: '#ffffff', opacity: 0.8 });
      // drifting clouds high above
      for (let i = 0; i < 9; i++) {
        const g = K3.group({ x: -600 + i * 330, y: -330 - (i % 3) * 60, z: -1200 + (i * 517 % 1500), s: 0.9 + M3.hsh(i) * 0.6, dynamic: true });
        for (let k = 0; k < 6; k++) K3.sphere({ parent: g, x: (k - 2.5) * 34, y: -Math.sin(k / 5 * Math.PI) * 26, z: M3.hsh(k + i) * 30, r: 30 + Math.sin(k / 5 * Math.PI) * 20, col: k % 2 ? '#ffffff' : '#e6eef8', ico: 2, rough: 1, cast: true, recv: false });
        const x0 = g.position.x; RM.anims.push((t) => { g.position.x = -900 + ((x0 + 900 + t * 10) % 3400); });
      }
      // islands
      for (const id in ISLANDS) {
        const I = ISLANDS[id], m = I.map; if (!islandOnMap(id)) continue;
        const p = rmAt(m.x, m.y), q = rmAt(m.x + 100, m.y), R = p.distanceTo(q) * 1.05;
        const g = K3.group({ x: p.x, y: 0, z: p.z, dynamic: true });
        const locked = I.locked && I.locked();
        K3.into(g, () => { if (locked) rmFog(R * (I.lockedFogSize || 1), I.lockedFog); else if (I.map3d) I.map3d(K3, R); else rmIsland(id, R); });
        // foam ring
        const foam = new T3.Mesh(new T3.RingGeometry(R * 0.98, R * 1.12, 48), M3.basic('#ffffff', { opacity: 0.45 })); foam.rotation.x = -Math.PI / 2; foam.position.y = 3; foam.scale.set(1, 0.8, 1); g.add(foam);
        RM.anims.push((t) => { const k = 1 + Math.sin(t * 1.6 + p.x) * 0.04; foam.scale.set(k, k * 0.8, 1); foam.material.opacity = 0.32 + Math.sin(t * 1.6 + p.x) * 0.1; });
        RM.isl[id] = { g, base: g.position.clone() };
      }
      // dotted routes from the hub across the water
      const hub = ISLANDS.hub && ISLANDS.hub.map;
      if (hub) for (const id in ISLANDS) {
        const m = ISLANDS[id].map; if (!islandOnMap(id) || id === 'hub') continue;
        const n = 26; for (let i = 3; i < n - 2; i++) { const u = i / n, sx = (1 - u) ** 2 * hub.x + 2 * u * (1 - u) * (hub.x + m.x) / 2 + u * u * m.x, sy = (1 - u) ** 2 * hub.y + 2 * u * (1 - u) * ((hub.y + m.y) / 2 - 60) + u * u * m.y; const w = rmAt(sx, sy, 8); K3.sphere({ x: w.x, y: -8, z: w.z, r: 6, sy: 0.35, col: '#fff6e0', cast: false, recv: false, rough: 0.6 }); }
      }
    });
  } finally { R3.anims = saveA; R3.conds = saveC; }
  M3.bake(root);
  RM.key = rmKey();
}
// generic beach + hill island, themed per id
function rmIsland(id, R) {
  const K = K3, I = ISLANDS[id];
  if (id === 'comet') { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; K.sphere({ x: Math.cos(a) * R * 0.6, y: -6, z: Math.sin(a) * R * 0.45, r: R * 0.3, sy: 0.45, col: i % 2 ? '#ffffff' : '#e8e4f8', ico: 2, rough: 1 }); } }
  else K.sphere({ x: 0, y: 6, r: R, sy: 0.16, col: '#ecd39a', tex: 'sand', rough: 1 });
  const top = { hub: '#78c062', cove: '#86c46a', moss: '#2f8a72', frost: '#f2f6ff', comet: '#8a7ab8' }[id] || '#78c062';
  if (id !== 'comet') K.sphere({ x: 0, y: 0, r: R * 0.8, sy: 0.22, col: top, tex: id === 'frost' ? 'snow' : 'grass', rough: 1 });
  if (id !== 'comet') for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.4; K.rock({ x: Math.cos(a) * R * 0.9, y: 4, z: Math.sin(a) * R * 0.75, s: (0.25 + M3.hsh(i) * 0.25) * R / 100, col: '#9a948e' }); }
  const s = R / 100;
  if (id === 'hub') {
    const cols = ['#f2b8c8', '#e9c9a0', '#bfe0f0', '#f6e08a'];
    for (let i = 0; i < 4; i++) K.house({ x: (i - 1.5) * 34 * s, y: -10 * s, z: -18 * s + (i % 2) * 22 * s, w: 30 * s, h: 26 * s, d: 26 * s, col: cols[i], roofCol: ['#4a7ab8', '#b0503a', '#7a4a8a', '#3a8a6a'][i], roofH: 16 * s, windows: [[0, 14 * s, 8 * s, 9 * s, true]], trim: false });
    K.cyl({ x: 56 * s, y: -6 * s, z: 10 * s, r: 9 * s, rt: 7 * s, h: 58 * s, col: '#fff6ee' }); for (let k = 0; k < 3; k++) K.cyl({ x: 56 * s, y: -12 * s - k * 17 * s, z: 10 * s, r: 9.3 * s - k * 0.7 * s, h: 6 * s, col: '#e8524a' });
    K.box({ x: 56 * s, y: -64 * s, z: 10 * s, w: 12 * s, h: 10 * s, col: '#ffe9a0', glow: 2.5, cast: false }); K.cone({ x: 56 * s, y: -74 * s, z: 10 * s, r: 9 * s, h: 9 * s, col: '#3a3a4a' });
    K.box({ x: -70 * s, y: 2, z: 40 * s, w: 50 * s, h: 5 * s, d: 14 * s, col: '#b07a4c', tex: 'planks' });
    K.tree({ x: -55 * s, y: -10 * s, z: -40 * s, s: 0.2 * s }); K.tree({ x: 30 * s, y: -10 * s, z: -48 * s, s: 0.22 * s, kind: 'pine' });
  } else if (id === 'cove') {
    K.box({ x: 0, y: -12 * s, z: -20 * s, w: 18 * s, h: 60 * s, d: 18 * s, col: '#e9d6b8', tex: 'brick', tile: 40 }); K.cone({ x: 0, y: -72 * s, z: -20 * s, r: 15 * s, h: 18 * s, seg: 4, col: '#3a7ab8', ry: Math.PI / 4 });
    K.cyl({ x: 0, y: -56 * s, z: -10.5 * s, r: 6 * s, h: 1, col: '#fff8e8', rx: Math.PI / 2 });
    K.house({ x: -38 * s, y: -10 * s, z: -10 * s, w: 30 * s, h: 24 * s, d: 24 * s, col: '#bfe6e0', roofCol: '#e8834a', roofH: 14 * s, trim: false });
    K.house({ x: 38 * s, y: -10 * s, z: -18 * s, w: 30 * s, h: 22 * s, d: 24 * s, col: '#f6e0c0', roofCol: '#4aa8a0', roofH: 14 * s, trim: false });
    K.tree({ x: -60 * s, y: -8 * s, z: 30 * s, s: 0.35 * s, kind: 'palm' }); K.tree({ x: 52 * s, y: -8 * s, z: 34 * s, s: 0.3 * s, kind: 'palm' });
    K.boat({ x: 100 * s, y: 4, z: 30 * s, w: 70 * s, d: 22 * s, col: '#5a3a2a', mastH: 70 * s, s: 1 });
  } else if (id === 'moss') {
    for (let i = 0; i < 5; i++) { const a = i * 1.3; K.tree({ x: Math.cos(a) * 40 * s, y: -10 * s, z: Math.sin(a) * 30 * s - 10 * s, s: (0.17 + M3.hsh(i) * 0.07) * s, col: ['#2f9a7a', '#3aa88a', '#2a7a6a'][i % 3], trunk: '#5a4a6a' }); }
    for (let i = 0; i < 5; i++) { const a = i * 1.25 + 0.6; K.tree({ x: Math.cos(a) * 62 * s, y: -6 * s, z: Math.sin(a) * 44 * s, s: 0.2 * s, kind: 'mushroom', col: ['#5ef0d0', '#c890ff', '#ffd06a'][i % 3], glow: 1.8 }); }
    K.glow({ x: 0, y: -50 * s, z: 0, r: 70 * s, col: '#7affe0', opacity: 0.35, pulse: 1.5 });
  } else if (id === 'frost') {
    K.cyl({ x: 0, y: -8 * s, z: -20 * s, rt: 0, rb: 60 * s, h: 110 * s, seg: 7, col: '#c8d4ea', flat: true }); K.cyl({ x: 0, y: -70 * s, z: -20 * s, rt: 0, rb: 26 * s, h: 48 * s + 1, seg: 7, col: '#ffffff', flat: true });
    const gear = K.group({ x: 34 * s, y: -60 * s, z: 18 * s, dynamic: true });
    K.torus({ parent: gear, x: 0, y: 0, r: 14 * s, t: 3.5 * s, col: '#d9aa4c', metal: 0.8, rough: 0.3 }); for (let k = 0; k < 8; k++) { const b = K.box({ parent: gear, x: Math.cos(k / 8 * TAU) * 19 * s, y: -Math.sin(k / 8 * TAU) * 19 * s + 3 * s, w: 6 * s, h: 6 * s, d: 5 * s, col: '#d9aa4c', metal: 0.8, rough: 0.3 }); b.rotation.z = k / 8 * TAU; }
    RM.anims.push((t) => { gear.rotation.z = t * 0.6; });
    for (let i = 0; i < 4; i++) K.tree({ x: -60 * s + i * 34 * s, y: -8 * s, z: 40 * s - (i % 2) * 14 * s, s: 0.24 * s, kind: 'pine', snow: true, col: '#3a7a6a' });
    K.house({ x: -40 * s, y: -10 * s, z: 10 * s, w: 26 * s, h: 20 * s, d: 22 * s, col: '#a86a4a', tex: 'planks', tile: 30, roofCol: '#f6faff', roofH: 14 * s, windows: [[0, 10 * s, 8 * s, 8 * s, true]], trim: false });
  } else if (id === 'comet') {
    // a floating rock with a looping sky-rail and a little train
    const g = K.group({ x: 0, y: -20 * s, z: 0, dynamic: true, s: 0.62 });
    K.into(g, () => {
      K.cyl({ x: 0, y: 0, rt: 70 * s, rb: 20 * s, h: 60 * s, seg: 8, col: '#7a6a90', flat: true });
      K.cyl({ x: 0, y: -60 * s, r: 70 * s, h: 6 * s, seg: 24, col: '#8fd07a' });
      K.torus({ x: 0, y: -70 * s, r: 52 * s, t: 2.5 * s, col: '#c0c8d8', metal: 0.8, rough: 0.3, rx: Math.PI / 2 });
      const tr = K.group({ x: 0, y: -74 * s, z: 0, dynamic: true });
      for (let k = 0; k < 4; k++) { const a = k * 0.32; K.box({ parent: tr, x: Math.cos(a) * 52 * s, y: 0, z: Math.sin(a) * 52 * s, w: 18 * s, h: 12 * s, d: 10 * s, col: k ? '#7a3a5a' : '#3a2a4a', r: 2 * s, ry: -a }); }
      RM.anims.push((t) => { tr.rotation.y = t * 0.5; });
    });
    RM.anims.push((t) => { g.position.y = 20 * s + Math.sin(t * 0.9) * 5 * s; });
    K.glow({ x: 70 * s, y: -150 * s, z: -40 * s, r: 30 * s, col: '#ffd6f0', opacity: 0.9 });
    K.sphere({ x: 70 * s, y: -150 * s, z: -40 * s, r: 8 * s, col: '#fff6ff', glow: 3 });
    for (let k = 1; k < 8; k++) K.glow({ x: 70 * s + k * 12 * s, y: -150 * s + k * 6 * s, z: -40 * s - k * 3 * s, r: (24 - k * 2) * s, col: '#c8a0ff', opacity: 0.5 - k * 0.05 });
  }
}
function rmFog(R, col) {
  const K = K3, g = K.group({ x: 0, y: 0, z: 0, dynamic: true });
  for (let i = 0; i < 9; i++) K.sphere({ parent: g, x: Math.cos(i * 0.7) * R * 0.6, y: -R * 0.25 - (i % 3) * R * 0.12, z: Math.sin(i * 0.7) * R * 0.5, r: R * (0.35 + M3.hsh(i) * 0.15), col: col || '#eef2fa', ico: 2, rough: 1 });
  RM.anims.push((t) => { g.rotation.y = t * 0.05; });
}
// a kite-winged fish the player rides between islands
function rmFishBuild() {
  const T3 = THREE, g = new T3.Group();
  const saveA = R3.anims; R3.anims = RM.anims;
  K3.into(g, () => {
    K3.sphere({ x: 0, y: 0, r: 34, sx: 1.6, sy: 0.85, sz: 0.85, col: '#ff8a5b', rough: 0.5 });
    K3.sphere({ x: 10, y: 8, r: 26, sx: 1.6, sy: 0.6, sz: 0.8, col: '#ffe0b0', rough: 0.5 });
    for (const k of [-1, 1]) { K3.sphere({ x: 38, y: -8, z: k * 20, r: 8, col: '#ffffff', rough: 0.2 }); K3.sphere({ x: 42, y: -8, z: k * 25, r: 4.5, col: '#1a1a2a', rough: 0.2 }); }
    const sail = K3.extrude({ pts: [[0, 0], [-40, -46], [0, -120], [40, -46]], d: 2, col: '#62c6c9', rough: 0.8, side: THREE.DoubleSide }); sail.position.set(-6, 26, 0); sail.rotation.y = 1.2;
    K3.extrude({ pts: [[0, -2], [-36, -46], [0, -60]], d: 2.4, col: '#ffd25a', rough: 0.8 }).position.set(-6, 26, 0);
    K3.rope({ pts: [[-10, -10, 0], [-6, -60, 0], [4, -100, 0]], r: 1.5, col: '#5a4a3a' });
    const tail = K3.group({ x: -54, y: 0, z: 0, dynamic: true });
    K3.extrude({ parent: tail, pts: [[0, 0], [-34, -30], [-24, 0], [-34, 30]], d: 6, col: '#ff8a5b' });
    RM.anims.push((t) => { tail.rotation.y = Math.sin(t * 6) * 0.35; });
    const ribs = []; for (let i = 0; i < 3; i++) { const r = K3.rope({ pts: [[-60, -4 + i * 6, 0], [-100, -4 + i * 6, 8], [-140, -4 + i * 6, -6]], r: 2, col: ['#ff8a5b', '#ffd25a', '#62c6c9'][i], dynamic: true }); ribs.push(r); }
    RM.anims.push((t) => ribs.forEach((r, i) => { r.rotation.x = Math.sin(t * 4 + i) * 0.15; }));
  });
  R3.anims = saveA;
  g.scale.setScalar(0.55);
  return g;
}
function rmFrame(dt) {
  const T3 = THREE;
  if (!RM.scene || RM.key !== rmKey()) rmBuild();
  R3.time.value = T;
  for (const fn of RM.anims) fn(T, dt);
  // hover bob
  for (const id in RM.isl) { const it = RM.isl[id], hov = mapState.hover === id && mode === 'map'; const k = lerp(it.g.scale.x, hov ? 1.08 : 1, Math.min(1, dt * 10)); it.g.scale.setScalar(k); it.g.position.y = it.base.y + (hov ? Math.sin(T * 4) * 3 + 6 : 0); }
  // the kitefish (with the player riding when 3D people exist)
  if (!RM.fish) { RM.fish = rmFishBuild(); RM.scene.add(RM.fish); }
  const fp = rmAt(mapState.x, mapState.y + 30, 160, RM.fp || (RM.fp = new T3.Vector3()));
  RM.fish.position.set(fp.x, fp.y + Math.sin(T * 1.6) * 6, fp.z);
  const dir = mapState.to && ISLANDS[mapState.to].map.x < (mapState.from ? mapState.from.x : 0) ? -1 : 1;
  RM.fish.rotation.y = lerp(RM.fish.rotation.y, dir < 0 ? Math.PI - 0.35 : 0.35, Math.min(1, dt * 4));
  RM.fish.rotation.z = Math.sin(T * 1.3) * 0.06;
  if (S && S.look && typeof buildAvatar3D === 'function') {
    const k = JSON.stringify(S.look);
    if (RM.riderKey !== k) { if (RM.rider) { RM.fish.remove(RM.rider.root); RM.rider.dispose && RM.rider.dispose(); } RM.rider = buildAvatar3D(S.look); RM.rider.root.position.set(0, 26, 0); RM.rider.root.scale.setScalar(0.9); RM.fish.add(RM.rider.root); RM.riderKey = k; }
    RM.rider.update({ facing: 1, t: T, dt, air: false, moving: false, mood: mapState.to ? 'happy' : null });
  }
  RM.cam.aspect = W / H; RM.cam.updateProjectionMatrix();
  R3.renderPass.scene = RM.scene; R3.renderPass.camera = RM.cam;
  if (R3.gradeFor !== 'map') r3ApplyPost({ bloom: [0.3, 0.5, 0.88], exposure: 1.0, grade: { sat: 1.12, con: 1.04, vig: 0.34, warm: [1.04, 1.0, 0.95], cool: [0.94, 0.98, 1.06] } }, 'map');
  R3.grade.uniforms.time.value = T % 10;
  R3.composer.render(dt);
}
// 2D bits over the 3D map: compass, labels, stamps, prompt
function drawMapOverlay(c) {
  if (mode !== 'map') { drawParticles(c); return; }
  c.save(); c.translate(905, 480); c.globalAlpha = 0.9;
  circ(c, 0, 0, 38); fs(c, 'rgba(255,246,224,.18)', 2, 'rgba(255,246,224,.7)');
  for (let i = 0; i < 4; i++) { c.rotate(TAU / 4); c.beginPath(); c.moveTo(0, -34); c.lineTo(7, 0); c.lineTo(-7, 0); c.closePath(); c.fillStyle = i === 3 ? '#ffd25a' : '#fff6e0'; c.fill(); }
  c.fillStyle = '#fff6e0'; c.font = '800 13px Sniglet, Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('N', 0, -44);
  c.restore();
  for (const id in ISLANDS) {
    const I = ISLANDS[id], m = I.map; if (!islandOnMap(id)) continue;
    const locked = I.locked && I.locked(), hover = mapState.hover === id && mode === 'map';
    const label = locked ? (I.lockedLabel || 'Uncharted') : I.name, got = S && S.stamps && S.stamps.includes(id);
    c.font = '800 19px Sniglet, Nunito, sans-serif'; const tw = c.measureText(label).width + 34, ly = m.y + 40, lx = mapLabelX(m, tw);
    c.fillStyle = 'rgba(10,30,60,.25)'; rr(c, lx - tw / 2 + 2, ly + 4, tw, 32, 16); c.fill();
    rr(c, lx - tw / 2, ly, tw, 32, 16); fs(c, locked ? 'rgba(255,246,224,.75)' : hover ? '#ffd25a' : '#fff6e0', 3);
    c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(label, lx, ly + 17);
    if (got) { c.save(); c.translate(lx + tw / 2 - 2, ly - 6); c.rotate(-0.2); drawStamp(c, id, 22); c.restore(); }
    if (locked && I.lockedHint && hover) { c.font = '700 13px Nunito, sans-serif'; c.fillStyle = '#fff6e0'; c.fillText(I.lockedHint, lx, ly + 46); }
    if (typeof FIRST_ISLAND !== 'undefined' && id === FIRST_ISLAND && !locked && S && !S.stamps.length) {   // a nudge for brand-new players
      c.font = '800 12px Nunito, sans-serif'; const t2 = 'Good first stop', w2 = c.measureText(t2).width + 20;
      rr(c, lx - w2 / 2, ly + 36, w2, 20, 10); fs(c, '#ffd25a', 2.5); c.fillStyle = INK; c.fillText(t2, lx, ly + 46.5);
    }
  }
  drawParticles(c);
  if (mode === 'map' && !mapState.to) {
    c.font = '800 24px Sniglet, Nunito, sans-serif'; c.fillStyle = '#fff6e0'; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    c.lineWidth = 5; c.strokeStyle = 'rgba(16,40,70,.6)'; c.strokeText('Where to, captain?', 26, 506); c.fillText('Where to, captain?', 26, 506);
    const tip = typeof TOUCH !== 'undefined' && TOUCH ? 'Tap an island to fly there' : 'Click an island, or use the arrow keys and Enter';
    c.font = '700 13px Nunito, sans-serif'; c.lineWidth = 3.5; c.strokeText(tip, 27, 526); c.fillText(tip, 27, 526);
  }
}
