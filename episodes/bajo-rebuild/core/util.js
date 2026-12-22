// core/util.js: shared helpers: deterministic randomness, value noise, easing and procedural textures. Everything is a pure function of its input: no Math.random, no Date.
//   rng(seed) → () => [0, 1) seeded generator · hash2(x, y) → [0, 1) · vnoise(x, y) / fbm(x, y, octaves) → smooth value noise · clamp, lerp, ease, easeOut(t, power), sst(a, b, x) (smoothstep)
//   heightTex(n, fn, strength, rep) / per(f, p) / canvasTex(w, h, draw, opts) → procedural textures · shadow(obj, cast, recv) → sets shadow flags on all meshes of an object
import * as THREE from 'three';

export function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const hash2 = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const sm = t => t * t * (3 - 2 * t);
export function vnoise(x, y) { const xi = Math.floor(x), yi = Math.floor(y), u = sm(x - xi), v = sm(y - yi); return (hash2(xi, yi) * (1 - u) + hash2(xi + 1, yi) * u) * (1 - v) + (hash2(xi, yi + 1) * (1 - u) + hash2(xi + 1, yi + 1) * u) * v; }
export function fbm(x, y, o = 4) { let a = .5, f = 1, s = 0; for (let i = 0; i < o; i++) { s += a * vnoise(x * f, y * f); f *= 2.03; a *= .5; } return s; }
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const sst = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const lerp = (a, b, t) => a + (b - a) * t;
export const ease = t => { t = clamp(t); return t * t * (3 - 2 * t); };
export const easeOut = (t, p = 3) => 1 - Math.pow(1 - clamp(t), p);
// loop21 metode GitHub skevy/wobble + dmnsgn/ressort (MIT): pegas teredam bentuk tertutup,
// murni fungsi dt (deterministik seek, tanpa integrasi state). zeta<1 overshoot lalu settle ke 1.
export function springSettle(dt, zeta = .35, omega = 14) { if (dt <= 0) return 0; const wd = omega * Math.sqrt(1 - zeta * zeta);
  return 1 - Math.exp(-zeta * omega * dt) * (Math.cos(wd * dt) + zeta / Math.sqrt(1 - zeta * zeta) * Math.sin(wd * dt)); }
// loop22 REA 5 fase (skill expressions-and-acting 3b): antisipasi mundur
// 0,25 dtk -> aksi ease-in kubik 0,17 dtk (5 frame) -> impact hold 0,13 dtk
// -> rebound -> settle. Murni fungsi t, puncak 1,08 di impact.
export function phase5(t, t0) { const a = t - t0;
  if (a < -.25 || a > .62) return 0;
  if (a < 0) return -.22 * ease((a + .25) / .25);
  if (a < .17) { const u = a / .17; return -.22 + 1.30 * u * u * u; }
  if (a < .30) return 1.08;
  if (a < .45) return 1.08 - .55 * easeOut((a - .30) / .15);
  return .53 * (1 - ease((a - .45) / .17)); }
// loop22 github_world kchapelier/poisson-disk-sampling (MIT, teknik ditulis
// ulang): titik jarak-minimum variabel, exclusion zone hero/papan/wajah.
// rnd = generator deterministik pemanggil; minD boleh fungsi (x,y)->jarak.
export function poisson2D(rnd, n, w, h, minD, reject = null) { const pts = [];
  for (let tries = 0; pts.length < n && tries < n * 60; tries++) {
    const x = rnd() * w, y = rnd() * h;
    if (reject && reject(x, y)) continue;
    const d = typeof minD === 'function' ? minD(x, y) : minD;
    if (pts.every(([px, py]) => (px - x) ** 2 + (py - y) ** 2 >= d * d)) pts.push([x, y]); }
  return pts; }

// height field fn(u, v) over [0, 1)² → { map (grey colour texture, sRGB), normalMap }; n = texture size in px, strength = normal-map strength, rep = [x, y] texture repeat; seamless if fn is periodic (see per())
export function heightTex(n, fn, strength = 2.2, rep = [1, 1]) {
  const H = new Float32Array(n * n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) H[y * n + x] = fn(x / n, y / n);
  const nd = new Uint8ClampedArray(n * n * 4), cd = new Uint8ClampedArray(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const i = y * n + x, l = H[y * n + (x + n - 1) % n], r = H[y * n + (x + 1) % n], u = H[((y + n - 1) % n) * n + x], d = H[((y + 1) % n) * n + x];
    const nx = (l - r) * strength, ny = (u - d) * strength, k = 1 / Math.hypot(nx, ny, 1);
    nd[i * 4] = (nx * k * .5 + .5) * 255; nd[i * 4 + 1] = (-ny * k * .5 + .5) * 255; nd[i * 4 + 2] = (k * .5 + .5) * 255; nd[i * 4 + 3] = 255;
    const g = 150 + H[i] * 105; cd[i * 4] = cd[i * 4 + 1] = cd[i * 4 + 2] = g; cd[i * 4 + 3] = 255;
  }
  const mk = (data, srgb) => { const t = new THREE.DataTexture(data, n, n, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; };
  return { map: mk(cd, true), normalMap: mk(nd, false) };
}
// periodic wrapper of f(x, y): blends four shifted copies so the result tiles seamlessly with period 1; p = scale (frequency) of f
export const per = (f, p) => (x, y) => { const a = f(x * p, y * p), b = f((x - 1) * p, y * p), c = f(x * p, (y - 1) * p), d = f((x - 1) * p, (y - 1) * p); return (a * (1 - x) + b * x) * (1 - y) + (c * (1 - x) + d * x) * y; };
// texture from a 2D canvas (colour, sRGB): draw(ctx2d, w, h)
export function canvasTex(w, h, draw, { repeat = false, aniso = 8 } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
export const shadow = (o, cast = true, recv = true) => { o.traverse?.(m => { if (m.isMesh) { m.castShadow = cast; m.receiveShadow = recv; } }); return o; };
