// film.js — BAJO REBUILD: DUNIA KAMPUNG beat 9–16 (G4 lolos Omar) +
// DUNIA PERAHU beat 1-2, 8, 17-19 (lepa hero sets/perahu.js, kacamata
// menutup mata frame 0, ikat kontak, lima jam busur matahari in-world,
// sore lentera/keranjang penuh, payoff nol HUD, mirror frame 0).
// Beat 3-7 bawah air = PLACEHOLDER kampung wide drift (gelombang lain).
// Ditulis BARU dari nol (episode lama episodes/bajo READ-ONLY bahan gagal).
// Kampung: 9 rumah bernama fungsi, jetty per-bilah, crowd 8–11 beraktivitas,
// antrean pindai 3 warga, xray limpa dalam proxy torso (Bajo Ø0,34 vs darat
// Ø0,23), chip ×1,5 HANYA beat 12, aliran titik beat 15, memeras beat 16.
// Papan diagram DILARANG. Twist tidak bocor sebelum kata kunci.
import * as THREE from 'three';
import * as L from './core/layout.js';
import { spline, place, seg, ss, focusTrack, focus } from './core/cam.js';
import * as R6 from './cast/figure.js';
import * as A from './cast/acting.js';
import { exOf } from './cast/costumes.js';
import * as CR from './cast/crowd.js';
import { AYAH, ANAK, BALITA, PENELITI, WARGA, TETANGGA, wargaVarian, nelayanVarian, anakVarian } from './cast/costumes_bajo.js';
import { buildVillage } from './sets/village.js';
import * as SEA from './sets/sea.js';
import { gulls, circling } from './props/harbour_life.js';
import { thread } from './props/sail_kit.js';
import { plume } from './kit/steam.js';
import { fade, flash } from './kit/transitions.js';
import { makeLight } from './core/world.js';
import { buildPerahu } from './sets/perahu.js';
import { scanner, probe as makeProbe, kano, keranjang, peti, chipRasio, chipO2, leaderLine, kacamata, kerapuSunu } from './props/bajo_props.js';
import { canvasTex } from './core/util.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), T = L.T, DECK = 1.35;
const env = (t, a, b, c, d) => ss(seg(t, a, b)) * (1 - ss(seg(t, c, d)));
const lerp = (a, b, u) => a + (b - a) * u;
const pingpong = (t, period, phase = 0) => { const u = ((t / period + phase) % 1 + 1) % 1; return u < .5 ? u * 2 : 2 - u * 2; };

export async function build(ctx) {
  ctx.setRange(.1, 4000);
  const W = await SEA.world(ctx, 'sea_day', { center: [0, -6], half: 17, sunDist: 90,
    shallow: { box: [-12, -17, 12, 3], fall: 22, shore: null, col: [.035, .30, .31] } });
  // state kampung terang pastel (fix3/cahaya.md §2): bukan override di atas sea_day mentah
  const seaDay = L.STATES.sea_day;
  L.STATES.bajo_village = { ...seaDay, I: 8.4, env: .46, sky: ['#2f72c8', '#c6e3f6', '#e8ecd8'],
    post: { ...seaDay.post, sat: 1.02, contrast: .70, expo: .97, vig: .14, bloom: .18, rays: .10,
      fogMax: .24, split: .50, shTint: [.93, .96, 1.08], hiTint: [1.06, 1.0, .92], aoRad: .5, aoStr: .65, sharp: .45 } };
  // state cahaya perahu (cahaya.md): pagi pastel + sore emas, bukan sea_day/dawn mentah
  L.STATES.bajo_boat_am = { ...seaDay, I: 8.6, env: .42, sky: ['#2f72c8', '#c6e3f6', '#e8ecd8'],
    post: { ...seaDay.post, sat: 1.0, contrast: .63, expo: 1.01, vig: .16, bloom: .20, rays: .14,
      fogMax: .24, split: .55, shTint: [.93, .96, 1.08], hiTint: [1.06, 1.0, .92], aoRad: .5, aoStr: .65, sharp: .45 } };
  L.STATES.bajo_boat_pm = { ...seaDay, sun: new THREE.Vector3(.90, .20, -.30).normalize(),
    col: [1.0, .86, .64], I: 9.0, env: .60, lamps: 1, fog: ['#b0a8c0', 0.00045, '#ffd2a0'],
    sky: ['#3d5a94', '#ffd9a0', '#2a6a9a'], clouds: .5,
    puppet: { key: [1.0, .90, .74], amb: [.78, .82, 1.0] },
    post: { ...seaDay.post, sat: 1.54, contrast: .67, expo: 1.48, vig: .20, bloom: .26, rays: .18,
      fogMax: .28, split: .70, shTint: [.90, .95, 1.12], hiTint: [1.08, 1.0, .88], aoRad: .5, aoStr: .65, sharp: .45 } };
  ctx.setState('bajo_village', false, true);
  const setLight = makeLight(ctx, { sky: null });   // sky.blend manual: nama state kustom tidak dikenal sky_sea
  if (W.sky && W.sky.bake) { W.sky.set('day'); W.sky.bake('bajo_village'); W.sky.bake('bajo_boat_am');
    W.sky.set('dawn'); W.sky.bake('bajo_boat_pm'); W.sky.set('day'); }
  if (W.sky && W.sky.U) { W.sky.U.uHor.value.setRGB(.82, .84, .66); W.sky.U.uSeaFar.value.setRGB(.08, .27, .36); }
  const bounce = new THREE.DirectionalLight(0xbfe3dd, 1.35);   // pantulan air dari depan-bawah
  bounce.position.set(-2, -3, 9); ctx.scene.add(bounce, bounce.target);
  const hemi = new THREE.HemisphereLight(0xcfe4f2, 0x8a7a5e, .45); ctx.scene.add(hemi);
  const sea = W.sea, sky = W.sky;
  const village = buildVillage(ctx);
  plume(ctx, { pos: village.anim.chimney.toArray(), dir: [.32, 1.05, .1], n: 30, life: 6.5, r0: .16, r1: 1.5, spread: .16, wind: [.22, 0, .05], dens: .34, seed: 7 });
  const birds = gulls(ctx, 6); ctx.scene.add(birds.group);
  const birdPath = circling({ center: [-2, 0, -9], radius: 11, height: 9.5, speed: .3, spread: 3.5 });
  const birdPathBoat = circling({ center: [-1, 0, -4], radius: 10, height: 8.6, speed: .34, spread: 3 });
  const birdPathSore = circling({ center: [-1, 0, -4], radius: 9.5, height: 7.4, speed: .30, spread: 2.6 });
  const dip = fade(ctx); const glint = flash(ctx);

  // ── perahu: lepa ayah kiri (bob gelombang asli), kano foreground kanan, kano jauh ──
  const lepa = kano(ctx, { col: '#2e6a72', len: 5.0 }); lepa.group.position.set(-5.7, 0, -1.55); lepa.group.rotation.y = .5; ctx.scene.add(lepa.group);
  const kanoFg = kano(ctx, { col: '#7a5a3a', len: 4.2 }); kanoFg.group.position.set(6.6, 0, -1.7); kanoFg.group.rotation.y = -.42; ctx.scene.add(kanoFg.group);
  const kanoFar = kano(ctx, { col: '#4a6a72', len: 4.4 }); ctx.scene.add(kanoFar.group);
  const kanoMid = kano(ctx, { col: '#8a5a44', len: 4.2 }); kanoMid.group.position.set(3.9, 0, -.75); kanoMid.group.rotation.y = -.55; ctx.scene.add(kanoMid.group);
  const kanoLeft = kano(ctx, { col: '#4a6a72', len: 3.6 }); kanoLeft.group.position.set(-3.55, 0, .72); kanoLeft.group.rotation.y = 1.08; ctx.scene.add(kanoLeft.group);
  { const coil = new THREE.Mesh(new THREE.TorusGeometry(.20, .07, 8, 22), new THREE.MeshStandardMaterial({ color: '#5c5a48', roughness: .95 }));
    coil.rotation.x = Math.PI / 2; coil.scale.y = .55; coil.position.set(.15, .34, 0); kanoLeft.group.add(coil); }
  // ── LEPA HERO dunia perahu + kacamata hero + kerapu sunu (beat 1-2,8,17-19) ──
  const perahu = buildPerahu(ctx, { sea }); ctx.scene.add(perahu.group);
  const gog = kacamata(ctx); ctx.scene.add(gog.group);
  const kerapu = kerapuSunu(ctx); kerapu.group.visible = false; ctx.scene.add(kerapu.group);
  const boatActive = t => t < 8.72 || (t >= 22.28 && t < 24.74) || t >= 48.1;
  const basketFg = keranjang(ctx, .3); basketFg.position.set(-3.15, DECK + .04, -2.42); ctx.scene.add(basketFg);
  // papan nama kampung di jetty (benda dunia, bukan overlay)
  { const tex = canvasTex(640, 200, (c, w, h) => { c.fillStyle = '#274b52'; c.fillRect(0, 0, w, h);
      c.strokeStyle = '#e8dcc0'; c.lineWidth = 8; c.strokeRect(12, 12, w - 24, h - 24);
      c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '800 58px sans-serif'; c.fillText('KAMPUNG BAJO', w / 2, 84);
      c.font = '600 40px sans-serif'; c.fillStyle = '#f2d8a0'; c.fillText('JAYA BAKTI — SULAWESI TENGAH', w / 2, 152); });
    const post = new THREE.Mesh(new THREE.CylinderGeometry(.05, .06, 1.9, 10), new THREE.MeshStandardMaterial({ color: '#5e4226', roughness: .9 }));
    post.position.set(6.95, DECK + .95, -4.35); post.castShadow = true; ctx.scene.add(post);
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.55, .48, .05), new THREE.MeshStandardMaterial({ color: '#274b52', roughness: .8 }));
    board.position.set(6.95, DECK + 1.72, -4.35); board.rotation.y = -.18; board.castShadow = true; ctx.scene.add(board);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .44), new THREE.MeshStandardMaterial({ map: tex, roughness: .75 }));
    face.position.set(6.95 - Math.sin(-.18) * .03, DECK + 1.72, -4.35 + Math.cos(-.18) * .03); face.rotation.y = -.18; ctx.scene.add(face); }

  // ── meja pindai: peti + scanner + tas alat ──
  const meja = peti(ctx, .66); meja.position.set(.72, DECK + .04, -3.86); meja.rotation.y = .12; ctx.scene.add(meja);
  const scan = scanner(ctx); scan.group.position.set(.72, DECK + .56, -3.86); scan.group.rotation.y = .12; ctx.scene.add(scan.group);
  { const gelTube = new THREE.Group(); // tabung gel terbuka di peti samping scanner
    const tubeBody = new THREE.Mesh(new THREE.CylinderGeometry(.035, .04, .17, 14),
      new THREE.MeshStandardMaterial({ color: '#e8e4da', roughness: .5 }));
    tubeBody.rotation.z = Math.PI / 2.3; gelTube.add(tubeBody);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .035, 12),
      new THREE.MeshStandardMaterial({ color: '#1f5a5e', roughness: .6 }));
    cap.position.set(.1, -.035, .05); gelTube.add(cap);
    gelTube.position.set(.38, DECK + .60, -3.72); ctx.scene.add(gelTube); }
  const gelDrops = [0, 1, 2].map(() => { const d = new THREE.Mesh(new THREE.SphereGeometry(.028, 12, 9),
    new THREE.MeshPhysicalMaterial({ color: '#cfe8ee', roughness: .05, transparent: true, opacity: .8, envMapIntensity: 1.8 }));
    d.scale.set(1, .55, .4); d.visible = false; d.renderOrder = 28; ctx.scene.add(d); return d; });
  const tas = peti(ctx, .44); tas.position.set(1.18, DECK + .04, -3.55); tas.rotation.y = -.4; ctx.scene.add(tas);
  const probe = makeProbe(ctx); ctx.scene.add(probe.group);
  const cable = thread(ctx, { r: .014, col: '#20242a' });
  const chipDarat = chipRasio(ctx, 'DARAT', '1,0×', '#9a5a52', false); ctx.scene.add(chipDarat);
  const chipBajo = chipRasio(ctx, 'BAJO', '1,5×', '#c23b2e', true); ctx.scene.add(chipBajo);
  const chipO2sp = chipO2(ctx); ctx.scene.add(chipO2sp);
  const leadDarat = leaderLine(ctx), leadBajo = leaderLine(ctx), leadO2 = leaderLine(ctx);
  // caping di tangan tetangga beat 12 (kamera.md §4) + tombak ayah beat 16
  const caping = new THREE.Group();
  { const cone = new THREE.Mesh(new THREE.ConeGeometry(.34, .17, 26, 1, true),
      new THREE.MeshStandardMaterial({ color: '#cbb27a', roughness: .9, side: THREE.DoubleSide }));
    cone.castShadow = true; caping.add(cone);
    for (const rr of [.13, .22, .30]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(rr, .008, 6, 30),
      new THREE.MeshStandardMaterial({ color: '#9a844e', roughness: .9 }));
      ring.rotation.x = Math.PI / 2; ring.position.y = .085 - rr * .5; caping.add(ring); }
    caping.visible = false; ctx.scene.add(caping); }
  const tombak = new THREE.Group();
  { const shaft = new THREE.Mesh(new THREE.CylinderGeometry(.016, .022, 2.0, 9),
      new THREE.MeshStandardMaterial({ color: '#8a6a42', roughness: .85 }));
    shaft.rotation.z = Math.PI / 2; shaft.position.x = .55; shaft.castShadow = true; tombak.add(shaft);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(.032, .3, 10),
      new THREE.MeshStandardMaterial({ color: '#c6cad2', metalness: .85, roughness: .3 }));
    tip.rotation.z = -Math.PI / 2; tip.position.x = 1.68; tombak.add(tip);
    tombak.visible = false; ctx.scene.add(tombak); }

  // ── aktor ──
  const actor = (def, keys, seed) => { const p = R6.make(ctx, def);
    const ex = R6.exprTrack(keys.map(([t, n, d]) => [t, exOf(def, n, R6.EX), d ?? .2]), seed);
    return { p, def, ex, S: null, seed,
      draw(S, t, lookAt) { this.S = S; const e = ex(t);
        p.draw({ ...S, E: S.E ? { ...e.E, ...S.E } : e.E, sq: e.sq, ...(lookAt ? { lookAt } : {}) }, { t }); } }; };
  const FOKUS = { open: .45, squint: .35, browTilt: .4, smile: .05 };
  const LEGA = { open: .20, squint: .80, browTilt: -.2, smile: .70 };
  const ayah = actor(AYAH, [[0, 'proud'], [2.66, 'smile'], [3.9, 'proud'], [5.18, 'calm'], [5.66, 'smile'],
    [6.52, FOKUS], [7.46, 'smile'], [8.22, 'grin'], [24.7, 'smile'], [42.3, 'calm'], [46.42, 'effort'], [47.7, 'smile'],
    [48.1, 'effort'], [49.88, 'grin'], [50.4, 'proud'], [51.06, 'grin'], [51.3, LEGA], [52.82, 'proud'],
    [53.34, 'calm'], [54.08, 'smile'], [55.2, 'proud'], [55.98, 'smile'], [56.44, 'calm']], 3);
  const anak = actor(ANAK, [[0, 'smile'], [2.16, 'grin'], [3.9, 'surprise'], [5.18, 'smile'], [5.66, 'surprise'],
    [6.52, 'worry'], [7.46, 'smile'], [7.94, 'grin'], [22.28, 'surprise'], [22.56, 'think'], [23.54, 'surprise'],
    [23.7, 'grin'], [24.42, 'smile'], [26.1, 'surprise'], [27.4, 'grin'], [32.76, 'surprise'], [35.75, 'surprise'],
    [36.65, 'laugh'], [38.6, 'think'], [41.76, 'grin'], [44.26, 'surprise'], [46.42, 'worry'], [47.7, 'smile'],
    [48.1, 'worry'], [48.98, 'surprise'], [49.88, 'laugh'], [50.4, 'grin'], [51.06, 'smile'], [51.74, 'surprise'],
    [52.82, 'smile'], [53.34, 'think'], [54.56, 'surprise'], [55.2, 'smile'], [55.98, 'grin']], 5);
  const balita = actor(BALITA, [[0, 'grin'], [26.1, 'laugh'], [27.4, 'grin']], 7);
  const ibu = actor(wargaVarian(0), [[0, 'smile'], [26.1, 'grin'], [42.3, 'smile']], 9);
  const peneliti = actor(PENELITI, [[0, 'calm'], [28.48, 'surprise'], [29.54, 'think'], [32.76, 'smile'], [35.68, 'surprise'], [36.58, 'grin'], [38.6, 'calm'], [41.76, 'surprise'], [42.3, 'smile'], [45.06, 'calm']], 11);
  const warga = actor(WARGA, [[0, 'smile'], [32.76, 'worry'], [33.6, 'grin'], [35.71, 'surprise'], [36.61, 'laugh'], [39.5, 'smile'], [43.74, 'calm'], [44.26, 'smile']], 13);
  const tetangga = actor(TETANGGA, [[0, 'proud'], [35.71, 'surprise'], [36.65, 'worry'], [37.96, 'proud'], [38.32, 'worry'], [39.54, 'calm']], 15);
  const warga2 = actor(wargaVarian(3), [[0, 'calm'], [40.64, 'smile'], [41.76, 'laugh'], [42.32, 'grin']], 17);
  const queue = [actor(wargaVarian(1), [[0, 'calm'], [33.46, 'smile'], [35.75, 'surprise'], [36.68, 'grin']], 19),
    actor(wargaVarian(2), [[0, 'smile'], [37, 'grin']], 21),
    actor(nelayanVarian(0), [[0, 'calm'], [37, 'smile']], 23)];
  const queueKid = actor(anakVarian(1), [[0, 'smile'], [37, 'laugh']], 25);
  const bg = {
    carrier: actor(wargaVarian(4), [[0, 'calm'], [37, 'smile']], 27),
    netMan: actor(nelayanVarian(1), [[0, 'calm']], 29),
    bridgeKid: actor(anakVarian(0), [[0, 'grin'], [37, 'laugh']], 31),
    warungA: actor(nelayanVarian(2), [[0, 'smile'], [28.48, 'surprise'], [30, 'grin'], [37, 'laugh']], 33),
    warungB: actor(wargaVarian(5), [[0, 'grin'], [28.48, 'surprise'], [37, 'smile']], 35),
    sander: actor(nelayanVarian(3), [[0, 'effort'], [37, 'calm']], 37),
    weaver: actor(wargaVarian(6), [[0, 'calm'], [37, 'smile']], 39),
    windowKid: actor(anakVarian(2), [[0, 'smile'], [37, 'grin']], 41),
    fisher: actor(nelayanVarian(4), [[0, 'calm']], 43),
  };
  const crowd = CR.make(ctx, { n: 4, layout: 'group', origin: [4.6, DECK, -3.55], yaw: 1.35, mode: 'mill', gap: [.85, .85],
    defs: i => [wargaVarian(0), nelayanVarian(2), wargaVarian(3), anakVarian(1)][i], seed: 4, spread: 1.15, area: .42 });
  // mill crowd dimatikan beat 9-16 (fix4/crowd.md): tidak ada react massal/cheer twist
  const carrierBasket = keranjang(ctx, .27); ctx.scene.add(carrierBasket);
  const fishRod = new THREE.Group(); { const rod = new THREE.Mesh(new THREE.CylinderGeometry(.008, .014, 2.3, 8),
    new THREE.MeshStandardMaterial({ color: '#6e5638', roughness: .85 })); rod.position.y = 1.15; fishRod.add(rod); }
  ctx.scene.add(fishRod); const fishLine = thread(ctx, { r: .0035, col: '#e8e8e8' });

  // ── XRAY proxy torso + limpa + aliran titik + gate sweep ──
  // Batas teknis jujur: kit/xray.js tidak menggambar di atas puppet (alpha 0),
  // jadi proxy torso non-puppet dengan shader sweep/fresnel sendiri (fork
  // minimal yang diizinkan world_village §5.1, dibuktikan still uji).
  // geometri limpa anatomi satuan (xray_limpa.md §3): pipih kacang + lekuk hilum
  const spleenGeo = (() => { const g = new THREE.SphereGeometry(.5, 48, 32), pos = g.attributes.position;
    const hilum = new Float32Array(pos.count);
    const sst = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
    for (let i = 0; i < pos.count; i++) { let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const taper = 1 - .26 * sst(.05, .5, x) - .08 * sst(.05, .5, -x);
      y *= .60 * taper; z *= .32 * taper;
      const bend = .095 * (1 - Math.pow(2 * x, 2)); y += bend * (.5 - y / .6);
      const gH = Math.exp(-Math.pow((x - .04) / .20, 2)) * sst(-.02, -.18, y) * (y < -.02 ? 1 : sst(.02, -.02, y));
      const gH2 = Math.exp(-Math.pow((x - .04) / .20, 2)) * Math.min(1, Math.max(0, (-y - .02) / .16));
      y += .15 * gH2; z *= 1 - .45 * gH2; hilum[i] = gH2; pos.setXYZ(i, x, y, z); }
    g.setAttribute('aHilum', new THREE.BufferAttribute(hilum, 1)); g.computeVertexNormals(); return g; })();
  function xraySubject() {
    const U = { uK: { value: 0 }, uSweep: { value: -10 }, uSweepOn: { value: 0 }, uTime: ctx.U.time, uSqueeze: { value: 0 } };
    const group = new THREE.Group(); group.visible = false; ctx.scene.add(group);
    const reveal = `uniform float uK, uSweep, uSweepOn; varying vec3 vW;
      float revealK(){ float band = smoothstep(.36, .12, abs(vW.x - uSweep)); return uK * mix(1., band, uSweepOn); }`;
    const vHead = `varying vec3 vW, vN, vV; varying vec3 vLocal; attribute float aHilum; varying float vHilum;
      void main(){ vec4 w = modelMatrix * vec4(position,1.); vW = w.xyz; vLocal = position; vHilum = aHilum;
        vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz);
        gl_Position = projectionMatrix * viewMatrix * w; }`;
    // jendela torso rongga gelap feather elips (fix4/xray.md §3), order 23 di belakang organ
    const torsoMat = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, side: THREE.FrontSide,
      vertexShader: 'varying vec3 vW, vN, vV, vLocal; void main(){ vec4 w = modelMatrix * vec4(position,1.); vW = w.xyz; vLocal = position; vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `uniform float uTime; ${reveal} varying vec3 vN, vV, vLocal;
        void main(){ float a = revealK(); if (a < .01) discard;
          float fr = pow(1. - abs(dot(normalize(vN), normalize(vV))), 2.2);
          float grad = smoothstep(-.2, .24, vLocal.y);
          vec3 col = mix(vec3(.006,.025,.045), vec3(.012,.045,.075), grad);
          col *= 1. - .25 * fr; col *= 1. + .02 * sin(vW.y * 140. - uTime * 6.);
          float d = length(vec2(vLocal.x / .175, (vLocal.y - .02) / .22));
          gl_FragColor = vec4(col, a * .88 * smoothstep(1.02, .84, d)); }` });
    const prof = [[.155, -.20], [.175, -.10], [.175, .04], [.165, .15], [.135, .21], [.085, .24]]
      .map(([r, y]) => new THREE.Vector2(r, y));
    const torso = new THREE.Mesh(new THREE.LatheGeometry(prof, 36), torsoMat);
    torso.scale.set(1, 1, .45); torso.position.set(0, 0, 0); torso.renderOrder = 23; torso.frustumCulled = false; group.add(torso);
    // material organ v2: gradasi + diffuse normal + tepi gelap (+ taper iga via uv)
    const organMat = (colA, colB, alpha, taper = 0) => new THREE.ShaderMaterial({
      uniforms: { ...U, uColA: { value: new THREE.Color(colA) }, uColB: { value: new THREE.Color(colB || colA) },
        uA: { value: alpha }, uTaper: { value: taper } },
      transparent: true, depthWrite: false,
      vertexShader: `varying vec3 vW, vN, vV, vLocal; varying vec2 vUv;
        void main(){ vec4 w = modelMatrix * vec4(position,1.); vW = w.xyz; vLocal = position; vUv = uv;
          vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz);
          gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `${reveal} uniform vec3 uColA, uColB; uniform float uA, uTaper;
        varying vec3 vN, vV, vLocal; varying vec2 vUv;
        void main(){ float a = revealK() * uA; if (a < .01) discard;
          vec3 n = normalize(vN), v = normalize(vV), sun = normalize(vec3(.85,.4,.35));
          float g = smoothstep(-.3, .3, vLocal.y);
          vec3 col = mix(uColB, uColA, g);
          col *= .78 + .34 * max(dot(n, sun), 0.);
          col = mix(col, uColB * .45, pow(1. - abs(dot(n, v)), 2.5) * .5);
          if (uTaper > .5) a *= smoothstep(0., .18, vUv.x) * smoothstep(1., .82, vUv.x);
          gl_FragColor = vec4(col, a); }` });
    const organ = (sx, sy, sz, x, y, z, colA, colB, alpha, rz = 0, order = 24) => {
      const m = new THREE.Mesh(spleenGeo, organMat(colA, colB, alpha));
      m.scale.set(sx, sy, sz); m.position.set(x, y, z); m.rotation.z = rz; m.renderOrder = order; m.frustumCulled = false; group.add(m); return m; };
    organ(.27, .26, .10, .088, .145, .055, '#a8c8d4', '#4a7688', .96, -1.25);   // paru kiri terang
    organ(.27, .26, .10, -.088, .145, .055, '#a8c8d4', '#4a7688', .96, 1.25);   // paru kanan
    organ(.135, .17, .09, .028, .105, .085, '#d07a6e', '#8a3d42', .97, 2.6, 26); // jantung
    organ(.20, .15, .08, -.078, -.06, .05, '#b57a5c', '#6e4034', .92, -.18);      // hati
    for (let i = 0; i < 4; i++) { const v = new THREE.Mesh(new THREE.CapsuleGeometry(.018, .05, 3, 8), organMat('#d8e2e6', '#9ab0b8', .50));
      v.position.set(0, .21 - i * .11, -.01); v.renderOrder = 24; group.add(v); }   // tulang belakang
    const tubeLocal = (pts, r, colA, colB, alpha, order = 26, taper = 0) => {
      const curve = new THREE.CatmullRomCurve3(pts.map(p => V(...p)));
      const m = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, r, 7), organMat(colA, colB, alpha, taper));
      m.renderOrder = order; m.frustumCulled = false; group.add(m); return m; };
    tubeLocal([[-.17, -.005, .06], [-.09, .035, .07], [0, .045, .075], [.09, .035, .07], [.17, -.005, .06]], .010, '#cfe3ea', '#8fb0bc', .75, 25); // diafragma
    for (const yy of [.20, .135, .07]) for (const sg of [-1, 1])     // iga 3 pasang busur parsial gap sternum
      tubeLocal([[sg * .16, yy, .05], [sg * .165, yy - .015, .085], [sg * .12, yy - .028, .11], [sg * .06, yy - .035, .12]],
        .006, '#e6d9bd', '#b8a67e', .62, 25, 1);
    for (const sg of [-1, 1]) for (const [ex, ey] of [[.10, .21], [.13, .13], [.10, .06]])  // bronkus gelap di paru terang
      tubeLocal([[sg * .035, .13, .07], [sg * ex * .7, (ey + .13) / 2, .07], [sg * ex, ey, .07]], .006, '#2c4f5e', '#1c3642', .55, 25);
    tubeLocal([[0, .15, .09], [-.01, .185, .09], [-.045, .16, .085], [-.04, .10, .08]], .013, '#e8a06a', '#c47a4a', .95, 27); // lengkung aorta
    tubeLocal([[.055, .19, .08], [.055, .13, .08]], .010, '#c96a5e', '#9a4a42', .85, 27); // vena kava
    tubeLocal([[-.15, -.03, .085], [-.08, -.055, .09], [-.02, -.075, .085]], .005, '#4a2a20', '#331c14', .6, 25); // fisura hati
    tubeLocal([[-.01, .06, .05], [-.01, -.16, .05]], .011, '#d98a6a', '#a86a4a', .80, 24); // aorta turun
    // limpa shader pulp marun (bukan balon emissive)
    const spleenMat = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: true,
      vertexShader: vHead,
      fragmentShader: `uniform float uSqueeze; ${reveal} varying vec3 vN, vV, vLocal; varying float vHilum;
        void main(){ float a = revealK(); if (a < .01) discard;
          vec3 n = normalize(vN), v = normalize(vV), sun = normalize(vec3(.85,.4,.35));
          float g = smoothstep(-.3, .3, vLocal.y);
          vec3 col = mix(vec3(.34,.06,.11), vec3(.62,.13,.18), g);
          col = mix(col, vec3(.78,.20,.24), smoothstep(.12,.3,vLocal.y) * .55);
          col *= 1. - .45 * vHilum;
          float pulp = sin(vLocal.x * 90. + sin(vLocal.y * 70.) * 2.) * sin(vLocal.y * 80.);
          col *= 1. + .045 * pulp;
          col *= .55 + .45 * max(dot(n, sun), 0.);
          col += pow(max(dot(reflect(-sun, n), v), 0.), 60.) * .16 * vec3(1.,.75,.6);
          col = mix(col, vec3(.16,.03,.06), pow(1. - abs(dot(n, v)), 2.5) * .55);
          col *= 1. + .18 * uSqueeze;
          col *= 1. - .10 * uSqueeze * vHilum * (.5 + .5 * sin(vLocal.x * 140.));
          gl_FragColor = vec4(col, a); }` });
    const spleen = new THREE.Mesh(spleenGeo, spleenMat);
    spleen.position.set(.045, -.04, .105); spleen.rotation.z = -.62; spleen.renderOrder = 26; spleen.frustumCulled = false; group.add(spleen);
    // pembuluh hilum: vena (jalur aliran) + arteri sejajar
    const veinPts = [[.01, -.13, .09], [-.01, -.05, .1], [.005, .02, .1], [.03, .075, .09]];
    const vein = tubeLocal(veinPts, .0095, '#e07856', '#b8563a', .95, 27);
    tubeLocal(veinPts.map(([x, y, z]) => [x - .016, y - .022, z - .008]), .007, '#e8a06a', '#c47a4a', .90, 27);
    const flowCurve = new THREE.CatmullRomCurve3(veinPts.map(p => V(...p)));
    const dots = []; const dotMat = new THREE.MeshBasicMaterial({ color: '#ff6a4d', transparent: true, opacity: .95 });
    for (let i = 0; i < 18; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(.011, 8, 6), dotMat.clone());
      d.renderOrder = 26; d.frustumCulled = false; d.visible = false; group.add(d); dots.push(d); }
    const gateMat = new THREE.MeshBasicMaterial({ color: '#54d8ff', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false });
    const gates = [0, 1].map(() => { const gm = new THREE.Mesh(new THREE.PlaneGeometry(.5, .72), gateMat);
      gm.rotation.y = Math.PI / 2; gm.renderOrder = 27; gm.frustumCulled = false; ctx.scene.add(gm); return gm; });
    const ruler = new THREE.Group(); ruler.position.set(.045, -.27, .1); ruler.renderOrder = 26; group.add(ruler);
    const rulerMat = new THREE.MeshBasicMaterial({ color: '#f2d8a0', transparent: true, opacity: 0 });
    const rbar = new THREE.Mesh(new THREE.BoxGeometry(1, .012, .012), rulerMat); ruler.add(rbar);
    const rticks = [-.5, .5].map(dx => { const tk = new THREE.Mesh(new THREE.BoxGeometry(.012, .045, .012), rulerMat);
      tk.position.x = dx; ruler.add(tk); return tk; });
    ruler.visible = false;
    return { U, group, torso, spleen, vein, dots, flowCurve, gates, gateMat, ruler, rbar, rticks, rulerMat,
      center: V(0, -9, 0), spleenPos: V(0, -9, 0) };
  }
  const xrWarga = xraySubject(), xrTetangga = xraySubject(), xrWarga2 = xraySubject(), xrAyah = xraySubject();
  function placeXray(xr, act, { k, dia, sweepX = -10, gateK = 0, flow = 0, t = 0, squeeze = 1, rulerK = 0 }) {
    const J = act.p.J; if (!J) { xr.group.visible = false; return; }
    const center = J.Mid.clone().lerp(J.N, .08);
    xr.center.copy(center);
    const m = new THREE.Matrix4().makeBasis(J.Lc, J.Tup, J.Fc);
    xr.group.quaternion.setFromRotationMatrix(m);
    xr.group.position.copy(center);
    xr.group.visible = k > .01;
    xr.U.uK.value = k; xr.U.uSweep.value = sweepX; xr.U.uSweepOn.value = gateK > .01 ? 1 : 0;
    const press = Math.min(1, Math.max(0, 1 - squeeze));
    xr.U.uSqueeze.value = press;
    // skala seragam = dia persis; memeras gepeng tebal, tidak meninggi
    xr.spleen.scale.set(dia * (1 - .16 * press), dia * (1 - .05 * press), dia * (1 - .34 * press));
    xr.spleen.visible = dia > .01;
    xr.spleenPos.copy(center).addScaledVector(J.Lc, .045).addScaledVector(J.Tup, -.04).addScaledVector(J.Fc, .105);
    xr.vein.scale.set(1 + .25 * press, 1, 1);
    xr.dots.forEach((d, i) => { if (flow <= .01) { d.visible = false; return; }
      const speed = .35 + .45 * press;
      const u = ((t * speed + i / xr.dots.length) % 1 + 1) % 1;
      const p = xr.flowCurve.getPoint(u), tan = xr.flowCurve.getTangent(u);
      d.position.copy(p);
      d.quaternion.setFromUnitVectors(V(0, 0, 1), tan);
      const sc = flow * (.55 + .8 * Math.sin(u * Math.PI));
      d.scale.set(Math.max(.01, sc * .8), Math.max(.01, sc * .8), Math.max(.01, sc * 1.8));
      d.material.opacity = Math.sin(Math.PI * u) * .95 * Math.min(1, flow);
      d.visible = true; });
    xr.gateMat.opacity = gateK * .26;
    xr.gates[0].position.set(sweepX + .3, center.y, center.z); xr.gates[1].position.set(sweepX - .3, center.y, center.z);
    xr.gates.forEach(gm => gm.visible = gateK > .01);
    const projW = dia * 1.16;
    xr.ruler.visible = rulerK > .01; xr.rulerMat.opacity = rulerK * .9;
    xr.rbar.scale.x = projW; xr.rticks[0].position.x = -projW / 2; xr.rticks[1].position.x = projW / 2;
  }

  // ── kamera: segmen per shot, cut terdaftar di kata kunci (camera_plan §3) ──
  const segCam = (keys) => spline(keys, true);
  const CAMS = [
    // PERAHU beat 1: medium ayah kacamata menutup mata -> push mendarat kata "kacamata" 1,74 -> arc anak
    [0, segCam([[0, -.72, 1.56, 6.10, .18, 1.06, 1.78, 50],
                [1.02, -.58, 1.46, 5.70, .14, 1.14, 1.80, 51],
                [1.74, -.42, 1.48, 5.28, .10, 1.10, 1.82, 52],
                [2.66, -.18, 1.40, 5.18, .22, 1.14, 1.80, 52],
                [3.90, .05, 1.38, 5.20, .30, 1.10, 1.76, 52]])],
    // beat 1 wide analogi lima jam: busur matahari pagi->sore, tilt ke permukaan
    [3.90, segCam([[3.90, -4.6, 3.9, 12.8, .2, .75, 1.55, 54],
                [5.06, -3.9, 3.4, 12.2, .2, .70, 1.60, 54],
                [5.66, -3.4, 2.9, 11.4, .15, .55, 1.75, 54]])],
    // PERAHU beat 2: ikat kacamata, push medium-close dua figur
    [5.66, segCam([[5.66, -.55, 1.52, 5.82, .34, 1.07, 1.78, 52],
                [6.84, -.38, 1.42, 5.55, .40, 1.14, 1.76, 52],
                [8.22, -.22, 1.38, 5.32, .45, 1.10, 1.74, 52],
                [8.72, -.12, 1.42, 5.25, .48, 1.00, 1.72, 52]])],
    // PLACEHOLDER beat 3-7 bawah air (belum dibangun gelombang ini): kampung wide drift
    [8.72, segCam([[8.72, -8.5, 3.6, 8.0, -1, 2.2, -5, 55], [16, 2.0, 3.3, 9.4, 0, 2.1, -5, 54],
                [22.28, 5.5, 3.2, 9.2, 0, 2.1, -5, 54]])],
    // PERAHU beat 8: anak + riak kosong, push mendarat "latihan" 23,70, drift membuka
    [22.28, segCam([[22.28, .18, 1.38, 5.42, .68, 1.00, 1.70, 52],
                [23.70, .34, 1.34, 5.15, .70, 1.02, 1.70, 52],
                [24.74, .52, 1.34, 5.28, .55, 1.00, 1.72, 52]])],
    [24.74, segCam([[24.74, 2.5, 3.0, 10.5, -2.5, 1.6, -4.5, 54],
                [25.40, -.2, 2.2, 6.2, -3.6, .9, -2.2, 54],
                [26.10, -1.55, 1.95, 3.10, -4.35, .55, -1.20, 53],
                [27.40, -2.15, 1.80, 2.35, -4.45, .50, -1.10, 52]])], // 9 wide->balita (r1: kamera rendah menumpuk)
    [27.40, segCam([[27.40, -2.15, 1.80, 2.35, -4.45, .50, -1.10, 52],
                [27.90, -1.75, 2.10, 2.2, -1.2, 1.45, -2.6, 53],
                [28.48, -1.15, 2.40, 2.50, .25, 1.95, -3.65, 54],
                [29.54, -.35, 2.50, 3.9, .35, 1.98, -3.75, 56],
                [30.66, .35, 2.55, 5.2, .45, 1.98, -3.8, 58, .55]])], // 10 arc->pull-back reveal kontinu
    [30.66, segCam([[30.66, .35, 2.55, 5.2, .45, 1.98, -3.8, 58, .55],
                [32.30, -.25, 2.42, 3.2, .35, 2.0, -3.8, 57],
                [33.46, -.55, 2.30, 1.75, .15, 1.95, -3.70, 55],
                [34.34, -1.05, 2.26, .85, -.15, 2.04, -3.6, 54]])], // 11 antrean utuh -> push detail
    [34.34, segCam([[34.34, -.02, 2.58, .42, 0, 2.12, -3.55, 56],
                [35.68, .02, 2.56, .36, 0, 2.12, -3.55, 56],
                [37.22, .06, 2.54, .30, .02, 2.11, -3.55, 56]])], // 12 CUT frontal twist (r2 dekat, r3 jauh: tengah)
    [37.22, segCam([[37.22, -5.85, 2.02, -.85, -8.65, 1.55, -4.55, 50],
                [38.40, -5.95, 2.00, -.95, -8.65, 1.53, -4.55, 50],
                [39.54, -6.05, 1.98, -1.05, -8.65, 1.51, -4.55, 50]])], // 13 CUT tetangga darat (tepi_bawah; terbaik dari 4 kamera yang diuji still)
    [39.54, segCam([[39.54, 5.45, 3.05, 7.8, 2.6, 1.95, -4.55, 53],
                [41.40, 4.95, 2.75, 4.9, 3.2, 2.02, -4.25, 52],
                [42.32, 4.65, 2.60, 3.0, 3.55, 2.08, -4.10, 51]])], // 14 CUT wide->medium rak ikan
    [42.32, segCam([[42.32, 1.25, 2.62, 1.15, -.35, 2.15, -3.55, 52],
                [44.26, 1.18, 2.60, 1.0, -.37, 2.16, -3.55, 51],
                [45.06, 1.12, 2.58, .88, -.38, 2.16, -3.55, 51]])], // 15 CUT torso warga medium
    [45.06, segCam([[45.06, 4.15, 1.85, 3.35, .75, .72, -.80, 51],
                [46.42, 4.05, 1.80, 3.2, .75, .70, -.80, 50],
                [48.10, 3.95, 1.75, 3.05, .76, .68, -.80, 50]])], // 16 dip->ayah memeras
    // PERAHU beat 17: wide sore -> push satu arah ayah naik bawa ikan
    [48.1, segCam([[48.10, -4.8, 3.4, 12.2, .2, .95, 1.60, 54],
                [49.22, -1.45, 1.9, 6.9, .15, 1.02, 1.80, 53],
                [49.88, -.75, 1.55, 5.72, .18, 1.08, 1.82, 52],
                [51.06, -.55, 1.52, 5.82, .30, 1.04, 1.78, 52]])],
    // beat 18 kontinu (tanpa cut): push detail kacamata terangkat
    [51.06, segCam([[51.06, -.55, 1.52, 5.82, .30, 1.04, 1.78, 52],
                [52.14, -.38, 1.42, 5.45, .16, 1.16, 1.82, 52],
                [53.34, -.28, 1.48, 5.28, .24, 1.08, 1.80, 52]])],
    // beat 19 kontinu: pull-back mendarat komposisi frame 0 di "lahir" 55,98, hold hidup
    [53.34, segCam([[53.34, -.28, 1.48, 5.28, .24, 1.08, 1.80, 52],
                [54.56, -.45, 1.45, 5.60, .22, 1.12, 1.79, 51],
                [55.98, -.72, 1.56, 6.10, .18, 1.06, 1.78, 50],
                [57.17, -.66, 1.54, 6.05, .20, 1.05, 1.78, 50]])],
  ];
  const camAt = t => { let c = CAMS[0][1]; for (const [t0, s] of CAMS) if (t >= t0) c = s; return c(t); };
  const FT = focusTrack([
    [0, [.06, 1.24, 1.84], { look: 'full', pull: .1 }], [1.74, [.06, 1.24, 1.84], { look: 'close', pull: .5 }],
    [3.9, [.2, .8, 1.9], { look: 'wide', pull: .1 }], [5.66, [.4, 1.1, 1.78], { look: 'full', pull: .1 }],
    [6.84, [.55, 1.05, 1.72], { look: 'close', pull: .4 }], [8.72, [0, 2.2, -5], { look: 'wide', pull: .1 }],
    [22.28, [.71, 1.02, 1.70], { look: 'close', pull: .1 }], [24.74, [-2.5, 1.6, -4.5], { look: 'wide', pull: .1 }],
    [26.1, [-4.55, .45, -.85], { look: 'full', pull: .6 }],
    [28.48, [.5, 2.2, -3.7], { pull: .5 }], [32.3, [-.75, 2.2, -3.55], { look: 'close', pull: .55 }],
    [34.34, [.48, 2.25, -3.55], { look: 'close', pull: .1 }], [37.22, [-8.62, 1.72, -4.58], { look: 'full', pull: .1, max: 2.2, rangeMin: 1.55 }],
    [39.54, [2.5, 2.2, -4.6], { look: 'wide', pull: .1 }], [41.4, [4.15, 2.25, -4.05], { look: 'full', pull: .55 }],
    [42.32, [-.75, 2.2, -3.55], { look: 'close', pull: .1 }], [45.06, [1.8, .55, -.95], { look: 'full', pull: .1 }],
    [48.1, [.2, .8, 1.9], { look: 'wide', pull: .1 }], [49.88, [.1, 1.0, 1.85], { look: 'full', pull: .5 }],
    [51.74, [.15, 1.15, 1.85], { look: 'close', pull: .4 }], [55.2, [.35, 1.05, 1.78], { look: 'full', pull: .5 }],
  ]);

  // watermark channel sendiri (caption_hud §5): bersih 3 dtk pertama, pindah sudut ±6 dtk
  const wm = document.createElement('canvas'); wm.width = ctx.W; wm.height = ctx.H;
  wm.style.zIndex = 4; wm.style.pointerEvents = 'none'; document.body.appendChild(wm);
  const drawWatermark = t => { const g = wm.getContext('2d'); g.clearRect(0, 0, ctx.W, ctx.H);
    if (t < 3) return; const a = Math.min(1, (t - 3) / .33) * .55, corner = Math.floor((t - 3) / 6) % 3;
    const cornerUse = (t >= 42.32 && t < 48.1) ? 2 : corner;
    const [x, y] = [[150, 300], [ctx.W - 150, 300], [150, ctx.H * .55]][cornerUse];
    g.save(); g.globalAlpha = a; g.fillStyle = '#fff'; g.strokeStyle = '#fff'; g.lineWidth = 3;
    g.beginPath(); g.arc(x - 118, y - 9, 17, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(x - 118, y - 9, 6, 0, Math.PI * 2); g.fill();
    g.font = '700 27px sans-serif'; g.textAlign = 'left'; g.fillText('K R O N I K  1  M E N I T', x - 88, y); g.restore(); };

  let probeGrip = V(0, -9, 0), probeHead = V(0, -9, 0), bellyPt = V(0, -9, 0);
  let ibuHands = [V(0, -9, 0), V(0, -9, 0)], balitaArmpits = [V(0, -9, 0), V(0, -9, 0)];
  let ayahChestPt = V(0, -9, 0), wargaBellyHand = V(0, -9, 0), carrierHandlePt = V(0, -9, 0), pressK = 0;
  let carrierSide = 'R', carrierCarrying = false, probeGelTip = V(0, -9, 0);


  // ── STAGING PERAHU beat 1-2, 8, 17-19 ──
  // Jalur kacamata/ikan murni fungsi t (titik dek perahu / dudukan kepala
  // dari solve J sebelum draw); tangan menggenggam titik jalur. Kontak
  // diukur palm <-> titik jalur, flange <-> titik mata (offset dudukan
  // +5 mm dari rumus kontak.md supaya residu bukan 0,0 tautologis).
  let boatContactList = [], boatGogPos = V(0, -9, 0);
  const mixH = (A, B, u) => u <= 0 ? A : u >= 1 ? B : { mix: [A, B, u] };
  const gripH = (pt, kind = 'grip') => ({ grip: pt, kind });
  function stageBoat(t) {
    boatContactList = [];
    const dp = (x, y, z) => perahu.deckPoint(V(x, y, z), t);
    const seat = (act, local, yaw, lean, head = {}) => {
      const S = R6.sit(act.p.G, dp(local[0], local[1], local[2]), yaw, .30);
      S.lean = lean; S.head = head;
      S.feet = { L: { ank: dp(local[0] - .14, .17, .38), pitch: .25 },
                 R: { ank: dp(local[0] + .15, .17, .36), pitch: .25 } };
      return S; };
    const seatPose = (J, R) => ({ pos: J.Hc.clone().addScaledVector(J.Fh, R + .037).addScaledVector(J.Uh, -R * .012),
      quat: new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(J.Lh, J.Uh, J.Fh)) });
    const eyePt = (J, R, sg) => J.Hc.clone().addScaledVector(J.Fh, R - .02).addScaledVector(J.Lh, sg * .108);
    const holdQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(.30, .18, -.06));
    const pathPt = (keys, tt) => { if (tt <= keys[0][0]) return keys[0][1].clone();
      for (let i = 1; i < keys.length; i++) if (tt <= keys[i][0]) {
        const u = ss(seg(tt, keys[i - 1][0], keys[i][0]));
        return keys[i - 1][1].clone().lerp(keys[i][1], u); }
      return keys[keys.length - 1][1].clone(); };
    let Sf, Sc, lookF, lookC, gogPos, gogQuat, fishPos = null, fishQuat = null;
    let ayahOn = true, gogOn = true;
    const railF = dp(-.52, .47, .34), railC = dp(.92, .47, .34), seatEdgeF = dp(.16, .42, .14), railC2 = dp(.30, .42, .16);
    if (t < 5.66) { // ── BEAT 1 hook ──
      const touchK = env(t, .58, .95, 1.55, 1.95);
      Sf = seat(ayah, [-.15, .12, 0], 1.15, .10 + touchK * .20, { pitch: .08 + touchK * .22 });
      Sc = seat(anak, [.55, .12, .02], 2.30, .06, { tilt: Math.sin(t * .8) * .05 });
      lookF = t < .58 ? V(0, 1.35, 6) : t < 1.74 ? V(-.5, .55, 5.2) : t < 3.9 ? V(1.0, 1.15, 5.2) : V(7, 1.7, -9);
      lookC = t < 3.9 ? V(-.7, 1.25, 5.2) : V(7, 1.7, -9);
      const Jf = R6.solve(ayah.p.G, { ...Sf, lookAt: lookF });
      const pose = seatPose(Jf, ayah.p.G.R); gogPos = pose.pos; gogQuat = pose.quat;
      const cupR = gogPos.clone().add(gog.anchors.cupR.clone().applyQuaternion(gogQuat));
      let handR = mixH(gripH(railF), gripH(dp(-.38, .20, .70), 'open'), ss(seg(t, .45, .78)));
      handR = mixH(handR, gripH(dp(.18, .50, .42), 'open'), ss(seg(t, 1.02, 1.32)));
      handR = mixH(handR, gripH(cupR, 'open'), ss(seg(t, 1.58, 1.82)));
      handR = mixH(handR, gripH(railF), ss(seg(t, 2.66, 2.98)));
      Sf.hands = { R: handR, L: gripH(seatEdgeF, 'open') };
      Sc.hands = { L: gripH(railC),
        R: mixH(mixH(gripH(railC2), { head: [.3, 1.25, .4], kind: 'open' }, ss(seg(t, 2.16, 2.5))),
                gripH(railC2), ss(seg(t, 3.55, 3.9))) };
      ayah.draw(Sf, t, lookF); anak.draw(Sc, t, lookC);
      if (t >= .1 && t < 5.56) for (const [nm, sg, an] of [['L', -1, 'flangeL'], ['R', 1, 'flangeR']])
        boatContactList.push({ name: `flange kacamata ${nm} ↔ mata ayah`, a: null, b: eyePt(Jf, ayah.p.G.R, sg), max: .01, anchor: an });
    } else if (t < 8.72) { // ── BEAT 2 ikat kacamata ke anak ──
      Sf = seat(ayah, [0, .12, 0], 1.38, .24, { pitch: .12 });
      Sc = seat(anak, [.55, .12, .02], 2.30, .10, { pitch: .05 });
      const Jc = R6.solve(anak.p.G, { ...Sc, lookAt: V(-.7, 1.2, 5.2) });
      const poseC = seatPose(Jc, anak.p.G.R);
      const hold = dp(.02, 1.04 + Math.sin(t * 2.1) * .012, .44);
      const u = ss(seg(t, 6.52, 6.84));
      gogPos = hold.clone().lerp(poseC.pos, u);
      gogQuat = holdQuat.clone().slerp(poseC.quat, u);
      lookF = V(.75, 1.05, 4.6); lookC = t < 8.22 ? V(-.45, 1.1, 5.2) : V(-.7, 1.2, 5.2);
      const pt = an => gogPos.clone().add(gog.anchors[an].clone().applyQuaternion(gogQuat));
      const strapPt = pt('cupL').lerp(gogPos, .55);
      let handR = mixH(gripH(pt('grip')), gripH(strapPt), ss(seg(t, 6.52, 6.76)));
      handR = mixH(handR, gripH(railF), ss(seg(t, 8.12, 8.42)));
      Sf.hands = { R: handR, L: mixH(gripH(pt('cupL'), 'open'), gripH(railF), ss(seg(t, 7.28, 7.58))) };
      Sc.hands = { L: gripH(railC), R: gripH(dp(.72, .44, .18), 'open') };
      ayah.draw(Sf, t, lookF); anak.draw(Sc, t, lookC);
      if (t >= 5.76 && t < 6.42) boatContactList.push({ name: 'tangan ayah R ↔ grip kacamata', a: ayah.p.palm('R'), b: pt('grip'), max: .01 });
      if (t >= 5.76 && t < 7.18) boatContactList.push({ name: 'tangan ayah L ↔ cup kiri kacamata', a: ayah.p.palm('L'), b: pt('cupL'), max: .01 });
      if (t >= 6.86 && t < 8.02) boatContactList.push({ name: 'tangan ayah R ↔ ujung strap kacamata', a: ayah.p.palm('R'), b: strapPt, max: .01 });
      if (t >= 6.94 && t < 8.62) for (const [nm, sg, an] of [['L', -1, 'flangeL'], ['R', 1, 'flangeR']])
        boatContactList.push({ name: `flange kacamata ${nm} ↔ mata anak`, a: null, b: eyePt(Jc, anak.p.G.R, sg), max: .01, anchor: an });
    } else if (t < 24.74) { // ── BEAT 8 dugaan latihan (ayah di bawah, tidak muncul) ──
      ayahOn = false;
      const shakeK = env(t, 23.54, 23.64, 24.02, 24.22);
      Sc = seat(anak, [.55, .12, .02], 2.15, .17, { pitch: .16, yaw: Math.sin(t * 15) * .17 * shakeK });
      Sf = seat(ayah, [-.15, .12, 0], 1.15, .1);
      lookC = t >= 23.7 && t < 24.16 ? V(.7, 1.25, 6) : V(-.45, .8, 5.0);
      const Jc = R6.solve(anak.p.G, { ...Sc, lookAt: lookC });
      const pose = seatPose(Jc, anak.p.G.R); gogPos = pose.pos; gogQuat = pose.quat;
      let handR = mixH(gripH(railC), { chest: [.32, .02, -.22], kind: 'open' }, ss(seg(t, 23.54, 23.74)));
      handR = mixH(handR, { head: [.35, 1.30, .35], kind: 'fist' }, ss(seg(t, 23.88, 24.06)));
      handR = mixH(handR, gripH(railC), ss(seg(t, 24.16, 24.44)));
      Sc.hands = { L: gripH(railC), R: handR };
      ayah.draw({ ...Sf, on: false }, t); anak.draw(Sc, t, lookC);
      if (t >= 22.38 && t < 24.64) {
        for (const [nm, sg, an] of [['L', -1, 'flangeL'], ['R', 1, 'flangeR']])
          boatContactList.push({ name: `flange kacamata ${nm} ↔ mata anak`, a: null, b: eyePt(Jc, anak.p.G.R, sg), max: .01, anchor: an });
        boatContactList.push({ name: 'tangan anak L ↔ bibiran perahu', a: anak.p.palm('L'), b: railC, max: .01 }); }
    } else if (t < 51.06) { // ── BEAT 17 sore: ayah naik membawa ikan ──
      const climb = ss(seg(t, 50.35, 51.06));
      Sf = { pos: dp(-.15, -.46, .90).lerp(dp(-.15, .12, 0), climb), yaw: lerp(1.30, 1.15, climb),
        hipY: lerp(.56, .40, climb), lean: lerp(.30, .10, climb), head: { pitch: .10 },
        feet: { L: { ank: dp(-.32, .17, .44), pitch: .3 }, R: { ank: dp(.04, .17, .42), pitch: .3 } } };
      Sc = seat(anak, [.55, .12, .02], 2.30, lerp(.20, .08, ss(seg(t, 50.2, 51.06))), { pitch: .12 });
      lookF = t < 49.88 ? V(.15, 1.05, 5.2) : V(.2, .75, 5.0);
      lookC = t < 49.22 ? V(-.45, .8, 5.0) : V(-.8, 1.0, 5.2);
      const Jf = R6.solve(ayah.p.G, { ...Sf, lookAt: lookF });
      const pose = seatPose(Jf, ayah.p.G.R); gogPos = pose.pos; gogQuat = pose.quat;
      ayahOn = t >= 49.22; gogOn = ayahOn;
      fishPos = pathPt([[49.22, dp(-.48, .34, 1.05)], [49.54, dp(-.36, 1.02, .90)], [49.88, dp(-.36, 1.18, .90)],
        [50.22, dp(-.26, 1.24, .84)], [50.55, dp(.10, .96, .58)], [50.86, dp(.18, .80, .432)]], t);
      fishQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(.08, .55, lerp(-.45, .16, ss(seg(t, 49.54, 50.4)))));
      const fishGrip = fishPos.clone(); fishGrip.y -= .20;
      Sf.hands = { L: mixH(gripH(fishGrip), gripH(railF), ss(seg(t, 50.86, 51.06))),
                   R: gripH(dp(-.30, .47, .42)) };
      Sc.hands = { L: gripH(railC),
        R: mixH(gripH(railC), gripH(dp(.36, .54, .44), 'open'), ss(seg(t, 50.22, 50.58))) };
      if (ayahOn) ayah.draw(Sf, t, lookF); else ayah.draw({ ...Sf, on: false }, t);
      anak.draw(Sc, t, lookC);
      if (t >= 49.32 && t < 51.0) for (const [nm, sg, an] of [['L', -1, 'flangeL'], ['R', 1, 'flangeR']])
        boatContactList.push({ name: `flange kacamata ${nm} ↔ mata ayah`, a: null, b: eyePt(Jf, ayah.p.G.R, sg), max: .01, anchor: an });
      if (t >= 49.98 && t < 50.45) boatContactList.push({ name: 'tangan ayah L ↔ tali insang kerapu', a: ayah.p.palm('L'), b: fishGrip, max: .01 });
    } else if (t < 53.34) { // ── BEAT 18 angkat kacamata dari wajah ──
      Sf = seat(ayah, [-.15, .12, 0], 1.18, .12, { pitch: .06 });
      Sc = seat(anak, [.55, .12, .02], 2.30, .08);
      const Jf = R6.solve(ayah.p.G, { ...Sf, lookAt: V(.9, 1.15, 5.2) });
      const pose = seatPose(Jf, ayah.p.G.R);
      const u = ss(seg(t, 51.30, 51.74));
      gogPos = pose.pos.clone().lerp(dp(.14, 1.22 + Math.sin(t * 2.0) * .01, .52), u);
      gogQuat = pose.quat.clone().slerp(holdQuat, u);
      lookF = t < 52.62 ? V(.55, 1.1, 4.8) : V(.9, 1.15, 5.2); lookC = V(-.5, 1.12, 5.2);
      const pt = an => gogPos.clone().add(gog.anchors[an].clone().applyQuaternion(gogQuat));
      Sf.hands = { R: mixH(gripH(railF), gripH(pt('grip')), ss(seg(t, 51.06, 51.30))),
        L: mixH(mixH(gripH(railF), gripH(pt('cupL'), 'open'), ss(seg(t, 51.18, 51.42))),
                gripH(seatEdgeF, 'open'), ss(seg(t, 52.44, 52.72))) };
      Sc.hands = { L: gripH(railC),
        R: mixH(gripH(railC), gripH(dp(.38, .78, .42), 'open'), ss(seg(t, 52.62, 52.96))) };
      ayah.draw(Sf, t, lookF); anak.draw(Sc, t, lookC);
      if (t >= 51.06 && t < 51.20) for (const [nm, sg, an] of [['L', -1, 'flangeL'], ['R', 1, 'flangeR']])
        boatContactList.push({ name: `flange kacamata ${nm} ↔ mata ayah`, a: null, b: eyePt(Jf, ayah.p.G.R, sg), max: .01, anchor: an });
      if (t >= 51.40 && t < 53.24) boatContactList.push({ name: 'tangan ayah R ↔ grip kacamata', a: ayah.p.palm('R'), b: pt('grip'), max: .01 });
      fishPos = dp(.18, .80, .432); // G2: +12mm z, perut menempel isi keranjang (a-b asal -11..-14mm z)
      fishQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(.08, .55, .16));
    } else { // ── BEAT 19 payoff: serah ke dada anak, mirror frame 0 ──
      const shakeK = env(t, 54.08, 54.16, 54.44, 54.62);
      Sf = seat(ayah, [-.15, .12, 0], 1.15, .10, { yaw: Math.sin(t * 14) * .15 * shakeK, pitch: .05 });
      Sc = seat(anak, [.55, .12, .02], 2.30, .07);
      const Jc = R6.solve(anak.p.G, { ...Sc, lookAt: V(-.7, 1.2, 5.2) });
      const chestPt = Jc.N.clone().addScaledVector(Jc.Fc, .36).addScaledVector(Jc.Tup, -.16);
      const touchPt = Jc.N.clone().addScaledVector(Jc.Fc, .34).addScaledVector(Jc.Tup, -.08).addScaledVector(Jc.Lc, -.14);
      const u = ss(seg(t, 54.32, 55.04));
      gogPos = dp(.20, 1.14, .45).lerp(chestPt, u);
      gogQuat = holdQuat.clone().slerp(
        new THREE.Quaternion().setFromEuler(new THREE.Euler(.42, .10, -.05)), u);
      lookF = t < 55.2 ? V(.6, 1.05, 4.8) : V(.9, 1.15, 5.2); lookC = t < 55.2 ? V(-.5, 1.1, 5.2) : V(-.7, 1.2, 5.2);
      const pt = an => gogPos.clone().add(gog.anchors[an].clone().applyQuaternion(gogQuat));
      let handR = mixH(gripH(pt('grip')), gripH(dp(.05, .95, .48), 'open'), ss(seg(t, 54.86, 55.22)));
      handR = mixH(handR, gripH(touchPt, 'open'), ss(seg(t, 55.72, 56.04)));
      handR = mixH(handR, gripH(railF), ss(seg(t, 56.44, 56.82)));
      Sf.hands = { R: handR, L: gripH(seatEdgeF, 'open') };
      Sc.hands = { R: mixH(gripH(railC), gripH(pt('cupR')), ss(seg(t, 54.32, 54.60))),
        L: mixH(gripH(railC), gripH(pt('cupL'), 'open'), ss(seg(t, 55.04, 55.38))) };
      ayah.draw(Sf, t, lookF); anak.draw(Sc, t, lookC);
      if (t >= 53.44 && t < 54.76) boatContactList.push({ name: 'tangan ayah R ↔ grip kacamata', a: ayah.p.palm('R'), b: pt('grip'), max: .01 });
      if (t >= 54.70 && t < 56.86) boatContactList.push({ name: 'tangan anak R ↔ cup kanan kacamata', a: anak.p.palm('R'), b: pt('cupR'), max: .01 });
      if (t >= 53.44 && t < 56.86) boatContactList.push({ name: 'tangan ayah L ↔ bangku perahu', a: ayah.p.palm('L'), b: seatEdgeF, max: .01 });
      if (t >= 56.10 && t < 56.36) boatContactList.push({ name: 'telapak ayah ↔ dada anak', a: ayah.p.palm('R'), b: touchPt, max: .01 });
      fishPos = dp(.18, .80, .432); // G2: +12mm z, perut menempel isi keranjang (a-b asal -11..-14mm z)
      fishQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(.08, .55, .16));
    }
    // tempatkan prop hero dari jalur (bukan dari palm)
    gog.group.visible = gogOn;
    gog.group.position.copy(gogPos); gog.group.quaternion.copy(gogQuat); gog.group.updateMatrixWorld(true);
    for (const c of boatContactList) if (c.anchor) { c.a = gog.group.localToWorld(gog.anchors[c.anchor].clone()); delete c.anchor; }
    if (fishPos && t >= 49.22) {
      kerapu.group.visible = true;
      kerapu.group.position.copy(fishPos);
      kerapu.group.quaternion.copy(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, .38, 0)).multiply(perahu.group.quaternion)).multiply(fishQuat);
      kerapu.group.updateMatrixWorld(true);
      const flap = t < 50.86 ? Math.max(.25, 1 - (t - 49.88) * .55) : .12;
      kerapu.tail.rotation.y = Math.sin(t * 9.5) * .38 * flap;
      if (t >= 50.96 && t < 56.50) boatContactList.push({ name: 'perut kerapu ↔ isi keranjang',
        a: kerapu.group.localToWorld(V(-.02, -.43, 0)), b: dp(.20, .376, .36), max: .01 });
    } else kerapu.group.visible = false;
    return { gogPos };
  }

  function updateActors(t) {
    // ── DUNIA PERAHU beat 1-2, 8, 17-19 (ayah+anak di lepa hero) ──
    if (boatActive(t)) boatGogPos = stageBoat(t).gogPos;
    // ── AYAH: di lepa (placeholder/kampung) → air beat 16 memeras ──
    else if (t >= 45.06 && t < 48.1) {
      const bob = sea.heightAt(1.05, -.65, t) * .5, kick = Math.sin(t * 5.2);
      pressK = Math.max(ss(seg(t, 46.42, 46.85)) * (1 - ss(seg(t, 47.6, 48.05))),
        Math.max(0, Math.sin(Math.max(0, t - 46.42) * 4.4)) * env(t, 46.42, 46.6, 47.5, 48.0) * .8);
      const fwd = .30 + .04 * pressK;
      const S = { pos: V(1.05, -.28 + bob, -.65), yaw: 1.15, lean: .85 + .12 * pressK, roll: Math.sin(t * 2.6) * .06, twist: .1,
        hipY: .62, head: { pitch: .32 },
        feet: { L: { ank: V(.6, -.28 + kick * .13, -1.45), pitch: .5 }, R: { ank: V(1.35, -.3 - kick * .13, -1.5), pitch: .5 } },
        hands: { L: { chest: [fwd, .14, -.32], kind: 'open', palmB: [-1, 0, 0] }, R: { hold: { side: 'R', up: .3 }, kind: 'grip' } } };
      ayah.draw(S, t, [1.05, .4, 2.5]);
      ayahChestPt = ayah.p.J ? ayah.p.J.N.clone().addScaledVector(ayah.p.J.Fc, fwd).addScaledVector(ayah.p.J.Lc, .14).addScaledVector(ayah.p.J.Tup, -.32) : V(0, -9, 0);
      const palmR = ayah.p.palm('R');
      if (palmR) { tombak.visible = true; tombak.position.copy(palmR);
        tombak.rotation.set(-.5, .4, -.95); }
    } else { tombak.visible = false; pressK = 0;
      const bob = sea.heightAt(-5.7, -1.55, t);
      let S = R6.sit(ayah.p.G, V(-5.55, .28 + bob, -1.75), 1.05, .34);
      S = A.over(S, { hands: { R: { a: [.55, .3, -.62], kind: 'grip' }, L: { a: [.3, .35, -.75], kind: 'open' } } });
      ayah.draw(S, t, t < 34 ? [0, 2.2, -3.6] : [-.85, 2.3, -3.55]);
    }
    // ── BALITA + IBU di air (beat 9 kiri jetty; beat 16 kiri ayah) ──
    { const in16 = t >= 45.06 && t < 48.1;
      // beat9 ibu di timur laut balita (fix kontak G4): posisi lama (-5.05,-1.42)
      // membuat bahu R→ketiak timur 0,84–0,87 m > lengan 0,61 m (FAIL 205,1 mm).
      const bx = in16 ? -.55 : -4.55, bz = in16 ? -.75 : -.85, ix = in16 ? -1.15 : -4.32, iz = in16 ? -1.25 : -1.38;
      const kick = Math.sin(t * 9), bob = sea.heightAt(bx, bz, t) * .6;
      const S = { pos: V(bx, -.52 + bob, bz), yaw: 1.45, lean: .34, hipY: .52, head: { pitch: .18 },
        feet: { L: { ank: V(bx - .22, -.08 + kick * .09, bz - .33), pitch: .6 }, R: { ank: V(bx + .2, -.1 - kick * .09, bz - .35), pitch: .6 } },
        hands: { L: { a: [.75, .55, -.35 + kick * .12], kind: 'open' }, R: { a: [.75, .55, -.35 - kick * .12], kind: 'open' } } };
      balita.draw(S, t, [bx, .8, 2]);
      balitaArmpits = [V(bx - .18, .3 + bob, bz - .08), V(bx + .18, .3 + bob, bz - .08)];
      let SI = R6.stand(ibu.p.G, V(ix, -.62, iz), in16 ? 1.30 : 1.98, t, { seed: 9, crouch: .9 });
      // balitaArmpits[0]=barat (sisi R balita, hadap +Z), [1]=timur (sisi L balita).
      // Beat9 tangan ibu tidak menyilang: L→timur, R→barat (bahu→target 0,35–0,52 m).
      SI = { ...SI, lean: .34, hands: in16
        ? { L: { grip: balitaArmpits[0], kind: 'open' }, R: { grip: balitaArmpits[1], kind: 'open' } }
        : { L: { grip: balitaArmpits[1], kind: 'open' }, R: { grip: balitaArmpits[0], kind: 'open' } } };
      ibu.draw(SI, t, [bx, .35, bz]);
      ibuHands = [ibu.p.palm('L') || V(0, -9, 0), ibu.p.palm('R') || V(0, -9, 0)]; }
    // ── ANAK: posisi per beat (fix4/crowd.md), wajah tidak membelakangi ──
    if (!boatActive(t)) { let pos, S;
      if (t < 27.4) { pos = V(-4.15, DECK, -3.05); S = R6.stand(anak.p.G, pos, 1.90, t, { seed: 5 });
        S = A.over(S, A.point([-4.55, .35, -.85], { side: 'R', k: env(t, 25.7, 26.1, 27.0, 27.4) || .35 }));
        if (t > 26.4) S = A.react(S, 'cheer', t, 26.48 + 2 / 30, { k: .55 }); }
      else if (t < 29.7) { const path = q => { const u = Math.min(1, q / 2.6);
          return V(lerp(-4.15, -1.85, u), DECK, lerp(-3.05, -2.80, u) + Math.sin(u * Math.PI) * .18); };
        const walkS = R6.walk(anak.p.G, path, ss(seg(t, 27.9, 29.2)) * 2.6, { stride: .72, amp: .9 });
        if (t < 27.9) S = A.stepInto(anak.p.G, R6.stand(anak.p.G, V(-4.15, DECK, -3.05), 1.90, t, { seed: 5 }),
          walkS.pos, walkS.yaw, ss(seg(t, 27.4, 27.9)), { to: walkS });
        else if (t < 29.2) S = walkS;
        else S = A.stepInto(anak.p.G, R6.walk(anak.p.G, path, 2.6, { stride: .72, amp: .9 }),
          V(-1.85, DECK, -2.80), .55, ss(seg(t, 29.2, 29.7)),
          { to: R6.stand(anak.p.G, V(-1.85, DECK, -2.80), .55, t, { seed: 5, crouch: .88 }) });
        pos = S.pos; }
      else if (t < 34.34) { pos = V(-1.85, DECK, -2.80); S = R6.stand(anak.p.G, pos, .55, t, { seed: 5, crouch: .88 });
        const sweepYaw = Math.sin((t - 32.76) * 2.6) * .18 * ss(seg(t, 32.76, 33.1));
        S = { ...S, lean: .38, head: { yaw: sweepYaw }, hands: { L: { chest: [.22, .1, -.3], kind: 'open' }, R: { chest: [.22, .1, -.3], kind: 'open' } } }; }
      else if (t < 37.22) { pos = V(-1.70, DECK, -2.90); S = R6.stand(anak.p.G, pos, .85, t, { seed: 5, crouch: .92 });
        S = A.react(S, 'jump', t, 35.68 + 2 / 30); if (t > 36.2) S = A.over(S, A.armsUp(ss(seg(t, 36.2, 36.7)) * (1 - ss(seg(t, 37.0, 37.22))) * .85)); }
      else if (t < 39.54) { pos = V(-9.85, .72, -5.20); S = R6.sit(anak.p.G, pos, 1.95, .5);
        const swing = Math.sin(t * 4.2);
        S.feet = { L: { ank: V(-9.98, .86 + swing * .09, -4.80), pitch: .4 }, R: { ank: V(-9.72, .86 - swing * .09, -4.80), pitch: .4 } }; }
      else if (t < 42.32) { pos = V(2.45, DECK, -3.05); S = R6.sit(anak.p.G, pos, 1.60, .5);
        const swing = Math.sin(t * 4.4);
        S.feet = { L: { ank: V(2.3, DECK + .16 + swing * .1, -2.62), pitch: .4 }, R: { ank: V(2.62, DECK + .16 - swing * .1, -2.62), pitch: .4 } };
        if (t > 41.7) S = A.react(S, 'cheer', t, 41.76 + 2 / 30, { k: .6 }); }
      else if (t < 45.06) { pos = V(-1.65, DECK, -3.30); S = R6.stand(anak.p.G, pos, 1.05, t, { seed: 5 });
        const cupK = env(t, 42.98, 43.4, 44.6, 45.06); // meniru warga delay 3 frame
        S = { ...S, hands: { L: { mix: [{ a: [.1, .2, -.95] }, { chest: [.26, .06, -.28], kind: 'open' }, cupK] },
                             R: { mix: [{ a: [.1, .2, -.95] }, { chest: [.26, .06, -.28], kind: 'open' }, cupK] } } }; }
      else if (t < 48.1) { pos = V(2.15, DECK, -3.00); S = R6.stand(anak.p.G, pos, 2.00, t, { seed: 5 });
        S = { ...S, lean: .42, hands: { L: { a: [.55, .3, -.55], kind: 'open' }, R: { a: [.55, .3, -.55], kind: 'open' } } }; }
      else { pos = V(-3.45, DECK, -2.75); S = R6.stand(anak.p.G, pos, 1.5, t, { seed: 5 }); S = A.over(S, A.wave(t, { side: 'R', k: .7 })); }
      anak.draw(S, t, t < 27.4 ? [-4.55, .35, -.85] : t < 34.34 ? bellyPt.toArray() : t < 37.22 ? [.55, 2.18, -3.55] : t < 39.54 ? [-8.65, 1.9, -4.55] : t < 42.32 ? [4.15, 2.25, -4.05] : t < 45.06 ? [-.85, 2.25, -3.55] : [1.05, .5, -.65]); }
    // ── WARGA dipindai: bangku/berdiri tengah, torso ke kamera miring ──
    { const pos = t < 34.34 ? V(-.75, DECK, -3.55) : t < 37.22 ? V(.55, DECK, -3.55) : t >= 45.06 && t < 48.1 ? V(-1.55, DECK, -3.95) : V(-.85, DECK, -3.55);
      let S = R6.stand(warga.p.G, pos, 1.32, t, { seed: 13 });
      const liftK = env(t, 31.9, 32.4, 34.2, 34.34);
      S = { ...S, hands: { L: { mix: [{ a: [.08, .2, -.98] }, { chest: [.3, .22, -.32], kind: 'grip' }, liftK] },
                           R: { a: [.08, .2, -.98], kind: 'fist' } } };
      if (t >= 34.34 && t < 37.22) { S = A.react(S, 'gasp', t, 35.68 + 1 / 30);
        const bellyK = env(t, 36.15, 36.62, 37.0, 37.22);
        S.hands = { ...S.hands, R: { mix: [{ a: [.08, .2, -.98] }, { chest: [.34, .10, -.31], kind: 'open', palmB: [-1, 0, 0] }, bellyK] } };
        if (t > 36.58) S = A.over(S, A.laugh(t, { k: env(t, 36.58, 36.95, 37.05, 37.22) * .55 })); }
      if (t >= 42.32 && t < 45.06) { const breathe = Math.sin(t * 2.4) * .02;
        S = { ...S, bob: (S.bob || 0) + breathe, hands: { L: { chest: [.24, .08, -.3], kind: 'open' }, R: { chest: [.24, .08, -.3], kind: 'open' } } }; }
      warga.draw(S, t, t < 34.34 ? [.15, 2.1, -3.05] : t < 37.22 ? [-.85, 2.2, -3.3] : [.4, 2.4, 2]);
      wargaBellyHand = warga.p.J ? warga.p.J.N.clone().addScaledVector(warga.p.J.Fc, .34).addScaledVector(warga.p.J.Lc, -.10).addScaledVector(warga.p.J.Tup, -.31) : V(0, -9, 0);
      bellyPt = warga.p.J ? warga.p.J.Mid.clone().addScaledVector(warga.p.J.Fc, .255).addScaledVector(warga.p.J.Lc, .045 + Math.sin((t - 32.76) * 2.6) * .10 * ss(seg(t, 32.76, 33.1))).addScaledVector(warga.p.J.Tup, -.04) : V(-.75, 2.15, -3.25); } // skinPt permukaan torso
    // ── TETANGGA DARAT ──
    { let S;
      if (t >= 34.34 && t < 37.22) { S = R6.stand(tetangga.p.G, V(-.55, DECK, -3.55), 1.42, t, { seed: 15 });
        S = A.over(S, A.hips({ k: 1 - env(t, 35.68, 36.1, 37.22, 37.22) }));
        S = { ...S, hatOff: true, hands: { ...S.hands, L: { a: [.3, .55, -.45], kind: 'grip' } } };
        S = A.react(S, 'flinch', t, 35.68 + 1 / 30, { k: .7 }); }
      else if (t >= 37.22 && t < 39.54) { S = R6.stand(tetangga.p.G, V(-8.7, .88, -4.6), 1.25, t, { seed: 15 });
        const shrugK = env(t, 38.6, 39.0, 39.35, 39.54);
        S = A.over(S, A.hips({ k: 1 - shrugK }));
        if (shrugK > 0) S = { ...S, hands: { L: { mix: [S.hands.L, { a: [.25, .85, -.25], kind: 'open', palmB: [0, 1, .3] }, shrugK] },
                                             R: { mix: [S.hands.R, { a: [.25, .85, -.25], kind: 'open', palmB: [0, 1, .3] }, shrugK] } },
          head: { yaw: Math.sin(t * 5.2) * .2 * shrugK, pitch: .05 } };
        S = A.react(S, 'flinch', t, 38.32, { k: .6 }); }
      else { S = R6.stand(tetangga.p.G, V(-7.05, DECK, -3.85), 1.5, t, { seed: 15 }); S = A.over(S, A.hips({ k: .85 })); }
      tetangga.draw(S, t, t < 34.34 ? [0, 2.2, -3.6] : t < 37.22 ? [-.85, 2.25, -3.55] : t < 39.54 ? [-2, 1.6, -1.5] : [0, 2.2, -3.6]); }
    // ── WARGA2 non-penyelam di rak jemur kanan ──
    { let S = R6.stand(warga2.p.G, V(4.15, DECK, -3.95), 1.95, t, { seed: 17 });
      const flip = Math.sin(t * 1.9);
      S = { ...S, lean: .16, hands: { R: { a: [.72, .3, -.35 + flip * .22], kind: 'open' }, L: { a: [.3, .35, -.8], kind: 'fist' } } };
      if (t >= 39.54 && t < 42.32) { const shrugK = env(t, 41.7, 42.0, 42.2, 42.32);
        if (shrugK > 0) S = { ...S, hands: { L: { mix: [S.hands.L, { a: [.3, .8, -.2], kind: 'open' }, shrugK] },
                                             R: { mix: [S.hands.R, { a: [.3, .8, -.2], kind: 'open' }, shrugK] } } };
        if (t > 41.76) S = A.over(S, A.laugh(t, { k: env(t, 41.76, 42.0, 42.25, 42.32) * .8 })); }
      warga2.draw(S, t, [4.6, 2.7, -4.55]); }
    // ── PENELITI: tiba beat 10, berlutut probe beat 11, menunjuk twist ──
    { let S;
      if (t < 27.4) { S = R6.stand(peneliti.p.G, V(3.6, DECK, -2.95), 2.6, t, { seed: 11 }); }
      else if (t < 28.6) { const u = ss(seg(t, 27.4, 28.6));
        const walkS = R6.walk(peneliti.p.G, q => V(3.6 - q * .72, DECK, -2.95 - q * .1), ss(seg(t, 27.9, 28.6)) * 3.4, { stride: .95, amp: .9 });
        S = t < 27.9 ? A.stepInto(peneliti.p.G, R6.stand(peneliti.p.G, V(3.6, DECK, -2.95), 2.6, t, { seed: 11 }),
          walkS.pos, walkS.yaw, ss(seg(t, 27.4, 27.9)), { to: walkS }) : walkS; }
      else if (t < 29.1) { const stop = R6.walk(peneliti.p.G, q => V(3.6 - q * .72, DECK, -2.95 - q * .1), 3.4, { stride: .95, amp: .9 });
        S = A.stepInto(peneliti.p.G, stop, V(1.15, DECK, -3.25), 2.45, ss(seg(t, 28.6, 29.1)),
          { to: R6.stand(peneliti.p.G, V(1.15, DECK, -3.25), 2.45, t, { seed: 11 }) }); }
      else if (t < 30.66) { S = R6.stand(peneliti.p.G, V(1.15, DECK, -3.25), 2.45, t, { seed: 11 });
        const pointK = env(t, 28.48, 28.8, 29.5, 29.9);
        S = A.over(S, A.point([.72, DECK + .85, -3.86], { side: 'L', k: pointK }));
        S = { ...S, hands: { ...S.hands, R: { a: [.35, .25, -.7], kind: 'grip' } } };
        if (t > 29.54) S = { ...S, head: { yaw: Math.sin(t * 4.6) * .14 * env(t, 29.54, 29.8, 30.3, 30.66), pitch: .04 } }; }
      else if (t < 34.34) { // berlutut dekat warga; probe di tangan (hold+inHand), kepala ke bellyPt joint warga
        const kneelS = R6.kneel(peneliti.p.G, V(-.02, DECK, -2.92), 2.05, 1, 'R');
        if (t < 31.3) S = A.stepInto(peneliti.p.G, R6.stand(peneliti.p.G, V(1.15, DECK, -3.25), 2.45, t, { seed: 11 }),
          V(-.02, DECK, -2.92), 2.05, ss(seg(t, 30.66, 31.3)), { to: kneelS });
        else S = kneelS;
        const reachK = ss(seg(t, 32.3, 32.76));
        const gripRest = V(-.30, DECK + .62, -3.08);
        const dir = bellyPt.clone().sub(gripRest).normalize();
        probeGrip.copy(gripRest).lerp(bellyPt.clone().addScaledVector(dir, -.208), reachK); // gelTip .21 dari grip, +2mm dari kulit
        S = { ...S, lean: .34, hands: { R: { grip: probeGrip, kind: 'grip' }, L: { aim: [.72, DECK + .8, -3.86], kind: 'point' } } }; }
      else if (t < 37.22) { S = R6.stand(peneliti.p.G, V(-1.28, DECK, -4.15), 1.15, t, { seed: 11 });
        S = A.over(S, A.point([.55, 2.18, -3.4], { side: 'R', k: env(t, 35.55, 35.72, 36.95, 37.22) }));
        if (t > 36.58) S = A.over(S, A.nod(seg(t, 36.58, 37.15), { n: 2, amp: .12 }));
        S = { ...S, hands: { ...S.hands, L: { a: [.32, .28, -.72], kind: 'grip' } } };
        S = A.react(S, 'lean', t, 35.68, { k: .8 }); }
      else if (t < 42.32) { S = R6.stand(peneliti.p.G, t < 39.54 ? V(1.15, DECK, -3.25) : V(.95, DECK, -3.30), t < 39.54 ? 2.9 : .85, t, { seed: 11 });
        S = A.over(S, A.point(t < 39.54 ? [-8.6, 1.95, -4.55] : [4.15, 2.25, -4.0], { side: 'R', k: .75 }));
        if (t > 41.4) S = A.over(S, A.nod(seg(t, 41.4, 42.2), { n: 2, amp: .14 })); }
      else if (t < 45.06) { S = R6.stand(peneliti.p.G, V(.55, DECK, -3.15), 1.95, t, { seed: 11 });
        const cupK = env(t, 42.88, 43.3, 43.6, 43.95);
        S = { ...S, hands: { L: { mix: [{ a: [.15, .25, -.9] }, { chest: [.28, .07, -.26], kind: 'open' }, cupK] },
                             R: { mix: [{ a: [.15, .25, -.9] }, { chest: [.28, .07, -.26], kind: 'open' }, cupK] } } };
        if (t > 43.74) S = A.over(S, A.point([-.7 + Math.sin(t * 2.2) * .06, 2.32 + Math.sin(t * 2.2) * .12, -3.42], { side: 'R', k: env(t, 43.74, 44.05, 44.85, 45.06) })); }
      else { S = R6.stand(peneliti.p.G, V(1.15, DECK, -3.25), 1.3, t, { seed: 11 }); }
      peneliti.draw(S, t, t < 28.48 ? [.72, DECK + .85, -3.86] : t < 30.66 ? [-.4, 2.2, -3.6] : t < 34.34 ? bellyPt.toArray() : t < 37.22 ? [-.85, 2.25, -3.55] : t < 39.54 ? [-8.65, 1.9, -4.55] : t < 42.32 ? [4.15, 2.25, -4.05] : [-.85, 2.25, -3.55]); }
    // scanner: ditenteng masuk beat10, ditaruh di peti 28,48-28,75, diam sesudahnya
    if (t >= 24.74 && t < 28.75) {
      const settle = ss(seg(t, 28.48, 28.75));
      const pp = peneliti.S && peneliti.S.pos ? peneliti.S.pos : V(3.6, DECK, -2.95);
      const carryPos = V(pp.x - .38, DECK + .48, pp.z + .30);
      scan.group.position.copy(carryPos).lerp(V(.72, DECK + .56, -3.86), settle);
      scan.group.rotation.set(0, lerp(2.2, .12, settle), (1 - settle) * .14);
    } else { scan.group.position.set(.72, DECK + .56, -3.86); scan.group.rotation.set(0, .12, 0); }
    scan.group.updateMatrixWorld(true);
    // probe: tangan R beat11, tangan L rendah beat12, holster selain itu
    if (t >= 30.66 && t < 34.34) {
      A.inHand(peneliti.p, 'R', probe.group, { yaw: 2.05, holds: true }, { out: 0 });
      const dir = bellyPt.clone().sub(probe.group.position).normalize();
      const zAxis = new THREE.Vector3().crossVectors(dir, V(0, 1, 0)).normalize();
      const yAxis = new THREE.Vector3().crossVectors(zAxis, dir).normalize();
      probe.group.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(dir, yAxis, zAxis));
    } else if (t >= 34.34 && t < 37.22) {
      A.inHand(peneliti.p, 'L', probe.group, { yaw: 1.15, holds: true }, { out: 0 });
      probe.group.quaternion.setFromUnitVectors(V(1, 0, 0), V(.25, -.85, .45).normalize());
    } else {
      probe.group.position.copy(scan.group.localToWorld(scan.anchors.probeHolster.clone()));
      probe.group.quaternion.setFromEuler(new THREE.Euler(0, scan.group.rotation.y, Math.PI / 2));
    }
    probe.group.updateMatrixWorld(true);
    probeHead.copy(probe.group.localToWorld(probe.anchors.head.clone()));
    probeGelTip.copy(probe.group.localToWorld(probe.anchors.gelTip.clone()));
    cable.set(probe.group.localToWorld(probe.anchors.tail.clone()),
      scan.group.localToWorld(scan.anchors.cablePort.clone()), .32, t);
    const scanOn = ss(seg(t, 28.48, 28.75));
    scan.screen.material.emissiveIntensity = scanOn * 2.4;
    scan.power.material.emissiveIntensity = scanOn * 2.2;
    // bekas gel di perut warga sesudah kontak pertama, bertahan beat12
    gelDrops.forEach((d, i) => { const show = t >= 32.76 && t < 37.22 && warga.p.J;
      d.visible = !!show;
      if (show) { const J = warga.p.J;
        d.position.copy(J.Mid).addScaledVector(J.Fc, .26).addScaledVector(J.Lc, -.06 + i * .07).addScaledVector(J.Tup, -.04 + (i % 2) * .03); } });
    // ── ANTREAN PINDAI diagonal kanan: maju berantai 33,46 +0/+3/+6 frame ──
    { const base = [[1.85, -4.02, 2.50], [2.75, -4.42, 2.60], [3.65, -4.02, 2.50]];
      const dest = [[1.38, -4.00], [2.28, -4.40], [3.20, -4.04]];
      queue.forEach((q, i) => { const [bx, bz, yaw] = base[i], t0 = 33.46 + i * 3 / 30;
        let S;
        if (t >= 27.4 && t < 30.66) { // far timur duduk, belum maju
          S = R6.sit(q.p.G, V(3.55 + i * .85, DECK, -4.40 - (i % 2) * .25), 2.45, .55);
        } else if (i === 0 && t >= 34.34 && t < 37.22) {
          S = R6.stand(q.p.G, V(1.80, DECK, -4.15), 2.35, t, { seed: q.seed });
          S = { ...S, hands: { L: { head: [.35, .75, .5], kind: 'grip' }, R: { a: [.1, .2, -.95], kind: 'fist' } } };
          S = A.react(S, 'gasp', t, 35.68 + 2 / 30, { k: .7 });
        } else if (i === 0 && t >= 39.54 && t < 42.32) {
          S = R6.sit(q.p.G, V(.10, 1.58, -5.55), 1.50, .46);
          const lift = env(t, 41.83, 42.05, 42.25, 42.32);
          S = { ...S, hands: { R: { mix: [{ a: [.45, .2, -.55], kind: 'grip' }, { head: [.62, .3, -.25], kind: 'grip' }, lift] },
                               L: { a: [.4, .3, -.6], kind: 'open' } } };
        } else if (i === 0 && t >= 42.32 && t < 45.06) {
          S = R6.sit(q.p.G, V(2.05, 1.58, -5.55), 1.50, .46);
          const rub = env(t, 44.26, 44.5, 44.8, 45.06);
          S = { ...S, hands: { R: { mix: [{ a: [.4, .25, -.6], kind: 'open' }, { chest: [.3, .08, -.3], kind: 'open' }, rub] },
                               L: { a: [.4, .3, -.6], kind: 'open' } } };
        } else if (i === 2 && t < t0) S = R6.sit(q.p.G, V(bx, DECK, bz), yaw, .55);
        else if (t >= t0 && t < t0 + .62) {
          const from = i === 2 ? R6.sit(q.p.G, V(bx, DECK, bz), yaw, .55)
            : R6.stand(q.p.G, V(bx, DECK, bz), yaw, t, { seed: q.seed });
          S = A.stepInto(q.p.G, from, V(dest[i][0], DECK, dest[i][1]), yaw, ss(seg(t, t0, t0 + .62)),
            { to: R6.stand(q.p.G, V(dest[i][0], DECK, dest[i][1]), yaw, t, { seed: q.seed }) });
        } else { const [x, z] = t >= t0 + .62 ? dest[i] : [bx, bz];
          S = R6.stand(q.p.G, V(x, DECK, z), yaw, t, { seed: q.seed }); }
        if (i === 0 && t >= 30.66 && t < 34.34) S = { ...S, hands: { L: { head: [.35, .75, .5], kind: 'grip' }, R: { a: [.1, .2, -.95], kind: 'fist' } } };
        if (i === 1) S = { ...S, hands: { L: { chest: [.3, .14, -.42], kind: 'open' }, R: { chest: [.3, .14, -.42], kind: 'open' } } };
        if (i === 2) S = { ...S, hands: { R: { a: [.5, .25, -.6], kind: 'grip' }, L: { a: [.1, .2, -.95], kind: 'fist' } } }; // tongkat
        q.draw(S, t, [-.75, 2.15, -3.4]);
        if (i === 1) { const J = q.p.J, kidPos = J ? J.N.clone().addScaledVector(J.Lc, -.34).add(V(0, -.52, 0)) : V(bx + .3, DECK + .75, bz + .2);
          const swing = Math.sin(t * 3.4);
          queueKid.draw({ pos: V(kidPos.x, DECK + .42, kidPos.z), yaw, hipY: .62, lean: .12, head: { pitch: .1 },
            feet: { L: { ank: V(kidPos.x - .12, DECK + .38 + swing * .06, kidPos.z + .18), pitch: .4 },
                    R: { ank: V(kidPos.x + .14, DECK + .38 - swing * .06, kidPos.z + .18), pitch: .4 } },
            hands: { L: { chest: [.2, .3, -.3], kind: 'open' }, R: { chest: [.2, .3, -.3], kind: 'open' } } }, t, [-.75, 2.15, -3.4]); } }); }
    // ── CARRIER terkunci beat (fix4/crowd.md §5) + kontak handle anti-tautologi ──
    { let S = null, basketPos = null, carrying = false, side = 'R', look = [0, 2.2, -3.6];
      const walkSeg = (x0, x1, z, yBase, tA, tB) => {
        const u = ss(seg(t, tA, tB)), x = lerp(x0, x1, u), dirS = x1 >= x0 ? 1 : -1;
        const path = q => V(x0 + dirS * q, yBase, z);
        const ws = R6.walk(bg.carrier.p.G, path, Math.abs(x - x0), { stride: 1.0, amp: .85 });
        ws.pos = V(x, yBase, z); ws.yaw = dirS > 0 ? 0 : Math.PI;
        return { S: ws, x, z, yBase, dirS }; };
      const carry = (w, basketY) => { carrying = true; side = w.dirS > 0 ? 'R' : 'L';
        basketPos = V(w.x - w.dirS * .05 + Math.sin(t * 3.1) * .04,
          basketY + Math.abs(Math.sin(t * 3.1)) * .03, w.z + .40);
        look = [w.x + w.dirS * 3, w.yBase + 1.4, w.z]; return w.S; };
      if (t >= 24.74 && t < 27.4) { const w = walkSeg(-2.3, -.9, -4.35, DECK, 25.9, 27.2); S = carry(w, DECK + .22); look = [-4.55, .5, -.85]; }
      else if (t >= 27.4 && t < 28.2) { const w = walkSeg(-.9, -3.45, -4.05, DECK, 27.4, 28.2); S = carry(w, DECK + .22); }
      else if (t >= 28.2 && t < 30.66) { S = R6.stand(bg.carrier.p.G, V(-3.45, DECK, -3.90), .90, t, { seed: 27 });
        basketPos = V(-3.08, DECK + .04, -3.72); look = [1.15, DECK + 1.4, -3.25]; }
      else if (t >= 37.22 && t < 39.54) { const w = walkSeg(-7.6, -6.9, -6.30, .72, 37.8, 39.3); S = carry(w, .72 + .22); look = [-8.65, 1.9, -4.55]; }
      else if (t >= 39.54 && t < 42.32) { const w = walkSeg(1.6, 2.9, -4.55, DECK, 40.2, 42.0); S = carry(w, DECK + .22); look = [4.15, 2.25, -4.0]; }
      else if (t >= 45.06 && t < 48.1) { const w = walkSeg(3.4, 4.6, -4.45, DECK, 45.4, 47.6); S = carry(w, DECK + .22); look = [1.05, .6, -.65]; }
      else { const u = pingpong(t, 13, .38), x = lerp(-6.4, 6.2, u), dirS = ((t / 13 + .38) % 1) < .5 ? 1 : -1;
        const w = { S: R6.walk(bg.carrier.p.G, q => V(-6.4 + q, DECK, -2.78), (x + 6.4) * dirS + (dirS < 0 ? 25.2 : 0), { stride: 1.0, amp: .85 }),
          x, z: -2.78, yBase: DECK, dirS };
        w.S.pos = V(x, DECK, -2.78); w.S.yaw = dirS > 0 ? 0 : Math.PI; S = carry(w, DECK + .22); }
      if (!basketPos) basketPos = V(-3.45, DECK + .04, -4.30); // parkir dek warung barat beat 11/12/15
      carrierBasket.visible = !(t >= 37.22 && t < 39.54); // beat13 jinjing ember (keranjang kebun di terrace)
      carrierBasket.position.copy(basketPos);
      carrierBasket.rotation.set(0, 0, carrying ? Math.sin(t * 3.1) * .05 : 0);
      carrierBasket.updateMatrixWorld(true);
      carrierHandlePt.copy(carrierBasket.localToWorld(carrierBasket.userData.handleTop.clone()));
      carrierSide = side; carrierCarrying = carrying && carrierBasket.visible;
      if (carrying) S = { ...S, hands: { ...S.hands, [side]: { grip: carrierHandlePt, kind: 'grip' } } };
      bg.carrier.draw(S, t, look); }
    // ── CROWD LATAR stasiun bernama (dimatikan per beat di matriks bawah) ──
    { let SN = R6.stand(bg.netMan.p.G, V(-2.9, 1.68, -10.55), 1.5, t, { seed: 29 });
      const weave = Math.sin(t * 2.3);
      SN = { ...SN, lean: .2, hands: { R: { a: [.68, .3, -.3 + weave * .2], kind: 'grip' }, L: { a: [.62, .42, -.42 - weave * .16], kind: 'open' } } };
      bg.netMan.draw(SN, t, [-2.0, 2.7, -10.9]);
      const ub = pingpong(t, 7.5, .3), zb = lerp(-4.9, -8.7, ub), dirB = ((t / 7.5 + .3) % 1) < .5 ? -1 : 1;
      const SB = R6.walk(bg.bridgeKid.p.G, q => V(3.2, DECK + .05, -4.9 - q), (zb + 4.9) * -dirB + (dirB > 0 ? 7.6 : 0), { stride: .85, amp: 1 });
      SB.pos = V(3.2, DECK + .05, zb); SB.yaw = dirB < 0 ? -Math.PI / 2 : Math.PI / 2;
      bg.bridgeKid.draw(SB, t, [3.2, DECK + 1.2, zb + dirB * 3]);
      [[bg.warungA, -2.70], [bg.warungB, -1.60]].forEach(([act, x], i) => {
        let SW = R6.sit(act.p.G, V(x, 1.58, -5.55), 1.5, .46);
        const lift = Math.max(0, Math.sin(t * .55 + i * 2.4)) ** 3;
        SW = { ...SW, hands: { R: { mix: [{ a: [.45, .2, -.55], kind: 'grip' }, { head: [.62, .3, -.25], kind: 'grip' }, lift] },
                               L: { a: [.4, .3, -.6], kind: 'open' } } };
        if (i === 0 && t >= 27.4 && t < 30.66) SW = A.over(SW, A.wave(t, { side: 'L', k: env(t, 28.48, 28.8, 29.4, 29.9) * .6 }));
        act.draw(SW, t, t > 27.4 && t < 30.66 ? [1.15, DECK + 1.4, -3.25] : [x, 2.6, -2]); });
      const sanderPos = t >= 39.54 && t < 42.32 ? V(5.95, .02, -4.70) : V(6.9, .02, -5.15);
      let SS = R6.kneel(bg.sander.p.G, sanderPos, 2.30, 1, 'L');
      const scrub = Math.sin(t * 4.6);
      SS = { ...SS, lean: .42, hands: { R: { a: [.8, .25, -.25 + scrub * .3], kind: 'open' }, L: { a: [.65, .45, -.5], kind: 'open' } } };
      bg.sander.draw(SS, t, [5.9, .8, -5.6]);
      const weaverPos = t >= 39.54 && t < 42.32 ? V(-1.85, DECK, -4.45) : V(-6.35, DECK, -4.05);
      let SWE = R6.sit(bg.weaver.p.G, weaverPos, 1.35, .48);
      const sew = Math.sin(t * 2.8);
      SWE = { ...SWE, lean: .22, hands: { R: { chest: [.34, .16, -.3 + sew * .14], kind: 'grip' }, L: { chest: [.34, .16, -.38 - sew * .1], kind: 'open' } } };
      bg.weaver.draw(SWE, t, [weaverPos.x, DECK + .7, weaverPos.z + .65]);
      let SK = R6.stand(bg.windowKid.p.G, V(5.7, 1.64, -10.55), 1.5, t, { seed: 41 });
      SK = A.over(SK, A.wave(t, { side: 'R', k: Math.max(0, Math.sin(t * .42)) ** 4 }));
      bg.windowKid.draw(SK, t, [4.6, 2.6, -4.55]);
      let SF = R6.sit(bg.fisher.p.G, V(7.25, DECK, -2.62), 1.25, .52);
      SF = { ...SF, hands: { R: { a: [.55, .3, -.45], kind: 'grip' }, L: { a: [.7, .35, -.3], kind: 'grip' } } };
      bg.fisher.draw(SF, t, [7.6, .3, .5]);
      const fp = bg.fisher.p.palm('R');
      fishRod.visible = !(t >= 24.74 && t < 48.1) && !boatActive(t);
      if (fp && fishRod.visible) { fishRod.position.copy(fp); fishRod.rotation.set(.85, 0, -.25);
        const tip = fp.clone().add(V(.55, 1.55, 1.55));
        fishLine.set(tip, V(7.85, .02 + Math.sin(t * 1.4) * .03, -.35), .04, t); }
      if (!(t >= 24.74 && t < 48.1) && !boatActive(t)) crowd.update(t, (f, tt) => { const e = R6.exprTrack([[0, exOf(f.def, 'smile', R6.EX), .2], [37, exOf(f.def, 'grin', R6.EX), .25]], f.sd)(tt); return e.E; });
      // matriks visibilitas per beat: aktor tanpa tugas OFF, mill OFF, foreground kosong twist/makro
      if (t >= 24.74 && t < 48.1) {
        const all = { ayah, anak, balita, ibu, peneliti, warga, tetangga, warga2, queueKid,
          carrier: bg.carrier, netMan: bg.netMan, bridgeKid: bg.bridgeKid, warungA: bg.warungA,
          warungB: bg.warungB, sander: bg.sander, weaver: bg.weaver, windowKid: bg.windowKid, fisher: bg.fisher,
          q0: queue[0], q1: queue[1], q2: queue[2] };
        const on = t < 27.4 ? ['balita', 'ibu', 'anak', 'ayah', 'carrier', 'windowKid']
          : t < 30.66 ? ['peneliti', 'warga', 'anak', 'warungA', 'warungB', 'carrier', 'q0', 'q1', 'q2', 'queueKid']
          : t < 34.34 ? ['warga', 'peneliti', 'anak', 'q0', 'q1', 'q2', 'queueKid', 'warga2']
          : t < 37.22 ? ['anak', 'peneliti', 'tetangga', 'warga', 'q0']
          : t < 39.54 ? ['tetangga', 'carrier', 'anak']
          : t < 42.32 ? ['anak', 'peneliti', 'warga2', 'q0', 'carrier', 'sander', 'weaver']
          : t < 45.06 ? ['warga', 'anak', 'peneliti', 'q0']
          : ['ayah', 'anak', 'ibu', 'balita', 'warga', 'carrier'];
        for (const [name, act] of Object.entries(all))
          if (!on.includes(name) && act.S) act.p.draw({ ...act.S, on: false }, { t });
        for (const f of crowd.figs) if (f.p.J) f.p.draw({ pos: V(4.6, DECK, -3.55), yaw: 1.35, on: false }, { t });
      } else if (boatActive(t)) {
        // dunia perahu: hanya ayah+anak; crowd/scanner/probe OFF (set_perahu)
        const others = [balita, ibu, peneliti, warga, tetangga, warga2, queueKid,
          bg.carrier, bg.netMan, bg.bridgeKid, bg.warungA, bg.warungB, bg.sander,
          bg.weaver, bg.windowKid, bg.fisher, queue[0], queue[1], queue[2]];
        for (const act of others) if (act.S) act.p.draw({ ...act.S, on: false }, { t });
        for (const f of crowd.figs) if (f.p.J) f.p.draw({ pos: V(4.6, DECK, -3.55), yaw: 1.35, on: false }, { t });
        carrierBasket.visible = false;
      } }
  }

  // ── keadaan xray per beat (twist tidak bocor) ──
  function updateXray(t) {
    // warga: muncul saat "dipindai" 32,76 sweep; membesar 35,68–36,78; aliran 15
    let kW = 0, diaW = .26, sweepW = -10, gateW = 0, flowW = 0, rulerW = 0;
    if (t >= 32.76 && t < 34.34) { kW = ss(seg(t, 32.76, 33.05)); sweepW = lerp(-1.15, -.35, ss(seg(t, 32.76, 33.6))); gateW = 1 - ss(seg(t, 33.0, 33.45)); }
    else if (t >= 34.34 && t < 37.22) { kW = 1; const grow = ss(seg(t, 35.68, 36.78));
      diaW = lerp(.23, .34, grow) + Math.sin(Math.min(1, grow) * Math.PI) * .012; rulerW = ss(seg(t, 36.58, 36.9)); }
    else if (t >= 37.22 && t < 42.32) { kW = .55; diaW = .34; }
    else if (t >= 42.32 && t < 45.06) { kW = 1; diaW = .34 * (1 + Math.sin(t * 3.2) * .03 * ss(seg(t, 44.26, 44.7)));
      flowW = ss(seg(t, 43.24, 44.26)); sweepW = -.85; }
    placeXray(xrWarga, warga, { k: kW, dia: diaW, sweepX: sweepW, gateK: gateW, flow: flowW, t, rulerK: rulerW });
    // tetangga: hanya beat 12–13, Ø0,23, denyut sekali beat 13
    let kT = 0; const diaT = .23 * (t >= 37.96 && t < 38.7 ? 1 + Math.sin((t - 37.96) / .74 * Math.PI) * .14 : 1);
    if (t >= 34.34 && t < 39.54) kT = ss(seg(t, 34.34, 34.7)) * (1 - ss(seg(t, 39.25, 39.54)));
    placeXray(xrTetangga, tetangga, { k: kT, dia: diaT, t, rulerK: t >= 34.34 && t < 37.22 ? ss(seg(t, 36.58, 36.9)) : 0 });
    // warga2: samar lalu menyala "tetap besar" 41,76
    const k2 = t >= 39.54 && t < 42.32 ? .3 + .7 * ss(seg(t, 41.4, 41.9)) : 0;
    placeXray(xrWarga2, warga2, { k: k2, dia: .34, t });
    // ayah beat 16: memeras 1→0,72 sinkron "memerasnya" 46,42, aliran menguat
    let kA = 0, squeeze = 1, flowA = 0;
    if (t >= 45.06 && t < 48.1) { kA = ss(seg(t, 45.3, 45.9));
      squeeze = 1 - .28 * pressK;
      flowA = .35 + .65 * ss(seg(t, 46.42, 47.0)); }
    placeXray(xrAyah, ayah, { k: kA, dia: .34, flow: flowA, t, squeeze });
    // dua chip rasio HANYA beat 12, pop di kata "lima" 35,68, diam, urutan ikut tubuh
    const chipK = t >= 34.34 && t < 37.22 ? ss(seg(t, 35.68, 35.92)) * (1 - ss(seg(t, 37.02, 37.22))) : 0;
    const pop = .82 + .18 * ss(seg(t, 35.68, 36.0));
    chipDarat.material.opacity = chipK; chipDarat.visible = chipK > .01;
    chipDarat.scale.set(.54 * pop, .305 * pop, 1);
    chipDarat.position.set(xrTetangga.spleenPos.x - .18, 3.42, -3.45);
    chipBajo.material.opacity = chipK; chipBajo.visible = chipK > .01;
    chipBajo.scale.set(.54 * pop, .305 * pop, 1);
    chipBajo.position.set(xrWarga.spleenPos.x + .18, 3.42, -3.45);
    leadDarat.set(chipDarat.position.clone().add(V(0, -.18, 0)), xrTetangga.spleenPos, chipK);
    leadBajo.set(chipBajo.position.clone().add(V(0, -.18, 0)), xrWarga.spleenPos, chipK);
    // chip O2 beat 15-16, bar naik sinkron aliran/memeras
    const o2K = (t >= 42.32 && t < 48.1) ? ss(seg(t, 43.24, 43.6)) * (1 - ss(seg(t, 47.85, 48.1))) : 0;
    chipO2sp.material.opacity = o2K; chipO2sp.visible = o2K > .01;
    if (t < 45.06) { chipO2sp.scale.set(.54, .305, 1); chipO2sp.position.set(xrWarga.spleenPos.x + .55, 3.02, -3.45);
      chipO2sp.userData.redraw(ss(seg(t, 43.24, 44.58)) * .85);
      leadO2.set(chipO2sp.position.clone().add(V(-.2, -.15, 0)), xrWarga.spleenPos, o2K); }
    else { chipO2sp.scale.set(.54, .305, 1); chipO2sp.position.set(xrAyah.spleenPos.x + .52, 1.62, -.65);
      chipO2sp.userData.redraw(.85 - .50 * ss(seg(t, 46.42, 47.6)));
      leadO2.set(chipO2sp.position.clone().add(V(-.2, -.15, 0)), xrAyah.spleenPos, o2K); }
  }

  const api = {
    dur: L.DUR, camAt,
    cuts: [
      { t: 3.9, why: 'detail kacamata -> wide analogi lima jam (kata lima)' },
      { t: 5.66, why: 'analogi sore -> pagi sungguhan ikat kacamata (kata Pagi)' },
      { t: 8.72, why: 'perahu -> PLACEHOLDER bawah air beat 3 (belum dibangun)' },
      { t: 22.28, why: 'PLACEHOLDER bawah air -> permukaan beat 8 (kata Orang)' },
      { t: 24.74, why: 'perahu -> kampung di bawah glint jembatan (kal.9)' },
      { t: 34.34, why: 'detail pindai -> frontal dua tubuh x-ray (twist kal.12)' },
      { t: 37.22, why: 'kampung -> tetangga darat (kontras tempat kal.13)' },
      { t: 39.54, why: 'darat -> kampung wide (bukti jumlah kal.14)' },
      { t: 42.32, why: 'rak ikan -> makro torso warga (kal.15; kamera/aktor melompat, kontak.md)' },
      { t: 45.06, why: 'makro limpa -> ayah di air di bawah dip-to-dark (kal.16)' },
      { t: 48.1, why: 'memeras -> wide sore perahu sama (kata Sore)' },
    ],
    noDof: [],
    _lastKey: null,
    update(ts, tc) {
      const key = ts + '/' + tc;
      if (this._lastKey === key) return; this._lastKey = key;
      const t = tc, C = camAt(ts); place(ctx, C);
      // cahaya: pagi perahu -> flash analogi sore (3,90-5,66) -> kampung ->
      // sore perahu mulai tepat kata "Sore" 48,10 (anti-bocor, tanpa HUD)
      const boat = boatActive(t);
      const uFlash = t >= 3.9 && t < 5.66 ? ss(seg(t, 3.9, 5.06)) : 0;
      const uSore = t >= 48.1 ? .8 + .2 * ss(seg(t, 48.1, 49.2)) : 0;
      const uSky = Math.max(uFlash, uSore);
      if (t < 3.9) setLight('bajo_boat_am', 'bajo_boat_am', 0, { slide: true });
      else if (t < 5.66) setLight('bajo_boat_am', 'bajo_boat_pm', uFlash, { slide: true });
      else if (t < 24.74) setLight('bajo_boat_am', 'bajo_boat_am', 0, { slide: true });
      else if (t < 48.1) setLight('bajo_village', 'bajo_village', 0, { slide: true });
      else setLight('bajo_boat_am', 'bajo_boat_pm', uSore, { slide: true });
      if (sky && sky.blend) sky.blend('day', 'dawn', uSky);
      if (sky && sky.U) { sky.U.uHor.value.setRGB(lerp(.82, 1.0, uSky), lerp(.84, .62, uSky), lerp(.66, .30, uSky));
        sky.U.uSeaFar.value.setRGB(lerp(.08, .04, uSky), lerp(.27, .16, uSky), lerp(.36, .24, uSky)); }
      bounce.intensity = 1.35 - .45 * uSky; hemi.intensity = .45 - .07 * uSky;
      for (const m of village.anim.lanternGlow) m.emissiveIntensity = uSore * 2.2;
      // trim saturasi lokal beat12/16 aditif di atas state (kampung identik G4)
      const P = ctx.post.P;
      P.sat += .10 * env(t, 34.34, 34.52, 37.02, 37.22) + .08 * env(t, 44.90, 45.45, 47.85, 48.10);
      P.contrast -= .44 * env(t, 22.28, 22.55, 24.45, 24.74); // beat8 grade lembut (dugaan, bukan hook)
      P.expo += .12 * env(t, 48.10, 48.60, 50.55, 51.06); P.sat += .07 * env(t, 48.10, 48.60, 50.55, 51.06); // sore awal terang+jenuh, ayah naik
      sea.set({ state: uSky > 0 ? ['day', 'dusk', uSky] : 'day', t: ts });
      // lepa hero hanya beat perahu; busa lambung+cadik ikut mati di kampung
      perahu.setVisible(boat);
      perahu.update(ts, { soreK: t >= 48.1 ? 1 : 0, layarK: t >= 48.1 ? .5 : 0,
        lenteraOn: t >= 48.1 ? ss(seg(t, 48.1, 48.8)) : 0, palkaK: t >= 48.1 ? .55 : 0,
        keranjangSore: t >= 50.55,
        rippleK: (t >= 22.28 && t < 24.74) ? 1 : (t >= .58 && t < 1.9) ? .65 :
          (t >= 48.54 && t < 50.3) ? 1 : 0 });
      if (boat) { sea.hull({ id: 'lepaHero', pos: [.2, 0, 1.9], yaw: -.38, len: 5.2, beam: .85, speed: .7 });
        sea.hull({ id: 'cadikHero', pos: [.90, 0, .26], yaw: -.38, len: 3.6, beam: .2, speed: .6 }); }
      else { sea.hull({ id: 'lepaHero', off: true }); sea.hull({ id: 'cadikHero', off: true }); }
      if (!boat) { gog.group.visible = false; kerapu.group.visible = false; }
      sea.hull({ id: 'lepa', pos: [-5.7, 0, -1.55], yaw: .5, len: 5.0, beam: .8, speed: 0 });
      sea.hull({ id: 'kanoFg', pos: [6.6, 0, -1.7], yaw: -.42, len: 4.2, beam: .75, speed: 0 });
      sea.hull({ id: 'kanoMid', pos: [3.9, 0, -.75], yaw: -.55, len: 4.2, beam: .75, speed: 0 });
      sea.hull({ id: 'kanoLeft', pos: [-3.55, 0, .72], yaw: 1.08, len: 3.6, beam: .7, speed: 0 });
      const farX = 13.5 - ((ts * .16) % 7);
      kanoFar.group.position.set(farX, sea.heightAt(farX, -15.5, ts), -15.5); kanoFar.group.rotation.y = Math.PI + .12;
      sea.trail({ id: 'kanoFar', pts: [[farX + .6, -15.5, 0], [farX + 2.4, -15.7, 4], [farX + 4.6, -15.9, 9]], width: 1.1, spread: .12, fade: 7, kind: 'wake' });
      lepa.group.position.y = sea.heightAt(-5.7, -1.55, ts) * .85;
      lepa.group.rotation.z = Math.sin(ts * .9) * .022; lepa.group.rotation.x = Math.sin(ts * .7 + 1) * .016;
      kanoFg.group.position.y = sea.heightAt(6.6, -1.7, ts) * .85;
      kanoFg.group.rotation.z = Math.sin(ts * 1.05 + 2) * .026;
      kanoMid.group.position.y = sea.heightAt(3.9, -.75, ts) * .85;
      kanoMid.group.rotation.z = Math.sin(ts * .95 + .7) * .024;
      kanoLeft.group.position.y = sea.heightAt(-3.55, .72, ts) * .85;
      kanoLeft.group.rotation.z = Math.sin(ts * 1.12 + 3) * .024;
      for (const o of village.kal13Blockers) o.visible = !(t >= 37.22 && t < 39.54);
      village.update(ts);
      birds.set(ts, t >= 48.1 ? birdPathSore : boat ? birdPathBoat : birdPath);
      if (sky && sky.update) sky.update(ts);
      updateActors(t);
      updateXray(t);
      // scanner/probe/meja pindai OFF dunia perahu (geografi set_perahu)
      scan.group.visible = !boat; probe.group.visible = !boat;
      meja.visible = !boat; tas.visible = !boat; cable.mesh.visible = !boat;
      // dip-to-dark kal.15→16 + dip biru pendek akhir hook beat 1
      const dipK = t > 44.7 && t < 45.45 ? Math.sin(Math.PI * seg(t, 44.7, 45.45)) : 0;
      const dipBoat = t >= 5.42 && t < 5.66 ? Math.sin(Math.PI * seg(t, 5.42, 5.66)) * .38 : 0;
      dip.set({ col: dipBoat > dipK ? '#0a2e3e' : '#04141c', a: Math.max(dipK * .92, dipBoat) });
      // glint lensa kata "kayu" beat 1 & 18 + glint jembatan perahu->kampung
      const glintK = Math.max(
        t >= 2.16 && t < 2.66 ? Math.sin(Math.PI * seg(t, 2.16, 2.66)) * .12 : 0,
        t >= 52.14 && t < 52.62 ? Math.sin(Math.PI * seg(t, 52.14, 52.62)) * .12 : 0,
        t >= 24.60 && t < 24.88 ? Math.sin(Math.PI * seg(t, 24.60, 24.88)) * .8 : 0);
      glint.set({ at: t >= 24.6 && t < 24.88 ? V(.9, .8, 1.6) : boatGogPos, k: glintK });
      drawWatermark(t);
      focus(ctx, FT, tc, C);
    },
    subjects(t) { this.update(t, t);
      const who = (act, name, key) => { const J = act.p.J, a = p => p ? [p.x, p.y, p.z] : null;
        const feet = act.S && act.S.pos ? [act.S.pos.x, act.S.pos.y, act.S.pos.z] : null;
        const plant = {};
        if (act.S && act.S.feet) for (const k of ['L', 'R']) { const f = act.S.feet[k];
          plant[k] = f && f.p && !f.lift && name !== 'ayah memeras' && ![34.34, 37.22, 39.54, 42.32, 45.06, 48.1].some(c => Math.abs(t - c) < .05) ? [f.p.x, f.p.y, f.p.z] : null; }
        return { name, key, head: a(J && J.Hc), feet, face: a(J && J.F), plant }; };
      return [
        who(balita, 'balita', t >= 24.74 && t < 27.4),
        who(ibu, 'ibu penopang balita', t >= 24.74 && t < 27.4),
        who(peneliti, 'peneliti', t >= 28.48 && t < 34.34),
        who(warga, 'warga dipindai', (t >= 30.66 && t < 37.22) || (t >= 42.32 && t < 45.06)),
        who(tetangga, 'tetangga darat', t >= 34.34 && t < 39.54),
        who(warga2, 'warga tidak menyelam', t >= 39.54 && t < 42.32),
        who(ayah, boatActive(t) ? 'ayah perahu' : 'ayah memeras',
          boatActive(t) ? (t < 8.72 || t >= 49.22) : (t >= 45.06 && t < 48.1)),
        who(anak, boatActive(t) ? 'anak perahu' : 'anak',
          boatActive(t) && ((t >= 5.66 && t < 8.72) || (t >= 22.28 && t < 24.74) ||
            (t >= 48.1 && t < 51.06) || t >= 53.34)),
      ]; },
    contacts(t) { this.update(t, t); const out = [], a = p => [p.x, p.y, p.z];
      // pasangan mengikuti target tangan sebenarnya beat9: L→ketiak timur [1], R→barat [0]
      if (t >= 24.74 && t < 27.4) { out.push({ name: 'tangan ibu L ↔ ketiak balita', a: a(ibuHands[0]), b: a(balitaArmpits[1]), max: .01 });
        out.push({ name: 'tangan ibu R ↔ ketiak balita', a: a(ibuHands[1]), b: a(balitaArmpits[0]), max: .01 }); }
      if (t >= 32.76 && t < 34.0) { const palm = peneliti.p.palm('R');
        if (palm) out.push({ name: 'tangan peneliti ↔ grip probe', a: a(palm), b: a(probeGrip), max: .01 });
        out.push({ name: 'gelTip probe ↔ kulit perut warga', a: a(probeGelTip), b: a(bellyPt), max: .01 }); }
      if (t >= 36.62 && t < 36.98) { const palm = warga.p.palm('R');
        if (palm) out.push({ name: 'tangan warga ↔ perut sendiri', a: a(palm), b: a(wargaBellyHand), max: .01 }); }
      if (t >= 45.20 && t < 48.0) { const palm = ayah.p.palm('L');
        if (palm) out.push({ name: 'tangan ayah ↔ sisi perut (memeras)', a: a(palm), b: a(ayahChestPt), max: .01 }); }
      const cp = carrierCarrying && !boatActive(t) ? bg.carrier.p.palm(carrierSide) : null;
      if (cp) out.push({ name: 'tangan pembawa ↔ handle keranjang', a: a(cp), b: a(carrierHandlePt), max: .01 });
      if (boatActive(t)) for (const c of boatContactList)
        if (c.a && c.b) out.push({ name: c.name, a: a(c.a), b: a(c.b), max: c.max });
      return out; },
  };
  return api;
}
