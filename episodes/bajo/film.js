// film.js R3: Bajo — nelayan bawah air (57.17 s, VO omarr turbo trim terkunci).
// R3 vs R2: papan diagram DIBUNUH -> kit/xray.js sweep di dalam dunia (ghost torso + limpa solid
// membesar tepat kata "lima" 35.68); cast/acting.js gestur/exprTrack/inHand/give/take/react;
// bawah air split hanya saat menembus permukaan, state bajo_under, rays skala karang, gelembung
// hanya hembusan, ikan segaris tombak; set katalog crowd/steam/foliage/laundry/lantern/sea hull;
// kamera 12 tarikan per kata kunci, hard cut 37.17 dihapus, focusTrack per kata; grade sat rendah
// mendekati SZ asli (mean 0.30-0.42). Plant/payoff kacamata benang merah: wajah ayah -> tangan
// ayah -> tangan anak. Times from timeline.json via core/layout.js, never raw story seconds.
import * as THREE from 'three';
import * as L from './core/layout.js';
import { spline, place, seg, ss, focusTrack, focus } from './core/cam.js';
import * as R6 from './cast/figure.js';
import * as A from './cast/acting.js';
import { CAST_CIVIL } from './cast/costumes_civil.js';
import * as BK from './props/bajo_kit.js';

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, u) => a + (b - a) * u;
const mix3 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
const lineU = (t, n) => ss(seg(t, L.TL_(n), L.TLE(n)));
const between = (t, a, b) => t >= L.TL_(a) && t < L.TL_(b);
const W_ = i => L.WORDS[i].t0;                       // keyword time by word index
const env = (t, a, b, c, d) => ss(seg(t, a, b)) * (1 - ss(seg(t, c, d)));

export async function build(ctx) {
  const SEA = await import('./sets/sea.js');
  const W = await SEA.world(ctx, 'sea_day', { center: [6, -2], half: 26, sunDist: 120, shallow: { box: [-8, -8, 22, 10], fall: 40, shore: null } });
  // R3 grade: custom states, saturation pulled toward real Segment Zero (sat mean 0.30-0.42)
  const base = n => JSON.parse(JSON.stringify({ ...ctx.L.STATES[n], sun: undefined }));
  const mkState = (from, post, extra = {}) => { const s = { ...ctx.L.STATES[from], ...extra }; s.post = { ...ctx.L.STATES[from].post, ...post }; return s; };
  ctx.L.STATES.bajo_boat = mkState('sea_day', { sat: .9, contrast: .5, expo: .97, vig: .06 }, { env: .7, I: 7.6 }); // R4: kal1/2/8 kontras .30-.32 > .29, langit-laut dilunakkan
  ctx.L.STATES.bajo_village = mkState('sea_day', { sat: .7, contrast: .8, expo: 1.1, vig: .08 }, { env: .72, I: 7.8 }); // R4: sat kampung .46-.50 -> target <=.419, dinding diangkat
  ctx.L.STATES.bajo_under = mkState('sea_under', { sat: .83, contrast: .88, uwDen: .052, caust: .85, bloom: .3 });
  ctx.L.STATES.bajo_dawn = mkState('sea_dawn', { sat: .92, contrast: .84, expo: .99, vig: .1 });
  for (const s of ['bajo_boat', 'bajo_village', 'bajo_under', 'bajo_dawn']) { ctx.setState(s, false, true); W.sky.set(ctx.L.STATES[s].skyPreset); W.sky.bake(s); }
  ctx.setState('bajo_boat', false, true); W.sky.set('day');
  const HL = await import('./props/harbour_life.js');
  const life = HL.gulls(ctx, 7);
  const flight = HL.circling({ center: [4, 0, -6], radius: 13, height: 9 });
  ctx.scene.add(life.group);
  const sail = await import('./props/sail_kit.js');
  const crate = sail.crate(ctx); crate.group.position.set(11.2, 1.28, -3.2); ctx.scene.add(crate.group);
  const MAT = await import('./kit/mat.js');
  const STEAM = await import('./kit/steam.js');
  const XRAY = await import('./kit/xray.js');
  const CROWD = await import('./cast/crowd.js');
  const FOL = await import('./kit/foliage.js');

  // ---- boat world dressing ----
  const boat = BK.boat(); ctx.scene.add(boat);
  const lantern = BK.lantern(); lantern.position.set(-.9, 2.55, 0); ctx.scene.add(lantern);
  const basket2 = new THREE.Mesh(new THREE.CylinderGeometry(.32, .24, .42, 12, 1, true), MAT.burlap());
  basket2.position.set(1.55, .78, .3); ctx.scene.add(basket2);
  // ---- reef world ----
  const reef = BK.reef(); reef.position.set(0, -4.55, -1.4); ctx.scene.add(reef);
  const rays = BK.rays(8); rays.position.set(0, -1.2, 0); ctx.scene.add(rays);
  // marine snow (not aerator bubbles): slow drifting motes
  const snow = [];
  for (let i = 0; i < 40; i++) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(.012 + (i % 3) * .008, 6, 6),
      new THREE.MeshBasicMaterial({ color: '#e8f6ff', transparent: true, opacity: .5 }));
    m.userData = { x: -4 + (i * .53) % 8, y: -4 + (i * .37) % 3.6, z: -3.4 + (i % 6) * .55, ph: i * 1.31 };
    ctx.scene.add(m); snow.push(m);
  }
  // exhale bubbles only (son surfacing kal.6, father surfacing kal.17)
  const bubbles = [];
  for (let i = 0; i < 22; i++) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(.02 + (i % 4) * .014, 8, 8),
      new THREE.MeshPhysicalMaterial({ color: '#dff6ff', transparent: true, opacity: .6, roughness: .1 }));
    b.userData = { off: (i % 11) / 11, dx: ((i * 37) % 10 - 5) * .035, dz: ((i * 53) % 10 - 5) * .03 };
    ctx.scene.add(b); bubbles.push(b);
  }
  // ---- village world: 8 pastel stilt houses, 2 depth rows, plank jetty, life ----
  const village = new THREE.Group();
  for (let i = 0; i < 26; i++) { // jetty per plank, not one box
    const pl = new THREE.Mesh(new THREE.BoxGeometry(.4, .09, 2.3), MAT.wood({ col: i % 3 ? '#9a7448' : '#8a6540', boards: 2 }));
    pl.position.set(8.4 + i * .42, 1.22 + ((i * 7) % 3 - 1) * .012, -4); pl.castShadow = pl.receiveShadow = true; village.add(pl);
  }
  for (let i = 0; i < 10; i++) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(.09, .11, 2.7, 8), MAT.wood({ col: '#6e4f30', boards: 1 }));
    p.position.set(8.6 + i * 1.15, 0, i % 2 ? -3.05 : -4.95); p.castShadow = true; village.add(p);
  }
  const houseCols = ['#cfd8ce', '#e2d4b4', '#c4d2bc', '#e0c4b4', '#ccd4da', '#dcccae', '#c8d4c4', '#e2c6ba']; // R4 paler/desat
  const housePos = [[9.6, -8.6, 3.2], [13.2, -9.2, 3.7], [16.9, -8.7, 3.3], [20.4, -9.0, 3.0], [11.3, -12.6, 3.9], [15.1, -13.2, 4.2], [18.9, -12.7, 3.6], [7.2, -11.8, 3.4]];
  housePos.forEach(([x, z, w], i) => { const h = BK.stiltHouse(w, houseCols[i]); h.position.set(x, 0, z); h.rotation.y = (i % 3 - 1) * .06; village.add(h); });
  const rack = new THREE.Group();
  for (const px of [-.8, .8]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.04, .05, 1.5, 8), MAT.wood({ col: '#6e4f30', boards: 1 })); p.position.set(px, .75, 0); rack.add(p); }
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 1.9, 8), MAT.wood({ col: '#6e4f30', boards: 1 })); bar.rotation.z = Math.PI / 2; bar.position.y = 1.42; rack.add(bar);
  for (let i = 0; i < 5; i++) { const f = BK.fish('#c8b28a', .62); f.position.set(-.7 + i * .35, 1.18, 0); f.rotation.z = -Math.PI / 2.3; rack.add(f); }
  rack.position.set(9.3, 1.28, -4.7); village.add(rack);
  const laundry = BK.laundry(); laundry.position.set(16.6, 3.1, -5.6); village.add(laundry);
  const laundry2 = BK.laundry(['#b5c4d8', '#d8b5a3', '#a3b89a']); laundry2.position.set(10.4, 3.4, -6.4); laundry2.rotation.y = .4; village.add(laundry2);
  for (const [x, z, ry] of [[10.2, -1.9, .5], [15.8, -2.1, -.3], [12.9, -6.3, 1.2]]) {
    const c = BK.boat(); c.scale.setScalar(.72); c.position.set(x, -.08, z); c.rotation.y = ry; village.add(c);
  }
  for (let i = 0; i < 6; i++) { // baskets + crates on jetty
    const b = new THREE.Mesh(new THREE.CylinderGeometry(.26, .2, .36, 10, 1, true), MAT.burlap());
    b.position.set(9 + i * 1.7, 1.45, -4.85 + (i % 2) * .35); village.add(b);
  }
  const vLantern = BK.lantern(); vLantern.position.set(14.9, 2.5, -3.1); village.add(vLantern);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.045, .055, 2.6, 8), MAT.wood({ col: '#6e4f30', boards: 1 }));
  pole.position.set(14.9, 1.3, -3.1); village.add(pole);
  ctx.scene.add(village);
  // kitchen smoke + mangroves (catalog: steam, foliage)
  const smoke = STEAM.plume(ctx, { pos: [13.2, 5.6, -9.2], n: 26, life: 6, r0: .18, r1: 1.5, dens: .32, seed: 7 });
  const smoke2 = STEAM.plume(ctx, { pos: [18.9, 5.4, -12.7], n: 20, life: 7, r0: .15, r1: 1.3, dens: .26, seed: 11 });
  try {
    const mang = await FOL.build(ctx, { trees: [{ x: 6.4, z: -6.5, s: 1.1 }, { x: 21.6, z: -6.2, s: 1.3 }, { x: 19.8, z: -15, s: 1.5 }, { x: 8.2, z: -15.5, s: 1.4 }] });
    if (mang?.group) ctx.scene.add(mang.group);
  } catch (e) { /* foliage optional dressing */ }

  // ---- x-ray explainer in the world (no board) ----
  const xr = XRAY.build(ctx, {});
  xr.gate.scale.setScalar(.42);
  const F_VIL = [12.55, 1.28, -3.95], V_VIL = [14.35, 1.28, -3.95];   // Bajo father vs land neighbour
  const ghostF = BK.torsoGhost(); ghostF.position.set(F_VIL[0] - .05, 2.32, F_VIL[2] + .18); ctx.scene.add(ghostF);
  const ghostV = BK.torsoGhost(); ghostV.position.set(V_VIL[0] - .05, 2.32, V_VIL[2] + .18); ctx.scene.add(ghostV);
  const spleenGeo = new THREE.SphereGeometry(.17, 20, 14);
  const spleenF = xr.solid(spleenGeo, { pos: [F_VIL[0] - .22, 2.38, F_VIL[2] + .3], col: [1.0, .16, .3], gain: 1.5 });
  const spleenV = xr.solid(spleenGeo, { pos: [V_VIL[0] - .22, 2.38, V_VIL[2] + .3], col: [1.0, .3, .35], gain: 1.1 });
  spleenF.scale.set(1.35, .9, .7); spleenV.scale.set(1.65, 1.05, .8);
  const spleenHalo = new THREE.Mesh(new THREE.SphereGeometry(.3, 18, 12), new THREE.MeshBasicMaterial({ color: '#ff8095', transparent: true, opacity: .18, depthWrite: false }));
  spleenHalo.position.set(F_VIL[0] - .22, 2.38, F_VIL[2] + .26); spleenHalo.scale.set(1.5, 1, .5); ctx.scene.add(spleenHalo);
  const hud15 = BK.hudLabel('1,5\u00d7'); hud15.position.set(13.45, 3.18, F_VIL[2] + .5); ctx.scene.add(hud15);
  const hudO2 = BK.hudLabel('O\u2082'); hudO2.position.set(13.45, 3.18, F_VIL[2] + .5); ctx.scene.add(hudO2);
  const scanner = BK.scanner(); ctx.scene.add(scanner);
  const probe = BK.probe(); ctx.scene.add(probe);
  const gogF = BK.goggles(1.25), gogS = BK.goggles(.95);
  ctx.scene.add(gogF, gogS);
  const spear = BK.spear(); ctx.scene.add(spear);
  const catchFish = BK.fish('#d97b3a', 1.05); ctx.scene.add(catchFish);
  const school = [];
  for (let i = 0; i < 16; i++) { const f = BK.fish(['#d8b25a', '#5a93b8', '#c48a9a'][i % 3], .8); ctx.scene.add(f); school.push(f); }
  const heroFish = BK.fish('#d97b3a', 1.3); ctx.scene.add(heroFish);
  const dots = [];   // red cells spleen -> chest (kal.15-16)
  for (let i = 0; i < 14; i++) {
    const d = new THREE.Mesh(new THREE.SphereGeometry(.032, 8, 8), new THREE.MeshBasicMaterial({ color: '#ff4455' }));
    ctx.scene.add(d); dots.push(d);
  }

  const father = R6.make(ctx, CAST_CIVIL.worker_big);
  const son = R6.make(ctx, CAST_CIVIL.kid);
  const researcher = R6.make(ctx, CAST_CIVIL.reporter);
  const villager = R6.make(ctx, CAST_CIVIL.farmer_sweater);
  const toddler = R6.make(ctx, CAST_CIVIL.kid);
  const crowd = CROWD.make(ctx, {
    n: 6, gap: [1.9, 1.8], spread: 2.7, area: .8, defs: i => [CAST_CIVIL.worker_small, CAST_CIVIL.shopper, CAST_CIVIL.granny, CAST_CIVIL.gent_flatcap, CAST_CIVIL.kid][i % 5],
    layout: 'group', origin: [16.6, 1.28, -7.4], yaw: 2.25, plan: [[0, 'mill']], seed: 5,
    reacts: [{ at: W_(103), kind: ['gasp', 'cheer', 'lean'], spread: 3, near: [F_VIL[0], 2.3, F_VIL[2]] }],
  });
  ctx.scene.add(crowd.group);
  // exprTrack: expression changes >=1x per beat, on keyword times
  const exF = R6.exprTrack([[0, 'grin'], [W_(5), 'proud'], [W_(11), 'effort'], [W_(20), 'smile'], [W_(29), 'effort'], [W_(40), 'calm'], [W_(45), 'calm'], [W_(60), 'effort'], [W_(81), 'think'], [W_(93), 'worry'], [W_(103), 'surprise'], [W_(116), 'proud'], [W_(133), 'effort'], [W_(142), 'grin'], [W_(149), 'proud'], [W_(159), 'proud']], 3);
  const exS = R6.exprTrack([[0, 'smile'], [W_(20), 'surprise'], [W_(29), 'effort'], [W_(49), 'puff'], [W_(60), 'surprise'], [W_(65), 'think'], [W_(68), 'surprise'], [W_(72), 'grin'], [W_(93), 'think'], [W_(103), 'surprise'], [W_(116), 'grin'], [W_(142), 'grin'], [W_(155), 'surprise'], [W_(159), 'grin']], 7);
  const exR = R6.exprTrack([[0, 'smile'], [W_(81), 'think'], [W_(93), 'calm'], [W_(103), 'surprise'], [W_(108), 'proud'], [W_(125), 'smile']], 11);
  const exV = R6.exprTrack([[0, 'smile'], [W_(93), 'worry'], [W_(103), 'surprise'], [W_(108), 'think'], [W_(116), 'grin']], 15);

  const K = (n, cam, tgt, fov = 50) => [L.TL_(n), ...cam, ...tgt, fov];
  const M = (t, cam, tgt, fov = 50) => [t, ...cam, ...tgt, fov];
  // R3 camera: 12 continuous pulls grouped by keyword; no key pair <0.3 s (hard cut 37.17 gone);
  // hook push lands ON "kacamata" 1.74; village travel is one long pull, twist 2-shot holds both spleens.
  const cam = spline([
    [0, 2.6, 2.3, 6.2, -0.2, 1.3, 0, 52],                                  // wide open
    M(W_(5), [1.05, 1.85, 3.3], [-0.32, 1.45, 0]),                          // push lands "kacamata"
    M(W_(11), [1.5, 1.8, 3.7], [-0.1, 1.32, 0]),                            // "lima jam" widen a touch
    K(2, [2.1, 1.82, 3.1], [0.32, 1.28, 0.1]),
    M(W_(24), [2.45, 1.7, 3.15], [0.3, 1.15, 0.1]),
    K(3, [2.75, 0.8, 3.8], [0.05, 0.05, 0], 52),
    M(W_(34), [2.9, -1.15, 3.9], [0, -1.85, -0.5], 52),
    K(4, [2.7, -2.55, 3.35], [-0.25, -2.3, -0.7], 52),                     // below actors, surface bright above
    M(W_(40), [2.35, -2.7, 3.0], [-0.45, -2.35, -0.9], 50),                // "tombak" close
    K(5, [2.5, -2.6, 3.2], [-0.4, -2.4, -1.0], 50),
    M(W_(47), [2.85, -2.3, 3.5], [-0.2, -2.35, -0.9], 52),
    K(6, [3.5, -0.9, 4.5], [0.25, -1.3, -0.2], 54),
    M(W_(54), [3.1, 0.5, 4.1], [0.5, -0.4, 0], 52),                        // son breaks surface
    K(7, [2.45, -2.65, 3.3], [-0.45, -2.4, -1.05], 50),                    // whip back down to aim
    M(W_(60), [2.3, -2.75, 3.05], [-0.55, -2.42, -1.15], 50),              // "membidik"
    M(W_(63), [2.75, -2.2, 3.6], [-0.15, -2.1, -0.7], 52),
    K(8, [2.05, 1.74, 3.1], [0.55, 1.24, 0.15]),
    M(W_(68), [2.5, 1.82, 3.4], [0.7, 1.22, 0]),
    K(9, [6.4, 1.9, 3.6], [10.6, 0.5, -2.4], 54),                          // one long travel pull to village
    M(W_(76), [8.4, 2.0, 2.8], [11.2, 1.0, -3.2], 52),
    K(10, [10.2, 2.45, 1.6], [12.2, 2.1, -3.9], 52),
    M(W_(93), [11.0, 2.5, 1.1], [12.45, 2.25, -3.95], 50),                 // "limpa" probe close
    K(11, [11.5, 2.5, 0.9], [12.9, 2.3, -3.95], 50),
    M(W_(99), [12.2, 2.55, 1.5], [13.45, 2.35, -3.95], 50),
    M(W_(103), [13.45, 2.5, 2.6], [13.45, 2.35, -3.95], 48),               // twist 2-shot, both spleens whole
    M(W_(108), [13.1, 2.55, 2.9], [13.5, 2.4, -3.95], 48),
    M(W_(112), [14.55, 2.5, 2.0], [13.95, 2.35, -3.95], 50),                 // neighbour side
    M(W_(116), [13.8, 2.6, 2.7], [13.45, 2.4, -3.95], 48),
    M(W_(122), [12.6, 2.55, 2.2], [12.7, 2.38, -3.95], 48),                // father spleen again
    M(W_(125), [12.3, 2.6, 1.7], [12.5, 2.4, -3.95], 48),
    M(W_(128), [12.9, 2.6, 2.45], [13.0, 2.45, -3.95], 48),               // red cells flow, turn starts early (R5: was 124deg/s at 45.03)
    M(W_(131), [12.15, 2.5, 2.95], [12.35, 2.4, -3.95], 50),
    M(W_(133), [9.7, 1.95, 3.55], [8.5, 1.25, -2.6], 52),                     // travel back spread over kal.15-16
    M(W_(135), [5.2, 0.1, 3.9], [2.6, -0.9, -1.2], 54),
    M(W_(136), [2.6, -2.35, 3.45], [-0.35, -2.35, -0.9], 50),              // "memerasnya" squeeze close, arrived by motion
    M(W_(138), [2.45, -2.6, 3.35], [-0.4, -2.35, -0.9], 50),
    M(W_(140), [3.15, -1.35, 4.35], [0.1, -0.65, -0.1], 52),                 // R5: no duplicate key at TL17 (was hard cut 48.13)
    M(W_(142), [3.2, 0.15, 4.4], [0.1, 0.75, 0], 52),                    // rise through surface with father
    M(W_(144), [2.85, 1.35, 4.05], [0.02, 1.05, 0], 52),
    M(W_(145), [2.45, 1.9, 3.85], [0, 1.28, 0]),
    K(18, [1.5, 1.86, 3.65], [-0.28, 1.4, 0]),
    M(W_(150), [1.2, 1.82, 3.4], [-0.15, 1.42, 0]),                        // goggles lift close
    K(19, [1.15, 1.8, 3.35], [0.08, 1.34, 0]),
    M(W_(159), [1.35, 1.84, 3.5], [0.12, 1.32, 0]),
    [L.DUR, 2.6, 2.3, 6.2, -0.2, 1.3, 0, 52],                               // mirror frame 0 (loop)
  ], true);
  const camAt = t => cam(t);
  const FT = focusTrack([
    [0, [-0.35, 1.9, 0]], [W_(5), [-0.35, 1.95, 0], { pull: .5 }], [W_(20), [0.55, 1.6, 0.18], { pull: .6 }],
    [W_(34), [0, -1.6, -0.4], { pull: .7 }], [W_(40), [-0.5, -2.2, -0.8], { pull: .5 }],
    [W_(47), [-1.2, -2.5, -1.4], { pull: .6 }], [W_(54), [0.65, -0.4, 0.1], { pull: .6 }],
    [W_(60), [-0.6, -2.35, -1.1], { pull: .45 }], [W_(68), [0.6, 1.6, 0.2], { pull: .6 }],
    [W_(76), [10.5, 0.2, -2], { pull: .7 }], [W_(93), [12.4, 2.35, -3.9], { pull: .5 }],
    [W_(103), [13.45, 2.4, -3.95], { pull: .45, look: 'close' }], [W_(112), [14.3, 2.4, -3.95], { pull: .5 }],
    [W_(122), [12.55, 2.4, -3.95], { pull: .5 }], [W_(136), [-0.45, -2.3, -0.9], { pull: .45 }],
    [W_(145), [0.1, 1.6, 0.2], { pull: .6 }], [W_(150), [-0.2, 1.95, 0.1], { pull: .45 }],
    [W_(159), [0.35, 1.55, 0.15], { pull: .5 }],
  ]);

  const F_BOAT = [-0.35, 0.56, 0], S_BOAT = [0.55, 0.56, 0.18];
  function swimPose(fig, pos, yaw, t, kick = 1) {
    const S = R6.stand(fig.G, pos, yaw, t, { seed: 3 });
    S.lean = .95; S.bob = Math.sin(t * 2.2) * .04;
    S.feet = {
      L: { p: [pos[0] - .62, pos[1] + .62 + Math.sin(t * 7) * .17 * kick, pos[2] - .15] },
      R: { p: [pos[0] - .62, pos[1] + .62 - Math.sin(t * 7) * .17 * kick, pos[2] + .15] },
    };
    S.hands = {
      L: { a: [.9, .3, .05 + Math.sin(t * 3.4) * .28], kind: 'open' },
      R: { a: [.9, .3, .05 - Math.sin(t * 3.4) * .28], kind: 'open' },
    };
    return S;
  }
  // village queue: father steps forward to the probe, neighbour waits, then both stand for compare
  const fatherVilPos = t => {
    if (t < W_(93)) return mix3([11.7, 1.28, -4.35], F_VIL, ss(seg(t, W_(88), W_(93))));
    return F_VIL;
  };
  function fatherState(t) {
    if (t < L.TL_(3)) {
      let S = R6.stand(father.G, F_BOAT, 1.35, t, { seed: 2 });
      if (between(t, 1, 2)) S = A.over(S, A.point([2.5, 1.1, 2.5], { side: 'R', k: env(t, W_(11) - .2, W_(11), W_(14), W_(17)) }));
      if (between(t, 2, 3)) { // tie strap on son: both hands at son's head, measured contact
        const u = lineU(t, 2);
        S.hands = { L: { p: mix3([-0.1, 1.7, 0.3], [0.48, 1.62, 0.42], ss(Math.min(1, u * 1.6))), kind: 'grip' },
                    R: { p: mix3([0.1, 1.65, 0.05], [0.78, 1.58, 0.02], ss(Math.min(1, u * 1.6))), kind: 'grip' } };
        S.lean = .18 * ss(u);
      }
      return S;
    }
    if (between(t, 3, 4)) { const u = lineU(t, 3); return swimPose(father, mix3([-0.1, -0.5, 0.1], [-0.45, -2.35, -0.45], u), .5, t); }
    if (between(t, 4, 8)) {
      const drift = Math.sin(t * .5) * .2;
      const S = swimPose(father, [-0.5 + drift, -2.32, -0.55], .35, t, between(t, 5, 8) ? .22 : 1);
      S.hands.R = { a: [1.02, .15, .3], kind: 'grip' };                    // spear hand (bar contact below)
      if (between(t, 7, 8)) { const u = seg(t, W_(60), W_(63)); S.lean = .95 + .12 * Math.sin(Math.min(1, u) * Math.PI); } // aim tension
      return S;
    }
    if (between(t, 9, 16)) {
      let S = R6.stand(father.G, fatherVilPos(t), 1.57, t, { seed: 2 });
      if (t >= W_(93) && t < W_(108)) S.hands = { L: { a: [.35, .55, .5], kind: 'open' }, R: { a: [.35, .55, -.5], kind: 'open' } }; // shirt lifted for probe
      S = A.react(S, 'gasp', t, W_(103) + 2 / 30);
      if (between(t, 14, 15)) S = A.over(S, A.hips({ k: env(t, W_(116), W_(118), W_(124), W_(125)) }));
      return S;
    }
    if (between(t, 16, 17)) { const S = swimPose(father, [-0.42, -2.28, -0.5], .4, t, .5);
      S.hands.R = { a: [1.02, .15, .3], kind: 'grip' }; return S; }
    if (t >= L.TL_(17)) {
      const pos = mix3([0.4, -0.35, 0.5], F_BOAT, ss(seg(t, L.TL_(17), L.TL_(17) + 1.2)));
      let S = R6.stand(father.G, pos, 1.35, t, { seed: 2 });
      if (between(t, 17, 18)) S.hands = { L: { a: [.55, .3, .75], kind: 'grip' }, R: { a: [.3, .25, -.3], kind: 'fist' } };
      if (between(t, 18, 19)) { // lift goggles with right hand (inHand), then hold high
        const u = seg(t, W_(149), W_(153));
        S = A.over(S, u < .45 ? A.take(u / .45, { side: 'R', to: [-0.2, 2.28, 0.32] }) : A.hold({ side: 'R', at: [.45, .2, .55] }));
        S.holds = true; S.hand = 'R';
      }
      if (t >= L.TL_(19)) { // give to son at handoff point, pass at "lahir" 55.98
        const u = seg(t, W_(155), W_(160) + .55);
        S = A.over(S, A.give(clamp(u), { side: 'R', to: A.handoff(F_BOAT, S_BOAT, { h: 1.15 }), pass: .72 }));
      }
      return S;
    }
    return null;
  }
  function sonState(t) {
    if (t < L.TL_(3)) {
      let S = R6.stand(son.G, S_BOAT, 1.5, t, { seed: 5 });
      if (between(t, 2, 3)) S = A.react(S, 'lean', t, W_(20));
      return S;
    }
    if (between(t, 3, 4)) { const u = lineU(t, 3); return swimPose(son, mix3([0.7, -0.45, 0.25], [0.4, -2.15, -0.25], u), .6, t, 1.4); }
    if (between(t, 4, 6)) return swimPose(son, [0.72, -2.42, -0.15], .5, t, 1.3);
    if (between(t, 6, 8)) { const u = lineU(t, 6);
      if (u < .75) return swimPose(son, mix3([0.48, -2.38, -0.3], [0.75, -0.55, 0.15], ss(u / .75)), .8, t, 1.6);
      return R6.stand(son.G, S_BOAT, 1.5, t, { seed: 5 }); }
    if (between(t, 8, 9)) {
      let S = R6.stand(son.G, [0.55, 0.56, 0.3], 1.5 + Math.sin((t - L.TL_(8)) * 5.2) * .13 * (1 - lineU(t, 8)), t, { seed: 5 });
      S = A.over(S, A.armsUp(env(t, W_(65), W_(67), W_(70), W_(72))));
      return S;
    }
    if (between(t, 9, 17)) {
      let S = R6.stand(son.G, [11.15, 1.28, -3.45], 1.35, t, { seed: 5 });
      S = A.react(S, 'gasp', t, W_(103) + 1 / 30);
      if (between(t, 13, 14)) S = A.over(S, A.point([F_VIL[0], 2.4, F_VIL[2]], { side: 'R', k: env(t, W_(108), W_(110), W_(114), W_(116)) }));
      return S;
    }
    if (t >= L.TL_(19)) {
      let S = R6.stand(son.G, S_BOAT, 1.5, t, { seed: 5 });
      const u = seg(t, W_(155), W_(160) + .55);
      S = A.over(S, A.take(clamp(u), { side: 'L', to: A.handoff(F_BOAT, S_BOAT, { h: 1.15 }), pass: .72 }));
      return S;
    }
    return R6.stand(son.G, S_BOAT, 1.5, t, { seed: 5 });
  }
  const headOf = (pos, lean = 0) => [pos[0] + Math.sin(lean) * .45, pos[1] + 1.5 - Math.sin(lean) * .35, pos[2] + .14];

  let curState = '';
  function setLight(t, camY) {
    const under = between(t, 3, 8) || between(t, 16, 17);
    const name = under ? 'bajo_under' : t >= L.TL_(17) ? 'bajo_dawn' : between(t, 9, 16) ? 'bajo_village' : 'bajo_boat';
    if (name !== curState) {
      curState = name;
      ctx.setState(name, false, true);
      W.sky.set(ctx.L.STATES[name].skyPreset);
      W.sea.set({ state: name === 'bajo_under' ? 'under' : name === 'bajo_dawn' ? 'dawn' : 'day' });
    }
    // split ONLY while the camera pierces the surface (R2 bug: split on all underwater)
    W.sea.set({ split: Math.abs(camY) < .45 ? 1 : 0 });
  }

  function update(ts, tc) {
    const c = camAt(ts);
    place(ctx, c);
    setLight(tc, c[1]);
    life.set(ts, flight);
    boat.position.y = Math.sin(ts * 1.1) * .045; boat.rotation.z = Math.sin(ts * .9) * .012; boat.rotation.x = Math.sin(ts * .7) * .01;
    W.sea.hull({ id: 'bajo-boat', pos: [0, 0], yaw: 0, len: 3.8, beam: 1.1, speed: .4 });
    lantern.rotation.z = Math.sin(ts * 1.7) * .14; lantern.rotation.x = Math.cos(ts * 1.3) * .1;
    laundry.children.forEach(cl => { if (cl.userData.phase != null) cl.rotation.x = Math.sin(ts * 2.1 + cl.userData.phase) * .16; });
    laundry2.children.forEach(cl => { if (cl.userData.phase != null) cl.rotation.x = Math.sin(ts * 1.9 + cl.userData.phase) * .14; });
    smoke.set?.(ts); smoke2.set?.(ts);
    const under = between(tc, 3, 8) || between(tc, 16, 17);
    rays.visible = under;
    if (under) { rays.userData.mat.opacity = .07 + .035 * Math.sin(ts * .8); rays.rotation.y = Math.sin(ts * .22) * .05; }
    snow.forEach(m => {
      m.visible = under;
      if (under) m.position.set(m.userData.x + Math.sin(ts * .5 + m.userData.ph) * .25, m.userData.y + Math.sin(ts * .33 + m.userData.ph) * .18, m.userData.z);
    });
    // exhale bursts: son surfacing (kal.6 "udara"), father surfacing (kal.17 "naik")
    const burst = (t0, dur, org) => bubbles.forEach(b => {
      const u = (tc - t0) / dur - b.userData.off * .35;
      b.visible = u > 0 && u < 1;
      if (b.visible) b.position.set(org[0] + b.userData.dx + Math.sin(tc * 6 + b.userData.off * 9) * .03, org[1] + u * 1.5, org[2] + b.userData.dz);
    });
    if (between(tc, 6, 7)) burst(W_(54), 1.5, [0.72, -0.5, 0.1]);
    else if (between(tc, 17, 18)) burst(W_(143), 1.6, [0.35, -0.45, 0.45]);
    else bubbles.forEach(b => { b.visible = false; });
    school.forEach((f, i) => {
      const a = ts * .35 + i * .45, r = 2.7 + (i % 4) * .6;
      f.position.set(Math.cos(a) * r, -3.05 + Math.sin(ts * 1.3 + i) * .3, -2.6 + Math.sin(a) * r * .55);
      f.rotation.y = -a - Math.PI / 2; f.rotation.z = Math.sin(ts * 6 + i * 2) * .12;
      f.visible = under || between(tc, 8, 9);
    });
    reef.kelp.forEach(b => { b.rotation.z = Math.sin(ts * 1.4 + b.userData.phase) * .13; b.rotation.x = Math.cos(ts * 1.1 + b.userData.phase) * .06; });
    // hero fish IN LINE with the spear (same depth plane), kal.5 pass + kal.7 aim target
    const hf = between(tc, 5, 6) ? lineU(tc, 5) : between(tc, 7, 8) ? lineU(tc, 7) : -1;
    heroFish.visible = hf >= 0;
    if (hf >= 0) {
      if (between(tc, 7, 8)) { // hover on the spear line, dart at "makan"
        const dart = ss(seg(tc, W_(63), W_(64)));
        heroFish.position.set(lerp(-1.55, -2.9, dart), -2.02 + Math.sin(tc * 5) * .05, -0.62);
        heroFish.rotation.y = Math.PI;
      } else { heroFish.position.set(lerp(2.4, -2.8, hf), -2.35 + Math.sin(hf * 9) * .1, -0.85); heroFish.rotation.y = Math.PI; }
    }
    // ---- x-ray sequence: probe sweep kal.10-11, grow ON "lima" 35.68, compare, cells, squeeze ----
    const inVil = between(tc, 9, 16);
    const grow = ss(seg(tc, W_(103), W_(106)));                    // 1.0x -> 1.5x exactly on the words
    const squeeze = between(tc, 15, 16) ? .3 + .7 * Math.abs(Math.sin(tc * 2.2)) : 0;
    let xrX = -1e3, xrK = 0;
    if (between(tc, 10, 12)) { const u = seg(tc, W_(93), W_(99)); xrX = lerp(F_VIL[0] - .75, F_VIL[0] + .75, u % 1); xrK = env(tc, W_(93) - .15, W_(93) + .2, W_(99) - .1, W_(99) + .35); }
    else if (between(tc, 12, 16)) { // band rests over both bodies, slow breathing sweep
      xrX = 13.45 + Math.sin(tc * .7) * 1.05; xrK = .92;
    }
    xr.set({ x: xrX, hw: between(tc, 12, 16) ? 1.25 : .55, k: xrK, gate: between(tc, 12, 16) ? .35 : .9, y: 2.35, z: F_VIL[2] + .2 });
    ghostF.visible = ghostV.visible = inVil && tc >= W_(93) - .3;
    spleenHalo.visible = ghostF.visible; spleenHalo.scale.set(1.5 * (1 + .45 * grow), 1 + .45 * grow, .5); spleenHalo.material.opacity = .13 + .1 * grow;
    hud15.visible = between(tc, 12, 15) && grow > .15;
    hud15.position.y = 3.18 + Math.sin(tc * 2.4) * .03;
    hudO2.visible = between(tc, 15, 16);
    hudO2.position.y = 3.18 + Math.sin(tc * 2.4 + 1) * .03;
    const sqF = 1 - .34 * squeeze;
    spleenF.scale.set(1.65 * (1 + .5 * grow) * sqF, .9 * (1 + .5 * grow) * (2 - sqF) * .72, .7 * (1 + .5 * grow));
    spleenV.scale.set(1.65, 1.05, .8);
    scanner.visible = probe.visible = between(tc, 10, 13);
    const FS = fatherState(tc), SS = sonState(tc);
    if (FS) { const e = exF(tc); father.draw({ ...FS, E: e.E, sq: (FS.sq || 1) * e.sq, lookAt: FS.lookAt || [FS.pos.x + 1.5, FS.pos.y + 1.45, FS.pos.z + 3] }, { t: tc }); }
    else father.draw({ on: false }, { t: tc });
    { const e = exS(tc); son.draw({ ...SS, E: e.E, sq: (SS.sq || 1) * e.sq, lookAt: SS.lookAt || [SS.pos.x + 1, SS.pos.y + 1.25, SS.pos.z + 3] }, { t: tc }); }
    if (inVil) {
      let RS = R6.stand(researcher.G, [11.75, 1.28, -3.55], 1.25, tc, { seed: 9 });
      RS = A.over(RS, A.hold({ side: 'L', at: [.42, .18, .12] }));       // scanner in left hand
      RS.hands.R = { grip: [F_VIL[0] - .22, 2.38, F_VIL[2] + .42], kind: 'grip' }; // probe ON the belly
      RS = A.react(RS, 'gasp', tc, W_(103) + 3 / 30);
      const e = exR(tc);
      researcher.draw({ ...RS, E: e.E, sq: e.sq, lookAt: [F_VIL[0], 2.35, F_VIL[2]] }, { t: tc });
      if (scanner.visible) A.inHand(researcher, 'L', scanner, { ...RS, holds: true, hand: 'L' }, { tilt: -.5 });
      if (probe.visible) { probe.position.set(F_VIL[0] - .22, 2.42, F_VIL[2] + .46); probe.rotation.set(1.2, 0, .2); }
      let VS = R6.stand(villager.G, V_VIL, 1.57, tc, { seed: 13 });
      VS = A.react(VS, 'lean', tc, W_(103) + 2 / 30);
      if (between(tc, 13, 14)) VS = A.over(VS, A.armsUp(env(tc, W_(108), W_(110), W_(113), W_(116)) * .7));
      const ev = exV(tc);
      villager.draw({ ...VS, E: ev.E, sq: ev.sq, lookAt: [F_VIL[0], 2.4, F_VIL[2]] }, { t: tc });
      const TS = swimPose(toddler, [10.7, -0.02, -1.35], 1.2, tc, 1.5);   // R4 toddler torso above water, not head only
      toddler.draw({ ...TS, E: R6.expr('grin'), lookAt: [10.4, .8, 2] }, { t: tc });
      crowd.update(tc);
    } else {
      researcher.draw({ on: false }, { t: tc }); villager.draw({ on: false }, { t: tc }); toddler.draw({ on: false }, { t: tc });
      crowd.figs.forEach(f => f.p.draw({ on: false }, { t: tc }));
    }
    // goggles: face -> father's hand (inHand) -> handoff -> son's hand
    if (FS) {
      const hp = headOf([FS.pos.x, FS.pos.y, FS.pos.z], FS.lean || 0);
      if (between(tc, 18, 19) || tc >= L.TL_(19)) {
        gogF.visible = true;
        if (tc >= L.TL_(19) && seg(tc, W_(155), W_(160) + .55) >= .72) A.inHand(son, 'L', gogF, { holds: true, hand: 'L', yaw: 1.5 }, { tilt: .4 });
        else A.inHand(father, 'R', gogF, { holds: true, hand: 'R', yaw: FS.yaw }, { tilt: .4 });
      } else if (inVil) { gogF.visible = true; gogF.position.set(F_VIL[0] + .42, 1.52, F_VIL[2] + .55); gogF.rotation.set(.4, .6, 0); } // resting on jetty crate
      else { gogF.visible = true; gogF.position.set(...hp); gogF.rotation.set(0, .25, 0); }
    } else gogF.visible = false;
    if (tc >= L.TL_(2) && tc < L.TL_(17)) {
      const hp = headOf([SS.pos.x, SS.pos.y, SS.pos.z], SS.lean || 0);
      gogS.position.set(hp[0], hp[1] - .12, hp[2]); gogS.visible = true; gogS.rotation.set(0, .25, 0);
    } else gogS.visible = false;
    // spear: grip bar through father's right palm underwater; resting on boat otherwise
    if (FS && (between(tc, 4, 8) || between(tc, 16, 17))) {
      spear.visible = true;
      const palm = father.palm ? father.palm('R') : null;
      if (palm) spear.position.set(palm.x, palm.y - .1, palm.z);
      else spear.position.set(FS.pos.x + .55, FS.pos.y + .75, FS.pos.z + .35);
      spear.rotation.set(1.32, 0, -1.28);   // shaft toward hero fish line (-X, same z plane)
    } else if (tc < L.TL_(3) || tc >= L.TL_(17)) {
      spear.visible = true; spear.position.set(-1.15, .75, -.3); spear.rotation.set(.5, 0, .85);
    } else spear.visible = false;
    catchFish.visible = tc >= L.TL_(17);
    if (catchFish.visible) {
      const u = between(tc, 17, 18) ? lineU(tc, 17) : 1;
      catchFish.position.set(...mix3([0.55, 0.5, 0.55], between(tc, 17, 18) ? [-0.15, 1.55, 0.5] : [-1.35, 0.98, 0.15], ss(Math.min(1, u * 1.6))));
      catchFish.rotation.z = Math.sin(tc * 9) * .16 * (1 - u * .6);
    }
    // red cells: spleen -> chest during kal.15, burst on squeeze kal.16 (underwater, father's torso)
    const cellsVil = between(tc, 15, 16), cellsUw = between(tc, 16, 17) && FS;
    dots.forEach((d, i) => {
      d.visible = cellsVil || !!cellsUw;
      if (cellsVil) {
        const u = (tc * .45 + i / dots.length) % 1;
        d.position.set(F_VIL[0] - .22 + Math.sin(u * 9 + i) * .09, 2.38 + u * .55, F_VIL[2] + .42);
        d.scale.setScalar(.8 + .5 * Math.sin(tc * 7 + i));
      } else if (cellsUw) {
        const a = tc * 2.6 + i * .63, burstK = ss(seg(tc, W_(136), W_(137)));
        d.position.set(FS.pos.x + .15 + Math.cos(a) * (.18 + .22 * burstK), FS.pos.y + 1.05 + Math.sin(a) * (.16 + .18 * burstK), FS.pos.z + .42);
        d.scale.setScalar(.8 + .5 * Math.sin(tc * 7 + i));
      }
    });
    focus(ctx, FT, tc, camAt(tc));
  }

  return {
    dur: L.DUR, camAt, update,
    cuts: [{ t: L.TL_(16), why: 'village x-ray -> reef: travel pull covers kal.15-16, dip-to-dark at the turn' }],
    noDof: [],
    mbMin: () => 4,
    subjects(t) {
      update(t, t);
      const out = [];
      const FS = fatherState(t), SS = sonState(t);
      if (FS) out.push({ name: 'father', head: father.J.Hc, feet: [FS.pos.x, FS.pos.y, FS.pos.z], key: !between(t, 8, 9) && !between(t, 13, 14) && t < W_(131) + .4, face: father.J.F, plant: null });
      out.push({ name: 'son', head: son.J.Hc, feet: [SS.pos.x, SS.pos.y, SS.pos.z], key: (between(t, 2, 6) || (between(t, 6, 7) && t < L.TL_(6) + 1.1)) || (between(t, 8, 9) && t < L.TL_(8) + 1.15) || t >= L.TL_(17), face: son.J.F, plant: null });
      if (between(t, 9, 16)) out.push({ name: 'researcher', head: researcher.J.Hc, feet: [11.75, 1.28, -3.55], key: between(t, 10, 11), face: researcher.J.F, plant: null });
      if ((between(t, 11, 13) || between(t, 14, 16)) && t < W_(131) + .4) out.push({ name: 'spleen-bajo', head: [F_VIL[0] - .22, 2.62, F_VIL[2] + .3], feet: [F_VIL[0] - .22, 2.14, F_VIL[2] + .3], key: true, face: { x: 0, y: 0, z: 1 }, plant: null });
      if (between(t, 12, 14)) out.push({ name: 'villager', head: villager.J.Hc, feet: V_VIL, key: true, face: villager.J.F, plant: null });
      return out;
    },
    contacts(t) {
      update(t, t);
      const out = [];
      if (between(t, 4, 8) || between(t, 16, 17)) out.push({ name: 'hand R <-> spear grip', a: father.J.paR, b: spear.position, max: .16 });
      if (between(t, 10, 13)) out.push({ name: 'probe <-> belly', a: probe.position, b: [F_VIL[0] - .22, 2.42, F_VIL[2] + .46], max: .02 });
      if (between(t, 18, 19)) out.push({ name: 'hand R <-> goggles', a: father.J.paR, b: gogF.position, max: .2 });
      if (t >= L.TL_(19) && seg(t, W_(155), W_(160) + .55) >= .72) out.push({ name: 'son hand L <-> goggles', a: son.J.paL, b: gogF.position, max: .2 });
      return out;
    },
  };
}
