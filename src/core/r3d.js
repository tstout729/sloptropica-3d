// ============================================================
// R3D — the 3D world renderer (three.js).
// Gameplay stays 2D on the plane z = 0. The perspective camera looks straight down -Z
// and sits at distance D, so anything on z = 0 lands on exactly the same screen pixel as
// in the 2D game: clicks, speech bubbles and hints line up with no extra math.
// Things at z < 0 are behind the play plane (parallax for free), z > 0 in front.
// A scene opts into 3D by defining  set3d(K)  (see src/ART3D.md). Scenes without it
// still render with the old 2D painter, so the game always works.
// ============================================================
const R3 = {
  ok: false, cv: null, renderer: null, scene: null, camera: null, composer: null, bloom: null, grade: null,
  sun: null, hemi: null, rim: null, root: null, sid: null, D: 0, FOV: 32,
  anims: [], conds: [], plats: [], crates: new Map(), picks: new Map(), avatars: new Map(), models: new Map(),
  pool: [], level: -1, time: { value: 0 }, envKey: null, w: 0, h: 0, last: 0, player: null, playerKey: '',
  soft: false, ao: null, fx: null, blobs: [], vx: 0, vy: 0, vT: -1, sunVis: null, keyQ: 0,
  fine: { value: 1 },   // 1 at full quality: switches the water's fine ripples and reflections on
  q: { ao: true, soft: true, fx: true, dof: true, sharp: true, blob: true },   // q: switches for testing (R3.q.ao = false, then r3ApplyQuality(); R3.q.fx = false, then r3MakeComposer(R3.w, R3.h); dof, sharp and blob (contact shadows) take effect at once)
};

// ---------- environment presets per island (override with ISLANDS[id].env3d or scene.env3d) ----------
const ENV3 = {
  default: { sky: ['#5fb3ec', '#cfeefc'], ground: '#7a9a6a', fog: ['#cfe6f4', 2200, 9000], sun: ['#fff1d6', 3.0, [-0.5, 0.85, 0.55]], hemi: ['#cfe8ff', '#8a7a60', 1.1], env: 0.55, exposure: 1.0, bloom: [0.32, 0.55, 0.86], grade: { sat: 1.12, con: 1.05, vig: 0.32, warm: [1.04, 1.0, 0.95], cool: [0.94, 0.98, 1.06] } },
  hub: { sky: ['#57a9e8', '#ffe6c4'], fog: ['#f2dcc0', 2000, 9000], sun: ['#ffe2b8', 3.2, [-0.55, 0.75, 0.5]] },
  cove: { sky: ['#3f9fdc', '#ffd9a8'], fog: ['#f0d2a8', 2000, 9000], sun: ['#ffd9a0', 3.2, [0.5, 0.7, 0.55]] },
  moss: { sky: ['#1a1640', '#3a7a7a'], ground: '#203a40', fog: ['#22404a', 900, 5200], sun: ['#9fd8ff', 0.9, [-0.3, 0.9, 0.4]], hemi: ['#5a6cc8', '#1a4a40', 0.9], env: 0.35, bloom: [0.7, 0.6, 0.7], grade: { sat: 1.15, con: 1.06, vig: 0.42, warm: [0.96, 1.02, 1.04], cool: [0.9, 0.96, 1.1] } },
  frost: { sky: ['#6aa8e6', '#eaf4ff'], ground: '#dfe9f6', fog: ['#e4eefa', 1600, 8000], sun: ['#fff6ea', 3.0, [-0.6, 0.6, 0.55]], hemi: ['#dbeaff', '#9aaccc', 1.3], grade: { sat: 1.06, con: 1.05, vig: 0.3, warm: [1.02, 1.0, 0.98], cool: [0.92, 0.97, 1.08] } },
  comet: { sky: ['#1c1450', '#e0709a'], ground: '#3a2a50', fog: ['#5a3a70', 1800, 8000], sun: ['#ffc6e6', 1.6, [0.4, 0.8, 0.5]], hemi: ['#8a7ae0', '#3a2440', 1.0], env: 0.45, bloom: [0.55, 0.6, 0.78], grade: { sat: 1.15, con: 1.06, vig: 0.4, warm: [1.05, 0.98, 1.0], cool: [0.92, 0.94, 1.1] } },
};
function envFor(sc) {
  const base = ENV3.default, isl = ENV3[sc.island] || {}, a = (ISLANDS[sc.island] && ISLANDS[sc.island].env3d) || {}, b = sc.env3d || {};
  const e = { ...base, ...isl, ...a, ...b };
  e.grade = { ...base.grade, ...(isl.grade || {}), ...(a.grade || {}), ...(b.grade || {}) };
  if (sc.dark && !b.sun) { e.sun = [e.sun[0], Math.min(e.sun[1], 0.35), e.sun[2]]; e.hemi = [e.hemi[0], e.hemi[1], Math.min(e.hemi[2], 0.28)]; e.env = Math.min(e.env, 0.12); }
  return e;
}

// ---------- init ----------
function r3Init() {
  try {
    const T3 = window.THREE; if (!T3 || typeof M3 === 'undefined') return false;
    const cv = document.createElement('canvas'); cv.id = 'gl'; cv.setAttribute('aria-hidden', 'true');
    const context = cv.getContext('webgl2', { antialias: false, powerPreference: 'high-performance', stencil: false });
    if (!context) return false;
    const renderer = new T3.WebGLRenderer({ canvas: cv, context });
    $('stage').insertBefore(cv, $('game'));
    renderer.setPixelRatio(1);
    renderer.outputColorSpace = T3.SRGBColorSpace;
    renderer.toneMapping = T3.ACESFilmicToneMapping;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T3.PCFSoftShadowMap;
    const scene = new T3.Scene();
    const camera = new T3.PerspectiveCamera(R3.FOV, W / H, 20, 40000);
    R3.D = (H / 2) / Math.tan(R3.FOV / 2 * Math.PI / 180);
    const hemi = new T3.HemisphereLight('#cfe8ff', '#8a7a60', 1.1); scene.add(hemi);
    const sun = new T3.DirectionalLight('#fff1d6', 3); sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 1.2;
    const sc = sun.shadow.camera; sc.left = -1100; sc.right = 1100; sc.top = 800; sc.bottom = -800; sc.near = 100; sc.far = 7000;
    scene.add(sun); scene.add(sun.target);
    const rim = new T3.DirectionalLight('#ffffff', 0.9); rim.position.set(0.3, 0.6, -1); scene.add(rim); scene.add(rim.target);
    Object.assign(R3, { ok: true, cv, renderer, scene, camera, hemi, sun, rim, wenv: r3Wenv() });
    R3.soft = r3SoftShadows(renderer, sun);   // soft sun shadows (falls back to three's stock filter)
    r3AoInit();                               // ambient occlusion (leaves R3.ao null when unsupported)
    r3FxInit();                               // the finishing pass (leaves R3.fx null when unsupported)
    r3MakeComposer(960, 540);
    M3.warm();
    return true;
  } catch (e) { console.warn('3D renderer unavailable', e); R3.ok = false; return false; }
}
// The picture is finished by R3.fx (see FINISHING below) when the GPU can do it, by three's stock chain otherwise.
// Either way R3.composer has render(), setSize() and dispose(); R3.bloom has strength, radius, threshold and
// enabled; R3.grade has the grading uniforms; R3.renderPass has the scene and camera being drawn.
function r3MakeComposer(w, h) {
  if (R3.composer) R3.composer.dispose();
  R3.composer = null;
  if (R3.fx && R3.q.fx) { try { r3FxMake(w, h); } catch (e) { console.warn('3D: finishing pass unavailable, using the stock chain', e); r3FxOff(); } }
  if (!R3.composer) r3StockComposer(w, h);
  R3.gradeFor = null;
}
function r3StockComposer(w, h) {
  const T3 = THREE, rt = new T3.WebGLRenderTarget(w, h, { type: T3.HalfFloatType, samples: POST.level >= 2 ? 4 : 2 });
  const comp = new T3.EffectComposer(R3.renderer, rt);
  const rp = new T3.RenderPass(R3.scene, R3.camera); comp.addPass(rp); R3.renderPass = rp;
  r3AoAttach(comp, rp);
  const bloom = new T3.UnrealBloomPass(new T3.Vector2(w / 2, h / 2), 0.32, 0.55, 0.86); comp.addPass(bloom);
  comp.addPass(new T3.OutputPass());
  const grade = new T3.ShaderPass({
    uniforms: { tDiffuse: { value: null }, sat: { value: 1.1 }, con: { value: 1.05 }, vig: { value: 0.3 }, warm: { value: new T3.Vector3(1.04, 1, 0.95) }, cool: { value: new T3.Vector3(0.94, 0.98, 1.06) }, time: { value: 0 }, grain: { value: 0.035 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform float sat, con, vig, time, grain; uniform vec3 warm, cool; varying vec2 vUv;
      float rnd(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + time) * 43758.5453); }
      void main(){
        vec3 c = texture2D(tDiffuse, vUv).rgb;
        float l = dot(c, vec3(0.299, 0.587, 0.114));
        c = mix(vec3(l), c, sat);
        c = (c - 0.5) * con + 0.5;
        c *= mix(cool, warm, smoothstep(0.15, 0.85, vUv.y));
        vec2 d = (vUv - 0.5) * vec2(1.0, 0.82);
        c *= 1.0 - vig * smoothstep(0.18, 0.62, dot(d, d) * 2.2);
        c += (rnd(vUv * 1000.0) - 0.5) * grain;
        gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
      }`,
  });
  comp.addPass(grade);
  Object.assign(R3, { composer: comp, bloom, grade });
}
function r3Resize(w, h) {
  if (!R3.ok) return;
  if (w === R3.w && h === R3.h && R3.level === POST.level) return;
  const lvChanged = R3.level !== POST.level;
  R3.w = w; R3.h = h;
  R3.renderer.setSize(w, h, false);
  if (lvChanged) { R3.level = POST.level; r3MakeComposer(w, h); r3ApplyQuality(); }
  R3.composer.setSize(w, h);
}
// Quality levels (main.js steps POST.level down when frames stay slow):
//   2: soft sun shadows (2048 map), ambient occlusion (4x4 samples), 16x texture filtering, surface relief and
//      double-size textures (M3.quality), depth blur and sharpening (the finishing pass), fine water ripples and reflections
//   1: three's stock shadow filter (1024 map), ambient occlusion with fewer samples, glow
//   0: no sun shadows, no glow, no ambient occlusion
// Levels 1 and 0 draw nothing that they did not draw before, and finish the picture in one pass instead of three.
function r3ApplyQuality() {
  const lv = POST.level, sun = R3.sun;
  const want = lv >= 2 ? 2048 : 1024;
  sun.castShadow = lv >= 1;
  if (sun.shadow.mapSize.x !== want) { sun.shadow.mapSize.set(want, want); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }
  const soft = R3.soft && lv >= 2 && R3.q.soft;
  sun.shadow.radius = soft ? R3Q.shadowRadius : 1;      // > 1.5 switches the patched shader to the soft filter
  sun.shadow.bias = soft ? -0.00012 : -0.0004; sun.shadow.normalBias = soft ? 0.7 : 1.2;
  R3.bloom.enabled = lv >= 1;
  R3.fine.value = lv >= 2 ? 1 : 0;
  M3.quality(lv);
}

// ============================================================
// RENDER QUALITY — soft sun shadows and ambient occlusion.
// Both are optional: each one proves itself on a tiny test render at start-up, and if the GPU
// rejects it (or anything throws later) the game carries on with three's stock rendering.
// ============================================================
const R3Q = {
  shadowRadius: 6,       // widest sun penumbra, in shadow-map texels (1 texel is about 1 game px)
  shadowSpread: 0.042,   // how fast a shadow softens with distance from whatever casts it
  key: 1.22,             // light shape, applied on top of every island's own numbers: a stronger sun...
  fill: 0.62,            // ...less flat light from the sky...
  bounce: 1.4,           // ...a little more of it coming back up off the ground (relative to the sky's)...
  envK: 0.8,             // ...and less from the all-round sky reflection. Sunlit surfaces end up about as bright as before, shade deeper
  aoRadius: 56,          // game px a surface looks around itself for things that block the sky
  aoStrength: 1.0,       // 0..1 overall
  aoPower: 2.0,          // > 1 deepens creases without darkening open surfaces
  aoBounce: 0.35,       // 0..1 how much bright surfaces lift their own occlusion (stops light walls looking dirty)
  aoFade: [1700, 2900],  // view distance over which AO fades out, so far backdrops stay clean
  aoDiv: 2,              // full quality: work occlusion out on every 2nd pixel (1 = every pixel, 3 ms a frame dearer at 2560 wide)
  bloomGain: 1.0,        // glow strength, on top of each island's own
  sharpen: 0.5,          // local contrast lift on what is in focus (0 = off)
  dofFar: 2.6,           // widest blur of the far backdrop, in game px (about 7 screen px at 2560 wide)
  dofNear: 3.2,          // widest blur of things very close to the camera, in game px
};

// ---------- soft sun shadows ----------
// three's "PCF soft" filter is a fixed 3x3 texel blur: hard, stair-stepped edges at our texel size.
// This swaps in a blocker search + variable-width filter for lights whose shadow.radius is > 1.5
// (the scene sun and the map's sun, at quality level 2 only): crisp where a thing touches the ground,
// wider and softer the further the shadow falls from its caster. Each tap follows the receiving
// surface's own slope (receiver-plane depth bias), so the wide filter needs almost no constant bias
// and shadows stay attached. Every other light (radius 1) keeps three's stock filter, unchanged.
// The softening rate is worked out for the scene sun's shadow box; other boxes come out a little softer.
function r3SoftShadows(renderer, sun) {
  const T3 = THREE, C = T3.ShaderChunk, key = 'shadowmap_pars_fragment', orig = C[key];
  try {
    const tagA = 'float getShadow( sampler2D shadowMap', tagB = '#elif defined( SHADOWMAP_TYPE_PCF_SOFT )', tagC = '#elif defined( SHADOWMAP_TYPE_VSM )';
    const a = orig.indexOf(tagA), b = orig.indexOf(tagB), c = orig.indexOf(tagC);
    if (a < 0 || b < a || c < b) return false;
    const disk = (n) => { const p = []; for (let i = 0; i < n; i++) { const r = Math.sqrt((i + 0.5) / n), t = i * 2.399963229728653; p.push(`vec2( ${(r * Math.cos(t)).toFixed(5)}, ${(r * Math.sin(t)).toFixed(5)} )`); } return `vec2[${n}]( ${p.join(', ')} )`; };
    const cam = sun.shadow.camera, scale = (cam.far - cam.near) * R3Q.shadowSpread / ((cam.right - cam.left) / 2048);
    const glsl = `
	const vec2 r3DiskA[12] = ${disk(12)};
	const vec2 r3DiskB[16] = ${disk(16)};
	float r3ShD( sampler2D sm, vec2 uv ) { return unpackRGBAToDepth( texture2D( sm, uv ) ); }
	float r3ShTap( sampler2D sm, vec2 size, vec2 t, vec3 sc, vec2 zg, vec2 uv ) {
		vec2 p = uv * size - 0.5, f = fract( p ), b = ( floor( p ) + 0.5 ) * t;
		float z = sc.z + dot( zg, b - sc.xy ), zx = zg.x * t.x, zy = zg.y * t.y;
		return mix( mix( step( z, r3ShD( sm, b ) ), step( z + zx, r3ShD( sm, b + vec2( t.x, 0.0 ) ) ), f.x ),
			mix( step( z + zy, r3ShD( sm, b + vec2( 0.0, t.y ) ) ), step( z + zx + zy, r3ShD( sm, b + t ) ), f.x ), f.y );
	}
	float r3SoftShadow( sampler2D sm, vec2 size, float radius, vec3 sc ) {
		vec2 t = 1.0 / size;
		vec3 dx = dFdx( sc ), dy = dFdy( sc );
		float det = dx.x * dy.y - dx.y * dy.x;
		vec2 zg = abs( det ) > 1e-14 ? vec2( dy.y * dx.z - dx.y * dy.z, dx.x * dy.z - dy.x * dx.z ) / det : vec2( 0.0 );
		zg = clamp( zg, -0.0012 * size, 0.0012 * size );
		float ph = 6.2831853 * fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) );
		mat2 rot = mat2( cos( ph ), sin( ph ), - sin( ph ), cos( ph ) );
		// tight filter first (4 bilinear taps, no noise): thin shadows and contact edges come from this alone
		vec2 q = 0.75 * t;
		float s0 = 0.25 * ( r3ShTap( sm, size, t, sc, zg, sc.xy - q ) + r3ShTap( sm, size, t, sc, zg, sc.xy + vec2( q.x, - q.y ) ) + r3ShTap( sm, size, t, sc, zg, sc.xy + vec2( - q.x, q.y ) ) + r3ShTap( sm, size, t, sc, zg, sc.xy + q ) );
		// how far away are the things shading this point? (wider search, rotated per pixel)
		float sum = 0.0, n = 0.0;
		for ( int i = 0; i < 12; i ++ ) {
			vec2 c = ( floor( ( sc.xy + rot * r3DiskA[ i ] * radius * t ) * size ) + 0.5 ) * t;
			float zr = sc.z + dot( zg, c - sc.xy ), d = r3ShD( sm, c );
			if ( d < zr ) { sum += zr - d; n += 1.0; }
		}
		if ( n < 0.5 ) return s0;
		if ( n > 11.5 && s0 < 0.004 ) return 0.0;
		float pen = sum / n * ${scale.toFixed(1)}, w = smoothstep( 1.25, 2.75, pen );
		if ( w <= 0.0 ) return s0;
		pen = min( pen, radius );
		float s = 0.0;
		for ( int i = 0; i < 16; i ++ ) s += r3ShTap( sm, size, t, sc, zg, sc.xy + rot * r3DiskB[ i ] * pen * t );
		return mix( s0, s * 0.0625, w );
	}
	`;
    C[key] = orig.slice(0, a) + glsl + orig.slice(a, b) + tagB + '\n\t\t\tif ( shadowRadius > 1.5 ) { shadow = r3SoftShadow( shadowMap, shadowMapSize, shadowRadius, shadowCoord.xyz ); } else {' + orig.slice(b + tagB.length, c) + '}\n\t\t' + orig.slice(c);
    // prove the patched chunk compiles and links on this GPU before any real material is built with it
    let bad = false; const was = renderer.debug.onShaderError;
    renderer.debug.onShaderError = () => { bad = true; };
    const ts = new T3.Scene(), tl = new T3.DirectionalLight('#ffffff', 1), tm = new T3.MeshStandardMaterial(), tg = new T3.PlaneGeometry(2, 2), tc = new T3.PerspectiveCamera(40, 1, 0.1, 50), tr = new T3.WebGLRenderTarget(8, 8);
    try {
      tl.castShadow = true; tl.shadow.mapSize.set(32, 32); tl.shadow.radius = 6; tl.position.set(1, 2, 3); ts.add(tl);
      const mesh = new T3.Mesh(tg, tm); mesh.receiveShadow = mesh.castShadow = true; ts.add(mesh); tc.position.z = 5;
      renderer.setRenderTarget(tr); renderer.render(ts, tc);
      if (renderer.getContext().getError()) bad = true;
    } finally {
      renderer.setRenderTarget(null); renderer.debug.onShaderError = was;
      tm.dispose(); tg.dispose(); tr.dispose(); tl.shadow.dispose(); tl.dispose();
    }
    if (bad) { C[key] = orig; console.warn('3D: soft shadows unavailable, using the stock filter'); return false; }
    return true;
  } catch (e) { C[key] = orig; console.warn('3D: soft shadows unavailable, using the stock filter', e); return false; }
}

// ---------- ambient occlusion ----------
// A horizon-search AO (the GTAO method) worked out from the main pass's own depth buffer, blurred
// along surfaces and multiplied into the picture — in the MIDDLE of the frame:
// after every opaque object is drawn, before anything transparent. That ordering is what keeps it clean:
//   - glow sprites, particles, glass, water, alpha "picture" planes and wings are all transparent, so
//     they are drawn afterwards: they neither cast nor receive occlusion;
//   - opaque things use exactly the depth they were drawn with (skinned people, waving grass, custom
//     vertex shaders), so there is no second "normals" render of the scene to pay for or to get wrong;
//   - the sky has no depth and is skipped, and occlusion fades out with the scene's fog and with distance.
// How: a full-screen triangle (R3.ao.mesh) sits in the scene as the very first transparent object. Its
// onBeforeRender hook resolves the multisampled depth, runs the AO passes into their own targets, and
// the triangle itself then draws the result with multiply blending. Two more triangles (R3.ao.fix) follow
// it to keep anti-aliased edges clean (see the composite shader).
function r3AoInit() {
  R3.ao = null;
  let A = null;
  const T3 = THREE, renderer = R3.renderer;
  try {
    const tri = () => { const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); return g; };
    const vs = 'void main(){ gl_Position = vec4( position.xy, 0.0, 1.0 ); }';
    const U = { tDepth: { value: null }, uProj: { value: new T3.Vector4() }, uTexel: { value: new T3.Vector2() } };   // shared by every pass
    const common = `
      uniform highp sampler2D tDepth; uniform vec4 uProj; uniform vec2 uTexel;   // uProj: 1/P00, 1/P11, near, far
      ivec2 dsz;
      float vz( float d ) { return uProj.z * uProj.w / ( ( uProj.w - uProj.z ) * d - uProj.w ); }
      float dAt( ivec2 p ) { return texelFetch( tDepth, clamp( p, ivec2( 0 ), dsz - 1 ), 0 ).x; }
      vec3 pAt( ivec2 p, float d ) { float z = vz( d ); return vec3( ( ( vec2( p ) + 0.5 ) * uTexel * 2.0 - 1.0 ) * uProj.xy * - z, z ); }
      vec3 pack24( float v ) { vec3 e = fract( v * vec3( 1.0, 255.0, 65025.0 ) ); e.xy -= e.yz / 255.0; return e; }
      float unpack24( vec3 e ) { return dot( e, vec3( 1.0, 1.0 / 255.0, 1.0 / 65025.0 ) ); }
    `;
    const mk = (fs, uniforms, o = {}) => new T3.ShaderMaterial({ uniforms: { ...U, ...uniforms }, vertexShader: vs, fragmentShader: common + fs, depthTest: false, depthWrite: false, fog: false, ...o, defines: { DIV: 1, ...o.defines } });
    // 1. occlusion (DIV 1: every pixel, DIV 2: every other one). out: r = visibility, gb = view-space normal xy
    const gtao = mk(`
      uniform vec4 uAo;   // radius, max view distance
      float ign( vec2 p ) { return fract( 52.9829189 * fract( dot( p, vec2( 0.06711056, 0.00583715 ) ) ) ); }
      void main() {
        dsz = textureSize( tDepth, 0 );
        ivec2 ip = ivec2( gl_FragCoord.xy ) * DIV;
        float d = dAt( ip );
        gl_FragColor = vec4( 1.0, 0.5, 0.5, 1.0 );
        if ( d >= 1.0 ) return;
        vec3 P = pAt( ip, d );
        if ( - P.z > uAo.y ) return;
        // surface normal from depth: on each axis trust the neighbour that continues this surface best
        float l1 = dAt( ip - ivec2( 1, 0 ) ), l2 = dAt( ip - ivec2( 2, 0 ) ), r1 = dAt( ip + ivec2( 1, 0 ) ), r2 = dAt( ip + ivec2( 2, 0 ) );
        float b1 = dAt( ip - ivec2( 0, 1 ) ), b2 = dAt( ip - ivec2( 0, 2 ) ), t1 = dAt( ip + ivec2( 0, 1 ) ), t2 = dAt( ip + ivec2( 0, 2 ) );
        vec3 ddx = abs( 2.0 * l1 - l2 - d ) < abs( 2.0 * r1 - r2 - d ) ? P - pAt( ip - ivec2( 1, 0 ), l1 ) : pAt( ip + ivec2( 1, 0 ), r1 ) - P;
        vec3 ddy = abs( 2.0 * b1 - b2 - d ) < abs( 2.0 * t1 - t2 - d ) ? P - pAt( ip - ivec2( 0, 1 ), b1 ) : pAt( ip + ivec2( 0, 1 ), t1 ) - P;
        vec3 N = normalize( cross( ddx, ddy ) );
        vec3 V = normalize( - P );
        vec2 uv0 = ( vec2( ip ) + 0.5 ) * uTexel;
        vec2 rUv = 0.5 * uAo.x / ( - P.z * uProj.xy );
        float n1 = ign( gl_FragCoord.xy ), n2 = ign( gl_FragCoord.yx + vec2( 19.7, 43.3 ) );
        float fall = 1.0 / ( uAo.x * 0.6 ), vis = 0.0;
        vec3 Pb = P + N * ( 0.0004 * - P.z );   // a hair off the surface, so flat ground never shades itself
        for ( int s = 0; s < SLICES; s ++ ) {
          float phi = ( float( s ) + n1 ) * ( 3.14159265 / float( SLICES ) );
          vec2 dir = vec2( cos( phi ), sin( phi ) );
          vec3 axis = normalize( cross( vec3( dir, 0.0 ), V ) );
          vec3 T = cross( V, axis );
          vec3 Np = N - axis * dot( N, axis );
          float len = length( Np );
          float cosN = clamp( dot( Np, V ) / max( len, 1e-4 ), - 1.0, 1.0 );
          float nA = ( dot( Np, T ) < 0.0 ? - 1.0 : 1.0 ) * acos( cosN );
          float lo1 = cos( nA + 1.57079633 ), lo0 = cos( nA - 1.57079633 ), h1 = lo1, h0 = lo0;
          for ( int j = 0; j < STEPS; j ++ ) {
            float sj = ( float( j ) + n2 ) / float( STEPS ); sj = sj * sj * 0.96 + 0.04;
            vec2 o = dir * rUv * sj, ua = uv0 + o, ub = uv0 - o;
            if ( ua == clamp( ua, 0.0, 1.0 ) ) { ivec2 q = ivec2( ua * vec2( dsz ) ); vec3 dl = pAt( q, dAt( q ) ) - Pb; float ll = length( dl ); h1 = max( h1, mix( lo1, dot( dl, V ) / max( ll, 1e-4 ), clamp( ( uAo.x - ll ) * fall, 0.0, 1.0 ) ) ); }
            if ( ub == clamp( ub, 0.0, 1.0 ) ) { ivec2 q = ivec2( ub * vec2( dsz ) ); vec3 dl = pAt( q, dAt( q ) ) - Pb; float ll = length( dl ); h0 = max( h0, mix( lo0, dot( dl, V ) / max( ll, 1e-4 ), clamp( ( uAo.x - ll ) * fall, 0.0, 1.0 ) ) ); }
          }
          float a1 = nA + min( acos( clamp( h1, - 1.0, 1.0 ) ) - nA, 1.57079633 ), a0 = nA + max( - acos( clamp( h0, - 1.0, 1.0 ) ) - nA, - 1.57079633 );
          float sn = sin( nA );
          vis += len * 0.25 * ( ( cosN + 2.0 * a0 * sn - cos( 2.0 * a0 - nA ) ) + ( cosN + 2.0 * a1 * sn - cos( 2.0 * a1 - nA ) ) );
        }
        gl_FragColor = vec4( clamp( vis / float( SLICES ), 0.0, 1.0 ), N.xy * 0.5 + 0.5, 1.0 );
      }`, { uAo: { value: new T3.Vector4() } }, { defines: { SLICES: 4, STEPS: 4 } });
    // 2. blur along the surface only (two passes: across, then down). The second pass swaps the normal for depth.
    const blurFs = `
      uniform sampler2D tAO; uniform ivec2 uStep;
      void main() {
        dsz = textureSize( tDepth, 0 );
        ivec2 q = ivec2( gl_FragCoord.xy ), asz = textureSize( tAO, 0 );
        vec4 c = texelFetch( tAO, q, 0 );
        float d = dAt( q * DIV );
        #ifdef PACK
          gl_FragColor = vec4( 1.0 );
        #else
          gl_FragColor = c;
        #endif
        if ( d >= 1.0 ) return;
        vec3 P = pAt( q * DIV, d ), N = vec3( c.gb * 2.0 - 1.0, 0.0 ); N.z = sqrt( max( 0.0, 1.0 - dot( N.xy, N.xy ) ) );
        float tol = 0.5 + 0.0022 * - P.z, sum = c.r, ws = 1.0;
        for ( int i = - 3; i <= 3; i ++ ) {
          if ( i == 0 ) continue;
          ivec2 s = clamp( q + uStep * i, ivec2( 0 ), asz - 1 );
          vec4 t = texelFetch( tAO, s, 0 );
          vec3 Ns = vec3( t.gb * 2.0 - 1.0, 0.0 ); Ns.z = sqrt( max( 0.0, 1.0 - dot( Ns.xy, Ns.xy ) ) );
          float nd = max( dot( N, Ns ), 0.0 );
          float w = ( 1.06 - 0.16 * abs( float( i ) ) ) * clamp( 1.0 - abs( dot( pAt( s * DIV, dAt( s * DIV ) ) - P, N ) ) / tol, 0.0, 1.0 ) * nd * nd * nd * nd;
          sum += t.r * w; ws += w;
        }
        #ifdef PACK
          gl_FragColor = vec4( sum / ws, pack24( min( - P.z / uProj.w, 0.999999 ) ) );
        #else
          gl_FragColor = vec4( sum / ws, c.gb, 1.0 );
        #endif
      }`;
    const blurH = mk(blurFs, { tAO: { value: null }, uStep: { value: new T3.Vector2(1, 0) } });
    const blurV = mk(blurFs, { tAO: { value: null }, uStep: { value: new T3.Vector2(0, 1) } }, { defines: { PACK: 1 } });
    // 2b. a surface one pixel thin (a sliver seen edge-on) flickers in and out of the depth buffer, and a deep
    // crease on it shows up as a dashed dark line. So: no pixel may be darker than both of its neighbours.
    const open = mk(`
      uniform sampler2D tAO;
      void main() {
        ivec2 q = ivec2( gl_FragCoord.xy ), hi = textureSize( tAO, 0 ) - 1;
        vec4 c = texelFetch( tAO, q, 0 );
        float l = texelFetch( tAO, max( q - ivec2( 1, 0 ), ivec2( 0 ) ), 0 ).r, r = texelFetch( tAO, min( q + ivec2( 1, 0 ), hi ), 0 ).r;
        float b = texelFetch( tAO, max( q - ivec2( 0, 1 ), ivec2( 0 ) ), 0 ).r, t = texelFetch( tAO, min( q + ivec2( 0, 1 ), hi ), 0 ).r;
        gl_FragColor = vec4( max( c.r, max( min( l, r ), min( b, t ) ) ), c.gba );
      }`, { tAO: { value: null } });
    // 3. composite: (upsample,) shape, fade, multiply into the picture.
    // PASS 0 multiplies every pixel by its own occlusion. But the picture is multisampled: a pixel on an
    // edge holds samples of two surfaces, and giving both the same occlusion puts jagged dark or light
    // fringes on anti-aliased edges. PASS 1 and PASS 2 put that right per sample, using the depth test:
    // each writes a depth half-way between the two surfaces, so only the samples of the surface behind
    // (PASS 1) or in front (PASS 2) pass, and those are re-scaled to that surface's own occlusion.
    const mulFs = `
      uniform sampler2D tAO, tColor; uniform vec4 uFade, uK;   // uFade: fog near, fog far, fade start, fade end. uK: strength, power, bounce, view
      vec3 factorAt( ivec2 px, float d ) {   // what the picture is multiplied by at pixel px, whose depth is d
        if ( d >= 1.0 ) return vec3( 1.0 );
        float z = - vz( d );
        #if DIV == 1
          float ao = texelFetch( tAO, px, 0 ).r;
        #else
          // half-resolution occlusion: take it from the neighbours that lie on this pixel's own surface
          ivec2 asz = textureSize( tAO, 0 ) - 1, b = px / 2;
          vec2 f = vec2( px - b * 2 ) * 0.5;
          float sum = 0.0, ws = 0.0;
          for ( int i = 0; i < 4; i ++ ) {
            ivec2 o = ivec2( i & 1, i >> 1 );
            vec4 t = texelFetch( tAO, min( b + o, asz ), 0 );
            float w = ( 0.04 + ( o.x == 1 ? f.x : 1.0 - f.x ) * ( o.y == 1 ? f.y : 1.0 - f.y ) ) / ( 0.0015 * z + abs( z - unpack24( t.gba ) * uProj.w ) );
            sum += t.r * w; ws += w;
          }
          float ao = sum / ws;
        #endif
        ao = pow( ao, uK.y );
        // bright surfaces bounce light back into their own creases (multi-bounce fit), so pale walls and snow stay clean
        vec3 col = texelFetch( tColor, px, 0 ).rgb;
        vec3 al = clamp( col, 0.0, 1.0 );
        vec3 mb = max( vec3( ao ), ( ( ao * ( 2.0404 * al - 0.3324 ) + ( 0.6417 - 4.7951 * al ) ) * ao + ( 2.7552 * al + 0.6903 ) ) * ao );
        vec3 v = mix( vec3( ao ), mb, uK.z );
        float lum = dot( col, vec3( 0.2126, 0.7152, 0.0722 ) );
        float k = uK.x * ( 1.0 - smoothstep( uFade.x, uFade.y, z ) ) * ( 1.0 - smoothstep( uFade.z, uFade.w, z ) ) * ( 1.0 - smoothstep( 1.4, 2.8, lum ) );
        return mix( vec3( 1.0 ), v, k );
      }
      void main() {
        dsz = textureSize( tDepth, 0 );
        ivec2 px = ivec2( gl_FragCoord.xy );
        float d = dAt( px );
        #if PASS == 0
          if ( d >= 1.0 ) discard;
          gl_FragColor = vec4( factorAt( px, d ) * ( uK.w > 0.5 ? 0.55 : 1.0 ), 1.0 );
        #else
          // find a neighbour that lies on another surface: it steps away from this pixel (SGN: + behind, - in
          // front) and the opposite neighbour does not mirror that step, as it would along one sloping surface.
          // A wrong guess is harmless: the depth test below passes no samples, or they get the same occlusion.
          const ivec2 o4[4] = ivec2[4]( ivec2( - 1, 0 ), ivec2( 1, 0 ), ivec2( 0, - 1 ), ivec2( 0, 1 ) );
          float z = - vz( d ), best = 0.25 + 0.0015 * min( z, 4000.0 ), dn = d; ivec2 pn = px;
          float e[4];
          for ( int i = 0; i < 4; i ++ ) e[ i ] = ( - vz( dAt( px + o4[ i ] ) ) - z ) * SGN;
          for ( int i = 0; i < 4; i ++ ) {
            float a = e[ i ], b = - e[ i ^ 1 ];
            if ( a > best && ! ( b > 0.5 * a && b < 2.0 * a ) ) { best = a; pn = px + o4[ i ]; }
          }
          if ( pn == px ) discard;
          dn = dAt( pn );
          vec3 own = factorAt( px, d ), oth = factorAt( pn, dn );
          if ( all( lessThan( abs( oth - own ), vec3( 0.004 ) ) ) ) discard;
          gl_FragDepth = 0.5 * ( d + dn );
          gl_FragColor = vec4( oth / max( own, vec3( 0.02 ) ), 1.0 );
        #endif
      }`;
    const mulU = { ...U, tAO: { value: null }, tColor: { value: null }, uFade: { value: new T3.Vector4() }, uK: { value: new T3.Vector4() } };
    const mkMul = (pass) => new T3.ShaderMaterial({ uniforms: mulU, vertexShader: vs, fragmentShader: common + mulFs, defines: { DIV: 1, PASS: pass, SGN: pass === 2 ? '-1.0' : '1.0' }, fog: false, transparent: true,
      depthWrite: false, depthTest: pass > 0, depthFunc: pass === 2 ? T3.GreaterDepth : T3.LessEqualDepth,
      blending: T3.CustomBlending, blendEquation: T3.AddEquation, blendSrc: T3.ZeroFactor, blendDst: T3.SrcColorFactor, blendEquationAlpha: T3.AddEquation, blendSrcAlpha: T3.ZeroFactor, blendDstAlpha: T3.OneFactor });
    const mul = mkMul(0), geo = tri();
    const fix = [1, 2].map((pass) => { const m = new T3.Mesh(geo, mkMul(pass)); m.frustumCulled = false; m.renderOrder = -1e9 + pass; m.name = 'r3ao' + pass; m.castShadow = m.receiveShadow = false; return m; });
    const rtOpt = { depthBuffer: false, minFilter: T3.NearestFilter, magFilter: T3.NearestFilter, generateMipmaps: false };
    A = { U, gtao, blurH, blurV, open, mul, fix, div: 1, rtA: new T3.WebGLRenderTarget(4, 4, rtOpt), rtB: new T3.WebGLRenderTarget(4, 4, rtOpt), quad: new T3.Mesh(tri(), gtao), mesh: new T3.Mesh(geo, mul), nul: new T3.Scene(), cam: new T3.Camera(), want: false, busy: false, drew: false, k: 1, r: 1, fade: R3Q.aoFade };
    A.quad.frustumCulled = A.mesh.frustumCulled = false; A.mesh.geometry.userData.shared = true;   // scene clean-ups must not free it
    A.mesh.renderOrder = -1e9; A.mesh.name = 'r3ao'; A.mesh.castShadow = A.mesh.receiveShadow = false; A.mesh.userData.dynamic = true;
    A.mesh.onBeforeRender = r3AoHook;
    R3.ao = A;
    // self-test on a tiny multisampled target: shaders link, the depth resolve works, no GL errors, a flat wall comes out unoccluded
    let bad = false; const was = renderer.debug.onShaderError;
    renderer.debug.onShaderError = () => { bad = true; };
    const ts = new T3.Scene(), tc = new T3.PerspectiveCamera(40, 1, 1, 100), tm = new T3.MeshBasicMaterial({ color: 0x808080 }), tg = new T3.PlaneGeometry(40, 40);
    const tr = new T3.WebGLRenderTarget(16, 16, { type: T3.HalfFloatType, samples: 4, depthTexture: new T3.DepthTexture(16, 16) }), px = new Uint8Array(4);
    try {
      ts.add(new T3.Mesh(tg, tm)); ts.add(A.mesh, fix[0], fix[1]); tc.position.z = 20; A.want = true;
      for (const div of [2, 1]) {
        r3AoSet(A, div, 4, 4);
        renderer.setRenderTarget(tr); renderer.render(ts, tc);
        renderer.readRenderTargetPixels(A.rtB, 3, 3, 1, 1, px);
        if (!A.drew || px[0] < 200 || renderer.getContext().getError()) bad = true;
      }
    } finally {
      renderer.setRenderTarget(null); renderer.debug.onShaderError = was; A.want = false;
      ts.remove(A.mesh, fix[0], fix[1]); tm.dispose(); tg.dispose(); tr.dispose();
    }
    if (bad || R3.ao !== A) throw new Error('self-test failed');
  } catch (e) { console.warn('3D: ambient occlusion unavailable', e); r3AoOff(A); }
}
function r3AoSet(A, div, slices, steps) {
  if (A.div === div && A.gtao.defines.SLICES === slices && A.gtao.defines.STEPS === steps) return;
  A.div = div; A.gtao.defines.SLICES = slices; A.gtao.defines.STEPS = steps;
  for (const m of [A.gtao, A.blurH, A.blurV, A.mul, A.fix[0].material, A.fix[1].material]) { m.defines.DIV = div; m.needsUpdate = true; }
}
function r3AoOff(A) {
  if (R3.ao === A) R3.ao = null;
  if (!A) return;
  try { for (const m of [A.mesh, ...A.fix]) if (m.parent) m.parent.remove(m); A.mesh.geometry.setDrawRange(0, 0); A.rtA.dispose(); A.rtB.dispose(); } catch (e) { }
}
// give a new composer what AO needs: a depth texture on each buffer, and a render pass that keeps the
// AO triangle in whichever scene it is about to draw (the world, or the map and title diorama)
function r3AoAttach(comp, rp) {
  const T3 = THREE, A = R3.ao;
  if (A && POST.level >= 1) for (const t of [comp.renderTarget1, comp.renderTarget2]) { t.depthTexture = new T3.DepthTexture(t.width, t.height); t.resolveDepthBuffer = false; }
  r3AoLevel();
  const render = rp.render;
  rp.render = function (renderer, wb, rb, dt, mask) { r3PreRender(this.scene); return render.call(this, renderer, wb, rb, dt, mask); };
}
// before the world (or the map and title diorama) is drawn: keep the AO triangle in whichever scene it is, and
// give the map's own sun the soft shadow filter too
function r3PreRender(sc) {
  const B = R3.ao;
  if (B) { if (B.mesh.parent !== sc) sc.add(B.mesh, B.fix[0], B.fix[1]); B.want = POST.level >= 1 && R3.q.ao; B.fix[0].visible = B.fix[1].visible = !R3.q.aoView; }
  if (sc !== R3.scene) { const r = R3.soft && POST.level >= 2 && R3.q.soft ? R3Q.shadowRadius : 1; for (const o of sc.children) if (o.isDirectionalLight && o.castShadow && o.shadow.radius !== r) o.shadow.radius = r; }
}
// Occlusion is worked out on every other pixel and put back per pixel along surfaces (see the composite shader). Side
// by side at 2560 wide that is indistinguishable from doing every pixel, and costs about a third. Level 1 uses fewer samples.
function r3AoLevelFor(lv) { const A = R3.ao; if (A) { if (lv >= 2) r3AoSet(A, R3Q.aoDiv, 4, 4); else r3AoSet(A, 2, 3, 3); } }
function r3AoLevel() { r3AoLevelFor(POST.level); }
// runs once per frame, between the opaque and the transparent objects of the main render
function r3AoHook(renderer, scene, camera) {
  const A = R3.ao, geo = this.geometry;
  geo.setDrawRange(0, 0);                       // draw nothing unless everything below works
  if (!A || A.busy) return;
  A.drew = false;
  if (!A.want) return;
  const rt = renderer.getRenderTarget(), dt = rt && rt.depthTexture, str = R3Q.aoStrength * A.k;
  if (!dt || !(rt.samples > 0) || !camera.isPerspectiveCamera || !(str > 0)) return;
  const T3 = THREE, ac = renderer.autoClear, sa = renderer.shadowMap.autoUpdate, U = A.U, pe = camera.projectionMatrix.elements;
  A.busy = true;
  try {
    renderer.autoClear = false; renderer.shadowMap.autoUpdate = false;
    // what has been drawn so far (the opaque world) -> rt.texture and rt.depthTexture
    const rd = rt.resolveDepthBuffer; rt.resolveDepthBuffer = true; renderer.render(A.nul, A.cam); rt.resolveDepthBuffer = rd;
    const aw = Math.ceil(rt.width / A.div), ah = Math.ceil(rt.height / A.div);
    if (A.rtA.width !== aw || A.rtA.height !== ah) { A.rtA.setSize(aw, ah); A.rtB.setSize(aw, ah); }
    U.tDepth.value = dt; U.uProj.value.set(1 / pe[0], 1 / pe[5], camera.near, camera.far); U.uTexel.value.set(1 / rt.width, 1 / rt.height);
    const fog = scene.fog, f = A.fade;
    A.gtao.uniforms.uAo.value.set(R3Q.aoRadius * A.r, f[1], 0, 0);
    A.quad.material = A.gtao; renderer.setRenderTarget(A.rtA); renderer.render(A.quad, A.cam);
    A.blurH.uniforms.tAO.value = A.rtA.texture; A.quad.material = A.blurH; renderer.setRenderTarget(A.rtB); renderer.render(A.quad, A.cam);
    A.blurV.uniforms.tAO.value = A.rtB.texture; A.quad.material = A.blurV; renderer.setRenderTarget(A.rtA); renderer.render(A.quad, A.cam);
    A.open.uniforms.tAO.value = A.rtA.texture; A.quad.material = A.open; renderer.setRenderTarget(A.rtB); renderer.render(A.quad, A.cam);
    const mu = A.mul.uniforms;
    mu.tAO.value = A.rtB.texture; mu.tColor.value = rt.texture;
    mu.uFade.value.set(fog && fog.isFog ? fog.near : 1e9, fog && fog.isFog ? fog.far : 2e9, f[0], f[1]);
    mu.uK.value.set(Math.min(1, str), R3Q.aoPower, R3Q.aoBounce, R3.q.aoView ? 1 : 0);
    A.mul.blending = R3.q.aoView ? T3.NoBlending : T3.CustomBlending;   // R3.q.aoView = true shows the raw occlusion (testing)
    geo.setDrawRange(0, 3); A.drew = true;
  } catch (e) {
    console.warn('3D: ambient occlusion switched off', e); r3AoOff(A);
  } finally {
    renderer.setRenderTarget(rt); renderer.autoClear = ac; renderer.shadowMap.autoUpdate = sa; A.busy = false;
  }
}

// ============================================================
// FINISHING — what happens to the picture after the world is drawn.
// three's stock chain (render, glow, output, grade) fills the screen four times, twice into the
// multisampled buffer, which then has to be resolved again. Here it is one full-screen pass:
//   sharpen what is in focus -> depth blur -> glow -> tone map -> sRGB -> grade -> dither.
// Depth blur is the miniature look: the play plane stays exactly as drawn, the far backdrop and
// anything very close to the camera soften a little. Full quality only; env3d.dof scales it (0 = off).
// It works on half-size copies of the picture, so it never touches a pixel that is in focus:
//   pre:   half size. Each pixel averages only the far (or only the near) parts of its 2x2 block and
//          records how blurred it should be (alpha > 0 far, < 0 near, 0 in focus).
//   far:   half size. Gathers neighbours no wider than both pixels' own blur, so a sharp thing never
//          smears into the blurred backdrop behind it and the backdrop never creeps over it.
//   near:  quarter size. Spreads near things over what is behind them (soft edges), with coverage in alpha.
// The final pass picks the blurred backdrop only where a pixel AND its four neighbours are out of focus,
// so anti-aliased edges of characters keep their own pixels: no halo.
// Like the rest of this file it proves itself at start-up. If anything fails R3.fx stays null and
// r3MakeComposer builds three's stock chain exactly as before.
// ============================================================
function r3FxInit() {
  R3.fx = null;
  const T3 = THREE;
  try {
    const UB = T3.UnrealBloomPass;
    if (!UB || !UB.BlurDirectionX || !UB.BlurDirectionY) return;
    const geo = new T3.BufferGeometry(); geo.setAttribute('position', new T3.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    const vs = 'varying vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4( position.xy, 0.0, 1.0 ); }';
    const mk = (fs, uniforms, defines) => new T3.ShaderMaterial({ uniforms, vertexShader: vs, fragmentShader: fs, defines: defines || {}, depthTest: false, depthWrite: false, fog: false });
    // shared by the depth-blur passes. uNF: camera near, far. uDof: on, focus distance, far blur radius (screen px), -.
    // uCoc: how far out of focus the blur starts and how fast it grows, for far (xy) and near (zw)
    const D = { tDepth: { value: null }, uNF: { value: new T3.Vector2(20, 40000) }, uDof: { value: new T3.Vector4() }, uCoc: { value: new T3.Vector4(0.14, 1.16, 0.19, 1.8) } };
    const coc = `
      uniform highp sampler2D tDepth; uniform vec2 uNF; uniform vec4 uDof, uCoc;
      float r3Out( float d ) { float s = uNF.x * uNF.y / ( uNF.y - ( uNF.y - uNF.x ) * d ); return ( s - uDof.y ) / s; }   // 0 in focus, > 0 behind, < 0 in front
      float r3Far( float d ) { float f = clamp( ( r3Out( d ) - uCoc.x ) * uCoc.y, 0.0, 1.0 ); return f * sqrt( f ); }   // grows slowly at first: the set behind the play plane stays crisp, the backdrop goes soft
    `;
    // glow: three's version passes the whole colour of anything over the threshold. In daylight that lays a haze over
    // every sunlit pale wall. Here a light source (a lamp, a lit window: some colour channel well over the threshold)
    // still glows in full, and a surface that is merely well lit glows only a little. How wide that "only a little"
    // band is (uKnee) follows the threshold an island chose: the daylight islands set it high and get the full
    // band; the night islands set it low because they want everything luminous to glow, and get almost none.
    const bright = mk(`
      uniform sampler2D tDiffuse; uniform float uThr, uKnee; varying vec2 vUv;
      void main() {
        vec3 c = min( texture2D( tDiffuse, vUv ).rgb, vec3( 4096.0 ) );
        float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ), m = max( c.r, max( c.g, c.b ) );   // (the same brightness measure three's bloom uses)
        // (the second factor keeps three's rule for WHAT may glow: brightness over the threshold. Nothing glows here that did not before.)
        gl_FragColor = vec4( c * ( smoothstep( uThr, uThr + uKnee, m ) * smoothstep( uThr, uThr + min( 0.12, 0.4 * uKnee ), l ) ), 1.0 );
      }`, { tDiffuse: { value: null }, uThr: { value: 0.86 }, uKnee: { value: 0.9 } });
    const pre = mk(coc + `
      uniform sampler2D tDiffuse;
      void main() {
        ivec2 p = ivec2( gl_FragCoord.xy ) * 2, hi = textureSize( tDiffuse, 0 ) - 1;
        vec3 cf = vec3( 0.0 ), cn = vec3( 0.0 ), ca = vec3( 0.0 ); float wf = 0.0, wn = 0.0, nm = 0.0;
        for ( int i = 0; i < 4; i ++ ) {
          ivec2 q = min( p + ivec2( i & 1, i >> 1 ), hi );
          vec3 c = min( texelFetch( tDiffuse, q, 0 ).rgb, vec3( 16.0 ) );
          float o = r3Out( texelFetch( tDepth, q, 0 ).x );
          float f = clamp( ( o - uCoc.x ) * uCoc.y, 0.0, 1.0 ), n = clamp( ( - o - uCoc.z ) * uCoc.w, 0.0, 1.0 ); f *= sqrt( f );
          cf += c * f; wf += f; cn += c * n; wn += n; nm = max( nm, n ); ca += c;
        }
        if ( wn > 0.0 ) gl_FragColor = vec4( cn / wn, - nm );
        else if ( wf > 0.0 ) gl_FragColor = vec4( cf / wf, wf * 0.25 );
        else gl_FragColor = vec4( ca * 0.25, 0.0 );
      }`, { ...D, tDiffuse: { value: null } });
    const far = mk(`
      uniform sampler2D tPre; uniform float uR;   // uR: widest blur, in this buffer's pixels
      void main() {
        ivec2 p = ivec2( gl_FragCoord.xy ), hi = textureSize( tPre, 0 ) - 1;
        vec4 c0 = texelFetch( tPre, min( p, hi ), 0 );
        gl_FragColor = vec4( c0.rgb, 0.0 );
        if ( c0.a <= 0.0 ) return;
        float r = c0.a * uR, ws = 0.0; int R = int( min( ceil( r ), 4.0 ) );
        vec3 sum = vec3( 0.0 );
        for ( int y = - R; y <= R; y ++ ) for ( int x = - R; x <= R; x ++ ) {
          vec4 s = texelFetch( tPre, clamp( p + ivec2( x, y ), ivec2( 0 ), hi ), 0 );
          float dd = float( x * x + y * y );
          float w = clamp( min( r, max( s.a, 0.0 ) * uR ) - sqrt( dd ) + 1.0, 0.0, 1.0 ) * exp( - dd / max( 0.7 * r * r, 0.6 ) );   // soft-centred, so a small bright dot blurs to a round glow, not a flat square
          sum += s.rgb * w; ws += w;
        }
        gl_FragColor = vec4( sum / max( ws, 1e-5 ), c0.a );
      }`, { tPre: { value: null }, uR: { value: 3 } });
    const near = mk(`
      uniform sampler2D tPre; uniform float uR;   // uR: widest blur, in tPre's pixels
      void main() {
        ivec2 p = ivec2( gl_FragCoord.xy ) * 2, hi = textureSize( tPre, 0 ) - 1;
        vec3 sum = vec3( 0.0 ); float ws = 0.0, rm = 0.0, nm = 0.0;
        for ( int y = - 4; y <= 5; y ++ ) for ( int x = - 4; x <= 5; x ++ ) {
          float dist = length( vec2( x, y ) - 0.5 );
          if ( dist > uR + 1.0 ) continue;
          vec4 s = texelFetch( tPre, clamp( p + ivec2( x, y ), ivec2( 0 ), hi ), 0 );
          float nc = max( - s.a, 0.0 ), w = clamp( nc * uR - dist + 1.0, 0.0, 1.0 ) * min( 1.0, nc * 8.0 );   // only what is itself near spreads, as far as its own blur reaches
          if ( w > 0.0 ) { sum += s.rgb * w; ws += w; rm = max( rm, nc * uR ); nm = max( nm, nc ); }
        }
        // coverage: how much of a blur disc of the near thing's own size lands on this pixel (1 inside it, half on its
        // edge, fading outside), eased in over the first quarter of the near range so nothing snaps from sharp to soft
        float a = min( 1.0, ws / ( 3.14159 * ( rm + 0.5 ) * ( rm + 0.5 ) ) ) * min( 1.0, nm * 4.0 );
        a = a * a * ( 3.0 - 2.0 * a );
        gl_FragColor = vec4( sum / max( ws, 1e-5 ) * a, a );
      }`, { tPre: { value: null }, uR: { value: 3 } });
    const FU = { ...D, tDiffuse: { value: null }, tBloom: { value: null }, tFar: { value: null }, tNear: { value: null },
      uTexel: { value: new T3.Vector2(1, 1) }, uScale: { value: new T3.Vector4(1, 1, 1, 1) }, uSharp: { value: 0 }, uBloom: { value: 0 },
      sat: { value: 1.1 }, con: { value: 1.05 }, vig: { value: 0.3 }, warm: { value: new T3.Vector3(1.04, 1, 0.95) }, cool: { value: new T3.Vector3(0.94, 0.98, 1.06) }, time: { value: 0 }, grain: { value: 0 } };
    const finalFs = coc + `
      uniform sampler2D tDiffuse, tBloom, tFar, tNear; uniform vec2 uTexel; uniform vec4 uScale;
      uniform float uSharp, uBloom, sat, con, vig, time, grain; uniform vec3 warm, cool; varying vec2 vUv;
      float ign( vec2 p ) { return fract( 52.9829189 * fract( dot( p, vec2( 0.06711056, 0.00583715 ) ) ) ); }
      void main() {
        vec3 c = texture2D( tDiffuse, vUv ).rgb;
        #ifdef FX_SHARP
          if ( uSharp > 0.0 ) {
            // lift local contrast a little, in proportion to the brightness around the pixel so bright edges do not ring
            vec3 nb = 0.25 * ( texture2D( tDiffuse, vUv + vec2( uTexel.x, 0.0 ) ).rgb + texture2D( tDiffuse, vUv - vec2( uTexel.x, 0.0 ) ).rgb + texture2D( tDiffuse, vUv + vec2( 0.0, uTexel.y ) ).rgb + texture2D( tDiffuse, vUv - vec2( 0.0, uTexel.y ) ).rgb );
            float lc = dot( c, vec3( 0.299, 0.587, 0.114 ) ), ln = dot( nb, vec3( 0.299, 0.587, 0.114 ) ), lim = 0.2 * ( ln + 0.02 );
            c *= max( 0.0, 1.0 + uSharp * clamp( lc - ln, - lim, lim ) / max( lc, 1e-3 ) );
          }
        #endif
        #ifdef FX_DOF
          if ( uDof.x > 0.5 ) {
            ivec2 sz = textureSize( tDepth, 0 ), p = min( ivec2( vUv * vec2( sz ) ), sz - 1 );
            float f = r3Far( texelFetch( tDepth, p, 0 ).x );
            if ( f > 0.0 ) {
              f = min( f, min( min( r3Far( texelFetch( tDepth, min( p + ivec2( 1, 0 ), sz - 1 ), 0 ).x ), r3Far( texelFetch( tDepth, max( p - ivec2( 1, 0 ), ivec2( 0 ) ), 0 ).x ) ),
                min( r3Far( texelFetch( tDepth, min( p + ivec2( 0, 1 ), sz - 1 ), 0 ).x ), r3Far( texelFetch( tDepth, max( p - ivec2( 0, 1 ), ivec2( 0 ) ), 0 ).x ) ) ) );
              float k = clamp( f * uDof.z * 0.5, 0.0, 1.0 );   // all blurred picture once the blur is two pixels wide
              if ( k > 0.0 ) { vec2 uf = vUv * uScale.xy, of = uTexel * uScale.xy;   // four taps half a texel apart: the half-size blur comes back smooth, without blocks
                c = mix( c, 0.25 * ( texture2D( tFar, uf + of ).rgb + texture2D( tFar, uf - of ).rgb + texture2D( tFar, uf + vec2( of.x, - of.y ) ).rgb + texture2D( tFar, uf + vec2( - of.x, of.y ) ).rgb ), k ); }
            }
            vec4 nr = texture2D( tNear, vUv * uScale.zw );
            c = c * ( 1.0 - nr.a ) + nr.rgb;
          }
        #endif
        #ifdef FX_BLOOM
          // (three's own last step adds the glow times its alpha, which is 3 x the strength: on these float buffers that is
          // not clamped to 1, and every island's glow numbers were tuned with it. So the same is done here.)
          if ( uBloom > 0.0 ) { vec4 gl = texture2D( tBloom, vUv ); c += gl.rgb * gl.a * uBloom; }
        #endif
        gl_FragColor = vec4( c, 1.0 );
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        c = gl_FragColor.rgb;
        float l = dot( c, vec3( 0.299, 0.587, 0.114 ) );
        c = mix( vec3( l ), c, sat );
        c = ( c - 0.5 ) * con + 0.5;
        c *= mix( cool, warm, smoothstep( 0.15, 0.85, vUv.y ) );
        vec2 d = ( vUv - 0.5 ) * vec2( 1.0, 0.82 );
        c *= 1.0 - vig * smoothstep( 0.18, 0.62, dot( d, d ) * 2.2 );
        // dither by one step of 8-bit colour (triangular), so smooth skies and dark gradients never band
        c += ( ign( gl_FragCoord.xy ) + ign( gl_FragCoord.xy + vec2( 47.0, 17.0 ) ) - 1.0 ) * ( 1.0 / 255.0 + grain );
        gl_FragColor = vec4( clamp( c, 0.0, 1.0 ), 1.0 );
      }`;
    const fin = [mk(finalFs, FU, {}), mk(finalFs, FU, { FX_BLOOM: 1 }), mk(finalFs, FU, { FX_BLOOM: 1, FX_DOF: 1, FX_SHARP: 1 })];   // one per quality level
    const quad = new T3.Mesh(geo, fin[0]); quad.frustumCulled = false;
    R3.fx = { geo, quad, cam: new T3.Camera(), bright, pre, far, near, fin, D, ok: {} };
    if (!r3FxTest(POST.level)) throw new Error('self-test failed');
  } catch (e) { console.warn('3D: finishing pass unavailable, using the stock chain', e); r3FxOff(); }
}
function r3FxOff() {
  const X = R3.fx; R3.fx = null;
  if (R3.composer && R3.composer.fx) { try { R3.composer.dispose(); } catch (e) { } R3.composer = null; }
  if (X) try { X.geo.dispose(); for (const m of [X.bright, X.pre, X.far, X.near, ...X.fin]) m.dispose(); } catch (e) { }
}
// draw a small test picture through the whole chain at one quality level: shaders link, no GL errors, a grey wall comes out grey
function r3FxTest(lv) {
  const X = R3.fx, T3 = THREE, renderer = R3.renderer;
  if (X.ok[lv] != null) return X.ok[lv];
  let bad = false, P = null; const was = renderer.debug.onShaderError, gl = renderer.getContext(), px = new Uint8Array(4);
  renderer.debug.onShaderError = () => { bad = true; };
  const ts = new T3.Scene(), tc = new T3.PerspectiveCamera(40, 1, 1, 4000), tm = new T3.MeshBasicMaterial({ color: 0x808080 }), tg = new T3.PlaneGeometry(4000, 4000);
  try {
    ts.add(new T3.Mesh(tg, tm)); tc.position.z = 1000;
    P = r3FxPipe(32, 18, lv); P.setSize(32, 18); P.pass.scene = ts; P.pass.camera = tc;
    P.bloom.strength = 0.4; P.dof = { k: 1, focus: 400, f0: 0.1, f1: 0.9, n0: 0.1, n1: 0.9, far: 2.6, near: 3.2 };
    P.render();
    gl.readPixels(1, 1, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    if (px[0] < 40 || px[0] > 230 || Math.abs(px[0] - px[2]) > 40 || gl.getError()) bad = true;
  } catch (e) { bad = true; } finally {
    renderer.setRenderTarget(null); renderer.debug.onShaderError = was;
    const A = R3.ao; if (A) { ts.remove(A.mesh, A.fix[0], A.fix[1]); A.want = false; }
    if (P) P.dispose(); tm.dispose(); tg.dispose();
  }
  return (X.ok[lv] = !bad);
}
function r3FxMake(w, h) {
  if (!r3FxTest(POST.level)) throw new Error('self-test failed');
  const P = r3FxPipe(w, h, POST.level);
  Object.assign(R3, { composer: P, bloom: P.bloom, grade: R3.fx.fin[P.lv], renderPass: P.pass });
}
function r3FxPipe(w, h, lv) {
  const T3 = THREE, X = R3.fx, renderer = R3.renderer;
  const useAo = !!R3.ao && lv >= 1, useDof = lv >= 2, useBloom = lv >= 1;
  const rt = new T3.WebGLRenderTarget(w, h, { type: T3.HalfFloatType, samples: lv >= 2 ? 4 : 2 });
  if (useAo || useDof) { rt.depthTexture = new T3.DepthTexture(w, h); rt.resolveDepthBuffer = false; }
  r3AoLevelFor(lv);
  const small = (o) => new T3.WebGLRenderTarget(4, 4, { type: T3.HalfFloatType, depthBuffer: false, ...o });
  const dA = useDof ? small({ minFilter: T3.NearestFilter, magFilter: T3.NearestFilter }) : null, dB = useDof ? small() : null, dN = useDof ? small() : null;
  const bloom = useBloom ? new T3.UnrealBloomPass(new T3.Vector2(w, h), 0.32, 0.55, 0.86) : { enabled: false, strength: 0, radius: 0, threshold: 1 };
  if (useBloom && !(bloom.fsQuad && bloom.renderTargetBright && bloom.separableBlurMaterials && bloom.renderTargetsHorizontal && bloom.renderTargetsVertical && bloom.compositeMaterial)) throw new Error('bloom pass has changed');
  const P = {
    fx: true, lv, rt, bloom, w: 0, h: 0, pass: { scene: R3.scene, camera: R3.camera },
    dof: { k: 1, focus: R3.D, f0: 0.2, f1: 1, n0: 0.19, n1: 0.74, far: 2.6, near: 3.2 },
    setSize(w, h) {
      P.w = w; P.h = h; rt.setSize(w, h);
      if (useBloom) bloom.setSize(w, h);
      if (useDof) { const hw = Math.ceil(w / 2), hh = Math.ceil(h / 2); dA.setSize(hw, hh); dB.setSize(hw, hh); dN.setSize(Math.ceil(hw / 2), Math.ceil(hh / 2)); }
    },
    render() {
      const sc = P.pass.scene, cam = P.pass.camera, q = R3.q, ac = renderer.autoClear, d = P.dof;
      const dofOn = useDof && q.dof && d.k > 0 && !!cam.isPerspectiveCamera;
      r3PreRender(sc);
      rt.resolveDepthBuffer = dofOn;   // depth blur wants the finished depth; ambient occlusion resolves its own, mid-frame
      renderer.setRenderTarget(rt); renderer.render(sc, cam);
      renderer.autoClear = false;
      try {
        const F = X.fin[lv], U = F.uniforms;
        U.tDiffuse.value = rt.texture; U.uTexel.value.set(1 / P.w, 1 / P.h); U.uSharp.value = q.sharp ? R3Q.sharpen : 0;
        const glow = useBloom && bloom.enabled && bloom.strength > 0;
        U.uBloom.value = glow ? 1 : 0; if (glow) U.tBloom.value = r3FxBloom(bloom, rt.texture);
        // focus follows the game camera when a scene pulls it back for a wide view (the play plane is z = 0), so the view stays sharp
        const focus = cam === R3.camera && cam.position.z > d.focus + 1 ? cam.position.z : d.focus;
        X.D.uDof.value.set(dofOn ? 1 : 0, focus, d.far * d.k * P.w / W, 0);
        if (dofOn) {
          const hw = dA.width, hh = dA.height, px = P.w / W * 0.5;   // px: half-size pixels per game pixel
          X.D.tDepth.value = rt.depthTexture; X.D.uNF.value.set(cam.near, cam.far); X.D.uCoc.value.set(d.f0, 1 / (d.f1 - d.f0), d.n0, 1 / (d.n1 - d.n0));
          X.pre.uniforms.tDiffuse.value = rt.texture; X.quad.material = X.pre; renderer.setRenderTarget(dA); renderer.render(X.quad, X.cam);
          X.far.uniforms.tPre.value = dA.texture; X.far.uniforms.uR.value = d.far * d.k * px; X.quad.material = X.far; renderer.setRenderTarget(dB); renderer.render(X.quad, X.cam);
          X.near.uniforms.tPre.value = dA.texture; X.near.uniforms.uR.value = Math.min(4.5, d.near * d.k * px); X.quad.material = X.near; renderer.setRenderTarget(dN); renderer.render(X.quad, X.cam);
          U.tFar.value = dB.texture; U.tNear.value = dN.texture; U.uScale.value.set(P.w / (2 * hw), P.h / (2 * hh), P.w / (4 * dN.width), P.h / (4 * dN.height));
        }
        X.quad.material = F; renderer.setRenderTarget(null); renderer.render(X.quad, X.cam);
      } finally { renderer.autoClear = ac; }
    },
    dispose() { rt.dispose(); if (rt.depthTexture) rt.depthTexture.dispose(); if (useBloom) bloom.dispose(); if (useDof) { dA.dispose(); dB.dispose(); dN.dispose(); } },
  };
  return P;
}
// three's bloom, with our own bright-pass and without its last step (which draws the glow back over the
// multisampled picture and makes it resolve a second time): the final pass adds the glow instead
function r3FxBloom(B, tex) {
  const X = R3.fx, renderer = R3.renderer, UB = THREE.UnrealBloomPass;
  // the stronger key light makes sunlit things about a tenth brighter: the line moves up with it, so a surface that sat
  // just under an island's threshold in the sun (a red light strip, a pale wall) still sits under it
  const kq = 1 + 0.12 * (R3.composer && R3.composer.pass.scene === R3.scene ? R3.keyQ : 1);
  X.bright.uniforms.tDiffuse.value = tex; X.bright.uniforms.uThr.value = B.threshold * kq; X.bright.uniforms.uKnee.value = Math.min(0.9, Math.max(0.04, (B.threshold - 0.69) * 5.3));
  X.quad.material = X.bright; renderer.setRenderTarget(B.renderTargetBright); renderer.render(X.quad, X.cam);
  let src = B.renderTargetBright;
  for (let i = 0; i < B.nMips; i++) {
    const m = B.separableBlurMaterials[i]; B.fsQuad.material = m;
    m.uniforms.colorTexture.value = src.texture; m.uniforms.direction.value = UB.BlurDirectionX;
    renderer.setRenderTarget(B.renderTargetsHorizontal[i]); B.fsQuad.render(renderer);
    m.uniforms.colorTexture.value = B.renderTargetsHorizontal[i].texture; m.uniforms.direction.value = UB.BlurDirectionY;
    renderer.setRenderTarget(B.renderTargetsVertical[i]); B.fsQuad.render(renderer);
    src = B.renderTargetsVertical[i];
  }
  const cm = B.compositeMaterial; B.fsQuad.material = cm;
  cm.uniforms.bloomStrength.value = B.strength * R3Q.bloomGain; cm.uniforms.bloomRadius.value = B.radius; cm.uniforms.bloomTintColors.value = B.bloomTintColors;
  renderer.setRenderTarget(B.renderTargetsHorizontal[0]); B.fsQuad.render(renderer);
  return B.renderTargetsHorizontal[0].texture;
}

// ---------- the kit (K) handed to set3d ----------
const K3 = (() => {
  const T3 = window.THREE;
  let parent = null;
  const V = (x, y, z) => new T3.Vector3(x, -y, z || 0);
  function put(m, o = {}) {
    m.castShadow = o.cast ?? true; m.receiveShadow = o.recv ?? true;
    if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    if (o.dynamic || o.when) m.userData.dynamic = true;
    (o.parent || parent).add(m);
    if (o.when) R3.conds.push([m, o.when]);
    return m;
  }
  function mat(o, defCol) {
    if (o.mat) return o.mat;
    if (o.basic) return M3.basic(o.col || defCol, { opacity: o.opacity, add: o.add });
    return M3.std(o.col || defCol || '#cccccc', { rough: o.rough, metal: o.metal, glow: o.glow, emissive: o.emissive, opacity: o.opacity, tex: o.tex, side: o.side, flat: o.flat });
  }
  const K = {
    T: T3, M3, V,
    get D() { return R3.D; },
    // how much an object at depth z shrinks on screen (1 at the play plane)
    depthScale: (z) => R3.D / (R3.D - z),
    // world x at depth z that appears at screen x `sx` when the camera centre is at world x `cx`
    group(o = {}) { const g = new T3.Group(); g.position.copy(V(o.x || 0, o.y || 0, o.z || 0)); if (o.s) g.scale.setScalar(o.s); if (o.ry) g.rotation.y = o.ry; if (o.rz) g.rotation.z = o.rz; if (o.dynamic || o.when) g.userData.dynamic = true; (o.parent || parent).add(g); if (o.when) R3.conds.push([g, o.when]); return g; },
    into(g, fn) { const was = parent; parent = g; try { fn(); } finally { parent = was; } return g; },
    add(obj, o = {}) { if (o.dynamic || o.when) obj.userData.dynamic = true; (o.parent || parent).add(obj); if (o.when) R3.conds.push([obj, o.when]); return obj; },
    // x = centre, y = bottom (game coords, y down), z = centre depth
    box(o) {
      const w = o.w || 40, h = o.h || 40, d = o.d ?? w;
      let g;
      if (o.r) { g = new T3.RoundedBoxGeometry(w, h, d, o.seg || 2, Math.min(o.r, w / 2 - 0.01, h / 2 - 0.01, d / 2 - 0.01)); }
      else g = new T3.BoxGeometry(w, h, d);
      if (o.tex) M3.boxUV(g, w, h, d, o.tile || 128);
      const m = new T3.Mesh(g, mat(o)); m.position.copy(V(o.x || 0, (o.y || 0) - h / 2, o.z || 0));
      return put(m, o);
    },
    cyl(o) {
      const h = o.h || 40, g = new T3.CylinderGeometry(o.rt ?? o.r ?? 10, o.rb ?? o.r ?? 10, h, o.seg || 18, 1, !!o.open);
      if (o.tex) { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (o.r || 10) * 6 / (o.tile || 128), uv.getY(i) * h / (o.tile || 128)); }
      const m = new T3.Mesh(g, mat(o)); m.position.copy(V(o.x || 0, (o.y || 0) - h / 2, o.z || 0));
      return put(m, o);
    },
    cone(o) { return K.cyl({ ...o, rt: 0, rb: o.r }); },
    // x, y = centre (game coords)
    sphere(o) {
      const g = M3.geo('sph' + (o.seg || 20) + (o.ico ? 'i' + o.ico : ''), () => o.ico != null ? new T3.IcosahedronGeometry(1, o.ico) : new T3.SphereGeometry(1, o.seg || 20, Math.max(8, (o.seg || 20) * 0.7 | 0)));
      const m = new T3.Mesh(g, mat(o)); m.position.copy(V(o.x || 0, o.y || 0, o.z || 0));
      const r = o.r || 10; m.scale.set(r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1));
      return put(m, o);
    },
    torus(o) { const m = new T3.Mesh(new T3.TorusGeometry(o.r || 20, o.t || 4, 10, o.seg || 28, o.arc || Math.PI * 2), mat(o)); m.position.copy(V(o.x || 0, o.y || 0, o.z || 0)); return put(m, o); },
    // flat 2D shape (game coords, y down) extruded `d` deep, centred on z
    extrude(o) {
      const s = new T3.Shape(); o.pts.forEach(([x, y], i) => (i ? s.lineTo(x, -y) : s.moveTo(x, -y)));
      const g = new T3.ExtrudeGeometry(s, { depth: o.d || 20, bevelEnabled: !!o.bevel, bevelSize: o.bevel || 0, bevelThickness: o.bevel || 0, bevelSegments: 2, curveSegments: 8 });
      g.translate(0, 0, -(o.d || 20) / 2);
      if (o.tex) { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / (o.tile || 128), uv.getY(i) / (o.tile || 128)); }
      const m = new T3.Mesh(g, mat(o)); m.position.z = o.z || 0;
      return put(m, o);
    },
    lathe(o) { const g = new T3.LatheGeometry(o.pts.map(([r, y]) => new T3.Vector2(r, -y)), o.seg || 24); const m = new T3.Mesh(g, mat(o)); m.position.copy(V(o.x || 0, o.y || 0, o.z || 0)); return put(m, o); },
    // a picture: plane with a canvas texture drawn by draw(c, w, h). x,y = centre
    picture(o) {
      const px = o.res || 2, t = M3.canvasTex(o.key, Math.round(o.w * px), Math.round(o.h * px), (c, w, h) => { c.scale(px, px); o.draw(c, o.w, o.h); });
      const m = new T3.Mesh(new T3.PlaneGeometry(o.w, o.h), o.basic ? new T3.MeshBasicMaterial({ map: t, transparent: true, fog: o.fog ?? true }) : new T3.MeshStandardMaterial({ map: t, transparent: !!o.alpha, roughness: o.rough ?? 0.85, alphaTest: o.alpha ? 0.05 : 0, emissive: o.glow ? new T3.Color('#ffffff') : new T3.Color(0), emissiveMap: o.glow ? t : null, emissiveIntensity: o.glow || 0 }));
      m.position.copy(V(o.x || 0, o.y || 0, o.z || 0));
      return put(m, { cast: false, ...o });
    },
    // sign board with text
    sign(o) {
      const w = o.w || 160, h = o.h || 50, g = K.group({ x: o.x, y: o.y, z: o.z || 0 });
      if (o.post !== false && o.postH) { K.box({ parent: g, x: -w * 0.35, y: 0, w: 8, h: o.postH, d: 8, col: o.postCol || '#6a4a30', tex: 'planks' }); K.box({ parent: g, x: w * 0.35, y: 0, w: 8, h: o.postH, d: 8, col: o.postCol || '#6a4a30', tex: 'planks' }); }
      const by = -(o.postH || 0);
      K.box({ parent: g, x: 0, y: by, w, h, d: o.d || 8, col: o.col || '#e9d6a8', tex: o.tex || 'planks', r: 3, tile: 90 });
      K.picture({ parent: g, x: 0, y: by - h / 2, z: (o.d || 8) / 2 + 0.6, w: w - 10, h: h - 8, key: 'sign|' + o.text + '|' + w + '|' + h + (o.ink || ''), alpha: true, draw(c, ww, hh) {
        let fz = o.size || hh * 0.62; c.font = `800 ${fz}px Sniglet, Nunito, sans-serif`; const tw = c.measureText(o.text).width; if (tw > ww * 0.9) { fz *= ww * 0.9 / tw; c.font = `800 ${fz}px Sniglet, Nunito, sans-serif`; } c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillStyle = o.ink || '#3a2414'; c.fillText(o.text, ww / 2, hh / 2 + 1);
      } });
      return g;
    },
    // gable roof prism. x = centre, y = eave (bottom of roof), w across, h tall, d deep
    roof(o) {
      const w = o.w, h = o.h, oh = o.over ?? 14, g = K.extrude({ parent: o.parent, pts: [[-w / 2 - oh, 0], [w / 2 + oh, 0], [0, -h]], d: (o.d || 120) + oh * 2, col: o.col || '#b0503a', tex: o.tex || 'shingle', tile: o.tile || 70, z: o.z, cast: o.cast, when: o.when });
      g.position.x = o.x; g.position.y = -o.y; return g;
    },
    // window with frame, glass (lit or not), mullions and sill, on a facade facing +z at depth z
    window(o) {
      const w = o.w || 40, h = o.h || 54, g = K.group({ x: o.x, y: o.y, z: o.z || 0, parent: o.parent });
      K.box({ parent: g, x: 0, y: 0, w: w + 10, h: h + 10, d: 6, col: o.frame || '#f4ead8', r: 2 });
      K.box({ parent: g, x: 0, y: -5, w, h, d: 7, col: o.lit ? (o.glass || '#ffd27a') : (o.glass || '#5a7aa0'), rough: 0.2, metal: 0.1, glow: o.lit ? (o.glow || 1.6) : 0, cast: false });
      if (o.mullion !== false) { K.box({ parent: g, x: 0, y: -5, w: 4, h, d: 9, col: o.frame || '#f4ead8', cast: false }); K.box({ parent: g, x: 0, y: -5 - h / 2 + 2, w, h: 4, d: 9, col: o.frame || '#f4ead8', cast: false }); }
      K.box({ parent: g, x: 0, y: 2, w: w + 18, h: 6, d: 16, col: o.frame || '#f4ead8' });
      if (o.shutters) for (const k of [-1, 1]) K.box({ parent: g, x: k * (w / 2 + 14), y: -3, w: 16, h: h + 4, d: 4, col: o.shutters, tex: 'planks', tile: 60 });
      if (o.box) { K.box({ parent: g, x: 0, y: 14, w: w + 10, h: 12, d: 18, col: '#8a5a3a', tex: 'planks' }); for (let i = 0; i < 4; i++) K.sphere({ parent: g, x: -w / 2 + 2 + i * (w - 4) / 3, y: 4, z: 6, r: 8, col: ['#e8524a', '#ffd25a', '#f08ad8', '#ff9a4a'][i % 4], ico: 1 }); }
      return g;
    },
    // a building: body box + roof + windows + door. x = centre, y = ground, z = centre
    house(o) {
      const w = o.w || 260, h = o.h || 200, d = o.d || 160, g = K.group({ x: o.x, y: o.y, z: o.z || 0, parent: o.parent, when: o.when });
      K.box({ parent: g, x: 0, y: 0, w, h, d, col: o.col || '#f0d9b8', tex: o.tex || 'plain', tile: o.tile || 120 });
      K.box({ parent: g, x: 0, y: 0, w: w + 6, h: 16, d: d + 6, col: o.base || '#8f8577', tex: 'stone', tile: 60 });
      if (o.trim !== false) K.box({ parent: g, x: 0, y: -h + 6, w: w + 10, h: 10, d: d + 10, col: o.trim || '#f8f0e0' });
      const roofH = o.roofH ?? Math.min(130, w * 0.4);
      if (o.roof === 'flat') K.box({ parent: g, x: 0, y: -h, w: w + 16, h: 14, d: d + 16, col: o.roofCol || '#8a6a5a' });
      else if (o.roof !== 'none') K.roof({ parent: g, x: 0, y: -h, w, h: roofH, d, col: o.roofCol || '#b0503a' });
      if (o.chimney) K.box({ parent: g, x: o.chimney * w * 0.3, y: -h - roofH * 0.35, w: 30, h: roofH * 0.7, d: 30, col: '#a8584a', tex: 'brick', tile: 60 });
      for (const wd of o.windows || []) K.window({ parent: g, x: wd[0], y: -wd[1], z: d / 2 + 2, w: wd[2] || 40, h: wd[3] || 54, lit: wd[4] ?? o.lit, frame: o.frame, shutters: o.shutters, box: o.flowerBox });
      if (o.door) { const dw = o.door.w || 56, dh = o.door.h || 92; K.box({ parent: g, x: o.door.x || 0, y: 0, w: dw + 12, h: dh + 8, d: 8, z: d / 2 + 1, col: o.frame || '#f4ead8' }); K.box({ parent: g, x: o.door.x || 0, y: 0, w: dw, h: dh, d: 10, z: d / 2 + 1, col: o.door.col || '#7a4a2a', tex: 'planks', tile: 50, r: 2 }); K.sphere({ parent: g, x: (o.door.x || 0) + dw * 0.3, y: -dh * 0.48, z: d / 2 + 8, r: 4, col: '#e0b04e', metal: 0.8, rough: 0.3 }); }
      return g;
    },
    tree(o) {
      const s = o.s || 1, g = K.group({ x: o.x, y: o.y, z: o.z || 0, s, parent: o.parent, when: o.when }), kind = o.kind || 'round';
      const lc = o.col || '#5aa84a', tc = o.trunk || '#7a5236';
      const shades = [M3.col(lc).clone().multiplyScalar(0.78).getStyle(), lc, M3.col(lc).clone().lerp(new T3.Color('#fff8c0'), 0.22).getStyle()];
      if (kind === 'pine') {
        K.cyl({ parent: g, x: 0, y: 0, r: 9, rt: 6, h: 60, col: tc, tex: 'bark' });
        for (let i = 0; i < 4; i++) K.cyl({ parent: g, x: 0, y: -40 - i * 42, rt: 0, rb: 58 - i * 11, h: 80 - i * 8, seg: 9, col: shades[i % 2 ? 1 : 0], flat: true });
        if (o.snow) for (let i = 0; i < 3; i++) K.cyl({ parent: g, x: 0, y: -90 - i * 42, rt: 0, rb: 30 - i * 6, h: 34, seg: 9, col: '#f6faff', flat: true });
      } else if (kind === 'palm') {
        let px = 0, py = 0; const lean = o.lean ?? 0.18;
        for (let i = 0; i < 7; i++) { const nx = px + Math.sin(lean * i) * 14, ny = py - 30; const m = K.cyl({ parent: g, x: (px + nx) / 2, y: py, r: 9 - i * 0.5, h: 32, col: tc, tex: 'bark' }); m.rotation.z = -lean * i * 0.5; px = nx; py = ny; }
        for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = K.sphere({ parent: g, x: px + Math.cos(a) * 40, y: py + 10, z: Math.sin(a) * 40, r: 50, sx: 1, sy: 0.12, sz: 0.32, col: shades[i % 3] }); f.rotation.y = -a; f.rotation.z = -0.4; }
        for (let i = 0; i < 3; i++) K.sphere({ parent: g, x: px + (i - 1) * 9, y: py + 12, z: 6, r: 8, col: '#7a5a2a' });
      } else if (kind === 'mushroom') {
        K.cyl({ parent: g, x: 0, y: 0, rt: 12, rb: 18, h: 120, col: o.trunk || '#efe6d0' });
        K.sphere({ parent: g, x: 0, y: -120, r: 70, sy: 0.55, col: lc, glow: o.glow || 0 });
        for (let i = 0; i < 6; i++) { const a = i * 1.1; K.sphere({ parent: g, x: Math.cos(a) * 42, y: -135 - Math.sin(i) * 6, z: Math.sin(a) * 42, r: 9, sy: 0.5, col: '#fff6e8' }); }
      } else {
        const th = o.trunkH || 90, wind = { g, y0: th * 0.6, h: 170, a: 2.8 };   // the crown sways (see M3.bake), more towards the top
        K.cyl({ parent: g, x: 0, y: 0, rt: 9, rb: 15, h: th, col: tc, tex: 'bark' });
        const n = o.blobs || 6;
        for (let i = 0; i < n; i++) {
          const a = M3.hsh(i + (o.seed || o.x || 0)) * 6.28, rr = 22 + M3.hsh(i * 3 + 1) * 30;
          K.sphere({ parent: g, x: Math.cos(a) * rr, y: -th - 30 - M3.hsh(i * 7) * 50, z: Math.sin(a) * rr * 0.8, r: 42 + M3.hsh(i * 5) * 22, col: shades[i % 3], ico: 2, flat: !!o.flat, tex: 'leaves' }).userData.wind = wind;
        }
        K.sphere({ parent: g, x: 0, y: -th - 75, r: 54, col: shades[2], ico: 2, tex: 'leaves', flat: !!o.flat }).userData.wind = wind;
      }
      return g;
    },
    bush(o) { const g = K.group({ x: o.x, y: o.y, z: o.z || 0, s: o.s || 1, parent: o.parent }); const c = o.col || '#4f9a48', wind = { g, y0: 4, h: 40, a: 1.1 }; for (let i = 0; i < 4; i++) K.sphere({ parent: g, x: (i - 1.5) * 18, y: -14 - (i % 2) * 8, z: (i % 2) * 8, r: 22 - (i % 2) * 4, col: i % 2 ? c : M3.col(c).clone().multiplyScalar(0.82).getStyle(), ico: 2, tex: 'leaves' }).userData.wind = wind; if (o.flowers) for (let i = 0; i < 5; i++) K.sphere({ parent: g, x: -30 + i * 15, y: -24 - (i % 2) * 10, z: 16, r: 4, col: o.flowers }); return g; },
    rock(o) { const s = o.s || 1, m = K.sphere({ parent: o.parent, x: o.x, y: (o.y || 0) - 14 * s, z: o.z || 0, r: 28 * s, sx: o.sx || 1.3, sy: o.sy || 0.8, sz: 1, ico: 0, flat: true, col: o.col || '#8f8a98', rough: 0.95, when: o.when }); m.rotation.set(M3.hsh(o.x) * 3, M3.hsh(o.x + 1) * 3, 0); return m; },
    barrel(o) { const g = K.group({ x: o.x, y: o.y, z: o.z || 0, s: o.s || 1, parent: o.parent }); K.lathe({ parent: g, pts: [[0, 0], [22, 0], [26, -22], [26, -30], [22, -52], [0, -52]], col: o.col || '#a86a3e', tex: 'planks', seg: 16 }); for (const y of [-6, -46]) K.torus({ parent: g, x: 0, y, r: 23.5, t: 2, col: '#4a4a52', metal: 0.6, rough: 0.4, rx: Math.PI / 2 }); return g; },
    crate(o) { return K.box({ x: o.x, y: o.y, z: o.z || 0, w: o.w || 50, h: o.h || o.w || 50, d: o.d || o.w || 50, col: o.col || '#b9824e', tex: 'planks', tile: 50, r: 3, parent: o.parent }); },
    fence(o) { const g = K.group({ x: 0, y: o.y, z: o.z || 0, parent: o.parent }); const c = o.col || '#e8dcc4'; for (let x = o.x1; x <= o.x2; x += o.gap || 34) K.box({ parent: g, x, y: 0, w: 10, h: o.h || 50, d: 8, col: c, r: 2 }); for (const yy of [-14, -36]) K.box({ parent: g, x: (o.x1 + o.x2) / 2, y: yy * (o.h || 50) / 50, w: o.x2 - o.x1 + 10, h: 7, d: 5, z: 5, col: c }); return g; },
    lamp(o) {
      const h = o.h || 150, g = K.group({ x: o.x, y: o.y, z: o.z || 0, parent: o.parent, when: o.when });
      K.cyl({ parent: g, x: 0, y: 0, r: 9, rt: 7, h: 14, col: o.col || '#3a3a4a', metal: 0.5, rough: 0.4 });
      K.cyl({ parent: g, x: 0, y: -10, r: 3.5, h: h - 10, col: o.col || '#3a3a4a', metal: 0.5, rough: 0.4 });
      K.box({ parent: g, x: 0, y: -h + 4, w: 22, h: 26, d: 22, col: o.glass || '#ffe39a', glow: o.lit === false ? 0 : 2.4, cast: false });
      K.cone({ parent: g, x: 0, y: -h - 22, r: 18, h: 14, col: o.col || '#3a3a4a', metal: 0.5, seg: 4, ry: Math.PI / 4 });
      if (o.light !== false && o.lit !== false) K.light({ x: o.x, y: o.y - h + 14, z: (o.z || 0) + 30, col: o.lightCol || '#ffd08a', int: o.int || 1.4, dist: o.dist || 340 });
      return g;
    },
    // point light (decay 0: smooth falloff to `dist`)
    light(o) { const l = new T3.PointLight(o.col || '#ffd08a', o.int ?? 1.4, o.dist || 340, 0); l.position.copy(V(o.x, o.y, o.z ?? 40)); (o.parent || parent).add(l); if (o.flicker) R3.anims.push((t) => { l.intensity = (o.int ?? 1.4) * (0.85 + Math.sin(t * 13 + o.x) * 0.08 + Math.sin(t * 7.3) * 0.07); }); if (o.when) R3.conds.push([l, o.when]); return l; },
    glow(o) { const s = new T3.Sprite(new T3.SpriteMaterial({ map: o.map || glowTex(), color: new T3.Color(o.col || '#ffe6a0'), blending: T3.AdditiveBlending, transparent: true, opacity: o.opacity ?? 0.6, depthWrite: false, fog: false })); s.position.copy(V(o.x, o.y, o.z || 0)); s.scale.setScalar(o.r ? o.r * 2 : 120); (o.parent || parent).add(s); if (o.pulse) R3.anims.push((t) => { s.material.opacity = (o.opacity ?? 0.6) * (0.8 + 0.2 * Math.sin(t * o.pulse + o.x)); }); if (o.when) R3.conds.push([s, o.when]); return s; },
    // sky gradient (screen-space background). stops top→bottom
    sky(stops) { R3.scene.background = gradTex(stops); r3WaterSky(R3.wenv, stops); },
    // the sun (or a moon): a disc with a soft limb, bright enough to glow, inside two halos. Water glitters under it.
    sun(o) {
      const z = o.z ?? -9000, k = (R3.D - z) / R3.D, r = o.r || 60;
      const m = new T3.Mesh(new T3.CircleGeometry(r * 1.08, 48), new T3.MeshBasicMaterial({ color: new T3.Color(o.col || '#fff4d0').multiplyScalar(1.3), map: sunTex(), transparent: true, depthWrite: false, fog: false }));
      m.position.copy(V(o.x * k, o.y * k, z)); m.scale.setScalar(k); m.renderOrder = 2; parent.add(m);
      K.glow({ x: o.x * k, y: o.y * k, z: z + 10, r: r * k * 3.2, col: o.halo || '#ffe2a0', opacity: 0.3, map: haloTex() });
      K.glow({ x: o.x * k, y: o.y * k, z: z + 5, r: r * k * 8, col: o.halo || '#ffe2a0', opacity: 0.13, map: haloTex() });
      R3.sunVis = m.position;
      return m;
    },
    cloud(o) {
      const s = o.s || 1, g = K.group({ x: o.x, y: o.y, z: o.z ?? -2500, s, dynamic: true });
      const c = o.col || '#ffffff', sh = o.shade || '#dfe6f4';
      for (let i = 0; i < 7; i++) K.sphere({ parent: g, x: (i - 3) * 34 + M3.hsh(i + o.x) * 10, y: -Math.sin(i / 6 * Math.PI) * 34 - M3.hsh(i * 3 + o.x) * 16, z: M3.hsh(i * 9) * 20, r: 34 + Math.sin(i / 6 * Math.PI) * 22, col: i % 3 ? c : sh, ico: 2, rough: 1, cast: false, recv: false });
      M3.bake(g);
      if (o.drift !== 0) { const x0 = g.position.x, sp = o.drift || 8, span = o.span || 4000; R3.anims.push((t) => { g.position.x = x0 + ((t * sp) % span); }); }
      return g;
    },
    // a ridge of rolling hills (silhouette) between x1..x2 at depth z, base at game y
    hills(o) {
      const pts = [], x1 = o.x1 ?? -2000, x2 = o.x2 ?? 6000, n = 40, amp = o.amp || 120, seed = o.seed || 1;
      pts.push([x1, (o.y || 460) + 400]);
      for (let i = 0; i <= n; i++) { const x = x1 + (x2 - x1) * i / n, u = i / n * (o.freq || 6); pts.push([x, (o.y || 460) - (o.h || 120) - amp * (0.5 * Math.sin(u * 2.1 + seed) + 0.3 * Math.sin(u * 4.7 + seed * 2) + 0.2 * Math.sin(u * 9.3 + seed * 3))]); }
      pts.push([x2, (o.y || 460) + 400]);
      return K.extrude({ pts, d: o.d || 200, z: o.z ?? -2000, col: o.col || '#7ab86a', rough: 1, cast: false, tex: o.tex, tile: o.tile || 300 });
    },
    mountains(o) {
      const g = K.group({ x: 0, y: o.y ?? 460, z: o.z ?? -4000 }); const n = o.n || 7, x1 = o.x1 ?? -1500, x2 = o.x2 ?? 5000;
      for (let i = 0; i < n; i++) { const x = x1 + (x2 - x1) * (i + M3.hsh(i + (o.seed || 0)) * 0.6) / n, h = (o.hMin || 600) + M3.hsh(i * 7 + (o.seed || 0)) * ((o.hMax || 1200) - (o.hMin || 600)), r = h * 0.75; K.cyl({ parent: g, x, y: 0, rt: 0, rb: r, h, seg: 6, col: o.col || '#8a9ab8', flat: true, rough: 1, cast: false, ry: M3.hsh(i) * 2 }); if (o.snow !== false) K.cyl({ parent: g, x, y: -h * 0.68, rt: 0, rb: r * 0.33, h: h * 0.33 + 2, seg: 6, col: '#f4f8ff', flat: true, cast: false, ry: M3.hsh(i) * 2 }); }
      return g;
    },
    // animated water: surface at game y between x1..x2, z1..z2. At full quality it also has fine moving ripples,
    // mirrors the sky more the flatter you look across it, and glitters under the sun (see r3WaterShader).
    // o.shores: [[x, z, radius], ...] in world units lightens the water round islands (the map uses it).
    water(o) {
      const w = o.x2 - o.x1, d = (o.z2 ?? 300) - (o.z1 ?? -1500), seg = Math.min(160, Math.max(8, w / 40 | 0));
      const g = new T3.PlaneGeometry(w, d, seg, Math.min(80, Math.max(4, d / 50 | 0))); g.rotateX(-Math.PI / 2);
      const m = new T3.MeshStandardMaterial({ color: new T3.Color(o.col || '#3a9ad0'), roughness: 0.12, metalness: 0.15, transparent: true, opacity: o.opacity ?? 0.9 });
      const E = o.env || R3.wenv, sh0 = o.shores || [];
      const U = { tRip: { value: ripTex() }, uTime: R3.time, uFine: R3.fine, uAmp: { value: o.amp ?? 5 }, uRip: { value: o.rip ?? 1 }, uSkyTop: E.uSkyTop, uSkyHor: E.uSkyHor, uSunDir: E.uSunDir, uSunCol: E.uSunCol,
        uShore: { value: Array.from({ length: 12 }, (_, i) => new T3.Vector3(...(sh0[i] || [0, 0, 1]))) }, uShoreN: { value: Math.min(12, sh0.length) }, uShallow: { value: new T3.Color(o.shallow || '#62e0d0') } };
      m.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, U); r3WaterShader(sh); };
      m.customProgramCacheKey = () => 'r3water';
      const mesh = new T3.Mesh(g, m); mesh.position.set(o.x1 + w / 2, -o.y, (o.z1 ?? -1500) + d / 2); mesh.receiveShadow = true; mesh.userData.dynamic = true;
      parent.add(mesh);
      if (o.deep !== false) { const deep = new T3.Mesh(new T3.BoxGeometry(w, 900, d), M3.std(o.deep || M3.col(o.col || '#3a9ad0').clone().multiplyScalar(0.45).getStyle(), { rough: 1 })); deep.position.set(o.x1 + w / 2, -o.y - 470, (o.z1 ?? -1500) + d / 2); parent.add(deep); }
      return mesh;
    },
    // floating motes: kind 'float' (dust/fireflies), 'fall' (snow/petals), 'rise' (bubbles/sparks)
    motes(o) {
      const n = o.n || 60, pos = new Float32Array(n * 3), seed = new Float32Array(n);
      for (let i = 0; i < n; i++) { pos[i * 3] = o.x1 + M3.hsh(i * 1.3) * (o.x2 - o.x1); pos[i * 3 + 1] = -(o.y1 + M3.hsh(i * 2.7) * (o.y2 - o.y1)); pos[i * 3 + 2] = (o.z1 ?? -200) + M3.hsh(i * 4.1) * ((o.z2 ?? 200) - (o.z1 ?? -200)); seed[i] = M3.hsh(i * 9.9); }
      const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.BufferAttribute(pos, 3)); g.setAttribute('seed', new T3.BufferAttribute(seed, 1));
      const kind = o.kind || 'float', H3 = (o.y2 - o.y1).toFixed(1);
      const m = new T3.ShaderMaterial({ transparent: true, depthWrite: false, blending: o.add === false ? T3.NormalBlending : T3.AdditiveBlending,
        uniforms: { uTime: R3.time, uCol: { value: new T3.Color(o.col || '#fff6c0') }, uSize: { value: o.size || 8 }, uScale: { value: 1 } },
        vertexShader: `uniform float uTime, uSize; attribute float seed; varying float vA;
          void main(){ vec3 p = position; float t = uTime * (0.4 + seed * 0.6);
            ${kind === 'fall' ? `p.y = position.y - mod(t * 60.0 + seed * ${H3}, ${H3}); p.x += sin(t * 1.3 + seed * 30.0) * 30.0;` : kind === 'rise' ? `p.y = position.y + mod(t * 50.0 + seed * ${H3}, ${H3}); p.x += sin(t * 2.0 + seed * 20.0) * 10.0;` : `p.x += sin(t * 0.9 + seed * 40.0) * 40.0; p.y += sin(t * 1.3 + seed * 17.0) * 26.0;`}
            vA = ${kind === 'float' ? '0.55 + 0.45 * sin(uTime * 2.5 + seed * 50.0)' : '1.0'};
            vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_PointSize = uSize * (0.6 + seed * 0.8) * (${(R3.D).toFixed(1)} / -mv.z) * ${'(projectionMatrix[1][1] > 0.0 ? 1.0 : 1.0)'}; gl_Position = projectionMatrix * mv; }`,
        fragmentShader: `uniform vec3 uCol; varying float vA; void main(){ vec2 d = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.0, length(d)); gl_FragColor = vec4(uCol, a * vA * ${(o.opacity ?? 0.9).toFixed(2)}); }` });
      m.uniforms.uSize = { get value() { return (o.size || 8) * (R3.h / H); } };
      const pts = new T3.Points(g, m); pts.frustumCulled = false; pts.userData.dynamic = true; parent.add(pts); if (o.when) R3.conds.push([pts, o.when]); return pts;
    },
    // grass tufts (instanced blades that sway) along x1..x2 on game y, between z1..z2
    grass(o) {
      const n = o.n || Math.round((o.x2 - o.x1) / 6), geo = M3.geo('blade', () => { const g = new T3.ConeGeometry(2.6, 1, 3, 1); g.translate(0, 0.5, 0); return g; });
      const mesh = new T3.InstancedMesh(geo, windMat(o.col || '#6fbf5a'), n); const m4 = new T3.Matrix4(), q = new T3.Quaternion(), e = new T3.Euler();
      for (let i = 0; i < n; i++) { const x = o.x1 + M3.hsh(i * 1.7 + o.x1) * (o.x2 - o.x1), z = (o.z1 ?? -40) + M3.hsh(i * 3.3 + o.x1) * ((o.z2 ?? 80) - (o.z1 ?? -40)), h = (o.h || 22) * (0.5 + M3.hsh(i * 5.1) * 0.8); e.set((M3.hsh(i) - 0.5) * 0.5, M3.hsh(i * 2) * 3, (M3.hsh(i * 4) - 0.5) * 0.6); q.setFromEuler(e); m4.compose(V(x, o.y, z), q, new T3.Vector3(1, h, 1)); mesh.setMatrixAt(i, m4); }
      mesh.castShadow = false; mesh.receiveShadow = true; mesh.userData.dynamic = true; parent.add(mesh); return mesh;
    },
    // fluttering string of pennants between two points (game coords)
    bunting(o) {
      const g = K.group({ x: 0, y: 0, z: o.z || 0, dynamic: true }), n = o.n || 12, cols = o.cols || ['#e8524a', '#ffd25a', '#4fb0e8', '#6cc26a', '#f08ad8'];
      const pts = []; for (let i = 0; i <= 20; i++) { const u = i / 20; pts.push(V(lerp(o.x1, o.x2, u), lerp(o.y1, o.y2, u) + Math.sin(u * Math.PI) * (o.sag ?? 40), 0)); }
      const curve = new T3.CatmullRomCurve3(pts); const tube = new T3.Mesh(new T3.TubeGeometry(curve, 40, 1.2, 5), M3.std('#5a4a3a')); g.add(tube);
      // One cloth mesh per string. Bend each pennant more towards its free end.
      const geo = new T3.PlaneGeometry(20,26,2,6);
      const pos = geo.attributes.position;
      for (let i=0; i<pos.count; i++) {
        const v = geo.attributes.uv.getY(i);
        pos.setXYZ(i,pos.getX(i)*v,26*(v-1),Math.sin(v*Math.PI)*2);
        geo.attributes.uv.setXY(i,pos.getX(i)/30,pos.getY(i)/30);
      }
      geo.computeVertexNormals();
      const flags = new T3.InstancedMesh(geo,M3.std('#ffffff',{side:T3.DoubleSide,tex:'fabric'}),n);
      const poses = Array.from({length:n},(_,i) => {
        const f = new T3.Object3D(); f.position.copy(curve.getPoint((i+.5)/n));
        flags.setColorAt(i,new T3.Color(cols[i%cols.length])); return f;
      });
      flags.castShadow = true; g.add(flags);
      R3.anims.push(t => {
        for (let i=0; i<n; i++) {
          const f = poses[i], phase = t*3-i*.67;
          f.rotation.x = .26+.37*Math.sin(phase)+.13*Math.sin(phase*2.3);
          f.rotation.z = .12*Math.sin(phase*.7);
          f.updateMatrix(); flags.setMatrixAt(i,f.matrix);
        }
        flags.instanceMatrix.needsUpdate = true;
      });
      return g;
    },
    // waving flag on a pole. x,y = pole foot
    flag(o) {
      const h = o.h || 160, g = K.group({ x: o.x, y: o.y, z: o.z || 0 });
      K.cyl({ parent: g, x: 0, y: 0, r: 3, h, col: '#d8d8e0', metal: 0.6, rough: 0.3 }); K.sphere({ parent: g, x: 0, y: -h - 4, r: 6, col: '#e0b04e', metal: 0.8, rough: 0.3 });
      const geo = new T3.PlaneGeometry(o.w || 70, o.fh || 44, 12, 4); geo.translate((o.w || 70) / 2, 0, 0);
      const base = geo.attributes.position.array.slice();
      const fm = new T3.Mesh(geo, o.map ? new T3.MeshStandardMaterial({ map: o.map, side: T3.DoubleSide, roughness: 0.9 }) : M3.std(o.col || '#e8524a', { side: T3.DoubleSide, tex: 'fabric' })); fm.userData.dynamic = true; fm.position.set(3, h - (o.fh || 44) / 2 - 4, 0); fm.castShadow = true; g.add(fm);
      const nr = geo.attributes.normal;
      R3.anims.push((t) => {
        const p = geo.attributes.position;
        for (let i = 0; i < p.count; i++) {
          const x = base[i * 3], a = x * 0.08 - t * 5 + o.x, b = x * 0.19 - t * 8.3 + o.x * 1.7, s1 = Math.sin(a), s2 = Math.sin(b);
          p.setZ(i, (s1 * 0.12 + s2 * 0.035) * x); p.setY(i, base[i * 3 + 1] - x * 0.05 + s1 * x * 0.015);
          const dz = (Math.cos(a) * 0.0096 + Math.cos(b) * 0.00665) * x + s1 * 0.12 + s2 * 0.035, l = 1 / Math.hypot(dz, 1);   // slope of the cloth along its length -> its normal
          nr.setXYZ(i, -dz * l, 0, l);
        }
        p.needsUpdate = true; nr.needsUpdate = true;
      });
      return g;
    },
    rope(o) { const curve = new T3.CatmullRomCurve3(o.pts.map(([x, y, z]) => V(x, y, z || 0))); return put(new T3.Mesh(new T3.TubeGeometry(curve, o.seg || 24, o.r || 2.5, 6), M3.std(o.col || '#c9a46a', { rough: 1 })), o); },
    // boat hull floating at waterline y
    boat(o) {
      const w = o.w || 200, g = K.group({ x: o.x, y: o.y, z: o.z || 0, s: o.s || 1, dynamic: o.bob !== false, ry: o.ry });
      const hull = new T3.Shape(); hull.moveTo(-w / 2, 0); hull.quadraticCurveTo(-w / 2 + 10, -38, -w / 2 + 30, -40); hull.lineTo(w / 2 - 40, -40); hull.quadraticCurveTo(w / 2, -40, w / 2 + 14, 4); hull.closePath();
      const hg = new T3.ExtrudeGeometry(hull, { depth: o.d || 70, bevelEnabled: true, bevelSize: 8, bevelThickness: 10, bevelSegments: 3 }); hg.translate(0, 0, -(o.d || 70) / 2);
      const hm = new T3.Mesh(hg, M3.std(o.col || '#e8524a', { rough: 0.6 })); hm.position.y = 14; hm.castShadow = hm.receiveShadow = true; g.add(hm);
      K.box({ parent: g, x: 0, y: -18, w: w * 0.86, h: 8, d: (o.d || 70) + 10, col: o.trim || '#f4ead8' });
      if (o.mast !== false) { K.cyl({ parent: g, x: -w * 0.05, y: -20, r: 4, h: o.mastH || 170, col: '#8a6a4a', tex: 'bark' }); if (o.sail !== false) { const s = K.extrude({ parent: g, pts: [[0, 0], [0, -(o.mastH || 170) * 0.8], [w * 0.36, 0]], d: 2, col: o.sail || '#fff8ea', rough: 1 }); s.position.set(-w * 0.05 + 4, 30, 0); } }
      if (o.cabin) K.box({ parent: g, x: w * 0.22, y: -20, w: w * 0.3, h: 46, d: (o.d || 70) * 0.8, col: o.cabin, r: 4 });
      if (o.bob !== false) { const y0 = g.position.y, ph = M3.hsh(o.x) * 6; R3.anims.push((t) => { g.position.y = y0 + Math.sin(t * 1.4 + ph) * 3; g.rotation.z = Math.sin(t * 1.1 + ph) * 0.03; }); }
      return g;
    },
    // per-frame callback(t, dt)
    anim(fn) { R3.anims.push(fn); },
    // show obj only while cond() is true
    when(obj, cond) { obj.userData.dynamic = true; R3.conds.push([obj, cond]); return obj; },
  };
  return K;
})();
const _gradCache = new Map();
// Sky gradient, top to bottom. Kept as half-float colour (256 steps, blended by the GPU) so it has no bands of its own;
// the final pass then dithers it down to the screen's 8 bits. Falls back to a plain canvas gradient.
function gradTex(stops) {
  const key = stops.join(','); if (_gradCache.has(key)) return _gradCache.get(key);
  const T3 = THREE; let t = null;
  try {
    const n = 256, data = new Uint16Array(n * 4), cols = stops.map((c) => new T3.Color(c).convertLinearToSRGB()), c = new T3.Color(), last = cols.length - 1;
    for (let i = 0; i < n; i++) {
      const u = (1 - i / (n - 1)) * last, j = Math.min(last - 1, Math.floor(u));   // row 0 is the bottom of the screen
      if (last > 0) c.copy(cols[j]).lerp(cols[j + 1], u - j); else c.copy(cols[0]);   // blended in sRGB, like a canvas gradient
      c.convertSRGBToLinear();
      data[i * 4] = T3.DataUtils.toHalfFloat(c.r); data[i * 4 + 1] = T3.DataUtils.toHalfFloat(c.g); data[i * 4 + 2] = T3.DataUtils.toHalfFloat(c.b); data[i * 4 + 3] = T3.DataUtils.toHalfFloat(1);
    }
    t = new T3.DataTexture(data, 1, n, T3.RGBAFormat, T3.HalfFloatType); t.magFilter = t.minFilter = T3.LinearFilter; t.colorSpace = T3.LinearSRGBColorSpace; t.needsUpdate = true;
  } catch (e) {
    const cv = document.createElement('canvas'); cv.width = 4; cv.height = 512; const c = cv.getContext('2d'); const g = c.createLinearGradient(0, 0, 0, 512);
    stops.forEach((s, i) => g.addColorStop(i / Math.max(1, stops.length - 1), s)); c.fillStyle = g; c.fillRect(0, 0, 4, 512);
    t = new T3.CanvasTexture(cv); t.colorSpace = T3.SRGBColorSpace;
  }
  _gradCache.set(key, t); return t;
}
function radialTex(stops) { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const c = cv.getContext('2d'); const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); for (const [u, a, v] of stops) g.addColorStop(u, `rgba(${v ?? 255},${v ?? 255},${v ?? 255},${a})`); c.fillStyle = g; c.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(cv); }
let _sunTex = null, _haloTex = null;
function sunTex() { return _sunTex || (_sunTex = radialTex([[0, 1], [0.7, 1], [0.86, 1, 236], [0.93, 0.55, 226], [1, 0, 226]])); }                      // a disc with a soft limb
function haloTex() { return _haloTex || (_haloTex = radialTex([[0, 1], [0.08, 0.78], [0.2, 0.46], [0.36, 0.22], [0.55, 0.09], [0.78, 0.025], [1, 0]])); }   // falls away like a glow, with no visible rim
let _glowTex = null;
function glowTex() { if (_glowTex) return _glowTex; const cv = document.createElement('canvas'); cv.width = cv.height = 128; const c = cv.getContext('2d'); const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); _glowTex = new THREE.CanvasTexture(cv); return _glowTex; }
const _windMats = new Map();
function windMat(col) {
  if (_windMats.has(col)) return _windMats.get(col);
  const m = new THREE.MeshStandardMaterial({ color: new THREE.Color(col), roughness: 0.9 });
  m.onBeforeCompile = (sh) => { sh.uniforms.uTime = R3.time; sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n float ph = instanceMatrix[3].x * 0.02 + instanceMatrix[3].z * 0.03; transformed.x += sin(uTime * 2.2 + ph) * position.y * 0.25; transformed.z += cos(uTime * 1.7 + ph) * position.y * 0.1;'); };
  _windMats.set(col, m); return m;
}

// ---------- water ----------
// What a water surface mirrors. Each world (the current scene, the map) has one set; all its water shares it.
function r3Wenv() { const T3 = THREE; return { uSkyTop: { value: new T3.Color('#5fb3ec') }, uSkyHor: { value: new T3.Color('#cfeefc') }, uSunDir: { value: new T3.Vector3(0, 0.3, -1).normalize() }, uSunCol: { value: new T3.Color(0, 0, 0) }, sun: null }; }
function r3WaterSky(E, stops) { if (!E) return; E.uSkyTop.value.set(stops[0]); E.uSkyHor.value.set(stops[stops.length - 1]); }
// glitter lies under the sun or moon the scene shows in its sky (r3Frame aims it there); with none it sits far off, and faint
function r3WaterSun(e, sc) {
  const E = R3.wenv, v = R3.sunVis, k = Math.min(e.sun[1], 3) / 3, d = R3.sunDir;
  E.sun = v;
  E.uSunCol.value.set(e.sun[0]).multiplyScalar(v ? 0.25 + 0.6 * k : 0.18 * k);
  if (!v) E.uSunDir.value.set(d.x, Math.max(0.16, d.y * 0.35), -Math.max(0.7, Math.abs(d.z))).normalize();
}
// The material is three's standard one (so water is lit, shadowed and fogged like everything else) with:
//   vertex: a slow swell. That part is unchanged and is all there is below full quality.
//   full quality (uFine): small ripples tilt the surface per pixel (three sliding layers of one ripple tile); the
//   flatter you look across the water the more it shows the sky instead of its own colour; and the ripples throw
//   glitter back from the sun.
// A tile of small waves: wave trains of many directions and lengths added up (each a whole number of waves per tile,
// so it repeats without a seam), stored as the slope of the surface in x (red) and z (green).
let _ripTex = null;
function ripTex() {
  if (_ripTex) return _ripTex;
  const T3 = THREE, n = 256, gx = new Float32Array(n * n), gz = new Float32Array(n * n), sx = new Float32Array(n), cx = new Float32Array(n), sz = new Float32Array(n), cz = new Float32Array(n);
  for (let w = 0; w < 28; w++) {
    const ang = M3.hsh(w * 3.1 + 0.7) * 6.2831853, len = 3 + M3.hsh(w * 7.7 + 1) * 13, kx = Math.round(Math.cos(ang) * len), kz = Math.round(Math.sin(ang) * len);
    if (!kx && !kz) continue;
    const a = Math.pow(Math.hypot(kx, kz), -1.1), ph = M3.hsh(w * 5.3 + 2) * 6.2831853, ax = a * kx, az = a * kz;
    for (let i = 0; i < n; i++) { const u = i / n * 6.2831853; sx[i] = Math.sin(kx * u + ph); cx[i] = Math.cos(kx * u + ph); sz[i] = Math.sin(kz * u); cz[i] = Math.cos(kz * u); }
    for (let z = 0; z < n; z++) { const cb = cz[z], sb = sz[z], o = z * n; for (let x = 0; x < n; x++) { const c = cx[x] * cb - sx[x] * sb; gx[o + x] += ax * c; gz[o + x] += az * c; } }
  }
  let max = 1e-6; for (let i = 0; i < n * n; i++) max = Math.max(max, Math.abs(gx[i]), Math.abs(gz[i]));
  const data = new Uint8Array(n * n * 4);
  for (let i = 0; i < n * n; i++) { data[i * 4] = 127.5 + 127.5 * gx[i] / max; data[i * 4 + 1] = 127.5 + 127.5 * gz[i] / max; data[i * 4 + 3] = 255; }
  const t = new T3.DataTexture(data, n, n, T3.RGBAFormat, T3.UnsignedByteType);
  t.wrapS = t.wrapT = T3.RepeatWrapping; t.magFilter = T3.LinearFilter; t.minFilter = T3.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true;
  return (_ripTex = t);
}
function r3WaterShader(sh) {
  sh.vertexShader = 'uniform float uTime, uAmp;\nvarying vec3 vWp;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
    vec4 wp = modelMatrix * vec4( position, 1.0 );
    float wv = sin( wp.x * 0.012 + uTime * 1.6 ) * 0.6 + sin( wp.x * 0.031 - uTime * 2.3 + wp.z * 0.02 ) * 0.3 + sin( wp.z * 0.025 + uTime * 1.1 ) * 0.4;
    transformed.y += wv * uAmp;
    vWp = vec3( wp.x, wp.y + wv * uAmp, wp.z );`).replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
    { vec4 wq = modelMatrix * vec4( position, 1.0 );
      float dx = cos( wq.x * 0.012 + uTime * 1.6 ) * 0.012 * 0.6 + cos( wq.x * 0.031 - uTime * 2.3 + wq.z * 0.02 ) * 0.031 * 0.3;
      float dz = cos( wq.z * 0.025 + uTime * 1.1 ) * 0.025 * 0.4 + cos( wq.x * 0.031 - uTime * 2.3 + wq.z * 0.02 ) * 0.02 * 0.3;
      objectNormal = normalize( vec3( - dx * uAmp, 1.0, - dz * uAmp ) ); }`);
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
    uniform float uTime, uFine, uRip; uniform vec3 uSkyTop, uSkyHor, uSunDir, uSunCol, uShallow, uShore[ 12 ]; uniform int uShoreN; uniform sampler2D tRip; varying vec3 vWp;`)
    .replace('#include <color_fragment>', `#include <color_fragment>
    vec3 r3V = normalize( cameraPosition - vWp ), r3N = vec3( 0.0, 1.0, 0.0 );
    if ( uFine > 0.5 ) {
      diffuseColor.rgb *= mix( 0.62, 1.1, smoothstep( 0.04, 0.5, r3V.y ) );   // clearer looking down into it, darker across it
      float shl = 0.0;
      for ( int i = 0; i < 12; i ++ ) { if ( i >= uShoreN ) break; shl = max( shl, 1.0 - smoothstep( uShore[ i ].z * 0.9, uShore[ i ].z * 1.8, distance( vWp.xz, uShore[ i ].xy ) ) ); }
      diffuseColor.rgb = mix( diffuseColor.rgb, uShallow, shl * 0.5 );
    }`)
    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
    if ( uFine > 0.5 ) {
      r3N = normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
      // three layers of the ripple tile at different sizes, sliding different ways (its mipmaps flatten it with distance)
      vec2 g = ( texture2D( tRip, vWp.xz / 190.0 + uTime * vec2( 0.021, 0.013 ) ).xy - 0.5 )
        + ( texture2D( tRip, vWp.zx / 83.0 + uTime * vec2( - 0.031, 0.027 ) ).yx - 0.5 ) * 0.7
        + ( texture2D( tRip, vWp.xz / 430.0 - uTime * vec2( 0.011, 0.016 ) ).xy - 0.5 ) * 0.9;
      r3N = normalize( vec3( r3N.x - g.x * uRip, r3N.y, r3N.z - g.y * uRip ) );
      normal = normalize( ( viewMatrix * vec4( r3N, 0.0 ) ).xyz );
    }`)
    .replace('#include <opaque_fragment>', `if ( uFine > 0.5 ) {
      // the lights' own glints off the ripples are needle-sharp and can be tens of times brighter than white, which
      // the glow pass then spreads as a pale veil over whatever stands in front of the water: cap them
      outgoingLight = totalDiffuse + min( totalSpecular, vec3( 0.55 ) ) + totalEmissiveRadiance;
      float fr = 0.03 + 0.97 * pow( 1.0 - max( dot( r3N, r3V ), 0.0 ), 5.0 );
      vec3 rr = reflect( - r3V, r3N ); rr.y = abs( rr.y );
      vec3 rg = reflect( - r3V, normalize( mix( vec3( 0.0, 1.0, 0.0 ), r3N, 0.55 ) ) ); rg.y = abs( rg.y );   // (calmer, so the glitter gathers under the sun)
      float sd = max( dot( rg, uSunDir ), 0.0 );
      outgoingLight = mix( outgoingLight, mix( uSkyHor, uSkyTop, pow( clamp( rr.y, 0.0, 1.0 ), 0.4 ) ), fr * 0.6 ) + uSunCol * ( pow( sd, 260.0 ) * 1.05 + pow( sd, 20.0 ) * 0.06 );   // (kept under the glow threshold: sparkle, not haze)
    }
    #include <opaque_fragment>`);
}

// ---------- contact shadows under people ----------
// Figures do not take the sun's shadow map, and in rooms and at night there is hardly any sun shadow at all. So each
// figure gets a small soft dark patch on whatever is under its feet (ground, platform or crate). It fades with height.
let _blobTex = null;
function r3Blob(i) {
  let b = R3.blobs[i];
  if (!b) {
    const T3 = THREE;
    if (!_blobTex) { const cv = document.createElement('canvas'); cv.width = cv.height = 64; const c = cv.getContext('2d'), g = c.createRadialGradient(32, 32, 0, 32, 32, 32); for (const [u, a] of [[0, 1], [0.25, 0.8], [0.5, 0.42], [0.75, 0.13], [1, 0]]) g.addColorStop(u, `rgba(0,0,0,${a})`); c.fillStyle = g; c.fillRect(0, 0, 64, 64); _blobTex = new T3.CanvasTexture(cv); }
    b = new T3.Mesh(M3.geo('blob', () => { const g = new T3.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2); return g; }), new T3.MeshBasicMaterial({ color: 0x000000, map: _blobTex, transparent: true, depthWrite: false, fog: false, opacity: 0.4 }));
    b.renderOrder = -1e8; b.castShadow = b.receiveShadow = false; b.name = 'r3blob';
    R3.scene.add(b); R3.blobs[i] = b;
  }
  return b;
}
// the top of whatever is under the point (x, y), in game coords; null when there is nothing below it.
// _lip: how far the drawn surface stands above that line (grass, moss and snow floors have a 2 px rounded lip)
let _lip = 0;
function r3Under(sc, x, y) {
  let best = 1e9; _lip = 0;
  for (const g of sc.grounds) if (x >= g[0] && x <= g[1] && g[2] >= y - 6 && g[2] < best) { best = g[2]; _lip = (G3[g[3] || sc.ground] || G3.grass).lip ? 2 : 0; }
  for (const p of sc.plats || []) if (!p.gone && x >= p.x && x <= p.x + p.w && p.y >= y - 6 && p.y < best && (!p.cond || p.cond())) { best = p.y; _lip = 0; }
  for (const c of crates) { const top = c.y - c.h; if (x >= c.x - c.w / 2 && x <= c.x + c.w / 2 && top >= y - 6 && top < best) { best = top; _lip = 0; } }
  return best < 1e8 ? best : null;
}
// put blob number n under a figure whose feet are at (x, y, z); returns the next free number
function r3BlobAt(n, sc, x, y, z, s) {
  if (!R3.q.blob) return n;
  let gy = null; try { gy = r3Under(sc, x, y); } catch (e) { }
  if (gy == null) return n;
  const up = Math.max(0, gy - y), k = 1 - up / 160;
  if (k <= 0) return n;
  const b = r3Blob(n), w = s * (1 + up / 240);
  b.visible = true; b.position.set(x, -gy + 0.7 + _lip, z); b.scale.set(46 * w, 1, 30 * w); b.material.opacity = 0.44 * k * k;
  return n + 1;
}

// ---------- ground, platforms, walls, ladders (built from gameplay data) ----------
const G3 = {
  grass: { top: '#72bd5c', side: '#a47a55', tt: 'grass', st: 'stone', lip: '#62ad4e', blades: '#6cb957' },
  sand: { top: '#f0d79a', side: '#d9b47a', tt: 'sand', st: 'sand' },
  cobble: { top: '#bdb3a2', side: '#8f8577', tt: 'cobble', st: 'stone', tile: 90 },
  dock: { top: '#bf8658', side: '#8a5a38', tt: 'planks', st: 'planks', tile: 110, dock: true },
  floor: { top: '#c08658', side: '#7a4e32', tt: 'planks', st: 'planks', tile: 110 },
  carpet: { top: '#a63e55', side: '#6e2a3a', tt: 'carpet', st: 'planks', tile: 220 },
  tile: { top: '#e4dcc8', side: '#a89e88', tt: 'tiles', st: 'stone', tile: 120 },
  moss: { top: '#3e9e84', side: '#3a4664', tt: 'grass', st: 'stone', lip: '#45b894', blades: '#4fc4a0' },
  cave: { top: '#6a589a', side: '#3a2f58', tt: 'stone', st: 'stone' },
  stone: { top: '#a4a0bf', side: '#6f6b8e', tt: 'stone', st: 'brick' },
  snow: { top: '#f6f9ff', side: '#a9bddc', tt: 'snow', st: 'stone', lip: '#ffffff' },
  ice: { top: '#dff6ff', side: '#8cc0e4', tt: 'ice', st: 'ice', rough: 0.25 },
  metal: { top: '#aab6cc', side: '#5a6683', tt: 'metal', st: 'metal', metal: 0.3, rough: 0.62, tile: 96 },
  brass: { top: '#d9aa4c', side: '#6a4a3a', tt: 'metal', st: 'planks', metal: 0.45, rough: 0.55, tile: 96 },
  rockcliff: { top: '#79bd63', side: '#958a80', tt: 'grass', st: 'stone', lip: '#68ad55', blades: '#6cb957' },
  train: { top: '#8a4a3a', side: '#3a2a2a', tt: 'metal', st: 'metal', metal: 0.3 },
};
function r3BuildGameplay(sc, K) {
  const [z1, z2] = sc.floorZ || [-700, 140];
  const bottom = (sc.h || H) + 400;
  for (const g of sc.grounds) {
    const st = G3[g[3] || sc.ground] || G3.grass, x1 = g[0], x2 = g[1], y = g[2], w = x2 - x1;
    if (st.dock) {
      K.box({ x: (x1 + x2) / 2, y: y + 22, w, h: 22, d: z2 - z1, z: (z1 + z2) / 2, col: st.top, tex: 'planks', tile: st.tile, ry: 0 }).rotation.y = 0;
      for (let x = x1 + 20; x < x2; x += 120) for (const zz of [z2 - 20, (z1 + z2) / 2, z1 + 30]) K.cyl({ x, y: bottom, r: 11, h: bottom - y - 10, col: '#6a4a32', tex: 'bark', z: zz });
      continue;
    }
    K.box({ x: (x1 + x2) / 2, y: bottom, w, h: bottom - y - 12, d: z2 - z1, z: (z1 + z2) / 2, col: st.side, tex: st.st, tile: st.tile || 128, metal: st.metal, rough: st.rough });
    K.box({ x: (x1 + x2) / 2, y: y + 12, w: w + (st.lip ? 8 : 0), h: 12 + (st.lip ? 2 : 0), d: z2 - z1 + (st.lip ? 8 : 0), z: (z1 + z2) / 2, col: st.lip ? st.top : st.top, tex: st.tt, tile: st.tile || 128, metal: st.metal, rough: st.rough, r: st.lip ? 6 : 0 });
    if (st.blades && !sc.noBlades) K.grass({ x1: x1 + 6, x2: x2 - 6, y, z1: z2 - 40, z2: z2 - 2, col: st.blades, n: Math.round(w / 9) });
  }
  for (const k of sc.kill || []) if (!sc.noWater) K.water({ x1: k[0] - 400, x2: k[1] + 400, y: k[2] - 26, z1: -1800, z2: 260, col: k[3] && k[3][0] === '#' ? k[3] : '#3a9ad0' });
  for (const wl of sc.walls || []) {
    if (!(sc.walls3d || wl.show3d) || sc.noWalls3d || wl.hide3d) continue;   // walls are invisible blockers, like in 2D
    const st = G3[sc.ground] || G3.stone, bot = wl.bot ?? bottom, m = K.box({ x: (wl.x1 + wl.x2) / 2, y: bot, w: wl.x2 - wl.x1, h: bot - wl.top, d: 180, z: -20, col: wl.col3 || st.side, tex: st.st === 'planks' ? 'planks' : 'brick', tile: 90 });
    if (wl.cond) K.when(m, wl.cond);
  }
  for (const l of sc.ladders || []) {
    const style = l.style || sc.ladderStyle || 'wood', g = K.group({ x: l.x, y: 0, z: -14 });
    const rope = style === 'vine' || style === 'rope', col = style === 'metal' ? '#8a96aa' : rope ? (style === 'vine' ? '#3f8a3a' : '#c9a46a') : '#9a6a42';
    for (const k of [-1, 1]) K.cyl({ parent: g, x: k * 16, y: l.bot, r: rope ? 2.5 : 3.6, h: l.bot - l.top + 20, col, tex: rope ? null : 'bark', metal: style === 'metal' ? 0.6 : 0, rough: style === 'metal' ? 0.4 : 0.9 });
    for (let y = l.bot - 14; y > l.top - 10; y -= 26) { const r = K.cyl({ parent: g, x: 0, y: y + 16, r: 2.6, h: 32, col, metal: style === 'metal' ? 0.6 : 0 }); r.rotation.z = Math.PI / 2; r.position.y = -y; }
    if (style === 'vine') for (let y = l.bot; y > l.top; y -= 30) K.sphere({ parent: g, x: (M3.hsh(y) - 0.5) * 30, y, z: 6, r: 7, sy: 0.5, col: '#5aa84a' });
    if (l.cond) K.when(g, l.cond);
  }
  R3.plats = [];
  for (const p of sc.plats || []) {
    const dyn = !!(p.move || p.crumble || p.cond || p.bounce);
    const g = K.group({ x: p.x, y: p.y, z: 0, dynamic: dyn });
    K.into(g, () => r3PlatMesh(K, p));
    if (dyn) R3.plats.push([g, p]);
  }
}
function r3PlatMesh(K, p) {
  if (p.model3d) return p.model3d(K, p);
  const w = p.w, s = p.s || 'wood';
  const B = (o) => K.box({ x: w / 2, y: 0, z: 0, d: 96, ...o });
  if (s === 'wood' || s === 'shelf' || s === 'crumble' || s === 'train') {
    B({ y: 18, w, h: 18, col: s === 'crumble' ? '#c9a06a' : s === 'train' ? '#8a4a3a' : '#c08658', tex: s === 'train' ? 'metal' : 'planks', tile: 80, r: 3 });
    if (s === 'crumble') { for (let i = 1; i < 3; i++) K.box({ x: w * i / 3, y: 19, w: 3, h: 20, d: 98, col: '#5a3a20' }); }
    else if (s !== 'train') for (const x of [14, w - 14]) K.box({ x, y: 44, w: 10, h: 26, d: 10, z: 30, col: '#7a4e32', tex: 'planks' });
  } else if (s === 'awning') {
    K.picture({ x: w / 2, y: 6, z: 0, w, h: 96, rx: -Math.PI / 2 + 0.12, key: 'awning' + w, draw(c, ww, hh) { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#fff6e0' : '#e8524a'; c.fillRect(i * ww / 8, 0, ww / 8 + 1, hh); } } });
    for (let i = 0; i < 8; i++) K.sphere({ x: (i + 0.5) * w / 8, y: 14, z: 48, r: w / 16, sy: 0.6, col: i % 2 ? '#fff6e0' : '#e8524a' });
  } else if (s === 'rock' || s === 'stone') {
    B({ y: 30, w: w + 6, h: 30, col: s === 'rock' ? '#9a92a0' : '#a8a4c0', tex: 'stone', tile: 80, r: 9 });
  } else if (s === 'branch') {
    const m = K.cyl({ x: w / 2, y: 10, r: 11, rt: 8, h: w + 20, col: '#7a5236', tex: 'bark' }); m.rotation.z = Math.PI / 2; m.position.y = -11;
    for (const x of [0, w]) K.sphere({ x, y: -4, z: 10, r: 22, sy: 0.6, col: '#5aa84a', ico: 1, tex: 'leaves' });
  } else if (s === 'leaf') {
    K.sphere({ x: w / 2, y: 6, r: w / 2 + 6, sy: 0.12, sz: 0.6, col: '#5cb85a', tex: 'leaves' });
  } else if (s === 'cloud') {
    for (let i = 0; i < 5; i++) K.sphere({ x: (i + 0.5) * w / 5, y: 10 - (i % 2) * 6, z: (i % 2) * 14 - 7, r: w / 6 + 8, sy: 0.6, col: '#ffffff', ico: 2, rough: 1 });
  } else if (s === 'mushroom') {
    K.cyl({ x: w / 2, y: 140, rt: 12, rb: 16, h: 130, col: '#efe6d0' });
    K.sphere({ x: w / 2, y: 4, r: w / 2 + 8, sy: 0.38, sz: 0.8, col: p.col || '#e8524a', ico: 2 });
    for (let i = 0; i < 5; i++) K.sphere({ x: w * (0.15 + i * 0.17), y: -2 - (i % 2) * 4, z: 18, r: 6, sy: 0.4, col: '#fff6e8' });
  } else if (s === 'ice') {
    B({ y: 22, w, h: 22, col: '#cdeeff', tex: 'ice', rough: 0.15, metal: 0.05, r: 6 });
  } else if (s === 'metal') {
    B({ y: 16, w, h: 16, col: '#9aa6bc', tex: 'metal', tile: 64, metal: 0.3, rough: 0.6 });
  } else if (s === 'brass') {
    B({ y: 16, w, h: 16, col: '#d9aa4c', tex: 'metal', tile: 64, metal: 0.5, rough: 0.5, r: 3 });
  } else if (s === 'bridge') {
    for (let x = 0; x < w; x += 22) K.box({ x: x + 10, y: 12, w: 19, h: 10, d: 90, col: '#b07a4c', tex: 'planks', tile: 60 });
    for (const z of [-44, 44]) K.rope({ pts: [[0, -30, z], [w / 2, -18, z], [w, -30, z]] });
  } else if (s === 'spring' || p.bounce) {
    B({ y: 14, w, h: 14, col: '#e8524a', r: 5 });
    for (let i = 0; i < 3; i++) K.torus({ x: w / 2, y: 22 + i * 10, r: Math.min(26, w / 3), t: 3, col: '#c0c8d8', metal: 0.8, rough: 0.3, rx: Math.PI / 2 });
  } else B({ y: 18, w, h: 18, col: '#c08658', tex: 'planks', tile: 80, r: 3 });
}

// ---------- building a scene ----------
function r3Dispose(obj) {
  const figures = [];
  obj.traverse(o => { if (o.userData.figure) figures.push(o.userData.figure); });
  for (const figure of figures) figure.dispose();
  obj.traverse(o => {
    if (o.isInstancedMesh) o.dispose();
    if (o.geometry && !o.geometry.userData.shared) o.geometry.dispose();
  });
}
function r3Build(sc) {
  const T3 = THREE, S3 = R3.scene;
  if (R3.root) { S3.remove(R3.root); r3Dispose(R3.root); }
  for (const [k, inst] of R3.avatars) if (k !== 'player') { if (inst.root.parent) inst.root.parent.remove(inst.root); inst.dispose && inst.dispose(); }
  const keepP = R3.avatars.get('player'); R3.avatars.clear(); if (keepP) R3.avatars.set('player', keepP); R3.models.clear(); R3.crates.clear(); R3.picks.clear();
  R3.anims = []; R3.conds = []; R3.plats = [];
  for (const l of R3.pool) S3.remove(l); R3.pool = [];
  const root = new T3.Group(); R3.root = root; S3.add(root);
  const e = envFor(sc); R3.env = e;
  S3.background = gradTex(e.sky); R3.sunVis = null; r3WaterSky(R3.wenv, e.sky);
  for (const b of R3.blobs) b.visible = false;
  S3.fog = new T3.Fog(e.fog[0], e.fog[1], e.fog[2]);
  // light shape: one clear key (the sun) over a weaker, cooler fill, with some bounce off the ground.
  // How much fill is taken away depends on how much of the scene's light is sun to begin with (q: 1 on a clear day,
  // about 0.4 at night): a night scene lives on its sky light, and cutting that would only make it murky.
  // Dark scenes are lit by their lanterns and keep their own numbers.
  const shape = !sc.dark, q = shape ? Math.min(1, (e.sun[1] / 3) / Math.max(0.2, e.hemi[2] / 1.1)) : 0;
  R3.hemi.color.set(e.hemi[0]); R3.hemi.groundColor.set(e.hemi[1]).multiplyScalar(1 + (R3Q.bounce - 1) * q); R3.hemi.intensity = e.hemi[2] * (1 - (1 - R3Q.fill) * q);
  R3.sun.color.set(e.sun[0]); R3.sun.intensity = e.sun[1] * (shape ? R3Q.key : 1); R3.sunDir = new T3.Vector3(...e.sun[2]).normalize(); R3.keyQ = q;
  R3.rim.intensity = sc.dark ? 0.25 : 0.8;
  R3.renderer.toneMappingExposure = e.exposure;
  r3ApplyPost(e, sc);
  r3Env(e);
  S3.environmentIntensity = e.env * (1 - (1 - R3Q.envK) * q);
  const K = K3; const was = []; // K builds into root
  K.into(root, () => {
    r3BuildGameplay(sc, K);
    try { sc.set3d.call(sc, K); } catch (err) { console.error('set3d', sc.id, err); }
  });
  // dark scenes: light pool for the player's lantern and scene.lights()
  if (sc.dark) {
    for (let i = 0; i < 6; i++) { const l = new T3.PointLight(sc.lightCol || '#ffd9a0', 0, 300, 0); S3.add(l); R3.pool.push(l); }
  }
  M3.bake(root);
  r3Sharpen(root);
  r3WaterSun(e, sc);
  R3.sid = sc.id; R3.built = sc;
  R3.renderer.compile(S3, R3.camera);
}
// Floors are seen almost edge-on, where texture filtering matters most: use the GPU's best anisotropy at full quality.
function r3Sharpen(root) {
  if (POST.level < 2) return;
  const max = R3.renderer.capabilities.getMaxAnisotropy();
  root.traverse((o) => { if (!o.material) return; for (const t of [o.material.map, o.material.normalMap]) if (t && t.isTexture && !t.isRenderTargetTexture && t.anisotropy < max && t.minFilter === THREE.LinearMipmapLinearFilter) { t.anisotropy = max; t.needsUpdate = true; } });
}
function r3ApplyPost(e, owner) {
  R3.bloom.strength = e.bloom[0]; R3.bloom.radius = e.bloom[1]; R3.bloom.threshold = e.bloom[2];
  const gr = R3.grade.uniforms; gr.sat.value = e.grade.sat; gr.con.value = e.grade.con; gr.vig.value = e.grade.vig; gr.warm.value.set(...e.grade.warm); gr.cool.value.set(...e.grade.cool);
  R3.renderer.toneMappingExposure = e.exposure; R3.gradeFor = owner;
  // ambient occlusion: env3d.ao scales its strength for an island or scene (0 switches it off); the map is a miniature, so it looks closer
  const A = R3.ao; if (A) { A.k = e.ao ?? 1; A.r = owner === 'map' ? 0.3 : 1; A.fade = owner === 'map' ? [5000, 8000] : R3Q.aoFade; }
  // depth blur: env3d.dof scales it for an island or scene (0 switches it off). The world is in focus from z = -235 to +150,
  // under a pixel of blur as far back as z = -650 (so signs and clues on the set stay readable), and softest at the sky;
  // the map is a miniature seen from above, in focus around the middle of the sea (and near enough to the camera that
  // the kitefish, which is the player's marker, is never blurred: only clouds passing right under the lens are)
  const P = R3.composer; if (P && P.fx) { const k = e.dof ?? 1; P.dof = owner === 'map' ? { k, focus: 1280, f0: 0.1, f1: 0.62, n0: 0.45, n1: 1.2, far: R3Q.dofFar, near: R3Q.dofNear } : { k, focus: R3.D, f0: 0.2, f1: 1, n0: 0.19, n1: 0.74, far: R3Q.dofFar, near: R3Q.dofNear }; }
}
// What shiny things reflect, and where soft light from the sky comes from: the scene's own sky gradient with a brighter
// band along the horizon, a few big soft bright patches (clouds, in effect: they give metal, glass and glazed
// surfaces something to catch), the ground colour below, and the sun.
function r3Env(e) {
  const key = e.sky.join() + e.ground + e.env + e.sun[0] + (e.sun[1] > 1.5 ? 'd' : 'n');
  if (R3.envKey === key) return;
  R3.envKey = key;
  const T3 = THREE, es = new T3.Scene();
  const geo = new T3.SphereGeometry(100, 48, 24), cols = [], top = new T3.Color(e.sky[0]), hor = new T3.Color(e.sky[e.sky.length - 1]), gnd = new T3.Color(e.ground || '#7a9a6a');
  const day = Math.min(1, e.sun[1] / 3), lum = Math.min(1, (hor.r * 0.3 + hor.g * 0.6 + hor.b * 0.1) * 2.5);
  const soft = new T3.Color(e.sun[0]).lerp(new T3.Color('#ffffff'), 0.5).multiplyScalar((0.25 + 0.95 * day) * (0.3 + 0.7 * lum));
  const lobes = [[0.55, 0.62, -0.56], [-0.7, 0.5, -0.5], [0.1, 0.8, 0.6], [-0.4, 0.45, 0.8], [0.85, 0.35, 0.4]].map((v) => new T3.Vector3(...v).normalize());
  const p = geo.attributes.position, c = new T3.Color(), d = new T3.Vector3();
  for (let i = 0; i < p.count; i++) {
    d.fromBufferAttribute(p, i).multiplyScalar(0.01); const y = d.y;
    if (y > 0) c.copy(hor).lerp(top, Math.pow(y, 0.6)); else c.copy(hor).lerp(gnd, Math.min(1, -y * 3));
    if (y > -0.06) { const k = 0.16 * Math.exp(-y * y / 0.012); c.r += hor.r * k; c.g += hor.g * k; c.b += hor.b * k; }
    for (const l of lobes) { const w = Math.min(1, Math.max(0, (d.dot(l) - 0.86) / 0.11)); if (w > 0) c.lerp(soft, w * w * (3 - 2 * w) * 0.85); }
    cols.push(c.r, c.g, c.b);
  }
  geo.setAttribute('color', new T3.Float32BufferAttribute(cols, 3));
  es.add(new T3.Mesh(geo, new T3.MeshBasicMaterial({ vertexColors: true, side: T3.BackSide })));
  const sunb = new T3.Mesh(new T3.SphereGeometry(8, 12, 8), new T3.MeshBasicMaterial({ color: new T3.Color(e.sun[0]).multiplyScalar(2.5) })); sunb.position.set(...e.sun[2]).normalize().multiplyScalar(80); es.add(sunb);
  const pm = new T3.PMREMGenerator(R3.renderer);
  if (R3.envMap) R3.envMap.dispose();
  R3.envMap = pm.fromScene(es, 0.04).texture; pm.dispose(); geo.dispose();
  R3.scene.environment = R3.envMap; R3.scene.environmentIntensity = e.env;
}

// Move the shadow box in whole shadow-map texels only, so shadow edges hold still while the camera scrolls.
let _snap = null;
function r3SnapShadow(tgt) {
  const sh = R3.sun.shadow, c = sh.camera, d = R3.sunDir;
  if (!d || Math.abs(d.y) > 0.999) return;
  const ax = _snap || (_snap = { x: new THREE.Vector3(), y: new THREE.Vector3(), up: new THREE.Vector3(0, 1, 0) });
  ax.x.crossVectors(ax.up, d).normalize(); ax.y.crossVectors(d, ax.x);     // the shadow camera's own right and up
  const tx = (c.right - c.left) / sh.mapSize.x, ty = (c.top - c.bottom) / sh.mapSize.y, u = tgt.dot(ax.x), v = tgt.dot(ax.y);
  tgt.addScaledVector(ax.x, Math.round(u / tx) * tx - u).addScaledVector(ax.y, Math.round(v / ty) * ty - v);
}

// ---------- per-frame sync ----------
let _tgt = null;
function r3Has3D(a) { return !!(a.model3d || (a.look && typeof buildAvatar3D === 'function')); }
function r3Avatar(key, look) {
  let inst = R3.avatars.get(key);
  const js = inst && inst._js;
  if (inst && (inst.look === look || js === JSON.stringify(look))) { inst.look = look; return inst; }
  if (inst) { inst.root.parent && inst.root.parent.remove(inst.root); inst.dispose && inst.dispose(); }
  inst = buildAvatar3D(look); inst._js = JSON.stringify(look); inst.look = look;
  R3.avatars.set(key, inst); R3.scene.add(inst.root);
  return inst;
}
function r3Frame(dt) {
  const T3 = THREE, sc = scene;
  const k3 = sc.key3d ? String(sc.key3d()) : '';
  if (R3.sid !== sc.id || R3.built !== sc || R3.key3d !== k3) { r3Build(sc); R3.key3d = k3; }
  R3.time.value = T;
  if (R3.gradeFor !== sc || R3.renderPass.scene !== R3.scene) { R3.renderPass.scene = R3.scene; R3.renderPass.camera = R3.camera; r3ApplyPost(R3.env, sc); }
  const sx = cam.shakeT > 0 ? (Math.random() - 0.5) * cam.shake : 0, sy = cam.shakeT > 0 ? (Math.random() - 0.5) * cam.shake : 0;
  // the camera is not rounded to whole game pixels: at 2560 wide a game pixel is 2.7 screen pixels, and scrolling stepped.
  // The 2D overlay uses the very same numbers (R3.vx, R3.vy), so it stays glued to the 3D world.
  R3.vx = cam.x + sx; R3.vy = cam.y + sy; R3.vT = T;
  const cx = R3.vx + W / 2, cy = R3.vy + H / 2;
  R3.camera.position.set(cx, -cy, R3.D); R3.camera.lookAt(cx, -cy, 0);
  // sun + shadow box follow the view
  const tgt = (_tgt || (_tgt = new T3.Vector3())).set(cx, -cy, -150);
  r3SnapShadow(tgt);
  R3.sun.target.position.copy(tgt); R3.sun.position.copy(tgt).addScaledVector(R3.sunDir, 3000);
  R3.rim.target.position.copy(tgt); R3.rim.position.set(tgt.x + 400, tgt.y + 900, tgt.z - 2400);
  { const E = R3.wenv, d = E.uSunDir.value; if (E.sun) { d.copy(E.sun).sub(R3.camera.position); d.y = Math.max(d.y, 0.14 * Math.hypot(d.x, d.z)); d.normalize(); } }
  // scene animation + conditional visibility
  for (const fn of R3.anims) fn(T, dt);
  if (sc.tick3d) sc.tick3d.call(sc, T, dt, K3);
  for (const [o, c] of R3.conds) { try { o.visible = !!c(); } catch (e) { o.visible = false; } }
  for (const [g, p] of R3.plats) {
    g.visible = !p.gone && (!p.cond || p.cond());
    const shake = p.crumble && p.ct > 0 ? Math.sin(T * 60) * 2 * (p.ct / p.crumble) : 0;
    g.position.set(p.x + shake, -p.y, 0);
  }
  // crates
  const seen = new Set();
  for (const cr of crates) {
    let m = R3.crates.get(cr);
    if (!m) {
      m = new T3.Group(); K3.into(m, () => {
        if (cr.model3d) cr.model3d(K3, cr);
        else {
          // no deeper than 60 and set a little back, so the crate does not hide whoever is pushing it
          const cd = Math.min(cr.w, 60), cz = cr.w > 60 ? -14 : 0;
          K3.box({ x: 0, y: 0, z: cz, w: cr.w, h: cr.h, d: cd, col: cr.col || '#c68b52', tex: 'planks', tile: 48, r: 4 });
          for (const k of [-1, 1]) K3.box({ x: k * (cr.w / 2 - 5), y: 0, z: cz, w: 9, h: cr.h + 1, d: cd + 2, col: '#8a5a34', r: 2 });
          if (cr.label) K3.picture({ x: 0, y: -cr.h / 2, z: cz + cd / 2 + 1.5, w: cr.w * 0.7, h: cr.h * 0.45, alpha: true, key: 'crate' + cr.label, draw(c, w, h) { let fz = h * 0.6; c.font = `800 ${fz}px Sniglet, Nunito, sans-serif`; const tw = c.measureText(cr.label).width; if (tw > w * 0.92) { fz *= w * 0.92 / tw; c.font = `800 ${fz}px Sniglet, Nunito, sans-serif`; } c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(40,20,10,.85)'; c.fillText(cr.label, w / 2, h / 2); } });
        }
      });
      M3.bake(m); R3.root.add(m); R3.crates.set(cr, m);
    }
    m.position.set(cr.x, -cr.y, 0); seen.add(cr);
  }
  // pickups
  for (const p of sc.pickups || []) {
    let m = R3.picks.get(p);
    const show = !S.collected[p.key] && (!p.cond || p.cond()) && !(p.hidden && Math.abs(P.x - p.x) > 140);
    if (!m) { if (!show) continue; m = r3PickupMesh(p); R3.root.add(m); R3.picks.set(p, m); }
    m.visible = show;
    if (show) { m.position.set(p.x, -(p.y + Math.sin(T * 3 + p.x) * 5), 20); if (m.userData.spin) m.userData.spin.rotation.y = T * 3 + p.x; }
  }
  // actors (people and 3D creatures)
  const acts = activeActors(), live = new Set(); let nb = 0;
  // Passing lanes: two figures on the same line would walk through each other. As the player comes level with someone,
  // that person eases back a little and the player steps a little nearer the camera (both stay on a 96-deep platform).
  let laneC = 0, laneZ = 12; const laneK = 1 - Math.exp(-dt * 9);
  for (const a of acts) {
    const hidden = a.hideWhen && a.hideWhen();
    if (a.look && typeof buildAvatar3D === 'function') {
      const inst = r3Avatar(a, a.look); live.add(a);
      // Keep a shadow margin, but skip rigs well beyond the visible stage.
      const margin = 156 * Math.max(1, a.scale || 1);
      inst.root.visible = !hidden && Math.abs(a.x-cx) < W/2+margin && Math.abs(a.y-cy) < H/2+margin;
      if (!inst.root.visible) continue;
      const face = a.face != null && (a.moving || a.fixedFace) ? a.face : (P.x < a.x ? -1 : 1);
      if (!a.moving) a.face = face;
      const az0 = a.behind ? -40 : a.front ? 40 : 0, s0 = a.scale || 1;
      let zo = a._zo || 0;
      {
        const lt = clamp((Math.abs(P.x - a.x) - 60 * s0) / (64 * s0), 0, 1), c = Math.abs(P.y - a.y) < 150 ? 1 - lt * lt * (3 - 2 * lt) : 0;
        const pz = az0 > 20 ? az0 - 58 : clamp(az0 + 58, 12, 36);          // where the player should walk to clear this figure
        if (c > laneC) { laneC = c; laneZ = pz; }
        zo += ((az0 > 20 ? 0 : c * Math.min(0, pz - 58 - az0)) - zo) * laneK; a._zo = zo;
      }
      inst.root.position.set(a.x, -a.y, az0 + zo);
      inst.root.scale.setScalar(a.scale || 1);
      nb = r3BlobAt(nb, sc, a.x, a.y, inst.root.position.z, a.scale || 1);
      const talking = isTalking(a.name);
      inst.update({ viewYaw: Math.atan2(cx - a.x, R3.D), facing: face, t: T, dt, seed: a.x, talking, moving: a.moving, walk: a.walkT, mood: (talking && dlg.mood) || a.mood, look: { x: P.x - a.x, y: (P.y - 60) - (a.y - 90) } });
    } else if (a.model3d) {
      let md = R3.models.get(a);
      if (!md) { const g = new T3.Group(); let upd = null; K3.into(g, () => { upd = a.model3d(K3, a); }); md = { g, upd }; R3.root.add(g); R3.models.set(a, md); }
      live.add(a); md.g.visible = !hidden; md.g.position.set(a.x, -a.y, a.behind ? -40 : a.front ? 40 : 0);
      a.facing = P.x < a.x ? -1 : 1;
      if (typeof md.upd === 'function') md.upd(T, dt, a);
    }
  }
  for (const [a, inst] of R3.avatars) if (a !== 'player' && !live.has(a)) inst.root.visible = false;
  for (const [a, md] of R3.models) if (!live.has(a)) md.g.visible = false;
  // hazards with 3D models
  for (const h of hazards) if (h.model3d) {
    let md = R3.models.get(h);
    if (!md) { const g = new T3.Group(); let upd = null; K3.into(g, () => { upd = h.model3d(K3, h); }); md = { g, upd }; R3.root.add(g); R3.models.set(h, md); }
    md.g.visible = true; md.g.position.set(h.x || 0, -(h.y || 0), 10); if (typeof md.upd === 'function') md.upd(T, dt, h);
  }
  // the player
  if (typeof buildAvatar3D === 'function') {
    const inst = r3Avatar('player', playerLook()); R3.player = inst;
    inst.root.visible = !(P.hurtT > 0 && Math.floor(T * 16) % 2);
    R3.pz = (R3.pz == null ? 12 : R3.pz) + (12 + (laneZ - 12) * laneC - (R3.pz == null ? 12 : R3.pz)) * laneK;
    inst.root.position.set(P.x, -P.y, R3.pz); inst.root.scale.setScalar(1);
    nb = r3BlobAt(nb, sc, P.x, P.y, R3.pz, 1);
    const air = !P.onGround && !P.climb;
    inst.update({ viewYaw: Math.atan2(cx - P.x, R3.D), facing: P.facing, walk: P.walk, moving: (P.onGround && Math.abs(P.vx) > 30) || (P.climb && Math.abs(P.vy) > 1), air, climb: !!P.climb, t: T, dt, seed: 0, mood: P.hurtT > 0.5 ? 'wow' : (isTalking('me') && dlg.mood) || null, talking: isTalking('me'), squash: P.squash, spin: air ? clamp(P.vx / SPEED, -1, 1) * 0.12 : 0 });
  }
  for (let i = nb; i < R3.blobs.length; i++) R3.blobs[i].visible = false;
  r3StoryFrame(dt, cx);
  // dark scenes: lantern around the player + scene lights
  if (sc.dark && R3.pool.length) {
    const L = R3.pool, lights = sc.lights ? sc.lights() : [];
    L[0].position.set(P.x, -(P.y - 60), 90); L[0].distance = Math.max(sc.playerLight || 200, (P.mods && P.mods.light) || 0) * 2.4; L[0].intensity = 2.2; L[0].color.set(sc.playerLightCol || '#ffe2b0');
    const near = lights.slice().sort((p, q) => Math.abs(p[0] - P.x) - Math.abs(q[0] - P.x));
    for (let i = 1; i < L.length; i++) { const s = near[i - 1]; if (s) { L[i].position.set(s[0], -s[1], 70); L[i].distance = s[2] * 2.4; L[i].intensity = 2.0; L[i].color.set(s[3] || sc.lightCol || '#ffd9a0'); } else L[i].intensity = 0; }
  }
  R3.grade.uniforms.time.value = T % 10;
  R3.renderer.info.autoReset = false; R3.renderer.info.reset();
  R3.composer.render(dt);
}
const _itemTexCache = new Map();
function r3PickupMesh(p) {
  const T3 = THREE, g = new T3.Group();
  if (p.model3d) { K3.into(g, () => p.model3d(K3, p)); return g; }
  if (p.coin && !p.draw) {
    const spin = new T3.Group(); g.add(spin); g.userData.spin = spin;
    const coin = new T3.Mesh(M3.geo('coin', () => { const c = new T3.CylinderGeometry(14, 14, 4.5, 28); c.rotateX(Math.PI / 2); return c; }), M3.std('#f6c445', { metal: 0.4, rough: 0.45, glow: 0.25, emissive: '#ffb020' }));   // (not mirror-bright: a lantern beside it used to flash it white)
    coin.castShadow = true; spin.add(coin);
    const rim = new T3.Mesh(M3.geo('coinrim', () => new T3.TorusGeometry(14, 1.8, 8, 28)), M3.std('#e0a030', { metal: 0.45, rough: 0.42 })); spin.add(rim);
    const star = new T3.Mesh(M3.geo('coinstar', () => { const s = new T3.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 3.4 : 8; (i ? s.lineTo : s.moveTo).call(s, Math.cos(a) * r, -Math.sin(a) * r); } s.closePath(); const e = new T3.ExtrudeGeometry(s, { depth: 6, bevelEnabled: false }); e.translate(0, 0, -3); return e; }), M3.std('#ffe9a0', { metal: 0.8, rough: 0.3, glow: 0.3 })); spin.add(star);
    return g;
  }
  // an item or secret: its 2D icon as a glowing billboard
  const key = p.draw ? 'draw|' + p.key : 'item|' + p.item;
  let tex = _itemTexCache.get(key);
  if (!tex) {
    const cv = document.createElement('canvas'); cv.width = cv.height = 192; const c = cv.getContext('2d'); c.lineJoin = 'round'; c.lineCap = 'round';
    c.translate(96, 96); c.scale(2.2, 2.2);
    try { if (p.draw) p.draw(c, 0); else if (ITEMS[p.item]) { c.scale(0.7, 0.7); c.translate(-32, -32); ITEMS[p.item].icon(c, 0); } } catch (e) { }
    tex = new T3.CanvasTexture(cv); tex.colorSpace = T3.SRGBColorSpace; _itemTexCache.set(key, tex);
  }
  const glow = new T3.Sprite(new T3.SpriteMaterial({ map: glowTex(), color: new T3.Color(p.secret ? '#c8a0ff' : '#ffe6a0'), blending: T3.AdditiveBlending, transparent: true, opacity: 0.7, depthWrite: false }));
  glow.scale.setScalar(110); g.add(glow);
  const spr = new T3.Sprite(new T3.SpriteMaterial({ map: tex, transparent: true })); spr.scale.setScalar(88); g.add(spr);
  return g;
}

// ---------- overlay pass (2D bits drawn over the 3D view, same coordinates) ----------
function drawWorldOverlay(c) {
  const same = R3.vT === T;   // drawn right after r3Frame: use its camera (same shake, no rounding)
  const vx = same ? R3.vx : cam.x + (cam.shakeT > 0 ? (Math.random() - 0.5) * cam.shake : 0), vy = same ? R3.vy : cam.y + (cam.shakeT > 0 ? (Math.random() - 0.5) * cam.shake : 0);
  c.save(); c.translate(-vx, -vy);
  if (scene.over2d) scene.over2d.call(scene, c);
  const acts = activeActors();
  for (const a of acts) if (!r3Has3D(a)) drawActor(c, a);
  for (const h of hazards) if (!h.model3d) h.draw(c);
  if (typeof buildAvatar3D !== 'function' && !(P.hurtT > 0 && Math.floor(T * 16) % 2)) {
    c.save(); c.translate(P.x, P.y); c.scale(AV, AV);
    const air = !P.onGround && !P.climb;
    if (!storyDrawPlayer2D(c)) drawAvatar(c, playerLook(), { facing: P.facing, walk: P.walk, moving: (P.onGround && Math.abs(P.vx) > 30), air, t: T, talking: isTalking('me') });
    c.restore();
  }
  if (petOn() && !PETS[S.pet].model3d) storyDrawPet2D(c);
  drawProjectiles(c);
  drawParticles(c);
  if (P.target != null && !paused) { c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2.5; const r = 8 + Math.sin(T * 8) * 2; ell(c, P.target, P.y + 2, r * 1.6, r * 0.5); c.stroke(); }
  c.restore();
  if (scene.fx) scene.fx(c);
}
function r3Active() { return R3.ok && mode === 'play' && scene && typeof scene.set3d === 'function' && !R3.off; }
