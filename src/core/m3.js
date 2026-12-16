// ============================================================
// M3 — shared 3D materials, procedural textures and geometry helpers.
// Units are game pixels. +Y is up (world y = -gameY). The play plane is z = 0:
// the player, NPCs, platforms and pickups live there. z < 0 is behind, z > 0 in front.
// ============================================================
const M3 = (() => {
  const T3 = window.THREE;
  const mats = new Map(), texs = new Map(), geos = new Map();
  const col = (c) => (c instanceof T3.Color ? c : new T3.Color(c));

  // Material cache. o: { rough, metal, glow (emissive strength), emissive (color), opacity, map, side, flat, tex: 'planks'|..., rep: [u,v] }
  function std(color, o = {}) {
    const key = [color, o.rough, o.metal, o.glow, o.emissive, o.opacity, o.tex, o.rep && o.rep.join('x'), o.side, o.flat, o.map && o.map.uuid, o.depthWrite].join('|');
    let m = mats.get(key);
    if (m) return m;
    const surf = o.tex && !o.map ? SURF[o.tex] || SURF.plain : null;
    m = new T3.MeshStandardMaterial({
      color: col(color), roughness: o.rough ?? (surf ? surf[0] : 0.78), metalness: o.metal ?? 0,
      flatShading: !!o.flat,
    });
    if (o.glow) { m.emissive = col(o.emissive || color); m.emissiveIntensity = o.glow; }
    if (o.opacity != null && o.opacity < 1) { m.transparent = true; m.opacity = o.opacity; if (o.depthWrite != null) m.depthWrite = o.depthWrite; }
    if (o.tex) { m.map = tex(o.tex); }
    if (o.map) m.map = o.map;
    if (surf) { m.userData.relief = o.tex; if (relief) setRelief(m, true); }
    if (o.tex === 'leaves' && !o.map) windify(m);
    if (o.side) m.side = o.side;
    // Plain opaque tints can share a shader and a draw with vertex colors.
    if (!o.map && !o.glow && !m.transparent && o.tex !== 'leaves') {
      m.userData.tintBatch = [o.tex || '-',m.roughness,m.metalness,m.flatShading,m.side].join('|');
    }
    mats.set(key, m);
    return m;
  }
  // Unlit (for glows, skies, light shafts). Additive when o.add.
  function basic(color, o = {}) {
    const key = 'b|' + [color, o.opacity, o.add, o.map && o.map.uuid, o.fog].join('|');
    let m = mats.get(key);
    if (m) return m;
    m = new T3.MeshBasicMaterial({ color: col(color), transparent: o.opacity != null || !!o.add || !!o.map, opacity: o.opacity ?? 1, fog: o.fog ?? true, depthWrite: !(o.add || (o.opacity != null && o.opacity < 1)) });
    if (o.add) m.blending = T3.AdditiveBlending;
    if (o.map) m.map = o.map;
    mats.set(key, m);
    return m;
  }

  // ---------- surfaces ----------
  // For each texture: [roughness when the caller gives none, depth of its relief].
  // Painted planks, worn cobbles and glazed tiles take a soft highlight; cloth, bark and earth stay matt.
  const SURF = {
    plain: [0.78, 0.3], planks: [0.7, 1.0], brick: [0.86, 1.1], stone: [0.84, 1.0], cobble: [0.74, 1.25], grass: [0.92, 0.6], sand: [0.92, 0.7],
    snow: [0.8, 0.5], ice: [0.3, 0.5], metal: [0.5, 0.7], shingle: [0.76, 1.1], fabric: [0.92, 0.4], bark: [0.9, 1.1], leaves: [0.8, 0.8],
    tiles: [0.58, 0.9], carpet: [0.96, 0.5], wallpaper: [0.9, 0.3],
  };
  // Relief: a normal map worked out from the texture's own drawing (dark = low), so light catches grooves, mortar
  // lines and cobbles instead of sliding over a flat painted face. Full quality only (see quality()).
  let relief = true;
  function nrm(kind) {
    let t = texs.get('n|' + kind);
    if (t !== undefined) return t;
    t = null;
    try {
      const src = tex(kind).image, n = src.width, px = src.getContext('2d').getImageData(0, 0, n, n).data;
      let h = new Float32Array(n * n), b = new Float32Array(n * n);
      for (let i = 0; i < n * n; i++) h[i] = (px[i * 4] * 0.299 + px[i * 4 + 1] * 0.587 + px[i * 4 + 2] * 0.114) / 255;
      // soften once, so single-pixel paint speckle does not turn into sandpaper
      for (let y = 0; y < n; y++) { const ym = ((y + n - 1) % n) * n, y0 = y * n, yp = ((y + 1) % n) * n; for (let x = 0; x < n; x++) { const xm = (x + n - 1) % n, xp = (x + 1) % n; b[y0 + x] = (4 * h[y0 + x] + 2 * (h[y0 + xm] + h[y0 + xp] + h[ym + x] + h[yp + x]) + h[ym + xm] + h[ym + xp] + h[yp + xm] + h[yp + xp]) / 16; } }
      const cv = document.createElement('canvas'); cv.width = cv.height = n; const c = cv.getContext('2d'), out = c.createImageData(n, n), o = out.data;
      const k = (SURF[kind] || SURF.plain)[1] * 2.4 * n / 256;
      for (let y = 0; y < n; y++) { const ym = ((y + n - 1) % n) * n, y0 = y * n, yp = ((y + 1) % n) * n; for (let x = 0; x < n; x++) {
        const xm = (x + n - 1) % n, xp = (x + 1) % n;
        const dx = (2 * (b[y0 + xp] - b[y0 + xm]) + b[ym + xp] - b[ym + xm] + b[yp + xp] - b[yp + xm]) / 8, dy = (2 * (b[yp + x] - b[ym + x]) + b[yp + xm] - b[ym + xm] + b[yp + xp] - b[ym + xp]) / 8;
        const nx = -dx * k, ny = dy * k, l = 127.5 / Math.hypot(nx, ny, 1), i = (y0 + x) * 4;   // image y runs down, texture v runs up
        o[i] = 127.5 + nx * l; o[i + 1] = 127.5 + ny * l; o[i + 2] = 127.5 + l; o[i + 3] = 255;
      } }
      c.putImageData(out, 0, 0);
      t = new T3.CanvasTexture(cv); t.wrapS = t.wrapT = T3.RepeatWrapping; t.anisotropy = 8;
    } catch (e) { t = null; }
    texs.set('n|' + kind, t);
    return t;
  }
  function setRelief(m, on) {
    const t = on ? nrm(m.userData.relief) : null;
    if (m.normalMap === t) return;
    m.normalMap = t; m.needsUpdate = true;
  }
  // Leaves sway. A vertex with a 'wind' amount (bake() gives one to tree crowns and bushes) drifts by up to that many
  // game px; everything else drawn with a leaf material has no such amount and stays put (platforms never move).
  function windify(m) {
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uWindT = R3.time;
      sh.vertexShader = 'attribute float wind;\nuniform float uWindT;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
	if ( wind > 0.0 ) { float wph = position.x * 0.011 + position.z * 0.017;
		transformed.x += ( sin( uWindT * 1.25 + wph ) + 0.4 * sin( uWindT * 2.9 + wph * 2.3 ) ) * wind;
		transformed.z += cos( uWindT * 0.95 + wph * 1.3 ) * wind * 0.5; transformed.y += sin( uWindT * 1.7 + wph * 0.7 ) * wind * 0.25; }`);
    };
    m.customProgramCacheKey = () => 'm3wind';
  }
  // Relief and double-size textures are for full quality on desktop-class machines. Phones and tablets keep exactly
  // what they had (smaller textures, no relief): less memory, and no extra work when a scene is first built.
  const touch = () => typeof TOUCH !== 'undefined' && TOUCH;
  // quality level changed: relief on at full quality, off (and its textures freed) below it
  function quality(level) {
    const on = level >= 2 && !touch();
    if (on === relief) return;
    relief = on;
    for (const m of mats.values()) if (m.userData.relief) setRelief(m, on);
    if (!on) for (const [k, t] of texs) if (k.startsWith('n|')) { if (t) t.dispose(); texs.delete(k); }
  }
  // Draw the textures and their relief a few at a time while the game sits on its title screen, so walking into a new
  // scene never has to stop and make them.
  function warm() {
    if (touch()) return;
    const kinds = Object.keys(GEN); let i = 0;
    const step = () => { if (i >= kinds.length) return; try { const k = kinds[i++]; tex(k); if (relief) nrm(k); } catch (e) { } setTimeout(step, 40); };
    setTimeout(step, 500);
  }

  // ---------- procedural detail textures (light grey detail, tinted by the material colour) ----------
  function hsh(n) { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
  function mk(size, draw) { const cv = document.createElement('canvas'); cv.width = cv.height = size; const c = cv.getContext('2d'); draw(c, size); return cv; }
  function noise(c, s, n, a0, a1, r0, r1) {
    for (let i = 0; i < n; i++) { const x = hsh(i * 1.7 + n) * s, y = hsh(i * 3.1 + 7 + n) * s, r = r0 + hsh(i * 5.3) * (r1 - r0); c.fillStyle = `rgba(${hsh(i) > 0.5 ? '255,255,255' : '0,0,0'},${a0 + hsh(i * 9.1) * (a1 - a0)})`; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); }
  }
  const GEN = {
    plain: (c, s) => { c.fillStyle = '#eee'; c.fillRect(0, 0, s, s); noise(c, s, 900, 0.02, 0.06, 1, 5); },
    planks: (c, s) => {
      c.fillStyle = '#e9e9e9'; c.fillRect(0, 0, s, s);
      const n = 4, h = s / n;
      for (let i = 0; i < n; i++) {
        const y = i * h; c.fillStyle = `rgba(0,0,0,${0.02 + hsh(i) * 0.08})`; c.fillRect(0, y, s, h);
        const knot = 45 + hsh(i * 31) * (s-90), mid = y + h * (.38 + .24*hsh(9+i));
        // Grain bends around the heartwood. Both ends meet at the tile seam.
        for (let k = 0; k < 15; k++) {
          const yy = y + 4 + (h-8)*(k+hsh(k+i))/15;
          c.beginPath();
          for (let x = 0; x <= s; x += 4) {
            const u = x/s * Math.PI*2, dy = yy-mid;
            const swell = Math.sign(dy) * 8 * Math.exp(-((x-knot)**2/610+dy*dy/110));
            c.lineTo(x,yy+swell+1.5*Math.sin(u*2+i+k*.19)+.55*Math.sin(u*5+i));
          }
          c.lineWidth = .7 + hsh(k+18);
          c.strokeStyle = k%3 ? 'rgba(76,38,9,.14)' : 'rgba(255,253,222,.52)'; c.stroke();
        }
        for (const r of [4,8,13]) {
          c.beginPath(); c.ellipse(knot,mid,r,r*.39,-.09,0,Math.PI*2);
          c.strokeStyle='rgba(72,28,9,.24)'; c.stroke();
        }
        const joint = (knot+s*.5)%s;
        c.fillStyle = 'rgba(30,14,4,.42)'; c.fillRect(0,y,s,2.5); c.fillRect(joint,y,2.5,h);
        c.fillStyle = 'rgba(255,255,246,.74)'; c.fillRect(0,y+2.5,s,1.5); c.fillRect(joint+2.5,y,1.5,h);
        for (const x of [joint+10,joint-8]) for (const offset of [12,h-12]) {
          c.fillStyle = '#87827e'; c.beginPath(); c.arc((x+s)%s,y+offset,2.6,0,6.3); c.fill();
          c.fillStyle = '#ece8df'; c.fillRect((x+s)%s-1,y+offset-1.8,2,1.2);
        }
      }
      noise(c,s,1200,.02,.065,.3,1.3);
    },
    brick: (c, s) => {
      c.fillStyle = '#c9c9c9'; c.fillRect(0, 0, s, s);
      const rows = 8, bh = s / rows, bw = s / 4;
      for (let r = 0; r < rows; r++) for (let k = -1; k < 5; k++) {
        const x = k * bw + (r % 2 ? bw / 2 : 0), v = 0.86 + hsh(r * 13 + k) * 0.14;
        c.fillStyle = `rgb(${v * 255 | 0},${v * 255 | 0},${v * 255 | 0})`; c.fillRect(x + 2, r * bh + 2, bw - 4, bh - 4);
        c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(x + 2, r * bh + 2, bw - 4, 2);
      }
      noise(c, s, 500, 0.03, 0.08, 0.6, 2);
    },
    stone: (c, s) => {
      // Offset courses with chipped corners and pale mineral seams.
      c.fillStyle = '#888381'; c.fillRect(0,0,s,s);
      const w = s/4, h = s/6;
      for (let row=0; row<6; row++) for (let col=-1; col<4; col++) {
        const i = row*4 + (col+4)%4, x = (col+row%2*.5)*w, y = row*h;
        const chip = 3 + 7*hsh(i*37), v = 201 + Math.floor(hsh(i*7)*42);
        c.beginPath(); c.moveTo(x+chip,y+1); c.lineTo(x+w-6,y+2);
        c.lineTo(x+w-1,y+chip); c.lineTo(x+w-2,y+h-6); c.lineTo(x+w-chip,y+h-2);
        c.lineTo(x+6,y+h-1); c.lineTo(x+1,y+h-chip); c.lineTo(x+2,y+6); c.closePath();
        c.fillStyle = 'rgb('+v+','+v+','+(v-3)+')'; c.fill();
        c.save(); c.clip();
        c.fillStyle = '#ffffff66'; c.fillRect(x,y,w,5);
        c.fillStyle = '#33293830'; c.fillRect(x,y+h-6,w,6);
        if (i%3===1) {
          c.beginPath(); c.moveTo(x+19,y); c.lineTo(x+chip+9,y+12);
          c.lineTo(x+chip+16,y+17); c.lineTo(x+15,y+29);
          c.strokeStyle='#77676577'; c.lineWidth=1.4; c.stroke();
        }
        c.restore();
      }
      noise(c,s,1450,.025,.14,.3,2.1);
    },
    cobble: (c, s) => {
      c.fillStyle = '#8f8f8f'; c.fillRect(0, 0, s, s);
      const n = 8, g = s / n;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = 0.8 + hsh(i * 17 + j) * 0.2; c.fillStyle = `rgb(${v * 255 | 0},${v * 255 | 0},${v * 255 | 0})`; c.beginPath(); c.ellipse(j * g + g / 2 + (i % 2 ? g / 2 : 0) - (i % 2 && j === n - 1 ? s : 0), i * g + g / 2, g * 0.44, g * 0.4, 0, 0, 6.3); c.fill(); c.fillStyle = 'rgba(255,255,255,.2)'; c.beginPath(); c.ellipse(j * g + g / 2 - 3 + (i % 2 ? g / 2 : 0), i * g + g / 2 - 4, g * 0.22, g * 0.14, 0, 0, 6.3); c.fill(); }
    },
    grass: (c, s) => {
      c.fillStyle = '#dcdcdc'; c.fillRect(0, 0, s, s);
      for (let i = 0; i < 1600; i++) { const x = hsh(i) * s, y = hsh(i + 999) * s, v = hsh(i * 3.3); c.strokeStyle = v > 0.6 ? 'rgba(255,255,255,.35)' : 'rgba(0,0,0,.14)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (hsh(i * 2) - 0.5) * 5, y - 5 - hsh(i * 5) * 6); c.stroke(); }
    },
    sand: (c, s) => { c.fillStyle = '#e6e6e6'; c.fillRect(0, 0, s, s); noise(c, s, 3000, 0.04, 0.14, 0.5, 1.4); c.strokeStyle = 'rgba(0,0,0,.05)'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { c.beginPath(); for (let x = 0; x <= s; x += 8) c.lineTo(x, i * s / 6 + Math.sin(x / s * 6.283 * 2 + i) * 5); c.stroke(); } },
    snow: (c, s) => { c.fillStyle = '#f4f4f4'; c.fillRect(0, 0, s, s); noise(c, s, 600, 0.02, 0.06, 2, 8); noise(c, s, 400, 0.15, 0.35, 0.5, 1); },
    ice: (c, s) => { c.fillStyle = '#eee'; c.fillRect(0, 0, s, s); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.5; for (let i = 0; i < 14; i++) { c.beginPath(); let x = hsh(i) * s, y = hsh(i + 4) * s; c.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (hsh(i * 9 + k) - 0.5) * 60; y += (hsh(i * 5 + k) - 0.5) * 60; c.lineTo(x, y); } c.stroke(); } },
    metal: (c, s) => { c.fillStyle = '#d8d8d8'; c.fillRect(0, 0, s, s); for (let y = 0; y < s; y += 2) { c.fillStyle = `rgba(${hsh(y) > 0.5 ? '255,255,255' : '0,0,0'},${0.03 + hsh(y * 3) * 0.04})`; c.fillRect(0, y, s, 2); } c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 2; c.strokeRect(1, 1, s - 2, s - 2); c.fillStyle = 'rgba(0,0,0,.35)'; for (const [x, y] of [[10, 10], [s - 10, 10], [10, s - 10], [s - 10, s - 10], [s / 2, 10], [s / 2, s - 10]]) { c.beginPath(); c.arc(x, y, 3.5, 0, 6.3); c.fill(); } },
    shingle: (c, s) => { c.fillStyle = '#cfcfcf'; c.fillRect(0, 0, s, s); const rows = 8, h = s / rows, w = s / 6; for (let r = 0; r < rows; r++) for (let k = -1; k < 7; k++) { const x = k * w + (r % 2 ? w / 2 : 0), v = 0.8 + hsh(r * 7 + k) * 0.2; c.fillStyle = `rgb(${v * 255 | 0},${v * 255 | 0},${v * 255 | 0})`; c.beginPath(); c.moveTo(x + 1, r * h); c.lineTo(x + w - 1, r * h); c.lineTo(x + w - 1, r * h + h * 0.8); c.quadraticCurveTo(x + w / 2, r * h + h * 1.15, x + 1, r * h + h * 0.8); c.fill(); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x, r * h + h - 2, w, 2); } },
    fabric: (c, s) => {
      c.fillStyle='#c6c3c0'; c.fillRect(0,0,s,s);
      for (let y=0;y<s;y+=4) for (let x=0;x<s;x+=4) {
        const warp = (x+y)%16<8;
        c.fillStyle = warp ? '#fcf8f0' : '#e9e6df';
        c.fillRect(x,y,warp ? 3 : 4,warp ? 4 : 3);
      }
      noise(c,s,900,.02,.06,.2,1.5);
    },
    bark: (c, s) => { c.fillStyle = '#d2d2d2'; c.fillRect(0, 0, s, s); c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 3; for (let i = 0; i < 18; i++) { const x = hsh(i) * s; c.beginPath(); c.moveTo(x, 0); for (let y = 0; y <= s; y += 16) c.lineTo(x + Math.sin(y / 20 + i) * 4, y); c.stroke(); } noise(c, s, 400, 0.04, 0.1, 1, 3); },
    leaves: (c, s) => { c.fillStyle = '#cfcfcf'; c.fillRect(0, 0, s, s); for (let i = 0; i < 260; i++) { const x = hsh(i) * s, y = hsh(i + 77) * s, v = 0.75 + hsh(i * 3) * 0.3; c.fillStyle = `rgb(${v * 255 | 0},${v * 255 | 0},${v * 255 | 0})`; c.beginPath(); c.ellipse(x, y, 9, 5, hsh(i * 2) * 3, 0, 6.3); c.fill(); } },
    tiles: (c, s) => { c.fillStyle = '#cfcfcf'; c.fillRect(0, 0, s, s); const n = 4, g = s / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = ((i + j) % 2 ? 0.96 : 0.84); c.fillStyle = `rgb(${v * 255 | 0},${v * 255 | 0},${v * 255 | 0})`; c.fillRect(j * g + 1.5, i * g + 1.5, g - 3, g - 3); } },
    carpet: (c, s) => { c.fillStyle = '#e0e0e0'; c.fillRect(0, 0, s, s); noise(c, s, 4000, 0.03, 0.08, 0.5, 1.2); c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 6; c.strokeRect(14, 14, s - 28, s - 28); c.strokeStyle = 'rgba(0,0,0,.12)'; c.lineWidth = 3; c.beginPath(); c.moveTo(s / 2, 30); c.lineTo(s - 30, s / 2); c.lineTo(s / 2, s - 30); c.lineTo(30, s / 2); c.closePath(); c.stroke(); },
    wallpaper: (c, s) => { c.fillStyle = '#e6e6e6'; c.fillRect(0, 0, s, s); for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? 'rgba(0,0,0,.05)' : 'rgba(255,255,255,.2)'; c.fillRect(i * s / 4, 0, s / 8, s); } c.fillStyle = 'rgba(0,0,0,.08)'; for (let y = 16; y < s; y += 64) for (let x = 16; x < s; x += 64) { c.beginPath(); c.arc(x + (y / 64 % 2) * 32, y, 6, 0, 6.3); c.fill(); } },
  };
  // drawn at twice the size at full quality (the drawing itself is the same), so surfaces stay crisp on dense screens
  function tex(kind) {
    let t = texs.get(kind);
    if (t) return t;
    const k = (typeof POST === 'undefined' || POST.level >= 2) && !touch() ? 2 : 1;
    const cv = mk(256 * k, (c) => { c.scale(k, k); (GEN[kind] || GEN.plain)(c, 256); });
    t = new T3.CanvasTexture(cv);
    t.wrapS = t.wrapT = T3.RepeatWrapping; t.colorSpace = T3.SRGBColorSpace; t.anisotropy = 8;
    texs.set(kind, t);
    return t;
  }
  // Texture from a 2D drawing (signs, posters, labels). draw(c, w, h). Cached by key.
  function canvasTex(key, w, h, draw) {
    let t = key && texs.get('cv|' + key);
    if (t) return t;
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h);
    t = new T3.CanvasTexture(cv); t.colorSpace = T3.SRGBColorSpace; t.anisotropy = 8;
    if (key) texs.set('cv|' + key, t);
    return t;
  }

  // Scale a BoxGeometry's UVs so texture tiles are `tile` px in world size on every face.
  function boxUV(geo, w, h, d, tile = 128) {
    const uv = geo.attributes.uv, dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
    // BoxGeometry and RoundedBoxGeometry both emit six equal face blocks.
    const faceSize = uv.count / 6;
    for (let f = 0; f < 6; f++) for (let k = 0; k < faceSize; k++) { const i = f * faceSize + k; uv.setXY(i, uv.getX(i) * dims[f][0] / tile, uv.getY(i) * dims[f][1] / tile); }
    uv.needsUpdate = true; return geo;
  }
  function geo(key, make) { let g = geos.get(key); if (!g) { g = make(); g.userData.shared = true; geos.set(key, g); } return g; }

  // Merge every static mesh under `group` into one mesh per material (huge draw-call saver).
  // Meshes with userData.dynamic (or inside a group with it) are left alone.
  function bake(group) {
    group.updateMatrixWorld(true);
    const buckets = new Map(), keep = [];
    group.traverse((o) => {
      if (!o.isMesh || o.isInstancedMesh) return;
      let p = o, dyn = false; while (p && p !== group) { if (p.userData.dynamic) { dyn = true; break; } p = p.parent; }
      if (dyn || Array.isArray(o.material) || o.material.transparent || o.material.vertexColors) return;
      const k = (o.material.userData.tintBatch || o.material.uuid) + (o.castShadow ? 'c' : '') + (o.receiveShadow ? 'r' : '');
      if (!buckets.has(k)) buckets.set(k, { mat: o.material, cast: o.castShadow, recv: o.receiveShadow, list: [] });
      buckets.get(k).list.push(o);
    });
    const inv = new T3.Matrix4().copy(group.matrixWorld).invert();
    for (const b of buckets.values()) {
      if (b.list.length < 2) continue;
      const tinted = b.list.some(m => m.material !== b.mat);
      const gs = [], windy = b.list.some((m) => m.userData.wind);
      for (const m of b.list) {
        let g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
        for (const a of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(a)) g.deleteAttribute(a);
        if (tinted) {
          const rgb = new Float32Array(g.attributes.position.count * 3);
          for (let i=0; i<rgb.length; i+=3) m.material.color.toArray(rgb,i);
          g.setAttribute('color', new T3.BufferAttribute(rgb,3));
        }
        if (!g.attributes.uv) g.setAttribute('uv', new T3.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
        if (!g.attributes.normal) g.computeVertexNormals();
        g.applyMatrix4(new T3.Matrix4().multiplyMatrices(inv, m.matrixWorld));
        if (windy) {
          // sway amount per vertex: nothing at the foot of the plant, growing towards its top (wind: { g: the plant's group, y0, h, a })
          const pos = g.attributes.position, amt = new Float32Array(pos.count), wd = m.userData.wind;
          if (wd && wd.g) { const e = wd.g.matrixWorld.elements, sc = Math.hypot(e[4], e[5], e[6]), y0 = e[13] + wd.y0 * sc; for (let i = 0; i < pos.count; i++) { const t = Math.min(1, Math.max(0, (pos.getY(i) - y0) / (wd.h * sc))); amt[i] = wd.a * sc * t * Math.sqrt(t); } }
          g.setAttribute('wind', new T3.Float32BufferAttribute(amt, 1));
        }
        gs.push(g);
      }
      const merged = T3.BufferGeometryUtils.mergeGeometries(gs, false);
      gs.forEach((g) => g.dispose());
      if (!merged) continue;
      for (const m of b.list) m.parent.remove(m);
      let material = b.mat;
      if (tinted) {
        const key = 'tint|' + b.mat.userData.tintBatch;
        material = mats.get(key);
        if (!material) {
          material = b.mat.clone(); material.color.set(0xffffff); material.vertexColors = true;
          delete material.userData.tintBatch; mats.set(key,material);
        }
      }
      const mesh = new T3.Mesh(merged, material); mesh.castShadow = b.cast; mesh.receiveShadow = b.recv; mesh.userData.baked = true;
      keep.push(mesh);
    }
    for (const m of keep) group.add(m);
    return group;
  }

  return { std, basic, tex, canvasTex, boxUV, geo, bake, col, hsh, quality, warm };
})();
