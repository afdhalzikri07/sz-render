// film.js — BAJO REBUILD: DUNIA KAMPUNG beat 9–16 (G4 lolos Omar) +
// DUNIA PERAHU beat 1-2, 8, 17-19 (lepa hero sets/perahu.js, kacamata
// menutup mata frame 0, ikat kontak, lima jam busur matahari in-world,
// sore lentera/keranjang penuh, payoff nol HUD, mirror frame 0).
// Beat 3-7 dunia bawah air penuh loop1: reef Banggai, swimPose, HUD, kerapu hero.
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
import { AYAH, ANAK, BALITA, IBU, PENELITI, WARGA, TETANGGA, wargaVarian, nelayanVarian, anakVarian } from './cast/costumes_bajo.js';
import { buildVillage } from './sets/village.js';
import * as SEA from './sets/sea.js';
import { gulls, circling } from './props/harbour_life.js';
import { thread } from './props/sail_kit.js';
import { plume } from './kit/steam.js';
import { fade, flash } from './kit/transitions.js';
import { makeLight } from './core/world.js';
import { buildPerahu } from './sets/perahu.js';
import { scanner, probe as makeProbe, kano, keranjang, peti, chipRasio, chipO2, leaderLine, kacamata, kerapuSunu, tombak as makeTombak } from './props/bajo_props.js';
import { stepWater } from './kit/step_water.js';
import { buildReef } from './sets/reef_bajo.js';
import { buildFish } from './props/fish_bajo.js';
import { makeHudChip } from './kit/hud_bajo.js';
import { canvasTex, springSettle, phase5 } from './core/util.js'; // loop22 phase5
import { springAt, reactPulse, screenPole } from './cast/spring.js'; // loop31 prototipe acting prep
import { waterBottom } from './sets/reef31_lib.js'; // loop31 dasar air uji_reef31

const V = (x, y, z) => new THREE.Vector3(x, y, z), T = L.T, DECK = 1.35, DECKS = DECK + .035; // permukaan plank atas
const env = (t, a, b, c, d) => ss(seg(t, a, b)) * (1 - ss(seg(t, c, d)));
const lerp = (a, b, u) => a + (b - a) * u;
const pingpong = (t, period, phase = 0) => { const u = ((t / period + phase) % 1 + 1) % 1; return u < .5 ? u * 2 : 2 - u * 2; };
// profil jarak trapesium: akselerasi/deselerasi di ujung, tengah linear (gait.md: dilarang ss() seluruh jarak)
const fixRun = (S, y) => { for (const k of ['L', 'R']) { const f = S.feet[k];
  if (f && !f.p && f.ank) f.p = new THREE.Vector3(f.ank.x, y, f.ank.z); } return S; };
const trapU = u => { u = Math.min(1, Math.max(0, u)); const a = .18;
  return u < a ? u * u / (2 * a) / (1 - a) : u > 1 - a ? 1 - (1 - u) * (1 - u) / (2 * a) / (1 - a) : (u - a / 2) / (1 - a); };

export async function build(ctx) {
  const ABL = (ctx.Q && ctx.Q.get('abl')) || ''; // loop52 ablasi madK phase5 A full B madK0 C phase5cam0 D keduanya0
  ctx.setRange(.1, 4000);
  const W = await SEA.world(ctx, 'sea_day', { center: [0, -6], half: 17, sunDist: 90,
    shallow: { box: [-12, -17, 12, 7], fall: 22, shore: null, col: [.010, .105, .135] } });
  // state kampung terang pastel (fix3/cahaya.md §2): bukan override di atas sea_day mentah
  const seaDay = L.STATES.sea_day;
  L.STATES.bajo_village = { ...seaDay, I: 8.4, env: .46, fog: ['#c8dde8', 0.019, '#ffe8c6'], sky: ['#2f72c8', '#c6e3f6', '#e8ecd8'],
    post: { ...seaDay.post, sat: 1.17, contrast: .55, expo: .99, vig: .11, bloom: .16, rays: .08, // loop23 crowding kampung kontras/bloom lembut
      fogMax: .84, split: .50, shTint: [.93, .96, 1.08], hiTint: [1.06, 1.0, .92], aoRad: .5, aoStr: .09, sharp: 0 } }; // loop19 kampung haze: latar mundur, hero dominan
  // state cahaya perahu (cahaya.md): pagi pastel + sore emas, bukan sea_day/dawn mentah
  L.STATES.bajo_boat_am = { ...seaDay, I: 8.6, env: .42, fog: ['#c8dde8', 0.015, '#ffe8c6'], sky: ['#2f72c8', '#c6e3f6', '#e8ecd8'],
    post: { ...seaDay.post, sat: 1.11, contrast: .52, expo: 1.0, vig: .13, bloom: .16, rays: .11, // loop23 crowding perahu kontras/bloom lembut
      fogMax: .82, split: .55, shTint: [.93, .96, 1.08], hiTint: [1.06, 1.0, .92], aoRad: .5, aoStr: .13, sharp: 0 } }; // loop19 perahu pagi ruang napas
  L.STATES.bajo_boat_pm = { ...seaDay, sun: new THREE.Vector3(.90, .20, -.30).normalize(),
    col: [1.0, .90, .76], I: 9.0, env: .60, lamps: 1, fog: ['#b0a8c0', 0.013, '#e8c8b0'],
    sky: ['#3d5a94', '#ffd9a0', '#2a6a9a'], clouds: .5,
    puppet: { key: [1.0, .90, .74], amb: [.78, .82, 1.0] },
    post: { ...seaDay.post, sat: 1.36, contrast: .54, expo: 1.30, vig: .16, bloom: .19, rays: .14, // loop23 crowding sore kontras/bloom lembut
      fogMax: .78, split: .62, shTint: [.90, .95, 1.12], hiTint: [1.08, 1.0, .88], aoRad: .5, aoStr: .13, sharp: 0 } }; // loop19 sore lembut, wajah tidak gelap
  const boatAm = L.STATES.bajo_boat_am;
  L.STATES.bajo_air = { ...boatAm, I: 8.4, env: .40,
    post: { ...boatAm.post, sat: 1.10, contrast: .57, expo: .88, vig: .15, bloom: .13, rays: .06,
      fogMax: .34, split: .45, shTint: [.90, .99, 1.06], hiTint: [1.04, 1.0, .94],
      aoRad: .5, aoStr: .15, sharp: .04, uwDen: .008, uwY: 0, uwCol: [.04, .26, .30], caust: .28 } }; // loop19 air permukaan sat jaga
  const seaUnder = L.STATES.sea_under || seaDay;
  L.STATES.bajo_under = { ...seaUnder, I: 4.6, env: .66, col: [.76, .94, 1.0],
    sky: ['#3d7d8c', '#4a8a94', '#356e7c'], clouds: 0,
    puppet: { key: [.82, .96, 1.0], amb: [.66, .84, .92] },
    post: { ...(seaUnder.post || seaDay.post), sat: 1.18, contrast: .76, expo: 1.05, vig: .12, // loop39iter13 sat Kal4 flat carrier
      bloom: .17, rays: .07, fogMax: .60, split: .50, shTint: [.90, .98, 1.06], hiTint: [.98, 1.02, .94],
      aoRad: .5, aoStr: .12, sharp: 0, uwDen: .011, uwY: 0, uwCol: [.20, .30, .32], caust: .60 } }; // loop25 iter4 caust reef cakupan Kal6 // loop19 bawah air: sat/kontras margin, latar haze
  if (SEA.SEA_STATES) SEA.SEA_STATES.under_bajo = { ...SEA.SEA_STATES.day, Hs: .22, cap: 0, spray: 0 };
  ctx.setState('bajo_village', false, true);
  const setLight = makeLight(ctx, { sky: null });   // sky.blend manual: nama state kustom tidak dikenal sky_sea
  if (W.sky && W.sky.bake) { W.sky.set('day'); W.sky.bake('bajo_village'); W.sky.bake('bajo_boat_am'); W.sky.bake('bajo_air');
    W.sky.set('dawn'); W.sky.bake('bajo_boat_pm'); W.sky.bake('bajo_under'); W.sky.set('day'); }
  if (W.sky && W.sky.U) { W.sky.U.uHor.value.setRGB(.82, .84, .66); W.sky.U.uSeaFar.value.setRGB(.08, .27, .36); }
  const bounce = new THREE.DirectionalLight(0xbfe3dd, 1.35);   // pantulan air dari depan-bawah
  bounce.position.set(-2, -3, 9); ctx.scene.add(bounce, bounce.target);
  const hemi = new THREE.HemisphereLight(0xcfe4f2, 0x8a7a5e, .45); ctx.scene.add(hemi);
  const sea = W.sea, sky = W.sky;
  const village = buildVillage(ctx);
  plume(ctx, { pos: village.anim.chimney.toArray(), dir: [.32, 1.05, .1], n: 30, life: 6.5, r0: .16, r1: 1.5, spread: .16, wind: [.22, 0, .05], dens: .34, seed: 7 });
  const birds = gulls(ctx, 4); ctx.scene.add(birds.group);
  const birdPath = circling({ center: [-2, 0, -9], radius: 11, height: 9.5, speed: .3, spread: 3.5 });
  const birdPathBoat = circling({ center: [-1, 0, -4], radius: 10, height: 8.6, speed: .34, spread: 3 });
  const birdPathSore = circling({ center: [-1, 0, -4], radius: 9.5, height: 7.4, speed: .30, spread: 2.6 });
  const dip = fade(ctx); const glint = flash(ctx);
  try { const ff = new FontFace('CapFont', 'url(core/Montserrat.ttf)', { weight: '800' }); await ff.load(); document.fonts.add(ff); } catch (e) { /* loop25 font endcard nocap: strip tanpa caption tetap CapFont */ }

  // ── perahu: lepa ayah kiri (bob gelombang asli), kano foreground kanan, kano jauh ──
  const lepa = kano(ctx, { col: '#2e6a72', len: 5.0 }); lepa.group.position.set(-5.7, 0, -1.55); lepa.group.rotation.y = .5; ctx.scene.add(lepa.group);
  const kanoFg = kano(ctx, { col: '#7a5a3a', len: 4.2 }); kanoFg.group.position.set(6.6, 0, -1.7); kanoFg.group.rotation.y = -.42; ctx.scene.add(kanoFg.group);
  const kanoFar = kano(ctx, { col: '#4a6a72', len: 4.4 }); ctx.scene.add(kanoFar.group);
  const kanoMid = kano(ctx, { col: '#8a5a44', len: 4.2 }); kanoMid.group.position.set(4.6, 0, -1.35); kanoMid.group.rotation.y = -.55; kanoMid.group.scale.setScalar(.88); ctx.scene.add(kanoMid.group);
  const kanoLeft = kano(ctx, { col: '#4a6a72', len: 3.6 }); kanoLeft.group.position.set(-4.35, 0, .30); kanoLeft.group.rotation.y = 1.08; kanoLeft.group.scale.setScalar(.88); ctx.scene.add(kanoLeft.group);
  { const coil = new THREE.Mesh(new THREE.TorusGeometry(.20, .07, 8, 22), new THREE.MeshStandardMaterial({ color: '#5c5a48', roughness: .95 }));
    coil.rotation.x = Math.PI / 2; coil.scale.y = .55; coil.position.set(.15, .34, 0); kanoLeft.group.add(coil); }
  // ── LEPA HERO dunia perahu + kacamata hero + kerapu sunu (beat 1-2,8,17-19) ──
  const perahu = buildPerahu(ctx, { sea }); ctx.scene.add(perahu.group);
  const gog = kacamata(ctx); ctx.scene.add(gog.group);
  const gog2 = kacamata(ctx, { red: false }); gog2.group.visible = false; ctx.scene.add(gog2.group); // cadangan ayah bawah air
  const tombakHero = makeTombak(ctx); tombakHero.group.visible = false; ctx.scene.add(tombakHero.group);
  const sw = stepWater(ctx, { sea });
  const kerapu = kerapuSunu(ctx); kerapu.group.visible = false; kerapu.group.scale.setScalar(.95); ctx.scene.add(kerapu.group);
  const reef = buildReef(ctx); const fishBajo = buildFish(ctx);
  const waterBot = waterBottom(); waterBot.group.position.set(0, .035, .4); waterBot.group.scale.set(1.5, 1, 1.05); ctx.scene.add(waterBot.group); // loop31 dasar air caustic/lace bukan bidang polos
  const hudDepth = makeHudChip(ctx, 'depth'), hudInfo = makeHudChip(ctx, 'time');
  let spearGrip16Pt = V(1.42, .35, -.28);
  const focusPts = { ayah: V(-.6, -1.2, 2.9), anak: V(.45, -.2, 2.85), kerapu: V(0, -1.5, 3),
    spearTip: V(.4, -1.3, 3.1), gog: V(.15, 1.15, 1.85), red: V(-.75, 2.2, -3.45) };
  const boatActive = t => t < 8.72 || (t >= 22.28 && t < 24.74) || t >= 48.1;
  const waterActive = t => t >= 8.72 && t < 22.28; // beat 3-7 di air samping lepa
  const boatWorld = t => boatActive(t) || waterActive(t);
  const basketFg = keranjang(ctx, .3); basketFg.position.set(-3.15, DECK + .04, -2.42); ctx.scene.add(basketFg);
  // papan nama kampung di jetty (benda dunia, bukan overlay)
  { const tex = canvasTex(640, 200, (c, w, h) => { c.fillStyle = '#274b52'; c.fillRect(0, 0, w, h);
      c.strokeStyle = '#e8dcc0'; c.lineWidth = 8; c.strokeRect(12, 12, w - 24, h - 24);
      c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '800 58px sans-serif'; c.fillText('KAMPUNG BAJO', w / 2, 84);
      c.font = '700 34px sans-serif'; c.fillStyle = '#f2d8a0'; c.fillText('JAYA BAKTI — SULAWESI TENGAH', w / 2, 150); }); // loop19 baris2 utuh dalam papan
    const post = new THREE.Mesh(new THREE.CylinderGeometry(.05, .06, 1.9, 10), new THREE.MeshStandardMaterial({ color: '#5e4226', roughness: .9 }));
    post.position.set(-5.94, DECK + .46, -3.68); post.castShadow = true; ctx.scene.add(post); // loop19 tiang tepi belakang papan
    const post2 = post.clone(); post2.position.set(-4.42, DECK + .46, -3.42); ctx.scene.add(post2); // loop19
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.55, .48, .05), new THREE.MeshStandardMaterial({ color: '#274b52', roughness: .8 }));
    board.position.set(-5.36, DECK + .92, -3.55); board.rotation.y = .22; board.scale.set(.84, .84, 1); board.castShadow = true; ctx.scene.add(board); // loop19 papan utuh dalam frame Kal9
    const face = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .44), new THREE.MeshStandardMaterial({ map: tex, roughness: .75 }));
    face.position.set(-5.36 - Math.sin(.22) * .04, DECK + .92, -3.55 + Math.cos(.22) * .04); face.rotation.y = .22; face.scale.set(.84, .84, 1); ctx.scene.add(face); } // loop19

  // ── meja pindai: peti + scanner + tas alat ──
  const meja = peti(ctx, .56); meja.position.set(.72, DECK + .04, -3.86); meja.rotation.y = .12; ctx.scene.add(meja);
  const scan = scanner(ctx); scan.group.position.set(.72, DECK + .554, -3.86); scan.group.rotation.y = .12; scan.group.scale.setScalar(2.18); ctx.scene.add(scan.group);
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
  const fgCrates = new THREE.Group(); // loop8 foreground dermaga beat12 tepi kiri/kanan
  { const c1 = peti(ctx, .58); c1.position.set(-1.66, DECK + .02, -1.98); c1.rotation.y = .35; fgCrates.add(c1);
    const c2 = peti(ctx, .52); c2.position.set(1.68, DECK + .02, -2.02); c2.rotation.y = -.3; fgCrates.add(c2);
    const bk = keranjang(ctx, .42, 'sore'); bk.position.set(1.14, DECK + .02, -1.88); bk.rotation.y = .5; fgCrates.add(bk);
    const bk2 = keranjang(ctx, .38, 'pagi'); bk2.position.set(-1.10, DECK + .02, -1.86); bk2.rotation.y = -.4; fgCrates.add(bk2); // loop11 foreground Kal12 mundur: slab dek menyusut, chip utuh
    for (let i = 0; i < 2; i++) { const gb = new THREE.Mesh(new THREE.SphereGeometry(.06, 11, 8),
        new THREE.MeshStandardMaterial({ color: i % 2 ? '#d86a3a' : '#f0e2c4', roughness: .8 }));
      gb.scale.set(1.5, .6, .8); gb.rotation.z = (i % 3 - 1) * .25; gb.position.set(-1.35 + i * 1.7, DECK + .05, -1.58 + (i % 2) * .16); gb.castShadow = true; fgCrates.add(gb); } // loop13 kapsul miring
    const coil = new THREE.Mesh(new THREE.TorusGeometry(.21, .07, 8, 22), new THREE.MeshStandardMaterial({ color: '#6a6248', roughness: .95 }));
    coil.rotation.x = Math.PI / 2; coil.scale.y = .55; coil.position.set(-1.15, DECK + .06, -2.05); fgCrates.add(coil);
    fgCrates.visible = false; ctx.scene.add(fgCrates); }
  const fgDeck = new THREE.Group(); // loop19 dermaga foreground sudut: balok diagonal + tiang + ember, bukan jala oval
  { const beamM = new THREE.MeshStandardMaterial({ color: '#6a5138', roughness: .92 });
    const beamM2 = new THREE.MeshStandardMaterial({ color: '#7d6244', roughness: .92 });
    for (const sg of [-1, 1]) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(2.0, .26, .40), sg < 0 ? beamM : beamM2); // loop42 kal17 slab fgDeck menyempit keluar jalur tangan kaki
      beam.position.set(sg * 2.15, DECK - .80, -1.22); // loop19fix6 balok bawah masuk frame beam.rotation.set(0, sg * -.28, sg * .05);
      beam.castShadow = true; beam.receiveShadow = true; fgDeck.add(beam);
      const beam2 = new THREE.Mesh(new THREE.BoxGeometry(2.2, .16, .30), beamM2);
      beam2.position.set(sg * 1.70, DECK - 1.08, -1.05); // loop19fix6 beam2.rotation.set(0, sg * .22, sg * -.04); fgDeck.add(beam2);
      const post = new THREE.Mesh(new THREE.CylinderGeometry(.085, .10, 1.55, 10), beamM);
      post.position.set(sg * 2.90, DECK - 1.05, -1.55); post.castShadow = true; fgDeck.add(post); // loop23 tiang fgDeck keluar exclusion sisi
      const post2 = new THREE.Mesh(new THREE.CylinderGeometry(.07, .085, 1.30, 10), beamM2);
      post2.position.set(sg * 1.45, DECK - 1.12, -1.18); fgDeck.add(post2);
      const bucket = new THREE.Mesh(new THREE.CylinderGeometry(.17, .13, .30, 14, 1, true),
        new THREE.MeshStandardMaterial({ color: sg < 0 ? '#3d6a72' : '#8a5a44', roughness: .75, side: THREE.DoubleSide }));
      bucket.position.set(sg * 2.50, DECK - .52, -1.22); bucket.castShadow = true; fgDeck.add(bucket); // loop23 ember fgDeck keluar sisi
      const ropeM = new THREE.MeshStandardMaterial({ color: '#8a7a52', roughness: .95 }); // loop19fix3 tekstur bawah dermaga: slat+tali+kerang, bukan balok polos
      for (let i = 0; i < 2; i++) { const slat = new THREE.Mesh(new THREE.BoxGeometry(.14, .62, .05), i % 2 ? beamM : beamM2); // loop27 slat fgDeck declutter
        slat.position.set(sg * (.78 + i * .50), DECK - .94, -1.02 + (i % 2) * .10); slat.rotation.z = sg * (i % 3 - 1) * .10; fgDeck.add(slat); }
      for (let i = 0; i < 1; i++) { const strand = new THREE.Mesh(new THREE.CylinderGeometry(.024, .024, .78, 6), ropeM); // loop27 strand fgDeck declutter
        strand.position.set(sg * (.95 + i * .72), DECK - .96, -0.98); strand.rotation.z = sg * .55; fgDeck.add(strand);
        const strand2 = strand.clone(); strand2.rotation.z = sg * -.55; fgDeck.add(strand2); }
      const coil2 = new THREE.Mesh(new THREE.TorusGeometry(.16, .045, 8, 20), ropeM);
      coil2.position.set(sg * 2.78, DECK - .68, -1.38); coil2.rotation.x = .4; fgDeck.add(coil2);
      for (let i = 0; i < 2; i++) { const barn = new THREE.Mesh(new THREE.SphereGeometry(.055, 8, 6), // loop27 barnacle fgDeck declutter
          new THREE.MeshStandardMaterial({ color: i % 2 ? '#d8cbb2' : '#9a8a72', roughness: .9 }));
        barn.position.set(sg * (2.84 + (i % 3) * .07), DECK - 1.30 + Math.floor(i / 3) * .22, -1.44); barn.scale.y = .6; fgDeck.add(barn); } }
    for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) {
      const plank = new THREE.Mesh(new THREE.BoxGeometry(.94, .09, .40), (i + r) % 2 ? beamM : beamM2);
      plank.position.set(-1.60 + i * .80 + (r % 2) * .20, DECK - 1.02 - r * .20, -0.92 + r * .12); // loop23 papan fgDeck tengah-bawah, sisi exclusion
      plank.rotation.set(.06, (i % 3 - 1) * .05, (i % 2 ? 1 : -1) * .025);
      plank.castShadow = true; plank.receiveShadow = true; fgDeck.add(plank); }
    fgDeck.visible = false; ctx.scene.add(fgDeck); }

  // ── loop12 foreground BERAKSI: jala haul (ikan menggelepar, gabus bob) ──
  const netTex12 = canvasTex(256, 256, (c, w, h) => { c.clearRect(0, 0, w, h);
    c.strokeStyle = 'rgba(38,40,34,.82)'; c.lineWidth = 5; // loop13 jala halus, bukan pagar
    for (let i = -8; i < 16; i++) { c.beginPath(); c.moveTo(i * 32, 0); c.lineTo(i * 32 + h, h); c.stroke();
      c.beginPath(); c.moveTo(i * 32 + h, 0); c.lineTo(i * 32, h); c.stroke(); } }, { repeat: true });
  netTex12.repeat.set(3.4, 1.4); // loop13 mata jala kecil
  const netMat12 = new THREE.MeshStandardMaterial({ map: netTex12, transparent: true, alphaTest: .10,
    side: THREE.DoubleSide, roughness: .92 });
  const fishFlop12 = (col, s) => { const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(.16, 14, 10),
      new THREE.MeshStandardMaterial({ color: col, roughness: .45, metalness: .25 }));
    body.scale.set(1.7, .62, .34); body.castShadow = true; g.add(body);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(.10, .20, 10),
      new THREE.MeshStandardMaterial({ color: col, roughness: .6 }));
    tail.rotation.z = Math.PI / 2; tail.scale.z = .3; tail.position.x = -.34; g.add(tail);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(.028, 8, 8),
      new THREE.MeshStandardMaterial({ color: '#14181c', roughness: .3 }));
    eye.position.set(.20, .035, .045); g.add(eye); g.scale.setScalar(s); return g; };
  const haul12 = (W2, H2, nFloat, nFish, floatR) => { const g = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(.022, .027, W2 + .5, 10), // loop13 tiang ramping
      new THREE.MeshStandardMaterial({ color: '#8a6a42', roughness: .88 }));
    pole.rotation.z = Math.PI / 2 - .045; pole.position.y = H2 / 2; pole.castShadow = true; g.add(pole);
    const net = new THREE.Mesh(new THREE.PlaneGeometry(W2, H2, 16, 6), netMat12);
    net.rotation.x = .16; g.add(net);
    const floats = [], fishes = [];
    for (let i = 0; i < nFloat; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(floatR, 12, 9),
        new THREE.MeshStandardMaterial({ color: i % 3 === 0 ? '#c86a4a' : i % 2 ? '#b39a72' : '#a8906c', roughness: .85 })); // loop28 gabus gelap caption dropped
      f.scale.set(1.55, .58, .8); f.rotation.z = (i % 3 - 1) * .22; f.position.set(-W2 / 2 + (i + .5) * W2 / nFloat, H2 / 2 - .07, .06); // loop13 gabus kapsul miring di tali, bukan telur
      f.castShadow = true; g.add(f); floats.push(f); }
    const cols = ['#d86a3a', '#c8d4d8', '#e8a04a', '#9ab8c0', '#d84a3a', '#e8c86a'];
    for (let i = 0; i < nFish; i++) { const f = fishFlop12(cols[i % cols.length], .48 + (i % 3) * .08); // loop13 ikan jala wajar // loop12fix3 ikan foreground wajar
      f.position.set(-W2 / 2 + (i + .5) * W2 / nFish, -H2 * .16 + (i % 2) * .13, .10);
      f.rotation.y = (i % 2 ? -.25 : .3); g.add(f); fishes.push(f); }
    g.userData = { floats, fishes }; g.visible = false; ctx.scene.add(g); return g; };
  const fgTwist = haul12(3.5, .48, 14, 5, .034); // loop13 gabus kecil dermaga Kal10+twist
  fgTwist.position.set(0, 1.10, -1.92);
  const fgBoat = haul12(4.8, .58, 17, 7, .042); // loop14 jala air lebih tinggi+ikan flop banyak // loop13 gabus kecil jala air frame0/Kal17 saja
  fgBoat.position.set(-.1, .08, 3.15); fgBoat.rotation.y = -.06; // loop13 jala rendah, lengan bibir terlihat
  const animHaul12 = (g, t, ph) => { g.position.y += Math.sin(t * 1.9 + ph) * .012;
    g.rotation.z = Math.sin(t * 1.35 + ph) * .016;
    g.userData.floats.forEach((f, i) => { f.position.y += Math.sin(t * 2.6 + i * 1.7 + ph) * .0009; });
    g.userData.fishes.forEach((f, i) => { const k = Math.max(0, Math.sin(t * 5.4 + i * 2.3 + ph));
      f.rotation.z = (i % 2 ? -1 : 1) * k * .62; f.position.y += k * .0016; }); }; // loop14
  const probe = makeProbe(ctx); ctx.scene.add(probe.group);
  const cable = thread(ctx, { r: .014, col: '#20242a' });
  const chipDarat = chipRasio(ctx, 'DARAT', '1,0×', '#9a5a52', false); ctx.scene.add(chipDarat);
  const chipBajo = chipRasio(ctx, 'BAJO', '1,5×', '#c23b2e', true); ctx.scene.add(chipBajo);
  const chipO2sp = chipO2(ctx); chipO2sp.renderOrder = 30; chipO2sp.material.depthTest = false; ctx.scene.add(chipO2sp); // loop42 HUD O2 exempt limpa makro
  const gloveFg = [-1, 1].map(sg => { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const c = cv.getContext('2d'); // loop42 glove foreground makro curl terlihat
    c.lineCap = 'round'; c.strokeStyle = '#1d1722'; c.fillStyle = '#f6f3ec';
    for (let i = 0; i < 4; i++) { const x = 78 + i * 34, y = 118 - Math.abs(i - 1.5) * 10; c.lineWidth = 30; c.beginPath(); c.moveTo(x, y + 58); c.quadraticCurveTo(x + sg * 6, y - 34, x + sg * 22, y - 8); c.strokeStyle = '#1d1722'; c.stroke(); c.lineWidth = 20; c.strokeStyle = '#f6f3ec'; c.beginPath(); c.moveTo(x, y + 58); c.quadraticCurveTo(x + sg * 6, y - 34, x + sg * 22, y - 8); c.stroke(); } // loop42 jari curl glove makro siluet
    c.beginPath(); c.ellipse(128, 158, 62, 58, 0, 0, 7); c.fillStyle = '#f6f3ec'; c.fill(); c.lineWidth = 9; c.strokeStyle = '#1d1722'; c.stroke(); // loop42 telapak glove makro outline
    c.beginPath(); c.ellipse(128 + sg * 62, 168, 24, 40, sg * .7, 0, 7); c.fill(); c.stroke(); // loop42 ibu jari glove makro
    c.fillStyle = '#35665e'; c.fillRect(72, 206, 112, 34); c.strokeRect(72, 206, 112, 34); // loop42 cuff glove makro warga
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, opacity: 0 })); sp.renderOrder = 29; sp.scale.set(.30, .30, 1); sp.visible = false; ctx.scene.add(sp); return sp; }); // loop42 tangan foreground di atas organ plateau renderOrder29
  const leadDarat = leaderLine(ctx), leadBajo = leaderLine(ctx), leadO2 = leaderLine(ctx);
  // caping di tangan tetangga beat 12 (kamera.md §4) + tombak ayah beat 16
  const caping = new THREE.Group();
  { const cone = new THREE.Mesh(new THREE.ConeGeometry(.34, .17, 26, 1, true),
      new THREE.MeshStandardMaterial({ color: '#cbb27a', roughness: .9, side: THREE.DoubleSide }));
    cone.castShadow = true; caping.add(cone);
    for (const rr of [.22]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(rr, .004, 6, 30), // loop26 ring caping kawat wajah dihapus
      new THREE.MeshStandardMaterial({ color: '#9a844e', roughness: .9 }));
      ring.rotation.x = Math.PI / 2; ring.position.y = .085 - rr * .5; caping.add(ring); }
    caping.visible = false; ctx.scene.add(caping); }
  const tombak = tombakHero.group; // alias lama; prop hero makeTombak
  // ── aktor ──
  const actor = (def, keys, seed) => { const p = R6.make(ctx, def);
    // blink engine per tokoh (ekspresi.md): rate beda, suppress bidik/kacamata, blink peristiwa
    const blinkOpt = { every: { 3: 3.1, 5: 2.4, 7: 1.9, 11: 3.6, 15: 2.7 }[seed] ?? (2.9 + (seed % 3) * .2),
      suppress: seed === 3 ? [[15.4, 16.7], [19.7, 22.2]] : seed === 5 ? [[9.0, 11.6]] : seed === 11 ? [[35.5, 36.15]] : [],
      blinkAt: seed === 3 ? [51.75, 18.95] : seed === 5 ? [8.3, 50.9] : [] };
    const ex = R6.exprTrack(keys.map(([t, n, d]) => [t, exOf(def, n, R6.EX), d ?? .2]), seed, blinkOpt);
    return { p, def, ex, S: null, seed,
      draw(S, t, lookAt) { this.S = S; const e = ex(t);
        // exprTrack satu-satunya otoritas wajah; E dari react/laugh hanya bila Ekeep (kampung_crowd)
        p.draw({ ...S, E: S.Ekeep && S.E ? { ...e.E, ...S.E } : e.E, sq: e.sq, ...(lookAt ? { lookAt } : {}) }, { t }); } }; };
  const FOKUS_AYAH = { open:.42, squint:.40, browTilt:.45, smile:.05, mw:.11, mouthX:.25 };
  const FOKUS_PENELITI = { open:.50, squint:.25, browTilt:.30, browAsym:.55, smile:.02, mw:.10, mouthX:-.40 };
  const LEGA_AYAH = { open:.35, squint:.55, browTilt:-.2, smile:.70, mw:.16, mouthX:.45 };
  const LEGA_ANAK = { open:.30, squint:.90, browTilt:-.2, smile:.85, mopen:.35, mw:.22 };
  const TAHAN_AYAH = { open:.55, browA:1, browTilt:-.45, smile:-.10, mw:.09, puff:.35, mouthX:.30 };
  const TAHAN_ANAK = { open:.70, browA:1, browTilt:-.35, smile:-.15, mw:.075, puff:.70 };
  const BIDIK = { open: .38, squint: .45, browA: 1, browTilt: .55, smile: -.1, mw: .1 };
  const UDARA = { open: .3, squint: .6, smile: .55, mopen: .45, mw: .16 };
  const KAGUM_AYAH = { wide:.35, open:.65, browA:1, browY:.06, smile:.50, mopen:.15, mw:.13, mouthX:.40 };
  const KAGUM_ANAK = { wide:.80, browA:1, browY:.12, smile:.55, mopen:.40, mw:.11 };
  const ayah = actor(AYAH, [[0, 'proud', .3], [1.74, KAGUM_AYAH, .14], [2.66, 'smile', .22], [3.9, 'proud', .3], [5.18, 'calm', .45], [5.66, 'smile', .22],
    [6.52, FOKUS_AYAH, .14], [7.46, 'smile', .22], [7.94, 'grin', .14], [8.72, FOKUS_AYAH, .3], [9.14, TAHAN_AYAH, .3], [11.7, 'calm', .45],
    [13.31, BIDIK, .3], [14.38, FOKUS_AYAH, .45], [15.46, BIDIK, .14], [16.86, 'smile', .3], [17.6, 'grin', .22],
    [19.42, BIDIK, .3], [19.76, BIDIK, .14], [21.06, 'effort', .14], [22.28, 'calm', .45], [24.7, 'smile', .45], [42.3, 'calm', .45],
    [45.06, TAHAN_AYAH, .3], [46.42, 'effort', .14], [47.7, 'smile', .3],
    [48.1, 'effort', .3], [49.88, 'grin', .14], [50.4, 'proud', .22], [50.78, 'grin', .10], [51.90, 'grin', .14], [52.55, LEGA_AYAH, .3], [52.82, 'proud', .3], // loop19 grin tahan sampai still pairs t52,30
    [53.34, 'calm', .45], [54.08, 'smile', .22], [55.2, 'proud', .3], [55.98, 'smile', .22], [56.44, 'calm', .45]], 3);
  const anak = actor(ANAK, [[0, 'smile', .3], [1.2, KAGUM_ANAK, .22], [2.16, 'grin', .14], [3.9, 'surprise', .14], [4.6, 'smile', .3], [5.18, 'smile', .3], [5.66, 'surprise', .14],
    [6.52, 'worry', .22], [7.46, 'smile', .22], [7.94, 'grin', .14], [8.3, 'smile', .22], [8.72, TAHAN_ANAK, .22], [9.14, TAHAN_ANAK, .14],
    [11.7, 'worry', .3], [12.6, 'think', .3], [14.38, TAHAN_ANAK, .3], [15.46, KAGUM_ANAK, .22], [16.86, 'effort', .22],
    [17.10, UDARA, .14], [17.6, UDARA, .22], [18.35, 'surprise', .14], [18.9, 'surprise', .14], [19.42, 'smile', .3], [21.14, KAGUM_ANAK, .22],
    [22.28, 'surprise', .14], [22.56, 'think', .22], [23.54, 'surprise', .14],
    [23.7, 'grin', .14], [24.42, 'smile', .3], [25.7, KAGUM_ANAK, .22], [26.1, 'surprise', .14], [26.55, 'laugh', .22], [27.4, 'grin', .22],
    [29.54, 'think', .3], [32.76, 'surprise', .14], [33.6, 'smile', .3], [35.98, 'surprise', .12],
    [36.78, 'laugh', .14], [37.22, 'grin', .3], [38.6, 'think', .3], [40.64, 'smile', .3], [41.76, 'grin', .14], [42.32, 'smile', .3],
    [44.26, 'surprise', .14], [45.06, 'worry', .3], [46.42, 'worry', .22], [47.7, 'smile', .3],
    [48.1, 'worry', .3], [48.98, 'surprise', .14], [49.88, 'laugh', .14], [50.4, 'grin', .22], [51.06, 'smile', .3], [51.74, 'surprise', .14],
    [52.82, 'smile', .3], [53.34, 'think', .3], [54.1, 'worry', .14], [54.56, 'surprise', .14], [55.2, 'smile', .3], [55.98, 'grin', .22]], 5);
  const balita = actor(BALITA, [[0, 'grin', .3], [25.7, 'smile', .3], [26.1, 'laugh', .14], [26.9, 'grin', .3], [27.4, 'grin', .3], [45.06, 'worry', .22], [46.42, 'surprise', .14], [47.0, 'worry', .22], [47.7, 'smile', .3]], 7); // loop19 balita emosi peras terbaca
  const ibu = actor(IBU, [[0, 'smile', .45], [25.7, 'calm', .45], [26.1, 'grin', .22], [26.55, 'smile', .3], [42.3, 'smile', .45], [45.06, 'worry', .22], [46.42, 'surprise', .14], [47.0, 'worry', .22], [47.7, 'smile', .3]], 9); // loop19 ibu emosi peras: worry->kaget->lega
  const peneliti = actor(PENELITI, [[0, 'calm', .45], [27.4, FOKUS_PENELITI, .3], [28.48, 'surprise', .14], [29.54, 'think', .3], [30.66, FOKUS_PENELITI, .45], [32.76, 'smile', .22], [33.6, FOKUS_PENELITI, .45], [35.68, { wide: 1, browA: 1, browY: .20, browTilt: -.2, smile: 0, mopen: .78, mw: .09 }, .10], [36.20, 'grin', .14], [36.58, 'laugh', .14], [37.22, 'smile', .3], [38.6, 'calm', .45], [40.64, FOKUS_PENELITI, .45], [41.76, 'surprise', .14], [42.3, 'smile', .3], [43.74, FOKUS_PENELITI, .3], [45.06, 'calm', .45]], 11); // loop14
  const warga = actor(WARGA, [[0, 'smile', .45], [30.66, 'calm', .45], [32.76, 'worry', .14], [33.6, 'grin', .22], [34.34, 'smile', .45], [35.88, 'surprise', .12], [36.68, 'laugh', .14], [37.22, 'grin', .3], [39.5, 'smile', .45], [42.32, 'calm', .45], [43.74, 'calm', .45], [44.26, 'smile', .3], [45.06, 'smile', .45]], 13);
  const tetangga = actor(TETANGGA, [[0, 'proud', .45], [34.34, 'proud', .45], [36.08, 'surprise', .12], [36.88, 'worry', .14], [37.22, 'calm', .3], [37.96, 'proud', .3], [38.32, 'worry', .14], [39.54, 'calm', .45]], 15);
  const warga2 = actor(wargaVarian(3), [[0, 'calm', .45], [39.54, 'calm', .45], [40.64, 'smile', .3], [41.76, 'laugh', .14], [42.32, 'grin', .3]], 17);
  const queue = [actor(wargaVarian(1), [[0, 'calm', .45], [33.46, 'smile', .3], [34.34, 'calm', .45], [35.78, 'surprise', .12], [36.68, 'grin', .14], [37.22, 'smile', .3], [41.76, 'grin', .22], [44.26, 'smile', .3]], 19),
    actor(wargaVarian(2), [[0, 'smile', .45], [33.56, 'calm', .45], [36.9, 'grin', .3], [37.35, 'smile', .45]], 21),
    actor(nelayanVarian(0), [[0, 'calm', .45], [33.66, 'smile', .45], [37.1, 'smile', .45]], 23)];
  const queueKid = actor(anakVarian(1), [[0, 'smile', .45], [33.56, 'grin', .3], [36.85, 'laugh', .22], [37.22, 'grin', .3]], 25);
  const bg = {
    carrier: actor(wargaVarian(4), [[0, 'calm', .45], [26.1, 'smile', .45], [37.2, 'smile', .45]], 27),
    netMan: actor(nelayanVarian(1), [[0, 'calm', .45], [30, 'smile', .45]], 29),
    bridgeKid: actor(anakVarian(0), [[0, 'grin', .45], [36.95, 'laugh', .3]], 31),
    warungA: actor(nelayanVarian(2), [[0, 'smile', .45], [28.48, 'surprise', .22], [30, 'grin', .3], [36.8, 'laugh', .3]], 33),
    warungB: actor(wargaVarian(5), [[0, 'grin', .45], [28.58, 'surprise', .22], [29.6, 'smile', .45], [37.05, 'smile', .45]], 35),
    sander: actor(nelayanVarian(3), [[0, 'effort', .45], [37.15, 'calm', .45]], 37),
    weaver: actor(wargaVarian(6), [[0, 'calm', .45], [37.25, 'smile', .45]], 39),
    windowKid: actor(anakVarian(2), [[0, 'smile', .45], [26.55, 'grin', .22], [37.3, 'grin', .45]], 41),
    fisher: actor(nelayanVarian(4), [[0, 'calm', .45], [30, 'smile', .45]], 43),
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
      const taper = 1 - .52 * sst(.02, .5, x) - .06 * sst(.05, .5, -x); // loop51 organ asimetris taper satu sisi bukan slab
      y *= .60 * taper; z *= .32 * taper;
      const bend = .075 * (1 - Math.pow(2 * x, 2)); y += bend * (.5 - y / .6); y -= .05 * Math.exp(-Math.pow((x - .22) / .13, 2)) * sst(.02, .2, y); // loop51 bend+notch organ
      const gH = Math.exp(-Math.pow((x - .04) / .20, 2)) * sst(-.02, -.18, y) * (y < -.02 ? 1 : sst(.02, -.02, y));
      const gH2 = Math.exp(-Math.pow((x - .04) / .20, 2)) * Math.min(1, Math.max(0, (-y - .02) / .16));
      y += .13 * gH2; z *= 1 - .38 * gH2; hilum[i] = gH2; pos.setXYZ(i, x, y, z); } // loop14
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
    const torsoMat = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, depthTest: false, side: THREE.FrontSide,
      vertexShader: 'varying vec3 vW, vN, vV, vLocal; void main(){ vec4 w = modelMatrix * vec4(position,1.); vW = w.xyz; vLocal = position; vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `uniform float uTime; ${reveal} varying vec3 vN, vV, vLocal;
        void main(){ float a = revealK(); if (a < .01) discard;
          float fr = pow(1. - abs(dot(normalize(vN), normalize(vV))), 2.2);
          float grad = smoothstep(-.2, .24, vLocal.y);
          vec3 col = mix(vec3(.006,.025,.045), vec3(.012,.045,.075), grad);
          col *= 1. - .25 * fr; col *= 1. + .02 * sin(vW.y * 140. - uTime * 6.);
          float d = length(vec2(vLocal.x / .175, (vLocal.y - .02) / .22));
          gl_FragColor = vec4(col, a * .58 * smoothstep(1.02, .84, d)); }` });
    const prof = [[.155, -.20], [.175, -.10], [.175, .04], [.165, .15], [.135, .21], [.085, .24]]
      .map(([r, y]) => new THREE.Vector2(r, y));
    const torso = new THREE.Mesh(new THREE.LatheGeometry(prof, 36), torsoMat);
    torso.scale.set(1, .55, .45); torso.position.set(0, -.12, 0); // loop26 proxy torso pendek lepas wajah/hat torso.renderOrder = 23; torso.frustumCulled = false; group.add(torso);
    // material organ v2: gradasi + diffuse normal + tepi gelap (+ taper iga via uv)
    const organMat = (colA, colB, alpha, taper = 0) => new THREE.ShaderMaterial({
      uniforms: { ...U, uColA: { value: new THREE.Color(colA) }, uColB: { value: new THREE.Color(colB || colA) },
        uA: { value: alpha }, uTaper: { value: taper } },
      transparent: true, depthWrite: false, depthTest: false,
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
    organ(.25, .24, .09, .088, .045, .045, '#7fa8b8', '#3d6274', .12, -1.25);   // loop26 paru turun lepas wajah
    organ(.25, .24, .09, -.088, .075, .045, '#7fa8b8', '#3d6274', .20, 1.25);   // paru kanan
    organ(.12, .15, .08, .028, .015, .07, '#b86a62', '#74363c', .15, 2.6, 26); // loop26 jantung turun
    organ(.18, .13, .07, -.085, -.07, .04, '#96684e', '#5c362c', .24, -.18);      // hati redup
    for (let i = 0; i < 4; i++) { const v = new THREE.Mesh(new THREE.CapsuleGeometry(.018, .05, 3, 8), organMat('#d8e2e6', '#9ab0b8', .38));
      v.position.set(0, .13 - i * .11, -.01); v.renderOrder = 24; group.add(v); }   // loop26 tulang belakang turun lepas wajah
    const tubeLocal = (pts, r, colA, colB, alpha, order = 26, taper = 0) => {
      const curve = new THREE.CatmullRomCurve3(pts.map(p => V(...p)));
      const m = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, r, 7), organMat(colA, colB, alpha, taper));
      m.renderOrder = order; m.frustumCulled = false; group.add(m); return m; };
    tubeLocal([[-.17, -.055, .06], [-.09, -.02, .07], [0, -.01, .075], [.09, -.02, .07], [.17, -.055, .06]], .008, '#cfe3ea', '#8fb0bc', .5, 25); // loop26 diafragma turun lepas wajah
    for (const yy of [.075, .02, -.035]) for (const sg of [-1, 1])     // loop26 iga turun ke torso, tidak melintasi wajah/leher
      tubeLocal([[sg * .15, yy, .05], [sg * .155, yy - .015, .085], [sg * .11, yy - .028, .11], [sg * .055, yy - .035, .12]],
        .005, '#e6d9bd', '#b8a67e', .42, 25, 1);
    for (const sg of [-1, 1]) for (const [ex, ey] of [[.10, .12], [.13, .06], [.10, .01]])  // loop26 bronkus turun lepas wajah
      tubeLocal([[sg * .035, .13, .07], [sg * ex * .7, (ey + .13) / 2, .07], [sg * ex, ey, .07]], .006, '#2c4f5e', '#1c3642', .55, 25);
    tubeLocal([[0, .07, .09], [-.01, .10, .09], [-.045, .085, .085], [-.04, .03, .08]], .006, '#e8a06a', '#c47a4a', .30, 27); // loop26 lengkung aorta turun lepas wajah
    tubeLocal([[.055, .11, .08], [.055, .05, .08]], .006, '#c96a5e', '#9a4a42', .30, 27); // loop26 vena kava turun
    tubeLocal([[-.15, -.03, .085], [-.08, -.055, .09], [-.02, -.075, .085]], .005, '#4a2a20', '#331c14', .6, 25); // fisura hati
    tubeLocal([[-.01, .06, .05], [-.01, -.16, .05]], .011, '#d98a6a', '#a86a4a', .80, 24); // aorta turun
    // limpa shader pulp marun (bukan balon emissive)
    const spleenMat = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, depthTest: false,
      vertexShader: vHead,
      fragmentShader: `uniform float uSqueeze; ${reveal} varying vec3 vN, vV, vLocal; varying float vHilum;
        void main(){ float a = revealK(); if (a < .01) discard;
          vec3 n = normalize(vN), v = normalize(vV), sun = normalize(vec3(.85,.4,.35));
          float g = smoothstep(-.3, .3, vLocal.y);
          vec3 col = mix(vec3(.15,.014,.032), vec3(.33,.026,.052), g); // loop55 organ marun kusam bukan slab merah terang mask inti dijaga
          col = mix(col, vec3(.24,.020,.040), smoothstep(.12,.3,vLocal.y) * .45); // loop55 puncak marun gelap bukan highlight balon
          col *= 1. - .80 * vHilum; // loop43 hilum terbaca
          float pulp = sin(vLocal.x * 90. + sin(vLocal.y * 70.) * 2.) * sin(vLocal.y * 80.);
          float mott = sin(vLocal.x * 34. + 1.7) * sin(vLocal.y * 41. - .6) * sin((vLocal.x + vLocal.y) * 57.);
          col *= 1. + .17 * pulp + .13 * mott; col *= 1. - .38 * uSqueeze * exp(-pow((vLocal.y) / .07, 2.)); // loop55 pulp mott dent squeeze lokal terbaca
          col *= .66 + .30 * max(dot(n, sun), 0.); // loop55 cahaya organ bergradasi marun mask inti dijaga
          col += pow(max(dot(reflect(-sun, n), v), 0.), 90.) * .015 * vec3(1.,.75,.6); // loop46 kilau balon mati
          col = mix(col, vec3(.10,.007,.022), pow(1. - abs(dot(n, v)), 1.6) * .80); // loop55 kapsul tepi organ marun gelap siluet ginjal
          col *= 1. + .10 * uSqueeze; // loop48 squeeze organ tidak flash pink
          col *= 1. - .10 * uSqueeze * vHilum * (.5 + .5 * sin(vLocal.x * 140.));
          gl_FragColor = vec4(col, a); }` });
    const spleen = new THREE.Mesh(spleenGeo, spleenMat);
    spleen.position.set(.19, -.05, .105); spleen.rotation.z = -.30; spleen.renderOrder = 26; spleen.frustumCulled = false; group.add(spleen); // loop54 organ kurang diagonal geser warga bebas
    // pembuluh hilum: vena (jalur aliran) + arteri sejajar
    const veinPts = [[.01, -.13, .09], [-.01, -.05, .1], [.005, .02, .1], [.03, .075, .09]];
    const vein = tubeLocal(veinPts, .0095, '#e07856', '#b8563a', .95, 27);
    tubeLocal(veinPts.map(([x, y, z]) => [x - .016, y - .022, z - .008]), .007, '#e8a06a', '#c47a4a', .90, 27);
    const flowCurve = new THREE.CatmullRomCurve3(veinPts.map(p => V(...p)));
    const dots = []; const dotMat = new THREE.MeshBasicMaterial({ color: '#ff6a4d', transparent: true, opacity: .95 });
    for (let i = 0; i < 18; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(.023, 10, 8), dotMat.clone()); // loop8 aliran O2 terbaca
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
  function placeXray(xr, act, { k, dia, sweepX = -10, gateK = 0, flow = 0, t = 0, squeeze = 1, rulerK = 0, tall = 1 }) { // loop38 organ asimetris makro
    const J = act.p.J; if (!J) { xr.group.visible = false; return; }
    const center = J.Mid.clone().lerp(J.N, .08);
    xr.center.copy(center);
    const m = new THREE.Matrix4().makeBasis(J.Lc, J.Tup, J.Fc);
    xr.group.quaternion.setFromRotationMatrix(m);
    xr.group.position.copy(center).addScaledVector(J.Tup, -.14); // loop26 organ xray turun ke torso lepas wajah
    xr.group.visible = k > .01;
    xr.U.uK.value = k; xr.U.uSweep.value = sweepX; xr.U.uSweepOn.value = gateK > .01 ? 1 : 0;
    const press = Math.min(1, Math.max(0, 1 - squeeze));
    xr.U.uSqueeze.value = press;
    // skala seragam = dia persis; memeras gepeng tebal, tidak meninggi
    xr.spleen.scale.set(dia * (1 + .20 * Math.min(1, Math.max(0, tall - 1))) * (1 - .55 * press), dia * (1 + .20 * press) * tall, dia * (1 - .72 * press)); xr.spleen.rotation.z = -.30 + .18 * Math.min(1, Math.max(0, tall - 1)); xr.spleen.position.x = .19 + .07 * Math.min(1, Math.max(0, tall - 1)); // loop55 organ ginjal lebar kurang diagonal warga bebas w makro naik
    xr.spleen.visible = dia > .01;
    xr.spleenPos.copy(center).addScaledVector(J.Lc, .085).addScaledVector(J.Tup, -.04).addScaledVector(J.Fc, .105); // loop50iter4 organ geser warga terlihat
    xr.vein.scale.set(1 + .25 * press, 1, 1);
    xr.dots.forEach((d, i) => { if (flow <= .01) { d.visible = false; return; }
      const speed = .35 + .45 * press;
      const u = ((t * speed + i / xr.dots.length) % 1 + 1) % 1;
      const p = xr.flowCurve.getPoint(u), tan = xr.flowCurve.getTangent(u);
      d.position.copy(p);
      d.quaternion.setFromUnitVectors(V(0, 0, 1), tan);
      const sc = flow * (.95 + 1.25 * Math.sin(u * Math.PI));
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
    [0, segCam([[0, -1.06, 1.30, 5.02, .04, 1.12, 1.82, 52], // loop20 frame0 sudut naik: bawah dek/cadik/air gelap terbaca, bukan turquoise polos // loop17 frame0 hero kacamata lebih besar, head tidak naik jauh
                [1.02, -1.04, 1.26, 5.15, .06, 1.10, 1.84, 52],
                [1.74, -.82, 1.20, 4.98, .08, 1.06, 1.86, 53],
                [2.66, -.58, 1.10, 5.20, .18, 1.26, 1.84, 52], // loop37 flat langit Kal1
                [3.90, -.26, 1.14, 5.20, .26, 1.20, 1.80, 52]])], // loop37 flat langit Kal1 LEPA masuk
    [3.90, segCam([[3.90, -3.6, 3.55, 8.8, .4, 1.38, -2.0, 53], // loop55 gate0 fasad sembilan rumah countable air turun tabel9
                [5.06, -3.0, 3.2, 8.2, .3, 1.30, -1.0, 52],
                [5.66, -2.4, 2.9, 7.8, .15, 1.15, 0, 51]])],
    [5.66, segCam([[5.66, -1.58, 1.58, 5.22, .26, .80, 1.80, 50], // loop19 Kal2 samping penuh: kepala ayah lepas anak celah langit
                [6.52, -1.64, 1.52, 5.14, .30, .84, 1.80, 50],
                [7.40, -1.20, 1.56, 5.45, .28, .86, 1.79, 50], // loop31iter2 EPA utuh Kal2 pandang kiri
                [8.22, -.78, 1.54, 5.58, .34, .74, 1.77, 51], // loop31iter2 EPA utuh Kal2
                [8.50, -.18, 1.45, 5.52, .38, .52, 1.76, 51],
                [8.72, .30, 1.32, 5.25, .46, .12, 1.74, 52]])], // loop16 transisi landai turn turun
    // beat 3-7 SATU spline kontinu: tembus permukaan, arc tubuh, wide karang,
    // tilt naik split-level, whip-tilt 19,42, detail bidik. Tanpa lompatan.
    [8.72, segCam([[8.72, .30, 1.32, 5.25, .46, .12, 1.74, 52], // loop16 sambung Kal2 samping
                [8.95, .12, .78, 6.20, .34, -.30, 2.52, 52], // loop34iter2 duck nyaris asli
                [9.25, -.02, .44, 6.42, .34, -.60, 2.72, 52], // loop34iter2
                [9.52, -.10, .12, 6.42, .30, -.92, 2.84, 52],
                [10.44, -.14, -.22, 6.70, .26, -1.28, 2.90, 52],
                [11.22, -.20, -.52, 6.85, .16, -1.48, 2.92, 52], // loop16 nol sel kosong, bawah frame reef bukan air polos
                [11.70, -.55, -.62, 7.60, -.20, -1.55, 2.90, 52],
                [12.80, .55, -.70, 8.60, -.18, -1.60, 2.90, 52],
                [13.20, .10, -.88, 8.05, -.34, -1.38, 2.90, 52], [13.64, .75, -.94, 9.00, -.10, -1.45, 2.95, 52], // loop37 flat air Kal4
                [14.38, -.35, -.55, 8.20, -.24, -1.50, 2.85, 52], // loop20 arc Kal5 anti locked-off
                [15.54, -1.42, -.55, 8.35, -.20, -1.28, 2.85, 52], // loop37 flat air Kal5
                [16.40, -1.70, -.58, 8.75, -.06, -1.32, 2.85, 52], // loop37 flat air Kal5 iter4
                [16.86, -1.45, -.82, 8.60, -.02, -1.20, 2.95, 52],
                [17.90, .05, -.50, 6.90, .16, -.98, 2.90, 52], // loop9 rendah-dekat: berat naik + foreground karang Kal6
                [18.60, -.45, -.58, 7.35, .10, -0.90, 2.90, 52], // loop19fix8 Kal6 look naik: bawah karang tengah, bukan pasir polos
                [19.42, -.72, -.72, 7.35, .08, -1.00, 2.88, 52], // loop19fix8
                [19.92, -1.42, -.92, 7.18, .06, -1.20, 2.92, 54], // loop35 iter16 turn landai
                [20.98, -1.40, -1.02, 7.12, .06, -1.26, 2.95, 54], // loop35 turn21.3 look landai
                [21.63, -1.39, -1.05, 7.14, .06, -1.24, 2.95, 54],
                [22.28, -1.38, -1.08, 7.16, .06, -1.20, 2.95, 54]])], // loop35 Kal7 recoil turn<=53
    [22.28, segCam([[22.28, .10, 1.32, 5.50, .66, .72, 1.70, 52],
                [23.70, .26, 1.30, 5.30, .68, .76, 1.70, 52],
                [24.74, .52, 1.34, 5.50, .55, 1.00, 1.72, 52]])],
    [24.74, segCam([[24.74, 2.5, 3.0, 10.5, -2.5, 1.6, -4.5, 54],
                [25.25, 1.3, 2.75, 9.2, -3.3, 1.35, -4.0, 54],
                [25.75, -.2, 2.2, 6.2, -3.6, .9, -2.2, 54],
                [26.10, -1.55, 1.95, 3.10, -4.35, .55, -1.20, 53],
                [26.55, -1.85, 1.88, 2.65, -4.42, .52, -1.15, 52], // loop12fix3 balita tetap frame // loop12 ayunan Kal10 mulai lebih awal: turn turun
                [27.40, -2.12, 1.83, 2.32, -4.28, .62, -1.52, 52]])],
    [26.95, segCam([[26.95, -1.98, 1.86, 2.48, -4.35, .58, -1.35, 52], // loop17 ayunan Kal10 mulai awal, turn <60
                [27.40, -1.85, 1.94, 2.18, -3.55, .85, -1.95, 52], [27.85, -1.55, 2.00, 1.45, -1.70, 1.45, -3.00, 52], [28.12, -1.02, 2.06, .72, -.25, 1.82, -3.62, 52],
                [28.32, -.32, 2.08, .10, .72, 1.90, -3.80, 50], // loop11fix2 kepala peneliti <=18%
                [29.54, -.12, 2.10, .28, .72, 1.92, -3.82, 51],
                [30.66, .05, 2.52, 3.85, .42, 1.98, -3.80, 56]])], // loop11 Kal10 insert makro scanner frontal, turn menyebar
    [30.66, segCam([[30.66, -.02, 2.14, 2.80, .30, 1.98, -3.80, 54],
                [32.30, -.14, 2.08, 1.08, .10, 1.94, -3.82, 54], // loop18 Kal11 dek bawah keluar, scanner hero
                [33.46, -.06, 2.12, 1.18, .14, 1.98, -3.80, 54], // loop18 layar scanner dominan, warga utuh kiri
                [34.34, -.38, 2.12, .42, -.02, 2.04, -3.60, 53]])], // loop16 sambung twist
    [34.34, segCam([[34.34, -.37, 2.10, .42, -.02, 2.08, -3.60, 53], // loop19fix8 twist look naik: bawah papan dermaga, tetangga lepas tepi
                [35.05, -.74, 2.12, .30, -.10, 2.12, -3.58, 54.5], [35.68, -.48, 2.06, .18, .0, 2.10, -3.57, 54.5], [36.25, -.30, 2.00, -.02, .08, 2.06, -3.56, 54.5], // loop23 fov Kal12 WARUNG utuh + crowding sisi turun
                [37.22, -.62, 2.04, -.08, .04, 2.08, -3.57, 53]])], // loop20 // loop9 sambungan mulus + slab bawah terpotong, chip utuh
    [37.22, segCam([[37.22, -6.05, 2.66, -2.15, -8.60, 1.42, -4.55, 50],
                [38.40, -5.82, 2.66, -2.02, -8.60, 1.40, -4.55, 50], // loop20 arc Kal13
                [39.54, -4.90, 2.58, -1.45, -8.60, 1.44, -4.55, 50]])], // loop20 // loop11 Kal13 dekat: chip+limpa skala terbaca
    [39.54, segCam([[39.54, 4.65, 2.60, 3.00, 3.55, 2.08, -4.10, 51],
                [40.64, 4.75, 2.42, 3.15, 2.95, 2.26, -4.25, 55], // loop37 flat langit Kal14 fov
                [42.32, 5.05, 2.58, 4.70, 2.70, 2.12, -4.55, 56]])], // loop37 flat langit Kal14 fov
    [42.32, segCam([[42.32, -.32, 2.02, -.35, -.84, 1.86, -3.52, 50], // loop19fix3 makro Kal15 limpa dominan, kepala warga <18%
                [43.20, -.58, 2.00, -.12, -.84, 1.88, -3.52, 48], [43.74, -.66, 1.98, -.18, -.84, 1.86, -3.52, 47], [44.40, -.72, 1.96, -.24, -.85, 1.85, -3.52, 47], [44.70, -.74, 1.96, -.26, -.85, 1.85, -3.52, 47], // loop41 makro fov47 head<=18 tall dia naik 55x35
                [45.06, -1.37, 1.92, .65, -.86, 1.86, -3.52, 49]])], // loop31 keluar makro kembali kunci lama
    [45.06, segCam([[45.06, 3.02, 1.52, 2.42, .84, .62, -.77, 50],
                [46.42, 3.00, 1.50, 2.34, .82, .58, -.75, 50],
                [47.20, 2.94, 1.47, 2.05, .86, .50, -.72, 50], // loop41 look naik busa lepas caption t47,20 gate72
                [48.10, 3.02, 1.54, 2.30, .86, .68, -.80, 50]])], // loop11 makro peras Kal16 torso+limpa memenuhi frame
    [48.1, segCam([[48.10, -2.08, 1.82, 6.25, -.02, .88, 1.74, 51], // loop55 kal17 warung bebas mast tan bawah turun plant rail wajah
                [48.75, -1.76, 1.78, 6.30, .05, .94, 1.76, 51],
                [49.22, -1.52, 1.75, 6.35, .16, .99, 1.80, 51.5],
                [49.88, -1.37, 1.68, 6.25, .21, 1.00, 1.82, 51.5],
                [50.40, -1.45, 1.58, 5.95, .08, .98, 1.80, 51],
                [51.06, -.80, 1.38, 5.30, .20, .84, 1.78, 52]])],
    [51.06, segCam([[51.06, -.78, 1.37, 5.30, .20, .86, 1.78, 52], // loop37 turn51 sambung look flat langit Kal18
                [52.14, -.90, 1.28, 5.26, .12, .88, 1.82, 50], // loop42 warn kamera beku basis loop41 perpindahan subjek
                [53.34, -.50, 1.44, 5.20, .20, .84, 1.80, 52]])], // loop19fix3 payoff kepala anak margin spike nol
    [53.34, segCam([[53.34, -.65, 1.44, 5.20, .05, .84, 1.80, 52], // loop31 EPA utuh payoff
                [54.56, -.58, 1.45, 5.28, .08, 1.06, 1.79, 51], // loop31 EPA utuh payoff
                [55.98, -.72, 1.56, 5.55, .18, 1.06, 1.78, 50],
                [57.17, -.66, 1.54, 5.50, .20, 1.05, 1.78, 50],
                [58.31, -.60, 1.53, 5.46, .22, 1.05, 1.78, 50]])],
  ];
  // loop22 github_camera rig parametrik: log-radius monoton 5,2%/dtk di 4
  // jendela locked-off loop21 (dd 7,8%/1,5dtk > ambang 5%), drift sinus
  // global mati di jendela itu (sumber locked di titik ekstrem sinus),
  // taper masuk/keluar 0,95 dtk, nol di tengah jendela (jangkar pairs).
  const RIG22 = [[9.6, 11.4, .08, 10.5], [12.6, 14.65, -.052], [34.35, 36.15, .052], [42.35, 44.4, .052]]; // loop22fix jendela1 pivot: diam s/d 10,5 (kepala anak 9,37 tidak membesar) lalu dolly-out 8%/dtk (ayah x11,03 masuk, dd 6%/1,5dtk)
  // loop23 rig integral locked3 (11,75-13,75 / 15-16,5 / 37,25-38,75):
  // logR = slope*(rb-ra)*smoothstep(u) integral penuh jendela, bukan taper
  // env loop22 yang derivative-nya mati di tepi. Kal4 push-in, Kal5 pull-out
  // balik, Kal6/7 net0; Kal13 push-in reset di hard cut 39,54 terdaftar.
  const RIG23 = [[11.45, 14.30, -.075, 0], [14.50, 16.85, .065, 0], [17.00, 19.42, .025, 0], [37.05, 40.30, -.105, 39.54]]; const RIG23A = [[11.45, 14.30, -.14, 0], [14.50, 16.85, .11, 0], [17.00, 19.42, .03, 0], [37.00, 40.30, .42, 39.54]]; // loop23 arc+radial integral net0 locked sisa, kepala/WARUNG tidak membesar
  const p5cam = (t, a) => (ABL === 'C' || ABL === 'D') ? 0 : phase5(t, a); // loop52 ablasi phase5 kamera saja verb acting tetap
  const camAt = t => { let c = CAMS[0][1]; for (const [t0, s] of CAMS) if (t >= t0) c = s; const C = c(t);
    let driftK = 1, logR = 0;
    for (const [ra, rb, slope, pv] of RIG22) { driftK *= 1 - env(t, ra - .75, ra - .15, rb + .15, rb + .75);
      logR += slope * (pv ? Math.max(0, Math.min(rb, t) - pv) : Math.max(ra, Math.min(rb, t)) - (ra + rb) / 2) * env(t, ra - 1.7, ra - .75, rb + .75, rb + 1.7); }
    for (const [ra, rb, slope, resetAt] of RIG23) if (!resetAt || t < resetAt)
      logR += slope * (rb - ra) * ss(seg(t, ra, rb)); // loop23 integral rig
    if (t >= 30.66 && t < 34.34) logR += .076 * (p5cam(t, 30.92) + p5cam(t, 31.44) + p5cam(t, 31.96) + p5cam(t, 32.48) + p5cam(t, 33.0) + p5cam(t, 33.52) + p5cam(t, 34.04)); // loop35 burst tap kal11 p90
    if (t >= 22.28 && t < 24.74) logR += .066 * (p5cam(t, 22.75) + p5cam(t, 23.30) + p5cam(t, 23.85) + p5cam(t, 24.35)); // loop35 burst kal8
    if (t >= 37.22 && t < 42.32) logR += .059 * (p5cam(t, 37.75) + p5cam(t, 38.45) + p5cam(t, 39.85) + p5cam(t, 40.55) + p5cam(t, 41.25) + p5cam(t, 41.90)); // loop35 burst kal13/14
    if (t >= 42.32 && t < 48.1) logR += .070 * (p5cam(t, 42.85) + p5cam(t, 43.55) + p5cam(t, 44.25) + p5cam(t, 44.85) + p5cam(t, 45.65) + p5cam(t, 46.42) + p5cam(t, 47.20)) + .080 * p5cam(t, 43.62) + .030 * env(t, 43.25, 43.45, 43.85, 44.10); // loop39iter6 ev kal15 burst+offset head<=18
    if (t >= 36.15 && t < 37.22) logR += .100 * (p5cam(t, 36.30) + p5cam(t, 36.56) + p5cam(t, 36.82) + p5cam(t, 37.08)); // loop35 burst laugh kal12 p90
    if (t >= 34.34 && t < 36.15) logR += .071 * (p5cam(t, 34.75) + p5cam(t, 35.25) + p5cam(t, 35.95)); // loop35 burst kal12 awal
    if (t >= 51.06 && t < 53.34) logR += .056 * (p5cam(t, 51.55) + p5cam(t, 52.15) + p5cam(t, 52.75)); // loop35 burst kal18 tier tap
    if (t >= 11.70 && t < 14.38) logR += .062 * (p5cam(t, 12.05) + p5cam(t, 12.75) + p5cam(t, 13.45) + p5cam(t, 14.05)) + .075 * p5cam(t, 12.38); // loop39iter4 ev kal4 burst trough
    if (t >= 53.34 && t < 57.17) logR += .058 * (p5cam(t, 53.95) + p5cam(t, 54.65) + p5cam(t, 55.35) + p5cam(t, 56.05) + p5cam(t, 56.70)) + .075 * p5cam(t, 56.38); // loop39iter4 ev kal19 burst i31
    if (t >= 16.86 && t < 19.42) logR += .055 * p5cam(t, 18.68); // loop39iter3 ev kal6 verb puncak i19
    const troughK = Math.max(env(t, 22.35, 22.7, 24.35, 24.7), env(t, 37.3, 37.65, 39.15, 39.5), env(t, 39.65, 40.0, 41.9, 42.25), env(t, 45.15, 45.5, 47.7, 48.05)); // loop49 trough revert ev kal11 hold framecheck pulih
    logR += .040 * Math.sin(t * 2.9) * troughK + .027 * Math.sin(t * 4.7 + 1.2) * troughK; // loop49 trough amplitudo basis pulih
    if (t >= 19.42 && t < 22.28) logR += .070 * p5cam(t, 20.78); // loop39iter9 ev kal7 burst i15
    if (t < 3.9) logR += -.058 * ss(seg(t, 1.0, 2.75)); // loop50iter3 warn0 push-in jendela1 1,25-2,75 jarak turun >6%
    if (t >= 19.42 && t < 22.28) logR += -.058 * ss(seg(t, 19.6, 21.25)); // loop50iter4 push warn dikecilkan framecheck head x
    if (t >= 22.28 && t < 24.74) logR += -.045 * ss(seg(t, 22.8, 23.51)); // loop50iter4 Kal8 cakupan pairs push
    if (t >= 14.38 && t < 19.42) logR += .075 * env(t, 15.0, 15.35, 15.75, 16.2) - .09 * ss(seg(t, 15.4, 17.25)) * (1 - ss(seg(t, 17.25, 19.42))); // loop50iter13 push warn kal5 taper turn // loop50iter4 caption dropped t15,54 geser speck // loop50iter3 warn0 push jendela2 19,75-21,25 reset cut22,28
    const holdK = (1 - Math.max(env(t, 21.24, 21.32, 21.48, 21.62), env(t, 8.02, 8.14, 8.52, 8.72), env(t, 35.62, 35.72, 35.94, 36.08), env(t, 51.28, 51.42, 51.72, 51.92))) * driftK; // loop24 spike rem kal2/kal18 drift mati impact // loop21+22 drift mati impact/hold + jendela rig
    C[0] += (Math.sin(t * .47) * .070 + Math.sin(t * .23 + .6) * .078) * holdK; C[1] += Math.sin(t * .53 + 1.3) * .055 * holdK; C[3] += Math.sin(t * .39 + .7) * .080 * holdK; C[4] += Math.sin(t * .53 + 2.1) * .062 * holdK; // loop19 arc+drift anti locked-off
    const push = 1 - .078 * Math.sin(t * 1.35 + 4.76) * holdK; // loop21 push ikut hold
    C[0] = C[3] + (C[0] - C[3]) * push + Math.sin(t * .83) * .138 * holdK; // loop19fix3 arc lateral
    C[1] = C[4] + (C[1] - C[4]) * push + Math.sin(t * .67 + 2.0) * .035 * holdK; C[2] = C[5] + (C[2] - C[5]) * push + Math.cos(t * .59) * .06 * holdK;
    const madK = ss(seg(t, .15, 1.0)) * (1.52 + .8 * env(t, 16.86, 17.3, 19.0, 19.42) + .4 * env(t, 30.66, 31.1, 33.9, 34.34) + 3.30 * Math.max(env(t, 27.4, 28.0, 36.9, 37.22), env(t, 41.9, 42.32, 47.8, 48.1), env(t, 54.6, 55.0, 56.6, 57.17)) + 1.40 * env(t, 22.28, 22.6, 24.4, 24.74) + 4.05 * env(t, 1.8, 2.6, 8.3, 8.72) + 1.30 * env(t, 30.9, 31.3, 33.6, 34.0) + 1.30 * env(t, 34.9, 35.3, 36.2, 36.6) + 1.20 * env(t, 38.9, 39.3, 39.7, 40.1) + 1.20 * env(t, 52.9, 53.4, 54.9, 55.3) + 1.10 * env(t, 42.9, 43.3, 44.0, 44.4) + 1.40 * env(t, 15.55, 15.85, 16.95, 17.12) + 1.00 * env(t, 22.9, 23.3, 24.5, 24.9) + 1.00 * env(t, 40.9, 41.3, 43.4, 43.8) + 1.00 * env(t, 45.9, 46.3, 48.0, 48.4)) * (1 - .55 * env(t, 51.0, 51.3, 53.0, 53.34)) * (1 - env(t, 56.2, 56.5, 58.2, 58.3)) * (1 - .45 * env(t, 16.86, 17.2, 19.0, 19.42)) * (1 - .85 * env(t, 8.60, 8.80, 9.55, 9.90)) * (1 - .96 * env(t, 20.45, 20.90, 21.70, 22.12)) * (1 - .55 * env(t, 20.20, 20.40, 20.80, 21.00)) * (1 - .55 * env(t, 5.55, 5.75, 6.15, 6.45)) * (1 - .82 * env(t, 27.30, 27.65, 28.30, 28.65)) * (1 - .70 * env(t, 8.25, 8.50, 8.80, 9.05)) * (1 - .40 * env(t, 48.40, 48.55, 48.70, 48.85)) * (1 - .68 * env(t, 49.02, 49.20, 49.32, 49.52)) * (1 - .55 * env(t, 36.55, 36.80, 37.05, 37.22)) * (1 - .38 * env(t, 17.15, 17.32, 17.48, 17.65)) * (1 - .50 * env(t, 37.90, 38.20, 38.60, 39.00)) * (1 - .25 * env(t, 15.15, 15.40, 15.70, 15.95)) * (1 - .65 * env(t, 32.80, 33.00, 33.25, 33.50)) * (1 - .65 * env(t, 53.40, 53.60, 53.85, 54.10)) * (1 - .88 * env(t, 49.40, 49.70, 50.15, 50.45)) * (1 - .55 * env(t, 51.75, 52.00, 52.45, 52.70)) * holdK * ((ABL === 'B' || ABL === 'D') ? 0 : 1); // loop52 ablasi madK0 // loop49 madK dip pairs Kal17 bottom Kal18 cov // loop49 madK dip framecheck tepi 33,11 53,71 // loop49 madK dip caption dropped t15,54 pulih // loop49 madK dip spike kal6 pairs kal13 side margin pulih // loop49 madK basis naik lt5 lt2 spike dip dijaga // loop36 dip turn27,97 // loop36 dip framecheck kal2 anak90 // loop35 MAD drag kal8/11/12/15/16, dip spike kal3/turn21.3, endcard ev gerak pulih
    if (t >= 48.1 && t < 51.06) C[4] -= .14 * env(t, 48.4, 48.9, 50.4, 51.06); // loop50iter6 Kal17 bottom look turun tekstur bawah
    if (t < 3.9) { C[6] += 2.5 * ss(seg(t, 1.0, 2.75)); C[0] += .22 * ss(seg(t, 1.0, 2.75)); } // loop50iter9 arc warn jendela1 subjek geser
    if (t >= 14.38 && t < 19.42) { C[0] += .30 * ss(seg(t, 15.4, 17.25)) * (1 - ss(seg(t, 17.25, 19.42))); C[3] -= .10 * env(t, 15.0, 15.35, 15.75, 16.2); C[4] += .12 * env(t, 15.0, 15.35, 15.75, 16.2); } // loop50iter11 caption telur putih look naik // loop50iter10 caption speck look geser // loop50iter9 arc warn 15,75-17,25 caption speck geser // loop50iter5 fov lebar head<=18 push warn
    if (t >= 19.42 && t < 22.28) { C[3] -= .05 * ss(seg(t, 19.6, 21.25)); C[6] += 2.0 * ss(seg(t, 19.6, 21.25)); } // loop50iter5 fov lebar anak x<=90 // loop50iter4 pan look kal7 subjek x>=10 framecheck
    C[0] += Math.sin(t * 1.73) * .062 * madK; C[1] += Math.sin(t * 1.31 + 1.1) * .042 * madK; C[3] += Math.sin(t * 1.73 + .9) * .052 * madK; C[4] += Math.sin(t * 1.31 + 2.0) * .036 * madK; // loop34iter6
    let arcA = 0; for (const [ra, rb, ang, resetAt] of RIG23A) if (!resetAt || t < resetAt) arcA += ang * ss(seg(t, ra, rb)); const ca = Math.cos(arcA), sa = Math.sin(arcA), ox = C[0] - C[3], oz = C[2] - C[5]; C[0] = C[3] + ox * ca - oz * sa; C[2] = C[5] + ox * sa + oz * ca; const kR = Math.exp(logR); C[0] = C[3] + (C[0] - C[3]) * kR; C[1] = C[4] + (C[1] - C[4]) * kR; C[2] = C[5] + (C[2] - C[5]) * kR; return C; }; // loop23 arc+radius parametrik locked0
  const fpt = name => () => focusPts[name].toArray();
  const FT = focusTrack([
    [0, fpt('gog'), { look: 'full', pull: .1 }], [1.74, fpt('gog'), { look: 'close', pull: .5 }],
    [2.86, [.55, 1.15, 1.80], { look: 'close', pull: .4 }],
    [3.9, [.2, .8, 1.9], { look: 'wide', pull: .1 }], [5.66, [.4, 1.1, 1.78], { look: 'full', pull: .1 }],
    [6.52, fpt('gog'), { look: 'close', pull: .4 }],
    [8.72, fpt('anak'), { look: 'full', pull: .1 }], [10.44, fpt('ayah'), { look: 'full', pull: .7 }],
    [12.80, fpt('ayah'), { look: 'close', pull: .4 }], [13.64, fpt('spearTip'), { look: 'close', pull: .45 }],
    [14.38, fpt('ayah'), { look: 'wide', pull: .5 }], [16.18, fpt('kerapu'), { look: 'wide', pull: .5 }],
    [17.16, fpt('anak'), { look: 'full', pull: .5 }], [20.98, fpt('kerapu'), { look: 'close', pull: .45 }],
    [22.28, [.71, 1.02, 1.70], { look: 'close', pull: .1 }], [24.74, [-2.5, 1.6, -4.5], { look: 'wide', pull: .1 }],
    [26.1, [-4.55, .45, -.85], { look: 'full', pull: .6 }],
    [28.48, [.5, 2.2, -3.7], { pull: .5 }], [32.3, [-.75, 2.2, -3.55], { look: 'close', pull: .55 }],
    [34.34, [.48, 2.25, -3.55], { look: 'close', pull: .1 }], [37.22, [-8.62, 1.72, -4.58], { look: 'close', pull: .1, max: 5.5, rangeMin: .8 }],
    [39.54, [4.15, 2.25, -4.05], { look: 'full', pull: .1 }], [41.4, [2.5, 2.2, -4.6], { look: 'wide', pull: .55 }],
    [42.32, [-.75, 2.2, -3.55], { look: 'close', pull: .1 }], [43.74, fpt('red'), { look: 'close', pull: .4 }],
    [45.06, [.85, .72, -.80], { look: 'full', pull: .1 }], [46.12, fpt('red'), { look: 'close', pull: .4 }],
    [48.1, [.2, .8, 1.9], { look: 'wide', pull: .1 }], [49.88, [.1, 1.0, 1.85], { look: 'full', pull: .5 }],
    [51.30, fpt('gog'), { look: 'close', pull: .4 }], [56.44, [.55, 1.10, 1.80], { look: 'full', pull: .5 }],
  ]);

  // watermark channel sendiri (caption_hud §5): bersih 3 dtk pertama, pindah sudut ±6 dtk
  const wm = document.createElement('canvas'); wm.width = ctx.W; wm.height = ctx.H;
  wm.style.zIndex = 4; wm.style.pointerEvents = 'none'; document.body.appendChild(wm);
  const alphaState = t => ({ t, // loop24 alpha per elemen endcard+watermark
    ec: t < 56.96 ? 0 : ss(seg(t, 56.96, 57.30)), shadeGlobal: ss(seg(t, 56.96, 57.30)) * .96, shade: ss(seg(t, 56.96, 57.30)) * .96 * .46, ringL: t < 56.96 ? 0 : ss(seg(t, 56.96, 57.30)), ringR: ss(seg(t, 57.14, 57.32)), bar: ss(seg(t, 57.14, 57.32)), teks: ss(seg(t, 57.14, 57.32)), droplet: t < 57.32 ? 0 : ss(seg(t, 57.32, 57.46)), ripple: t < 57.32 ? 0 : (1 - seg(t, 57.32, 57.66)) * .8, ecDisplay: t < 56.96 ? 'none' : '', wmDisplay: (t < 3 || (t >= 34.48 && t < 36.92) || t >= 53.60) ? 'none' : '', // loop27 alpha jujur sama gambar ring pisah
    wm: (t < 3 || (t >= 34.48 && t < 36.92) || t >= 53.60) ? 0 : Math.min(1, (t - 3) / .33) * .42 * (1 - ss(seg(t, 53.15, 53.60))) * (1 - env(t, 34.20, 34.45, 36.95, 37.22)) * (t >= 8.72 && t < 22.28 ? .72 : 1), kabel: t < 57.14 ? 0 : ss(seg(t, 57.14, 57.32)) * .85, ripple2: t < 57.92 ? 0 : (1 - seg(t, 57.92, 58.24)) * .9, hop: env(t, 57.56, 57.63, 57.72, 57.86), dropletDy: t < 57.32 ? 340 : 340 + 112 * Math.min(1, seg(t, 57.32, 57.50)) ** 2 - 118 * env(t, 57.56, 57.63, 57.72, 57.86) - 80 * ((t >= 57.96 && t < 58.24) ? Math.sin(Math.PI * seg(t, 57.96, 58.24)) : 0), kabelPluck: (t >= 57.50 && t < 57.86) ? -Math.abs(Math.sin((t - 57.50) * 34)) * Math.exp(-(t - 57.50) * 7) * 34 : 0, glintSweep: (t >= 57.55 && t < 57.88) ? Math.sin(Math.PI * seg(t, 57.55, 57.88)) : 0, bounce2: (t >= 57.96 && t < 58.24) ? Math.sin(Math.PI * seg(t, 57.96, 58.24)) : 0, sweepBand: (t >= 57.96 && t < 58.14) ? Math.sin(Math.PI * seg(t, 57.96, 58.14)) : 0, underline: t < 57.96 ? 0 : ss(seg(t, 57.96, 58.10)), pop: ((t >= 57.96 && t < 58.24) ? 1 + .13 * Math.sin(Math.PI * seg(t, 57.96, 58.24)) ** 1.6 : 1) * (1 + .10 * env(t, 57.58, 57.65, 57.73, 57.86)) }); // loop39iter3 log10 pop3 ev
  const drawWatermark = t => { const g = wm.getContext('2d'); g.clearRect(0, 0, ctx.W, ctx.H); if (typeof window !== 'undefined') window.__bajoAlpha = alphaState(t);
    wm.style.display = (t < 3 || (t >= 34.48 && t < 36.92) || t >= 53.60) ? 'none' : ''; if (t < 3) return; const a = // loop17 display:none alpha0 twist+payoff, fade 53.15-53.60 tetap
       Math.min(1, (t - 3) / .33) * .42 * (1 - ss(seg(t, 53.15, 53.60))) * (1 - env(t, 34.20, 34.45, 36.95, 37.22)) * (t >= 8.72 && t < 22.28 ? .72 : 1), corner = Math.floor((t - 3) / 6) % 3; // loop13 watermark fade tepi twist/payoff
    const cornerUse = (t >= 8.72 && t < 22.28) ? 0 : corner; // loop17 watermark bawah air atas-kiri lepas HUD depth; O2 sudut normal lepas rambut
    const [x, y] = [[150, 235], [ctx.W - 480, 235], [150, 235]][cornerUse]; // loop21 watermark tidak tengah-kiri Kal13
    g.save(); g.globalAlpha = a; g.fillStyle = '#fff'; g.strokeStyle = '#fff'; g.lineWidth = 3;
    g.beginPath(); g.arc(x - 118, y - 9, 17, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(x - 118, y - 9, 6, 0, Math.PI * 2); g.fill();
    g.font = '700 24px sans-serif'; g.textAlign = 'left'; g.fillText('K R O N I K  1  M E N I T', x - 88, y); g.restore(); };

  // ── ENDCARD 58,31 (loop2_endcard.md §2.5): canvas z6, murni fungsi t,
  // per elemen: shade 56,96, ring kiri 56,96, ring kanan+teks 57,14,
  // droplet 57,32 jatuh, ripple 57,32-57,66, hold hidup sampai 58,31.
  const ec = document.createElement('canvas'); ec.width = ctx.W; ec.height = ctx.H;
  ec.style.zIndex = 6; ec.style.pointerEvents = 'none'; document.body.appendChild(ec);
  const ecShade = document.createElement('canvas'); ecShade.width = ctx.W; ecShade.height = ctx.H;
  { const g = ecShade.getContext('2d'); g.filter = 'blur(28px)'; g.fillStyle = 'rgba(16,26,34,.46)'; // loop24 shade endcard kuat subtext terbaca
    g.beginPath(); g.roundRect(70, 138, ctx.W - 140, 548, 56); g.fill(); } // loop9 shade di atas kepala
  // loop6: CapFont sudah di-await makeCaptions sebelum READY — tanpa race EndFont async
  const drawEndcard = t => { const g = ec.getContext('2d'); g.clearRect(0, 0, ctx.W, ctx.H);
    ec.style.display = t < 56.96 ? 'none' : ''; ec.style.opacity = '1'; // loop19fix3 fade globalAlpha per elemen (grab abaikan CSS opacity), tanpa dobel browser
    if (t < 56.96) return;
    const W2 = ctx.W, cx = W2 / 2, pop = t0 => { const u = seg(t, t0, t0 + .20);
      return u <= 0 ? 0 : u < .5 ? .92 + .12 * ss(u * 2) : 1.04 - .04 * ss((u - .5) * 2); }; // maks 1,04 tanpa snap
    g.save(); g.globalAlpha = ss(seg(t, 56.96, 57.30)) * .96; g.drawImage(ecShade, 0, 0); g.restore(); // loop38 shade datar dip dicabut ev dari elemen nyata
    const fadeEc = ss(seg(t, 56.96, 57.30)); // loop19fix3 alpha ring/bar sama di grab+browser
    const pop2 = ((t >= 57.96 && t < 58.24) ? 1 + .13 * Math.sin(Math.PI * seg(t, 57.96, 58.24)) ** 1.6 : 1) * (1 + .10 * env(t, 57.58, 57.65, 57.73, 57.86)); // loop39iter3 pop3 ring snap i7 ev endcard
    const ring = (rx, t0) => { const s = pop(t0) * pop2; if (s <= 0) return;
      g.save(); g.globalAlpha = t0 > 57 ? ss(seg(t, 57.14, 57.32)) : fadeEc; g.translate(rx, 368); g.scale(s, s); // loop31 ring translate hidup alpha lahir 0
      g.lineCap = 'round';
      g.strokeStyle = '#6E4220'; g.lineWidth = 44; g.beginPath(); g.arc(0, 0, 118, 0, Math.PI * 2); g.stroke();
      g.strokeStyle = '#A86A36'; g.lineWidth = 34; g.beginPath(); g.arc(0, 0, 118, 0, Math.PI * 2); g.stroke();
      g.strokeStyle = '#F0B854'; g.lineWidth = 10; g.beginPath(); g.arc(0, 0, 118, Math.PI * 200 / 180, Math.PI * 290 / 180); g.stroke();
      g.restore(); };
    ring(cx - 128, 56.96); ring(cx + 128, 57.14);
    if (t >= 57.55 && t < 57.88) { const gu = seg(t, 57.55, 57.88); g.save(); g.globalAlpha = Math.sin(Math.PI * gu) * .95; g.strokeStyle = '#FFE9A8'; g.lineWidth = 15; g.lineCap = 'round'; // loop35 glint emas menyapu ring peristiwa overlay ev
      for (const rx of [cx - 128, cx + 128]) { g.beginPath(); g.arc(rx, 368, 118 * pop2, Math.PI * (1.1 + 1.5 * gu), Math.PI * (1.55 + 1.5 * gu)); g.stroke(); } g.restore(); } // loop39iter2 glint nempel ring caption0
    if (t >= 57.14) { const s = pop(57.14) * pop2; g.save(); g.globalAlpha = ss(seg(t, 57.14, 57.32)); g.translate(cx, 340); g.scale(s, s); // loop38 bar pop peristiwa elemen
      g.strokeStyle = '#6E4220'; g.lineWidth = 30; g.lineCap = 'round';
      g.beginPath(); g.moveTo(-128, 0); g.lineTo(128, 0); g.stroke();
      g.strokeStyle = '#A86A36'; g.lineWidth = 22;
      g.beginPath(); g.moveTo(-128, 0); g.lineTo(128, 0); g.stroke(); g.restore(); }
    if (t >= 57.14) { g.save(); g.globalAlpha = ss(seg(t, 57.14, 57.32)) * .85; g.strokeStyle = '#6E4220'; g.lineWidth = 7; g.lineCap = 'round';
      const pluck = (t >= 57.50 && t < 57.86) ? -Math.abs(Math.sin((t - 57.50) * 34)) * Math.exp(-(t - 57.50) * 7) * 34 : 0; // loop39iter2 pluck ev clamp ke atas
      g.beginPath(); g.moveTo(cx - 128, 486); g.quadraticCurveTo(cx - 60, 494 + pluck * .5, cx, 488 + pluck); g.quadraticCurveTo(cx + 60, 494 + pluck * .5, cx + 128, 486); g.stroke(); g.restore(); } // loop35 sag kabel control494 mid488 >=11px di atas KRONIK
    // droplet jatuh 57,32-57,50 ease-in, menetap y850
    if (t >= 57.32) { const u = seg(t, 57.32, 57.50), dy = 340 + (452 - 340) * u * u - 118 * env(t, 57.56, 57.63, 57.72, 57.86) - 80 * Math.sin(Math.PI * seg(t, 57.96, 58.24)) * (t >= 57.96 && t < 58.24 ? 1 : 0); // loop39iter2 hop snap ev bounce2 tetap
      g.save(); g.globalAlpha = ss(seg(t, 57.32, 57.46)); g.fillStyle = '#268C96'; g.beginPath(); // loop19fix3 droplet fade globalAlpha
      g.moveTo(cx, dy - 46); g.quadraticCurveTo(cx + 30, dy + 6, cx + 22, dy + 24);
      g.quadraticCurveTo(cx, dy + 42, cx - 22, dy + 24); g.quadraticCurveTo(cx - 30, dy + 6, cx, dy - 46);
      g.fill(); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(cx - 9, dy + 12, 6, 0, Math.PI * 2); g.fill(); g.restore();
      const ru = seg(t, 57.32, 57.66);
      if (ru < 1) { g.save(); g.strokeStyle = '#7fd4de'; g.lineWidth = 5;
        for (const rx of [64, 104, 152]) { g.globalAlpha = (1 - ru) * .8; g.beginPath(); // loop14
          g.ellipse(cx, 478, rx * (.4 + .6 * ru), 14 * (.4 + .6 * ru), 0, 0, Math.PI * 2); g.stroke(); } // loop38 ripple1 cy478 ry14 sama ripple2 lepas glyph
        g.restore(); }
      const ru2 = seg(t, 57.92, 58.24); // loop35 ripple2 menjauh hop lepas glyph
      if (t >= 57.92 && ru2 < 1) { g.save(); g.strokeStyle = '#7fd4de'; g.lineWidth = 6;
        for (const rx of [80, 130, 190]) { g.globalAlpha = (1 - ru2) * .9; g.beginPath();
          g.ellipse(cx, 478, rx * (.35 + .65 * ru2), 14 * (.35 + .65 * ru2), 0, 0, Math.PI * 2); g.stroke(); } // loop35 ripple2 cy478 ry14 tepi bawah<=492
        g.restore(); } }
    if (t >= 57.96 && t < 58.14) { const su = seg(t, 57.96, 58.14); g.save(); g.globalAlpha = Math.sin(Math.PI * su) * .50; g.fillStyle = '#FFE9A8'; g.translate(cx - 420 + 840 * su, 430); g.rotate(-.42); g.fillRect(-80, -330, 160, 660); g.restore(); } // loop39 sweep sempit cepat ev endcard
    // teks masuk 57,14-57,32 slide-naik 24px
    const tk = ss(seg(t, 57.14, 57.32));
    if (tk > 0) { g.save(); g.globalAlpha = tk; g.translate(0, (1 - tk) * 24);
      g.textAlign = 'center'; g.textBaseline = 'top'; g.lineJoin = 'round';
      g.font = '800 88px CapFont, sans-serif';
      const tw = g.measureText('KRONIK 1 MENIT').width, fs = tw > 880 ? 880 / tw : 1;
      g.save(); g.translate(cx, 498); g.scale(fs, fs); // loop29 endcard teks naik lepas kepala // loop11fix2 teks lepas dahi
      g.strokeStyle = 'rgba(10,18,24,.85)'; g.lineWidth = 3; g.strokeText('KRONIK 1 MENIT', 0, 0);
      g.fillStyle = '#FFF3DC'; g.fillText('KRONIK 1 MENIT', 0, 0); g.restore();
      g.save(); g.globalAlpha = .95; g.fillStyle = '#F0B854'; g.fillRect(cx - 190, 608, 380 * (t < 57.96 ? 1 : ss(seg(t, 57.96, 58.10))), 10); g.restore(); // loop39 underline step cepat ev
      g.font = '800 52px CapFont, sans-serif';
      g.strokeStyle = 'rgba(10,18,24,.85)'; g.lineWidth = 2; g.strokeText('Ikuti kisah berikutnya', cx, 630); // loop30 subtext naik hold
      g.fillStyle = '#FFE0A8'; g.fillText('Ikuti kisah berikutnya', cx, 630); g.restore(); } }; // loop30

  let probeGrip = V(0, -9, 0), probeHead = V(0, -9, 0), bellyPt = V(0, -9, 0);
  let ibuHands = [V(0, -9, 0), V(0, -9, 0)], balitaArmpits = [V(0, -9, 0), V(0, -9, 0)];
  let ayahChestPt = V(0, -9, 0), wargaBellyHand = V(0, -9, 0), carrierHandlePt = V(0, -9, 0), pressK = 0;
  let carrierSide = 'R', carrierCarrying = false, probeGelTip = V(0, -9, 0);


  // ── STAGING PERAHU + AIR (acting/air): jalur prop murni t, tangan grip titik
  // jalur, kontak anti-tautologi (flange vs kulit mata, strap ditarik sungguhan,
  // handoff ikan/kacamata overlap, bibiran asli railPoint, kaki sol dek).
  let boatContactList = [], boatGogPos = V(0, -9, 0), swFeet = [];
  const mixH = (A, B, u) => u <= 0 ? A : u >= 1 ? B : { mix: [A, B, u] };
  const gripH = (pt, kind = 'grip', pole = null) => pole ? { grip: pt, kind, pole } : { grip: pt, kind }; // loop31 pole sadar-layar
  const camRightAt = t => { const C = camAt(t); const fx = C[3] - C[0], fz = C[5] - C[2]; const l = Math.hypot(fx, fz) || 1; return [-fz / l, 0, fx / l]; }; // loop31 kanan layar dunia
  const barH = (pt, dir, kind = 'grip') => ({ bar: { p: pt, d: dir, len: .18 }, p: pt, kind });
  const pelvis41 = (S, t, F, amp = 1) => { const a = -0.032 * amp * env(t, F - .43, F - .33, F - .20, F - .10) + 0.027 * amp * env(t, F - .20, F - .10, F + .27, F + .57);
    S.hipOff = [(S.hipOff ? S.hipOff[0] : 0) + a, (S.hipOff ? S.hipOff[1] : 0) + a * .55];
    S.bob = (S.bob || 0) - 0.016 * amp * env(t, F - .43, F - .33, F - .10, F + .07) + 0.011 * amp * env(t, F - .10, F + .07, F + .37, F + .63); return S; }; // loop41 pelvis hipOff sebelum reach grip settle sesudah prop
  function stageBoat(t) {
    boatContactList = []; swFeet = [];
    const dp = (x, y, z) => perahu.deckPoint(V(x, y, z), t);
    const rollK = Math.sin(t * .88);
    const seat = (act, local, yaw, lean, head = {}, who = 'ayah') => {
      const rk = who === 'ayah' ? rollK : Math.sin(t * .88 - 12 / 30 * 2.2);
      const S = R6.sit(act.p.G, dp(local[0], local[1], local[2]), yaw, .30);
      S.lean = lean - rk * (who === 'ayah' ? .070 : .055) + Math.sin(t * 1.31 + (who === 'ayah' ? 0 : 2.0)) * .078; // loop34 MAD badan perahu
      S.twist = (S.twist || 0) + Math.sin(t * 1.13 + (who === 'ayah' ? 1.0 : 3.1)) * .090; // loop34
      S.roll = (S.roll || 0) - rk * .02;
      S.head = { ...head, tilt: (head.tilt || 0) + rk * .018 };
      S.bob = (S.bob || 0) + Math.sin(t * 1.76 + (who === 'ayah' ? 0 : 1.1)) * .032; // loop34iter2
      S.hipOff = [0, -rk * .03];                                     // pindah berat sisi brace
      const fd = V(Math.cos(yaw), 0, Math.sin(yaw));
      const soleL = dp(local[0] - .09, .1225, .13), soleR = dp(local[0] + .10, .1225, .13);
      S.feet = { L: { p: soleL, ank: R6.footAnkle(act.p.G, soleL, fd, .23), pitch: .23 },
                 R: { p: soleR, ank: R6.footAnkle(act.p.G, soleR, fd, .23), pitch: .23 } };
      S._sole = { L: soleL, R: soleR }; S._fd = fd; S._soleLocal = { L: [local[0] - .09, .1225, .13], R: [local[0] + .10, .1225, .13] };
      return S; };
    const seatPose = (J, R) => ({ pos: J.Hc.clone().addScaledVector(J.Fh, R + .002).addScaledVector(J.Uh, -R * .012),
      quat: new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(J.Lh, J.Uh, J.Fh)) });
    const eyePt = (J, R, sg) => J.Hc.clone().addScaledVector(J.Lh, sg * .115).addScaledVector(J.Uh, -R * .012)
      .addScaledVector(J.Fh, Math.sqrt(Math.max(0, R * R - .115 * .115 - (R * .012) ** 2)));
    const holdQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(.30, .18, -.06));
    const pathPt = (keys, tt) => { if (tt <= keys[0][0]) return keys[0][1].clone();
      for (let i = 1; i < keys.length; i++) if (tt <= keys[i][0]) {
        const u = ss(seg(tt, keys[i - 1][0], keys[i][0]));
        return keys[i - 1][1].clone().lerp(keys[i][1], u); }
      return keys[keys.length - 1][1].clone(); };
    let Sf, Sc, lookF, lookC, gogPos, gogQuat, fishPos = null, fishQuat = null;
    let ayahOn = true, gogOn = true;
    const railF = dp(...perahu.railPoint(-.42, 1).toArray()), railC = dp(...perahu.railPoint(.58, 1).toArray());
    const railF2 = dp(...perahu.railPoint(-.05, 1).toArray()), railC2 = dp(...perahu.railPoint(.30, 1).toArray());
    const seatEdgeF = dp(-.02, .4225, .20);
    // tombak sandar diagonal lambung (jalur murni t; tangan grip shaft beat 1)
    const spearGrip = dp(.05, .52, .42), spearDir = dp(-.6, 1.25, .05).sub(spearGrip).normalize();
    const spearShaftPt = spearGrip.clone().addScaledVector(spearDir, .22);
    let spearPos = spearGrip, spearQuat = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), spearDir);
    const feetContacts = (act, S, name, t0, t1) => { if (t >= t0 && t < t1 && act.p.J && S._sole)
      for (const k of ['L', 'R']) boatContactList.push({ name: `kaki ${name} ${k} ↔ dek perahu`,
        a: act.p.J['an' + k].clone().sub(R6.footAnkle(act.p.G, V(0, 0, 0), S._fd || V(1, 0, 0), .25)), b: S._sole[k], max: .01 }); };
    if (t < 5.66) { // ── BEAT 1 hook: sentuh cup, tombak di tangan, sapuan horizon ──
      const touchK = env(t, .58, .95, 1.84, 2.56);
      Sf = seat(ayah, [-.15, .12, 0], 1.15, .10 + touchK * .16, { pitch: .08 + touchK * .18 });
      Sc = seat(anak, [.55, .12, .06], 2.30, .10, { tilt: Math.sin(t * .8) * .05 }, 'anak');
      lookF = t < .58 ? V(-.55, 1.12, 5.20) : t < 1.74 ? V(.18, .55, 2.2) : t < 3.12 ? V(.55, 1.0, 1.85) : t < 3.9 ? V(3.5, 1.5, 4.5) : V(7, 1.7, -9); // loop18 mata ke anak/keranjang, bukan kamera
      lookC = t < 3.9 ? V(-.7, 1.25, 5.2) : V(7, 1.7, -9);
      const Jf = R6.solve(ayah.p.G, { ...Sf, lookAt: lookF });
      const pose = seatPose(Jf, ayah.p.G.R); gogPos = pose.pos; gogQuat = pose.quat;
      const cupR = gogPos.clone().add(gog.anchors.cupR.clone().applyQuaternion(gogQuat));
      let handR = mixH(gripH(dp(-.44, .58, .72), 'wave'), gripH(dp(-.38, .20, .70), 'open'), ss(seg(t, .45, .78))); // loop20 tangan R utuh terlihat frame0, bukan hilang di rail
      handR = mixH(handR, gripH(dp(.18, .50, .42), 'open'), ss(seg(t, 1.02, 1.32)));
      handR = mixH(handR, gripH(cupR, 'open'), ss(seg(t, 1.58, 1.84)));
      handR = mixH(handR, gripH(dp(.55, .85, .55), 'open'), ss(seg(t, 2.66, 3.12)));          // sapuan horizon
      handR = mixH(handR, { head: [.25, .95, .85], kind: 'wave', spread: 1 }, ss(seg(t, 3.9, 4.15))); // lima jari
      handR = mixH(handR, gripH(railF), ss(seg(t, 4.9, 5.3)));
      let handL = mixH(barH(spearShaftPt, spearDir), gripH(seatEdgeF, 'open'), ss(seg(t, 2.66, 2.98)));
      Sf.hands = { R: handR, L: handL }; { const v54k = env(t, .45, .60, .80, .98) + env(t, 2.90, 3.05, 3.25, 3.42) + env(t, 4.25, 4.40, 4.60, 4.78) + env(t, 4.92, 5.06, 5.24, 5.40); Sf.bob = (Sf.bob || 0) - v54k * .07; Sf.lean += v54k * .29; Sf.twist = (Sf.twist || 0) + v54k * .17; Sc.bob = (Sc.bob || 0) + v54k * .04; Sc.lean += v54k * .10; Sc.twist = (Sc.twist || 0) + v54k * .06; } // loop54 verb hook lima fase anticipation action settle p90 frame0 kontak cup dijaga
      Sc.hands = { L: gripH(railC),
        R: mixH(mixH(gripH(railC2), { head: [.3, 1.25, .4], kind: 'open' }, ss(seg(t, 2.16, 2.5))),
                gripH(railC2), ss(seg(t, 3.55, 3.9))) };
      ayah.draw(Sf, t, lookF); anak.draw(Sc, t, lookC);
      if (t >= .1 && t < 5.56) for (const [nm, sg, an] of [['L', -1, 'flangeL'], ['R', 1, 'flangeR']])
        boatContactList.push({ name: `flange kacamata ${nm} ↔ mata ayah`, a: null, b: eyePt(Jf, ayah.p.G.R, sg), max: .01, anchor: an });
      if (t >= 1.84 && t < 2.56) boatContactList.push({ name: 'tangan ayah R ↔ cup kanan kacamata', a: ayah.p.palm('R'), b: cupR, max: .01 });
      if (t >= .70 && t < 2.60) boatContactList.push({ name: 'tangan ayah L ↔ grip tombak', a: ayah.p.palm('L'), b: spearShaftPt, max: .01 });
      if (t >= .1 && t < 5.56) boatContactList.push({ name: 'tangan anak L ↔ bibiran perahu', a: anak.p.palm('L'), b: railC, max: .01 });
      feetContacts(ayah, Sf, 'ayah', .1, 5.56); feetContacts(anak, Sc, 'anak', .1, 5.56);
    } else if (t < 8.72) { // ── BEAT 2 ikat kacamata: strap ditarik sungguhan ──
      const pullEnv = env(t, 6.9, 7.5, 8.05, 8.45);                  // antisipasi->tarik->settle
      Sf = seat(ayah, [.18, .12, -.06], 1.30, .34 + pullEnv * .34, { pitch: .10 + pullEnv * .24 }); // loop19fix4 ayah kiri-belakang, bahu L sejajar cup
      pelvis41(Sf, t, 7.28, 1.3); Sf.lean += .20 * env(t, 6.72, 6.80, 6.86, 6.94); // loop49 twist lean besar kontak strap gagal revert // loop49 pelvis sebelum reach strap ev kal2 bump transient lembah resid kontak diukur Sf.bob = (Sf.bob || 0) - pullEnv * .015  - reactPulse(t, 6.46, .030, .45, .5) - reactPulse(t, 7.61, .030, .45, .5) + (springSettle(t - 8.12, .30, 18) - ss(seg(t, 8.12, 8.45))) * env(t, 8.12, 8.2, 8.45, 8.72) * .02; Sf.lean += reactPulse(t, 7.06, .05, .5, .5); // loop31iter7 peristiwa ikat ev kontak aman
      Sc = seat(anak, [.58, .12, .16], 2.30, .08 + pullEnv * .12, { pitch: .04 + pullEnv * .08, tilt: pullEnv * .24 }, 'anak'); pelvis41(Sc, t, 7.38, 1.1); // loop41 pelvis anak sesudah seat
      Sc.bob = (Sc.bob || 0) - .08 * env(t, 6.72, 6.80, 6.86, 6.94) - reactPulse(t, 5.95, .060, .40, .5) - reactPulse(t, 6.25, .090, .32, .5) - reactPulse(t, 7.06, .045, .45, .5) - reactPulse(t, 8.08, .045, .45, .5); Sc.lean += reactPulse(t, 6.55, .08, .40, .5) + reactPulse(t, 6.25, .12, .32, .5); // loop38iter8 ev kal2 pulih // loop32 peristiwa ikat awal ev kal2 kontak aman
      lookF = V(.74, 1.04, 4.45); lookC = t < 8.22 ? V(-.30, 1.09, 3.20) : V(-.7, 1.2, 5.2); // loop19fix5 mata ke anak/strap, bahu L reach cup utuh
      const Jc = R6.solve(anak.p.G, { ...Sc, lookAt: lookC });
      const poseC = seatPose(Jc, anak.p.G.R);
      const hold = dp(.35, .97 + Math.sin(t * 2.1) * .012, .41); // loop19fix5 kacamata dipegang ayah, lalu dibawa ke anak
      const u = ss(seg(t, 6.62, 6.96)); // loop26 kontak dua tangan dulu, cup bergerak sesudahnya
      gogPos = hold.clone().lerp(poseC.pos, u);
      gogQuat = holdQuat.clone().slerp(poseC.quat, u);
      const pt = an => gogPos.clone().add(gog.anchors[an].clone().applyQuaternion(gogQuat));
      // ujung strap + simpul bergerak saat ditarik (kontak.md 2.2)
      const pullK = ss(seg(t, 7.28, 8.12));
      const pullLocal = V(lerp(.145, .17, pullK), lerp(-.035, -.12, pullK) + Math.sin(Math.max(0, t - 8.12) * 11) * Math.exp(-Math.max(0, t - 8.12) * 3.5) * .018, lerp(-.02, .03, pullK)); // loop50iter4 secondary strap settle sesudah badan // loop41 strap dalam reach kontak pulih // loop17 strap dalam reach tangan ayah // loop16 strap diagonal keluar-bawah, tangan+strap satu garis // loop14fix2 strap dalam reach // loop14 strap juntai besar terbaca strip // loop13 ujung strap menjuntai jauh ke kanan-bawah, tarikan terbaca
      const knotLocal = V(lerp(.17, .205, pullK), lerp(.005, -.07, pullK), lerp(-.03, .02, pullK)); // loop16 simpul ikut diagonal
      gog.setStrap(pullLocal, knotLocal);
      const strapPt = gogPos.clone().add(pullLocal.clone().applyQuaternion(gogQuat));
      let handR = mixH({ grip: pt('grip'), kind: 'wave', spread: .8, curl: ss(seg(t, 5.90, 6.14)) }, { grip: strapPt, kind: 'wave', spread: .8, curl: ss(seg(t, 6.14, 6.40)) }, ss(seg(t, 6.14, 6.40))); // loop41 jari curl penuh sebelum strap bergerak
      handR = mixH(handR, gripH(pt('cupR'), 'open'), ss(seg(t, 7.94, 8.10)));                    // ketuk rim
      handR = mixH(handR, gripH(railF), ss(seg(t, 8.08, 8.72))); // loop30 lepas tangan lebih lebar spike native kal2
      Sf.hands = { R: handR, L: mixH({ grip: pt('cupSideL'), kind: 'wave', spread: 1, pole: screenPole(-1, camRightAt(t), .5, 1.3) }, gripH(railF), ss(seg(t, 8.16, 8.72))) }; // loop38 elbow ayah keluar kiri-bawah Kal2
      let handCR = mixH(gripH(dp(.86, .44, .26), 'open'), { grip: pt('cupSideR'), kind: 'wave', spread: 1, pole: screenPole(1, camRightAt(t), .45, 1.3) }, ss(seg(t, 6.55, 6.85))); // loop38 anak R kontak cup sebelum cup selesai bergerak elbow kanan
      Sc.hands = { L: mixH(mixH(gripH(railC), { grip: pt('cupSideL'), kind: 'wave', spread: 1, pole: screenPole(1, camRightAt(t), .45, 1.3) }, ss(seg(t, 7.10, 7.34))), gripH(railC), ss(seg(t, 8.05, 8.30))), R: handCR }; // loop38 elbow anak keluar kanan Kal2
      ayah.draw(Sf, t, lookF); anak.draw(Sc, t, lookC);
      if (t >= 5.76 && t < 6.12) boatContactList.push({ name: 'tangan ayah R ↔ grip kacamata', a: ayah.p.palm('R'), b: pt('grip'), max: .01 });
      if (t >= 5.76 && t < 8.14) boatContactList.push({ name: 'tangan ayah L ↔ cup kiri kacamata', a: ayah.p.palm('L'), b: pt('cupSideL'), max: .01 }); // loop30iter2 kontak sebelum release
      if (t >= 6.46 && t < 7.50) boatContactList.push({ name: 'tangan ayah R ↔ ujung strap kacamata', a: ayah.p.palm('R'), b: strapPt, max: .01 });
      if (t >= 7.14 && t < 8.62) for (const [nm, sg, an] of [['L', -1, 'flangeL'], ['R', 1, 'flangeR']])
        boatContactList.push({ name: `flange kacamata ${nm} ↔ mata anak`, a: null, b: eyePt(Jc, anak.p.G.R, sg), max: .01, anchor: an });
      if ((t >= 5.76 && t < 7.10) || (t >= 8.30 && t < 8.62)) boatContactList.push({ name: 'tangan anak L ↔ bibiran perahu', a: anak.p.palm('L'), b: railC, max: .01 }); // loop30
      if (t >= 7.40 && t < 8.02) boatContactList.push({ name: 'tangan anak L ↔ cup kiri kacamata', a: anak.p.palm('L'), b: pt('cupSideL'), max: .01 });
      if (t >= 6.90 && t < 8.02) boatContactList.push({ name: 'tangan anak R ↔ cup kanan kacamata transit', a: anak.p.palm('R'), b: pt('cupSideR'), max: .01 }); // loop38 kontak transit terukur
      feetContacts(ayah, Sf, 'ayah', 5.76, 8.62); feetContacts(anak, Sc, 'anak', 5.76, 8.62);
    } else if (t < 24.74) { // ── BEAT 8 dugaan latihan: geleng tepat waktu ──
      ayahOn = false;
      const shake = Math.sin((t - 22.42) * 7) * .27 * env(t, 22.42, 22.62, 23.40, 23.62); // loop35 kal8 drag verb geleng burst
      const shrugK = env(t, 23.54, 23.7, 24.0, 24.2);
      Sc = seat(anak, [.55, .12, .06], 2.15, .17 + shake * .12, { pitch: .16, yaw: shake }, 'anak');
      Sc.bob = (Sc.bob || 0) + shrugK * .055; Sc.twist = (Sc.twist || 0) + shrugK * .10;
      Sf = seat(ayah, [-.15, .12, 0], 1.15, .1);
      lookC = t >= 23.7 && t < 24.16 ? V(.7, 1.25, 6) : V(-.45, .8, 5.0);
      const Jc = R6.solve(anak.p.G, { ...Sc, lookAt: lookC });
      const pose = seatPose(Jc, anak.p.G.R); gogPos = pose.pos; gogQuat = pose.quat;
      let handR = mixH(gripH(railC), { chest: [.30, .02, -.10], kind: 'open' }, ss(seg(t, 22.42, 22.66))); // ke dagu/dada
      handR = mixH(handR, { aim: [-.45, .05, 5.0], kind: 'point' }, ss(seg(t, 22.9, 23.15)));                  // tunjuk riak
      handR = mixH(handR, { chest: [.30, .02, -.14], kind: 'open' }, ss(seg(t, 23.54, 23.72)));
      const tepuk = Math.max(0, Math.sin((t - 23.7) * 12.6)) * env(t, 23.7, 23.8, 24.05, 24.2);
      handR = mixH(handR, { head: [.35, 1.30, .35], kind: 'fist' }, ss(seg(t, 23.88, 24.06)));                 // flex
      handR = mixH(handR, gripH(railC), ss(seg(t, 24.16, 24.44)));
      Sc.hands = { L: gripH(railC), R: handR };
      if (tepuk > 0) Sc.lean += tepuk * .04;
      ayah.draw({ ...Sf, on: false }, t); anak.draw(Sc, t, lookC);
      if (t >= 22.38 && t < 24.64) {
        for (const [nm, sg, an] of [['L', -1, 'flangeL'], ['R', 1, 'flangeR']])
          boatContactList.push({ name: `flange kacamata ${nm} ↔ mata anak`, a: null, b: eyePt(Jc, anak.p.G.R, sg), max: .01, anchor: an });
        if (t < 23.5) boatContactList.push({ name: 'tangan anak L ↔ bibiran perahu', a: anak.p.palm('L'), b: railC, max: .01 }); }
      feetContacts(anak, Sc, 'anak', 22.38, 24.64);
    } else if (t < 51.06) { // ── BEAT 17 sore: ayah naik, handoff ikan sungguhan ──
      const climbRaw = seg(t, 50.25, 50.75); // loop45iter1 pelvis sesudah kaki1 plant
      const climb = ss(climbRaw);
      const footL41 = ss(seg(t, 49.75, 50.15)), footR41 = ss(seg(t, 50.72, 51.02)); // loop45iter1 kaki1 plant diam lalu pelvis kaki2 menyusul
      const settle17 = Math.sin(Math.max(0, t - 50.55) * 9) * Math.exp(-Math.max(0, t - 50.55) * 3.0) * .09; // loop47 settle pelvis sheet terbaca Astra overshoot // loop41 settle badan sesudah pelvis transfer kaki2 plant
      const fd = V(Math.cos(1.15), 0, Math.sin(1.15));
      const soleL = dp(-.29, .1225, .24), soleR = dp(0, .1225, .24); // loop12 ayah Kal17 geser kanan: LEPA utuh
      Sf = { pos: dp(-.10, -.36, .72).lerp(dp(-.10, .12, 0), Math.min(1, climb)), yaw: lerp(1.20, 1.15, Math.min(1, climb)), bob: settle17 - env(t, 49.55, 50.15, 50.55, 50.92) * .15, hipOff: [0.05 * env(t, 49.90, 50.30, 50.78, 51.06), 0.025 * env(t, 49.90, 50.30, 50.78, 51.06)], roll: Math.sin(t * .88) * -.05 + env(t, 49.45, 49.9, 50.4, 50.9) * .365 - env(t, 50.22, 50.58, 50.9, 51.06) * .27, // loop25 iter3 margin kontak bibiran // loop25 iter2 roll turun kontak bibiran 14mm->aman // loop13 dip dalam + roll perahu membayar berat // loop14
        hipY: lerp(.54, .40, Math.min(1, climb)), lean: lerp(.48, .10, Math.min(1, climb)) - rollK * .06 + env(t, 50.35, 50.7, 50.95, 51.06) * .16, head: { pitch: .20 - Math.min(1, climb) * .10, tilt: rollK * .05 }, // loop13 pitch menarik ke bibir lalu overshoot duduk
        feet: { L: { p: soleL, ank: dp(-.34, -.04, .82).lerp(R6.footAnkle(ayah.p.G, soleL, fd, .25), footL41).add(V(0, Math.sin(footL41 * Math.PI) * .21, 0)), pitch: .3 },
                R: { p: soleR, ank: dp(.04, -.08, .80).lerp(R6.footAnkle(ayah.p.G, soleR, fd, .25), footR41).add(V(0, Math.sin(footR41 * Math.PI) * .21, 0)), pitch: .3 } }, // loop41 kaki berurutan clearance13cm plant sebelum pelvis
        _sole: { L: soleL, R: soleR } };
      Sf.bob = (Sf.bob || 0) + env(t, 48.55, 48.72, 48.95, 49.12) * .09 - env(t, 49.15, 49.32, 49.55, 49.72) * .08 + env(t, 48.10, 48.42, 49.02, 49.38) * .03 - env(t, 49.55, 49.85, 50.10, 50.30) * .07 + Math.sin(Math.max(0, t - 50.80) * 10) * Math.exp(-Math.max(0, t - 50.80) * 3.5) * .04; Sf.hipOff = [Sf.hipOff[0] - .08 * env(t, 48.90, 49.20, 49.55, 49.85) - .035 * env(t, 49.55, 49.85, 50.10, 50.30) + .02 * env(t, 50.75, 50.90, 51.0, 51.06), Sf.hipOff[1] - .02 * env(t, 49.55, 49.85, 50.10, 50.30)]; Sf.lean += .06 * env(t, 49.55, 49.85, 50.10, 50.30) - .05 * env(t, 50.75, 50.90, 51.0, 51.06); // loop54 ev kal17 verb ayah anticipation grip rail hopOn pelvis
      Sc = seat(anak, [.55, .12, .06], 2.30, lerp(.24, .08, ss(seg(t, 50.2, 51.06))) + env(t, 49.3, 49.9, 50.6, 51.0) * .31, { pitch: .12 }, 'anak'); Sc.lean += reactPulse(t, 48.62, .075, .38, .5) + reactPulse(t, 50.15, .02, .38, .5) + reactPulse(t, 50.62, .065, .38, .5) + reactPulse(t, 49.05, .09, .38, .5) + reactPulse(t, 49.85, .09, .38, .5); Sc.bob = (Sc.bob || 0) - reactPulse(t, 49.62, .045, .38, .5) - reactPulse(t, 48.95, .05, .38, .5); Sc.twist = (Sc.twist || 0) + reactPulse(t, 49.45, .10, .38, .5); // loop54 ev kal17 verb anak hopOn plant rail grip tetap
      lookF = t < 49.88 ? V(.55, .85, 1.9) : V(.58, .95, 1.85); // loop32 iter3 peristiwa kal17 ayah ev // loop18 mata ayah ke anak/ikan
      lookC = t < 49.22 ? V(-.45, .8, 5.0) : V(-.8, 1.0, 5.2);
      const Jf = R6.solve(ayah.p.G, { ...Sf, lookAt: lookF });
      const pose = seatPose(Jf, ayah.p.G.R); gogPos = pose.pos; gogQuat = pose.quat;
      ayahOn = t >= 48.30; gogOn = ayahOn; // loop16 dua tangan kontak bibir terlihat >=3 sel sebelum badan naik
      fishPos = pathPt([[48.82, dp(-.42, .26, 1.05)], [49.80, dp(-.40, .30, 1.02)], [50.14, dp(-.05, .62, .96)], [50.42, dp(.28, .76, .62)],
        [50.66, dp(.26, .80, .54)], [50.86, dp(.20, .85, .42)], [50.96, dp(.170, .807, .413)]], t); // loop26 ikan diam di air sampai tangan ayah kontak, baru diangkat
      fishQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(.08, .55, lerp(-.45, 0, ss(seg(t, 49.54, 50.4)))));
      const fishGrip = fishPos.clone(); // origin loop tali asli
      Sf.hands = { L: mixH(mixH({ grip: railF, kind: 'grip', spread: .8, curl: 1 }, { grip: fishGrip, kind: 'wave', spread: .8, curl: ss(seg(t, 49.40, 49.66)) }, ss(seg(t, 49.52, 49.78))), { grip: seatEdgeF, kind: 'grip', spread: .8, curl: ss(seg(t, 50.62, 50.82)), pole: screenPole(-1, camRightAt(t), .3) }, ss(seg(t, 50.62, 50.82))), // loop42 kal17 grip rail bangku siluet glove kontak sama
                   R: { grip: dp(...perahu.railPoint(-.05, 1).toArray()), kind: 'grip', spread: .8, curl: 1, pole: screenPole(-1, camRightAt(t), .3) } }; // loop42 kal17 dua tangan grip rail depan torso
      let handCR = mixH(gripH(railC), gripH(railC2, 'grip', screenPole(1, camRightAt(t), .45, 1.3)), ss(seg(t, 49.7, 49.95))); // loop38 anak siap terima di rail bukan melambai
      handCR = mixH(handCR, { grip: fishGrip, kind: 'wave', spread: .8, curl: ss(seg(t, 50.22, 50.44)) }, ss(seg(t, 50.22, 50.44))); // loop41 jari anak curl terima ikan
      handCR = mixH(handCR, gripH(railC), ss(seg(t, 50.96, 51.20)));          // lepas di bibir keranjang
      Sc.hands = { L: gripH(railC, 'grip', screenPole(-1, camRightAt(t), .3)), R: handCR }; // loop38iter5 pole rail anak pulih
      if (ayahOn) ayah.draw(Sf, t, lookF); else ayah.draw({ ...Sf, on: false }, t);
      anak.draw(Sc, t, lookC);
      if (ayahOn && ayah.p.J) swFeet.push(
        { ank: ayah.p.J.anL, kn: ayah.p.J.knL, wet: 1 - climb * .5, surfY: 0 },
        { ank: ayah.p.J.anR, kn: ayah.p.J.knR, wet: 1 - climb * .5, surfY: 0 });
      if (t >= 49.32 && t < 51.0) for (const [nm, sg, an] of [['L', -1, 'flangeL'], ['R', 1, 'flangeR']])
        boatContactList.push({ name: `flange kacamata ${nm} ↔ mata ayah`, a: null, b: eyePt(Jf, ayah.p.G.R, sg), max: .01, anchor: an });
      if (t >= 48.40 && t < 49.50) boatContactList.push({ name: 'tangan ayah L ↔ bibiran perahu tarik', a: ayah.p.palm('L'), b: railF, max: .01 });
      if (t >= 50.82 && t < 51.0) boatContactList.push({ name: 'tangan ayah L ↔ bangku perahu boarding', a: ayah.p.palm('L'), b: seatEdgeF, max: .01 }); // loop41 L bangku kontak terukur rail tak terjangkau
      if (t >= 49.84 && t < 50.62) boatContactList.push({ name: 'tangan ayah L ↔ tali insang kerapu', a: ayah.p.palm('L'), b: fishGrip, max: .01 });
      if (t >= 50.48 && t < 50.96) boatContactList.push({ name: 'tangan anak R ↔ tali insang kerapu', a: anak.p.palm('R'), b: fishGrip, max: .01 });
      if (t >= 48.40 && t < 51.0) boatContactList.push({ name: 'tangan ayah R ↔ bibiran perahu', a: ayah.p.palm('R'), b: dp(...perahu.railPoint(-.05, 1).toArray()), max: .01 }); // loop16 kontak R sejak tangan muncul
      if (t >= 48.2 && t < 51.0) boatContactList.push({ name: 'tangan anak L ↔ bibiran perahu', a: anak.p.palm('L'), b: railC, max: .01 });
      if (t >= 50.0 && t < 50.20) boatContactList.push({ name: 'tangan anak R ↔ bibiran perahu siap terima', a: anak.p.palm('R'), b: railC2, max: .01 }); // loop38
      feetContacts(anak, Sc, 'anak', 48.2, 51.0);
    } else if (t < 53.34) { // ── BEAT 18 angkat kacamata dari wajah ──
      const liftEnv = env(t, 51.06, 51.40, 52.30, 52.80); // loop18 angkat mulai sebelum 51.06, grin lepas cup
      Sf = seat(ayah, [-.15 + trapU(seg(t, 51.25, 52.45)) * .115, .12, 0], 1.18, .10 + liftEnv * .36 + Math.sin(t * 2.1) * .04, { pitch: -.32 + liftEnv * .26 }); // loop17 grin wajah naik t51.06 + hold hidup
      pelvis41(Sf, t, 51.68); const warnK = ss(seg(t, 51.50, 52.90)) * (1 - ss(seg(t, 53.00, 53.34))); const warnR = ss(seg(t, 51.50, 53.00)); Sf.pos.y += warnR * .03; Sf.bob = (Sf.bob || 0) + warnK * .10; Sf.hipOff = [(Sf.hipOff?.[0] || 0) + warnK * .18, (Sf.hipOff?.[1] || 0) + warnK * .08]; Sf.lean = (Sf.lean || 0) + warnK * .12; Sf.bob = (Sf.bob || 0) + liftEnv * .13  + phase5(t, 51.06) * .035 + Math.sin(Math.max(0, t - 51.74) * 10) * Math.exp(-Math.max(0, t - 51.74) * 3) * .03; // loop22 lift 5 fase
      Sc = seat(anak, [.55, .12, .06], 2.30, .08 + Math.sin(t * 2.2) * .035, { tilt: Math.sin(t * 1.7) * .05 }, 'anak'); pelvis41(Sc, t, 51.78, .6); // loop41 pelvis anak sesudah seat
      lookF = V(.55, 1.0, 1.9); lookC = V(-.15, 1.05, 1.85); // loop18 kontak mata ayah-anak
      const Jf = R6.solve(ayah.p.G, { ...Sf, lookAt: lookF });
      const pose = seatPose(Jf, ayah.p.G.R);
      const uRaw = seg(t, 51.06, 51.68), u = Math.min(1, ss(uRaw) + Math.sin(Math.min(1, uRaw) * Math.PI) * .04 + Math.max(0, phase5(t, 51.06)) * .025); // loop24 angkat direm spike, kontak tangan sebelum cup bergerak
      gogPos = pose.pos.clone().lerp(dp(.06, 1.17 + Math.sin(t * 2.0) * .014, .45), Math.min(1, u)); // loop42 glint y120 kontak cup pulih mulut dagu utuh
      gogPos.y += Math.sin(Math.min(1, uRaw) * Math.PI) * .145; gogPos.add(V(warnR * .15, -warnR * .10, warnR * .05)); // loop43 gog serah anak // loop14fix2 arc dalam reach cup L // loop14 arc angkat Kal18 besar // loop13 arc angkat besar terbaca strip
      gogQuat = pose.quat.clone().slerp(holdQuat, u);
      const pt = an => gogPos.clone().add(gog.anchors[an].clone().applyQuaternion(gogQuat));
      Sf.hands = { R: mixH({ grip: dp(...perahu.railPoint(-.05, 1).toArray()), kind: 'wave', spread: .8, curl: 1 }, { grip: pt('grip'), kind: 'wave', spread: .8, curl: 1, pole: screenPole(-1, camRightAt(t), .5, 1.3) }, ss(seg(t, 51.06, 51.26))),
        L: mixH(mixH({ grip: railF, kind: 'wave', spread: .8, curl: 1 }, { grip: pt('cupSideL'), kind: 'wave', spread: 1, curl: 1, pole: screenPole(-1, camRightAt(t), .5, 1.3) }, ss(seg(t, 51.06, 51.30))), gripH(seatEdgeF, 'open'), ss(seg(t, 52.34, 52.62))) }; // loop41 tangan lepas rail terakhir curl penuh kontak cup
      Sc.hands = { L: gripH(railC),
        R: mixH(gripH(railC, 'grip', screenPole(1, camRightAt(t), .45, 1.3)), { grip: pt('cupR'), kind: 'wave', spread: 1, pole: screenPole(1, camRightAt(t), .45, 1.3) }, ss(seg(t, 52.62, 52.96))) }; // loop38 anak kontak cup sebelum serah Kal19 elbow kanan
      ayah.draw(Sf, t, lookF); anak.draw(Sc, t, lookC);
      if (t >= 51.06 && t < 51.07) for (const [nm, sg, an] of [['L', -1, 'flangeL'], ['R', 1, 'flangeR']]) // loop18 flange lepas saat angkat, grin terlihat
        boatContactList.push({ name: `flange kacamata ${nm} ↔ mata ayah`, a: null, b: eyePt(Jf, ayah.p.G.R, sg), max: .01, anchor: an });
      if (t >= 51.26 && t < 53.24) boatContactList.push({ name: 'tangan ayah R ↔ grip kacamata', a: ayah.p.palm('R'), b: pt('grip'), max: .01 });
      if (t >= 51.30 && t < 52.30) boatContactList.push({ name: 'tangan ayah L ↔ cup kiri kacamata', a: ayah.p.palm('L'), b: pt('cupSideL'), max: .01 });
      if (t >= 51.06 && t < 53.24) boatContactList.push({ name: 'tangan anak L ↔ bibiran perahu', a: anak.p.palm('L'), b: railC, max: .01 });
      if (t >= 53.0 && t < 53.24) boatContactList.push({ name: 'tangan anak R ↔ cup kanan kacamata siap serah', a: anak.p.palm('R'), b: pt('cupR'), max: .01 }); // loop38
      feetContacts(ayah, Sf, 'ayah', 51.06, 53.24); feetContacts(anak, Sc, 'anak', 51.06, 53.24);
      fishPos = dp(.170, .807, .413);
      fishQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(.08, .55, 0));
    } else { // ── BEAT 19 payoff: serah ke dada anak, overlap ganda ──
      const p19 = phase5(t, 53.70) + phase5(t, 54.22) + phase5(t, 54.74) + phase5(t, 55.26) + phase5(t, 55.78) + phase5(t, 56.30) + phase5(t, 56.82);
      const p19b = phase5(t, 53.96) + phase5(t, 54.48) + phase5(t, 55.00) + phase5(t, 55.52) + phase5(t, 56.04) + phase5(t, 56.56);
      const shakeK = env(t, 54.08, 54.16, 54.44, 54.62);
      const shakeC = env(t, 54.28, 54.36, 54.58, 54.76); // rantai +6f sesudah ayah
      Sf = seat(ayah, [-.035 - ss(seg(t, 53.90, 55.40)) * .05, .12, 0], 1.15, .10 + Math.sin(t * 1.9) * .065 + env(t, 55.7, 56.0, 56.9, 57.17) * .08 + p19 * .11, { yaw: Math.sin(t * 14) * .04 * shakeK, pitch: .05 + Math.sin(t * 1.9) * .045, tilt: Math.sin(t * 1.3) * .06 }); // loop13 hold hidup payoff: condong+napas terbaca
      Sc = seat(anak, [.55 - .06 * ss(seg(t, 53.34, 55.50)), .12, .06], 2.30, .07 + Math.sin(t * 2.3 + 1) * .075 + Math.max(0, Math.sin((t - 56.2) * 6.5)) * env(t, 56.2, 56.5, 57.0, 57.17) * .06 + p19b * .10, { yaw: Math.sin((t - .2) * 13) * .03 * shakeC, // loop43 hold kal19 shake kecil
        pitch: .05 + Math.max(0, Math.sin((t - 56.44) * 9)) * env(t, 56.44, 56.55, 56.85, 57.1) * .12 }, 'anak');
      const dec19 = 1 - ss(seg(t, 53.34, 53.90)); Sf.pos.y += dec19 * .03; Sf.roll = (Sf.roll || 0) - .07; Sc.roll = (Sc.roll || 0) + .04; Sf.twist = (Sf.twist || 0) - .06; Sc.twist = (Sc.twist || 0) + .04; // loop38iter5 anak dalam frame // loop38iter4 roll kecil kontak/frame aman // loop38iter3 kepala pisah roll/twist berlawanan seat tetap reach
      lookF = V(.55, 1.0, 1.9); lookC = V(-.15, 1.05, 1.85); // loop18 payoff mata ke anak/kacamata
      const Jc = R6.solve(anak.p.G, { ...Sc, lookAt: lookC });
      const chestPt = Jc.N.clone().addScaledVector(Jc.Fc, .16).addScaledVector(Jc.Tup, -.14); // loop35 titik serah dada rendah lepas dagu/kepala
      const touchPt = Jc.N.clone().addScaledVector(Jc.Fc, .19).addScaledVector(Jc.Tup, -.08).addScaledVector(Jc.Lc, -.14);
      const move31 = t < 54.65 ? 0 : Math.min(1, springAt(t - 54.65, { from: 0, to: 1, smoothTime: .62, zeta: .68 }).x); // loop34 kontak diam >=3sel lalu transit >=3sel
      const u = move31;
      const handPt = dp(.22, .98, .42); // loop38iter3 handPt reach dua glove // loop38 celah antar-tokoh setinggi dada kepala pisah dari ring
      gogPos = dp(-.02, 1.02 + Math.sin(t * 2.0) * .016, .46).lerp(dp(.10, .99, .44), ss(seg(t, 53.34, 53.90))) // loop38 ring di dada sejak awal beat bukan dagu
        .lerp(handPt, ss(seg(t, 53.90, 54.20))).lerp(chestPt, move31); gogPos.add(V(dec19 * .15, -dec19 * .10, dec19 * .05)); gogPos.y += Math.sin(Math.min(1, u) * Math.PI) * .05; // loop31 diam 54.20-54.50 kontak bersamaan, pindah terkunci
      gogQuat = holdQuat.clone().slerp(new THREE.Quaternion().setFromEuler(new THREE.Euler(.05, -.05, 0)), ss(seg(t, 53.34, 53.90)))
        .slerp(new THREE.Quaternion().setFromEuler(new THREE.Euler(.42, .10, -.05)), u); // loop34 ring hadap kamera diam+transit
      const pt = an => gogPos.clone().add(gog.anchors[an].clone().applyQuaternion(gogQuat));
      const stripDir22 = h => { if (!h || typeof h !== 'object') return h; const { dirB, palmB, ...r } = h; if (r.mix) r.mix = r.mix.map(stripDir22); return r; }; // loop22fix dirB/palmB give/take menggeser palm dari titik grip
      let handR = mixH(mixH(stripDir22(A.give(seg(t, 52.0, 55.6), { side: 'R', to: pt('grip'), pass: .72 }).hands.R), { grip: pt('grip'), kind: 'wave', spread: .8, curl: ss(seg(t, 53.85, 54.35)), pole: screenPole(-1, camRightAt(t), .5, 1.3) }, ss(seg(t, 53.90, 54.15))) ,
        gripH(dp(-.08, .92, .50), 'open', screenPole(-1, camRightAt(t), .5, 1.3)), ss(seg(t, 55.18, 55.42))); // loop38 recoil titik kiri-bawah elbow ayah terbaca
      handR = mixH(handR, gripH(touchPt, 'open'), ss(seg(t, 55.72, 56.04)));
      handR = mixH(handR, gripH(railF), ss(seg(t, 56.92, 57.14)));
      Sf.hands = { R: handR, L: mixH(mixH(gripH(seatEdgeF, 'open'), A.hold({ side: 'L', at: [.18, .28, -.05] }).hands.L, ss(seg(t, 55.10, 55.30))), gripH(seatEdgeF, 'open'), ss(seg(t, 56.10, 56.35))) }; // loop38iter12 tangan L ke dada sendiri recoil snap
      Sc.hands = { R: mixH(mixH(gripH(railC), stripDir22(A.take(seg(t, 53.34, 55.34), { side: 'R', to: pt('cupR'), pass: .70 }).hands.R), ss(seg(t, 53.34, 53.60))),
          { grip: pt('cupR'), kind: 'wave', spread: 1, curl: ss(seg(t, 54.10, 54.55)), pole: screenPole(1, camRightAt(t), .45, 1.3) }, ss(seg(t, 53.95, 54.20))) , // loop38 anak R kontak
        L: mixH(gripH(railC, 'grip', screenPole(1, camRightAt(t), .45, 1.3)), { grip: pt('cupSideL'), kind: 'wave', spread: 1, curl: ss(seg(t, 54.80, 55.25)), pole: screenPole(1, camRightAt(t), .45, 1.3) }, ss(seg(t, 54.85, 55.05))) }; // loop38iter4 anak L ikut kontak
      pelvis41(Sf, t, 54.65, .8); pelvis41(Sc, t, 54.75, 1.2); Sf.hipOff = [Sf.hipOff[0] - .012 * env(t, 55.18, 55.30, 55.52, 55.72), Sf.hipOff[1] - .014 * env(t, 55.18, 55.30, 55.52, 55.72)]; Sc.hipOff = [Sc.hipOff[0] + .018 * env(t, 55.34, 55.48, 55.66, 55.86), Sc.hipOff[1]]; Sf.bob = (Sf.bob || 0) + p19 * .048 - env(t, 54.00, 54.20, 54.60, 54.85) * .06  - reactPulse(t, 55.02, .020, .5, .5) + phase5(t, 55.18) * .045 + env(t, 55.18, 55.30, 55.78, 56.08) * .015 - env(t, 56.48, 56.56, 56.66, 56.82) * .075; Sc.bob = (Sc.bob || 0) + p19b * .042 - env(t, 55.34, 55.48, 55.92, 56.20) * .035 - env(t, 56.62, 56.70, 56.80, 56.96) * .060; Sf.lean -= reactPulse(t, 55.02, .05, .55, .5) + phase5(t, 55.18) * .13 + env(t, 55.18, 55.30, 55.78, 56.08) * .03 + env(t, 56.48, 56.56, 56.66, 56.82) * .16; Sc.lean += env(t, 55.34, 55.48, 55.92, 56.20) * .09 + env(t, 56.62, 56.70, 56.80, 56.96) * .13; Sf.twist = (Sf.twist || 0) - phase5(t, 55.18) * .09 - env(t, 55.18, 55.30, 55.78, 56.08) * .05 - env(t, 56.48, 56.56, 56.66, 56.82) * .11; Sc.twist = (Sc.twist || 0) + env(t, 56.62, 56.70, 56.80, 56.96) * .09; Sf.bob += env(t, 57.02, 57.16, 57.34, 57.50) * .07; Sc.bob += env(t, 57.20, 57.34, 57.52, 57.68) * .06; Sf.lean += env(t, 57.02, 57.16, 57.34, 57.50) * .14; Sc.lean += env(t, 57.20, 57.34, 57.52, 57.68) * .12; // loop39iter3 ev kal19 snap i30 pisah kontak tetap
      { Sf.pos.x -= .15 * ss(seg(t, 54.40, 55.05)); Sf.pos.z += .12 * ss(seg(t, 54.40, 55.05)); Sf.lean += .22 * ss(seg(t, 54.40, 55.05)); Sc.pos.x += .07 * ss(seg(t, 55.95, 56.60)); Sc.lean += .14 * ss(seg(t, 55.95, 56.60)); } // loop54 verb payoff translasi staging p90 grip tetap
      ayah.draw(Sf, t, lookF); anak.draw(Sc, t, lookC);
      if (t >= 53.44 && t < 55.18) boatContactList.push({ name: 'tangan ayah R ↔ grip kacamata', a: ayah.p.palm('R'), b: pt('grip'), max: .01 }); // loop31 overlap handoff selama pindah
      if (t >= 54.20 && t < 55.18) boatContactList.push({ name: 'tangan anak R ↔ cup kanan kacamata', a: anak.p.palm('R'), b: pt('cupR'), max: .01 }); // loop31 kontak bersamaan diam+pindah
      if (t >= 55.10 && t < 58.20) boatContactList.push({ name: 'tangan anak R ↔ cup kanan kacamata', a: anak.p.palm('R'), b: pt('cupR'), max: .01 });
      if (t >= 55.20 && t < 58.20) boatContactList.push({ name: 'tangan anak L ↔ cup kiri kacamata', a: anak.p.palm('L'), b: pt('cupSideL'), max: .01 }); // loop38iter4 kontak L transit
      if ((t >= 53.44 && t < 55.10) || (t >= 56.35 && t < 58.20)) boatContactList.push({ name: 'tangan ayah L ↔ bangku perahu', a: ayah.p.palm('L'), b: seatEdgeF, max: .01 });
      if (t >= 57.14 && t < 58.20) boatContactList.push({ name: 'tangan ayah R ↔ bibiran perahu ekor', a: ayah.p.palm('R'), b: railF, max: .01 }); // loop16 jendela kontak mulai 57,14
      if (t >= 56.10 && t < 56.90) boatContactList.push({ name: 'telapak ayah ↔ dada anak', a: ayah.p.palm('R'), b: touchPt, max: .01 });
      feetContacts(ayah, Sf, 'ayah', 53.44, 58.20); feetContacts(anak, Sc, 'anak', 53.44, 58.20);
      fishPos = dp(.170, .807, .413);
      fishQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(.08, .55, 0));
    }
    // tempatkan prop hero dari jalur (bukan dari palm)
    gog.group.visible = gogOn;
    gog.group.position.copy(gogPos); gog.group.quaternion.copy(gogQuat); gog.group.updateMatrixWorld(true);
    tombakHero.group.visible = true;
    tombakHero.group.position.copy(spearPos); tombakHero.group.quaternion.copy(spearQuat);
    tombakHero.group.updateMatrixWorld(true);
    if (ayah.p.J) tombakHero.setBand(tombakHero.group.worldToLocal(ayah.p.J.haL.clone()), 0);
    for (const c of boatContactList) if (c.anchor) { c.a = gog.group.localToWorld(gog.anchors[c.anchor].clone()); delete c.anchor; }
    if (fishPos && t >= 48.55) { kerapu.group.scale.setScalar(t < 50.9 ? 1.08 : .95); // loop8 kerapu hero sore lebih besar
      kerapu.group.visible = true;
      kerapu.group.position.copy(fishPos);
      kerapu.group.quaternion.copy(perahu.group.quaternion)
        .multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, .38, 0))).multiply(fishQuat);
      kerapu.group.updateMatrixWorld(true);
      const flap = t < 50.86 ? Math.max(.25, 1 - (t - 49.88) * .55) : .12;
      kerapu.tail.rotation.y = Math.sin(t * 9.5) * .38 * flap;
      if (t >= 50.96 && t < 58.20) boatContactList.push({ name: 'perut kerapu ↔ isi keranjang',
        a: kerapu.group.localToWorld(V(-.02, -.36, 0)), b: dp(.15, .472, .40), max: .01 });
    } else kerapu.group.visible = false;
    return { gogPos };
  }

  // ── STAGING BAWAH AIR PENUH beat 3-7: reef Banggai, swimPose v2,
  // kerapu hero yang sama, HUD kedalaman/waktu/O2, kontak jujur.
  function stageWater(t) {
    boatContactList = []; swFeet = [];
    const dp = (x, y, z) => perahu.deckPoint(V(x, y, z), t);
    const path = (keys, tt) => { if (tt <= keys[0][0]) return keys[0][1].clone();
      for (let i = 1; i < keys.length; i++) if (tt <= keys[i][0])
        return keys[i - 1][1].clone().lerp(keys[i][1], ss(seg(tt, keys[i - 1][0], keys[i][0])));
      return keys[keys.length - 1][1].clone(); };
    const yawPath = (keys, tt) => { if (tt <= keys[0][0]) return keys[0][1];
      for (let i = 1; i < keys.length; i++) if (tt <= keys[i][0])
        return lerp(keys[i - 1][1], keys[i][1], ss(seg(tt, keys[i - 1][0], keys[i][0])));
      return keys[keys.length - 1][1]; };
    const fPos = path([[8.72, V(-.75, -1.60, 2.75)], [11.7, V(-1.02, -2.28, 2.72)],
      [14.38, V(-1.00, -2.40, 2.74)], [15.54, V(-1.15, -2.45, 2.65)], [16.86, V(-1.10, -2.42, 2.68)],
      [18.60, V(-.95, -1.90, 2.72)], [19.42, V(-.85, -2.30, 2.80)], [22.28, V(-.85, -2.30, 2.80)]], t);
    if (t >= 16.62 && t < 19.42) { const w6 = ss(seg(t, 17.00, 18.75)) * (1 - ss(seg(t, 19.05, 19.42))); const w6a = ss(seg(t, 16.30, 17.25)) * (1 - ss(seg(t, 19.05, 19.42))); fPos.add(V(w6 * .31 + w6a * .16, w6 * .10 + w6a * .04, w6 * .12 + w6a * .05)); } // loop44 ayah menyusul sesudah lepas brain endpoint warn15,75 kamera beku
    const cPos = path([[8.72, V(.34, -.16, 2.72)], [9.30, V(.34, -.52, 2.82)], [9.90, V(.36, -1.02, 2.92)], // loop17 duck badan utuh diagonal di permukaan, bukan kepala saja
      [10.44, V(.40, -1.45, 2.92)], [11.22, V(.42, -1.80, 2.98)], [11.7, V(.48, -1.90, 3.00)], // loop13 duck-dive: badan utuh di permukaan lalu diagonal tembus
      [14.38, V(.78, -1.92, 3.10)], [16.86, V(.50, -1.95, 3.02)], [17.90, V(.45, -1.28, 2.95)],
      [18.60, V(.62, -.58, 2.66)], [18.85, V(.66, -.60, 2.72)], [19.42, V(.60, -1.00, 2.85)], [22.28, V(.60, -1.10, 2.90)]], t);
    if (t >= 16.62 && t < 19.42) { const w6c = ss(seg(t, 16.62, 17.25)) * (1 - ss(seg(t, 19.05, 19.42))); cPos.add(V(w6c * .15, w6c * .06, w6c * .04)); } // loop19 Kal6 anak condong di frame, kepala tidak keluar, anti-tabung
    const fYaw = yawPath([[8.72, .35], [11.7, .50], [14.38, .55], [16.86, .50], [19.42, .35], [22.28, .35]], t);
    const cYaw = yawPath([[8.72, 1.95], [10.44, 2.20], [11.7, 2.45], [16.86, 2.40], [18.60, 1.60], [19.42, .72], [22.28, .62]], t); // loop17 yaw miring tembus permukaan anti-tabung
    const fLean = lerp(1.10, 1.05, ss(seg(t, 14.08, 14.68))); // tanpa pop
    const cLean = yawPath([[8.72, 1.08], [9.30, 1.42], [9.90, 1.54], [10.44, 1.36], [11.22, 1.26], [14.38, 1.00], [16.86, 1.08], // loop16 duck condong penuh
      [17.90, 1.46], [18.60, 1.30], [19.42, 1.24], [22.28, 1.04]], t); // loop17 Kal6 condong ditahan tembus permukaan, anti tabung
    const swim = (pos, yaw, lean, hipY, kickHz, kickAmp, phase, headPitch) => {
      const F = V(Math.cos(yaw), 0, Math.sin(yaw)), Lv = V(Math.sin(yaw), 0, -Math.cos(yaw));
      const kick = Math.sin(t * kickHz * 2.6 + phase);
      const ank = (sg, ph) => pos.clone().addScaledVector(F, -.55).addScaledVector(Lv, sg * .14)
        .add(V(0, hipY + Math.sin(t * kickHz * 2.6 + ph) * kickAmp, 0));
      const calm7 = 1 - .85 * env(t, 20.30, 20.55, 20.80, 21.05);
      return { pos, yaw, hipY, lean, roll: Math.sin(t * kickHz * 2.6 + phase) * .07 * calm7,
        twist: Math.cos(t * kickHz * 2.6 + phase) * .06 * calm7, head: { pitch: headPitch },
        feet: { L: { ank: ank(1, phase), pitch: .85, pole: F.clone().add(V(0, .55, 0)) },
                R: { ank: ank(-1, phase + Math.PI), pitch: .85, pole: F.clone().add(V(0, .55, 0)) } } };
    };
    // kerapu hero: lintasan foreground beat 5, bidik beat 7 (mesh sama beat 17)
    let kerapuPos = null, kerapuDir = V(-1, 0, 0);
    if (t >= 15.50 && t < 16.86) { const u = ss(seg(t, 15.76, 16.86));
      kerapuPos = V(lerp(2.9, -2.9, u), lerp(-1.35, -1.45, u), lerp(4.55, 4.35, u)); kerapuDir = V(-1, -.02, -.03).normalize(); }
    else if (t >= 19.42 && t < 22.28) {
      if (t < 20.62) { const u = ss(seg(t, 19.42, 20.62));
        kerapuPos = V(lerp(-2.2, 1.15, u), lerp(-1.70, -1.55, u), lerp(2.30, 3.05, u)); kerapuDir = V(1, .05, .22).normalize(); }
      else if (t < 21.54) { kerapuPos = V(1.15 + Math.sin(t * 22) * .001, -1.55 + Math.sin(t * 17) * .001, 3.05); // loop44 kerapu diam windup kal7 hold resid
        kerapuDir = V(-1, 0, -.05).normalize(); }
      else { const u = ss(seg(t, 21.38, 21.95)); const flinch = phase5(t, 21.38);
        kerapuPos = V(lerp(1.15, 1.80, u) + flinch * .06, lerp(-1.55, -1.18, u) + flinch * .05, lerp(3.05, 3.26, u)); kerapuDir = V(1, .55, .3).normalize(); } }
    // tombak: grip/diagona per beat, anticipation beat 7
    const thrustK = t >= 19.42 ? env(t, 20.95, 21.15, 21.45, 21.85) : 0;
    let spearGrip = fPos.clone().add(V(.58, .82, .18));
    let spearDir = t < 11.7 ? V(.72, -.25, .45).normalize()
      : t < 14.38 ? V(.78, -.35, .40).normalize()
      : t < 19.42 ? V(.85, -.12, .30).normalize() : V(.99, -.10, .05).normalize();
    if (t >= 11.7 && t < 14.38) spearGrip.y += .16 * ss(seg(t, 13.30, 13.64));
    if (t >= 19.42) { spearGrip = V(-.18, -1.42, 2.98)
      .addScaledVector(spearDir, -.22 * env(t, 20.15, 20.62, 20.95, 21.15) + .04 * thrustK ); } // loop14fix2
    const guidePt = spearGrip.clone().addScaledVector(spearDir, .24);
    const spearTip = spearGrip.clone().addScaledVector(spearDir, 1.06);
    const railC = dp(...perahu.railPoint(.55, 1).toArray());
    const stroke = (pos, ph, amp) => pos.clone().add(V(Math.sin(t * 7.0 + ph) * .28, .74 + Math.cos(t * 7.0 + ph) * amp, .40)); // siklus ~27f
    const recoil = (t < 21.32 ? Math.pow(seg(t, 21.15, 21.32), 3) * 1.08 : 1.08 - .08 * ss(seg(t, 21.32, 21.62))) * (1 - ss(seg(t, 21.95, 22.28))); // loop21 REA 5 fase: aksi ease-in kubik 5 frame, impact hold, rebound settle
    spearGrip.x -= recoil * .27; spearGrip.y += recoil * .12; guidePt.x -= recoil * .27; guidePt.y += recoil * .12; // loop20 recoil besar ditahan // loop17 recoil tombak+torso ditahan 2-3 sel
    const recoilBody = recoil * ss(seg(t, 21.42, 21.72)); // loop22fix recoil badan sesudah rebound strike, bahu tidak meninggalkan grip
    const Sf = swim(fPos.clone().add(V(-recoilBody * .17, recoilBody * .12, 0)), fYaw, fLean - recoilBody * .56 + env(t, 20.15, 20.62, 20.95, 21.15) * .30, .62, // loop17 torso recoil staging terbaca strip
      t >= 14.38 && t < 16.86 ? 2.2 : 2.8, (t >= 14.38 && t < 16.86 ? .035 : .13) - env(t, 20.45, 20.62, 20.80, 20.95) * .125, 0, .18); // loop44 dip kick ayah windup kal7 hold resid
    let handFL = barH(guidePt, spearDir);
    if (t >= 11.7 && t < 14.38) handFL = mixH(mixH(barH(guidePt, spearDir),
      A.hold({ side: 'L', at: [.18, .28, -.05] }).hands.L, env(t, 11.75, 11.90, 13.05, 13.40)), // loop22 A.hold cek dada Kal4 ditahan >=3 sel
      barH(guidePt, spearDir), ss(seg(t, 13.30, 13.64)));
    if (t >= 14.38 && t < 16.86) handFL = mixH(gripH(reef.brainTop, 'open'), barH(guidePt, spearDir), ss(seg(t, 16.30, 16.62))); // loop44 lepas brain sebelum menyusul anak ev kal6
    if (t >= 17.60 && t < 19.42) handFL = mixH(barH(guidePt, spearDir), { aim: [.55, -.1, 2.80], kind: 'point' }, env(t, 17.70, 18.00, 19.10, 19.42)); // loop13 ayah menunjuk anak naik, hidup bukan beku membidik
    if (t >= 19.42 && kerapuPos) handFL = mixH(barH(guidePt, spearDir),
      { aim: kerapuPos.toArray(), kind: 'point' }, env(t, 20.40, 20.62, 21.30, 21.70));
    Sf.hipOff = [-recoilBody * .07, recoilBody * .03]; Sf.hands = { R: { ...barH(spearGrip, spearDir), curl: 1 }, L: handFL }; // loop41 pelvis recoil snap kal7 jari grip shaft
    // loop22 A.strike verb inti kal7: jalur tombak dulu, tangan grip shaft,
    // antisipasi 20,15 windup 20,62 aksi kubik 20,95-21,15 impact hold
    // 2 frame rebound settle; blend masuk/keluar dari pose authored.
    if (t >= 20.15 && t < 22.28) { const st = A.strike(t,
        { a: 20.15, top: 20.62, act: 20.95, hit: 21.15, reb: 21.45, set: 21.95 },
        { pos: V(-.55, -2.58, 2.80), yaw: .05, C: V(.87, -1.53, 3.03), thHit: 96, head: 1.18, half: .05, lo: .12, side: 'R', bounce: .15 }); // loop22fix yaw/head strike = sumbu tombak authored, grip hit = grip authored terjangkau
      const kIn = ss(seg(t, 20.15, 20.62)) * (1 - ss(seg(t, 21.45, 21.62))); // loop22fix blend keluar 2 frame sesudah impact ke recoil authored (rebound strike tuntas, recoil badan menyusul, settle strike tak terjangkau perenang)
      spearGrip.lerp(st.grips[0], kIn); guidePt.lerp(st.grips[1], kIn); spearDir.lerp(st.dir, kIn).normalize();
      Sf.hands = { R: barH(spearGrip, spearDir), L: mixH(Sf.hands.L, barH(guidePt, spearDir), kIn) }; // loop22fix tangan bar di shaft jalur strike (mix tangan strike meleset palm 12-20mm di blend, terbukti lokal)
      Sf.lean += (st.S.lean - .30) * kIn * .55; Sf.sq = 1 + ((st.S.sq || 1) - 1) * kIn;
      Sf.head = { pitch: Sf.head.pitch * (1 - kIn) + st.S.head.pitch * kIn }; }
    const anakRail = t < 8.85 || (t >= 18.58 && t < 18.66); // loop16 kontak rail sebelum lepas // loop16 kontak rail sebelum tangan lepas stroke
    const Sc = swim(cPos, cYaw, cLean, t >= 19.42 ? .34 : .50, t >= 16.86 && t < 19.42 ? 4.6 : t >= 19.42 ? 3.8 : 3.8,
      (t >= 16.86 ? .58 : .42) - env(t, 20.45, 20.62, 20.80, 20.95) * .50, 1.1, t >= 16.86 && t < 19.42 ? -.62 : t >= 19.42 ? -.35 : .15); // loop44 dip kick anak windup kal7 hold resid
    let handCR = gripH(stroke(cPos, 2.2, .16 - env(t, 20.45, 20.62, 20.80, 20.95) * .16), 'open'); // loop44 stroke anak reda windup kal7 hold
    if (t < 11.7) handCR = mixH({ chest: [.26, .05, -.18], kind: 'open' }, gripH(stroke(cPos, 2.2, .26), 'open'), ss(seg(t, 9.15, 9.55))); // loop10 stroke duck-dive besar
    if (t >= 11.7 && t < 14.38) handCR = mixH(gripH(stroke(cPos, 2.2, .16), 'open'),
      A.hold({ side: 'R', at: [.24, .24, -.05] }).hands.R, env(t, 12.00, 12.15, 13.10, 13.45)); // loop22 A.hold cek anak ditahan
    if (t >= 16.86 && t < 19.42) handCR = mixH(gripH(stroke(cPos, 2.2, .30), 'open'), { head: [.3, .9, .3], kind: 'open' }, ss(seg(t, 18.55, 18.85)));
    Sc.hands = { L: mixH(mixH(mixH(gripH(railC), gripH(stroke(cPos, 0, .18), 'open'), ss(seg(t, 8.85, 9.25))) , gripH(railC), ss(seg(t, 18.05, 18.40))), gripH(stroke(cPos, 0, .18 - env(t, 20.45, 20.62, 20.80, 20.95) * .18), 'open'), ss(seg(t, 18.66, 18.90))), R: handCR }; // loop14fix2
    // loop22 peristiwa kal4 tiap 0,52 dtk (ev 1,481 -> target >=1,58):
    // cek dada/tap 5 fase ayah+anak berlawanan fase, kontak grip tetap.
    if (t >= 8.72 && t < 11.7) { const p3 = phase5(t, 8.94) + phase5(t, 9.34) + phase5(t, 9.74) + phase5(t, 10.14) + phase5(t, 10.54) + phase5(t, 10.94) + phase5(t, 11.34); // loop24 kal3 duck peristiwa tiap .52 ev>=1,58
      Sc.bob = (Sc.bob || 0) - p3 * .078; Sc.lean += p3 * .17; Sc.twist = (Sc.twist || 0) + p3 * .13; // loop34iter3 spike kal3 lunak
      Sf.bob = (Sf.bob || 0) + p3 * .05; Sf.lean += p3 * .10; Sf.twist = (Sf.twist || 0) - p3 * .09; }
    if (t >= 16.86 && t < 19.42) { const p6 = .55 * (phase5(t, 17.24) + phase5(t, 17.76) + phase5(t, 18.16) + phase5(t, 18.68)) + 1.5 * (phase5(t, 17.50) + phase5(t, 18.02) + phase5(t, 18.42) + phase5(t, 19.06)); // loop44 pulse kal6 geser pisah puncak resid ev // loop43 kontras pulse ev kal6 puncak pisah // loop35 kal6 verb badan ev pulih+plateau burst
      Sc.bob = (Sc.bob || 0) + p6 * .10; Sc.lean += p6 * .22; Sc.twist = (Sc.twist || 0) + p6 * .17; // loop46 pulse kal6 reda spike native ev dijaga
      Sf.bob = (Sf.bob || 0) - p6 * .05; Sf.lean += p6 * .09; }
    if (t >= 11.7 && t < 14.38) { const p4 = phase5(t, 11.95) + phase5(t, 12.47) + phase5(t, 12.99) + phase5(t, 13.51) + phase5(t, 14.03); // loop34 ev kal4 pulse5
      Sf.bob = (Sf.bob || 0) + p4 * .10; Sf.lean += p4 * .21; Sf.twist = (Sf.twist || 0) + p4 * .13; // loop35 kal4 plateau verb badan burst
      Sc.bob = (Sc.bob || 0) - p4 * .08; Sc.lean += p4 * .17; Sc.twist = (Sc.twist || 0) - p4 * .10; } // loop35 kal4 anak lawan fase
    if (t >= 19.42 && t < 22.28) { const p7 = phase5(t, 19.66) + phase5(t, 20.18) + phase5(t, 21.70) + phase5(t, 22.02); const v54s = phase5(t, 19.90) + phase5(t, 21.86); Sf.bob = (Sf.bob || 0) - v54s * .05; Sf.lean += v54s * .16; Sf.twist = (Sf.twist || 0) + v54s * .12; Sc.bob = (Sc.bob || 0) + v54s * .04; Sc.lean += v54s * .14; // loop55 verb bidik peristiwa terpisah ev pulih grip tombak tetap
      Sf.lean += p7 * .14; Sf.bob = (Sf.bob || 0) + p7 * .055; Sf.twist = (Sf.twist || 0) + p7 * .11; // loop35 kal7 tier verb badan (luar jendela turn21,3)
      Sc.lean += p7 * .12; Sc.bob = (Sc.bob || 0) - p7 * .05; Sc.twist = (Sc.twist || 0) - p7 * .10; }
    { const v53 = env(t, 12.20, 12.34, 12.48, 12.62) + env(t, 13.85, 13.99, 14.13, 14.27) + env(t, 15.92, 16.06, 16.20, 16.34) + .45 * env(t, 17.85, 17.99, 18.13, 18.27); const v55 = env(t, 18.50, 18.64, 18.78, 18.92); Sc.bob = (Sc.bob || 0) + v53 * .11 + v55 * .09; Sc.lean += v55 * .30; Sc.twist = (Sc.twist || 0) + v55 * .15; Sf.bob = (Sf.bob || 0) - v55 * .05; Sf.lean += v55 * .14; Sc.lean += v53 * .38; Sc.twist = (Sc.twist || 0) + v53 * .19; Sf.bob = (Sf.bob || 0) - v53 * .06; Sf.lean += v53 * .17; Sf.twist = (Sf.twist || 0) - v53 * .14; Sc.pos.y += .08 * ss(seg(t, 17.30, 18.10)); Sf.pos.y -= .06 * ss(seg(t, 17.45, 18.25)); Sc.pos.z += v53 * .72; Sf.pos.z += v53 * .36; Sc.pos.x -= v53 * .14; Sf.pos.x += v53 * .04; } // loop54 translasi staging renang ke kamera p90 tanpa madK phase5 verb jendela near
    const lookF = kerapuPos && t >= 14.38 && t < 19.42 ? kerapuPos : t >= 19.42 ? V(.65, -1.35, 5.2) : t >= 11.7 && t < 14.38 ? spearTip : V(.4, -.6, 6);
    const lookC = t >= 19.42 && kerapuPos ? kerapuPos : t >= 16.86 && t < 19.42 ? V(.42, 1.4, 4.5) : spearTip; // gaze ke ayah/tombak/ikan, bukan kamera
    ayah.draw(Sf, t, lookF); anak.draw(Sc, t, lookC);
    // loop2: wajah puppet frontal (offset maks .2R) tapi cup 3D ikut basis
    // kepala penuh -> menyamping saat menoleh. Basis duduk diklem: Fh dibelokkan
    // ke arah kamera maks sisa .42 rad, Uh ditegakkan ke atas dunia campuran.
    const seatBasis = J => {
      const toCam = ctx.camera.position.clone().sub(J.Hc).normalize();
      const F2 = J.Fh.clone().lerp(toCam, .72).normalize();
      const U0 = J.Uh.clone().lerp(V(0, 1, 0), .55).normalize();
      const L2 = new THREE.Vector3().crossVectors(U0, F2).normalize();
      const U2 = new THREE.Vector3().crossVectors(F2, L2).normalize();
      return { L: L2, U: U2, F: F2 }; };
    const seatPose = (J, R, bs) => ({ pos: J.Hc.clone().addScaledVector(bs.F, R + .002).addScaledVector(bs.U, -R * .012),
      quat: new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(bs.L, bs.U, bs.F)) });
    // titik duduk flange = pusat cup (±.115); mata DNA (eyeX*R≈.075) di dalam cup Ø.18
    const eyePt = (J, R, sg, eyeX, bs) => { const ex = .115;
      return J.Hc.clone().addScaledVector(bs.L, sg * ex).addScaledVector(bs.U, -R * .012)
        .addScaledVector(bs.F, Math.sqrt(Math.max(0, R * R - ex * ex - (R * .012) ** 2))); };
    const Jf = R6.solve(ayah.p.G, { ...Sf, lookAt: lookF }), Jc = R6.solve(anak.p.G, { ...Sc, lookAt: lookC });
    const bsF = seatBasis(Jf), bsC = seatBasis(Jc);
    const poseC = seatPose(Jc, anak.p.G.R, bsC), poseF = seatPose(Jf, ayah.p.G.R, bsF);
    gog.group.visible = true; gog.group.position.copy(poseC.pos); gog.group.quaternion.copy(poseC.quat);
    gog.group.updateMatrixWorld(true);
    gog2.group.visible = true; gog2.group.position.copy(poseF.pos); gog2.group.quaternion.copy(poseF.quat);
    gog2.group.updateMatrixWorld(true);
    tombakHero.group.visible = true;
    tombakHero.group.position.copy(spearGrip);
    tombakHero.group.quaternion.setFromUnitVectors(V(0, 1, 0), spearDir);
    tombakHero.group.updateMatrixWorld(true);
    if (ayah.p.J) tombakHero.setBand(tombakHero.group.worldToLocal(ayah.p.J.haR.clone()), thrustK);
    if (kerapuPos) { kerapu.group.visible = true;
      kerapu.group.position.copy(kerapuPos).add(V(0, .234, 0));
      kerapu.group.rotation.set(0, -Math.atan2(kerapuDir.z, kerapuDir.x), Math.asin(Math.max(-1, Math.min(1, kerapuDir.y))) * .6);
      kerapu.group.updateMatrixWorld(true);
      kerapu.tail.rotation.y = Math.sin(t * (t < 17 ? 8 : 5)) * (t < 17 ? .45 : .22);
      focusPts.kerapu.copy(kerapuPos);
    } else kerapu.group.visible = false;
    focusPts.ayah.copy(Jf.Hc); focusPts.anak.copy(Jc.Hc); focusPts.spearTip.copy(spearTip);
    for (const [nm, sg, an] of [['L', -1, 'flangeL'], ['R', 1, 'flangeR']]) {
      boatContactList.push({ name: `flange kacamata ${nm} ↔ mata anak`,
        a: gog.group.localToWorld(gog.anchors[an].clone()), b: eyePt(Jc, anak.p.G.R, sg, ANAK.eyeX, bsC), max: .01 });
      boatContactList.push({ name: `flange kacamata ${nm} ↔ mata ayah`,
        a: gog2.group.localToWorld(gog2.anchors[an].clone()), b: eyePt(Jf, ayah.p.G.R, sg, AYAH.eyeX, bsF), max: .01 });
    }
    const gripWin = (t >= 13.74 && t < 14.28) || (t >= 15.28 && t < 16.62) || (t >= 20.72 && t < 22.18) || (t >= 9.0 && t < 11.5);
    if (gripWin) boatContactList.push({ name: 'tangan ayah R ↔ grip tombak', a: ayah.p.palm('R'), b: spearGrip, max: .01 });
    if ((t >= 9.7 && t < 11.5) || (t >= 13.74 && t < 14.28))
      boatContactList.push({ name: 'tangan ayah L ↔ titik tahan tombak', a: ayah.p.palm('L'), b: guidePt, max: .01 });
    if (t >= 15.28 && t < 16.30)
      boatContactList.push({ name: 'tangan ayah L ↔ karang brain', a: ayah.p.palm('L'), b: reef.brainTop.clone(), max: .01 });
    if (anakRail) boatContactList.push({ name: 'tangan anak L ↔ bibiran perahu', a: anak.p.palm('L'), b: railC, max: .01 });
    if (ayah.p.J && anak.p.J) swFeet.push(
      { ank: ayah.p.J.anL, kn: ayah.p.J.knL, wet: .9, surfY: 0, yaw: fYaw, vel: [.2, .1] },
      { ank: ayah.p.J.anR, kn: ayah.p.J.knR, wet: .9, surfY: 0, yaw: fYaw, vel: [.2, .1] },
      { ank: anak.p.J.anL, kn: anak.p.J.knL, wet: anakRail ? .6 : .95, surfY: 0, yaw: cYaw, vel: [.3, .15] },
      { ank: anak.p.J.anR, kn: anak.p.J.knR, wet: anakRail ? .6 : .95, surfY: 0, yaw: cYaw, vel: [.3, .15] });
    // HUD in-world (hud.md §4.4): tag kedalaman terikat tali jangkar lepa
    // setinggi ayah (tali di reef: x -.42..-.72, z 1,35..1,18), tag waktu
    // kecil di dekat grip tombak. Maks 2, satu baris, tanpa ikon/stopwatch.
    const hudK = ss(seg(t, 8.9, 9.3)) * (1 - ss(seg(t, 21.9, 22.28)));
    const ropePt = V(-.58, Math.max(-2.35, Math.min(-.75, Jf.Hc.y + .18)), 1.27);
    hudDepth.set(t < 14.38 ? '2 m' : '3 m', null,
      Jf.Hc.x + .52, Jf.Hc.y + .68, Jf.Hc.z + 1.50, hudK, ropePt); // loop27 depth kanan-bawah lepas watermark/wajah cap px
    if (t >= 11.7 && t < 14.38) hudInfo.set('', null, 0, -9, 0, 0);   // negasi alat = benda, bukan chip
    else if (t >= 14.38 && t < 16.86)
      hudInfo.set('45 dtk', null, spearGrip.x + .58, spearGrip.y + .56, spearGrip.z + .55, hudK, spearGrip); // loop19 tag waktu utuh dalam frame
    else if (t >= 16.86 && t < 19.42) hudInfo.set('', null, 0, -9, 0, 0); // anak naik = aksi
    else if (t >= 19.42)
      hudInfo.set('90 dtk', null, spearGrip.x + .58, spearGrip.y + .56, spearGrip.z + .55, hudK, spearGrip); // loop19
    else hudInfo.set('', null, 0, -9, 0, 0);
    return { gogPos: poseC.pos };
  }

  function updateActors(t) {
    // ── DUNIA PERAHU beat 1-2, 8, 17-19 (ayah+anak di lepa hero) ──
    if (boatActive(t) || waterActive(t)) {
      boatGogPos = boatActive(t) ? stageBoat(t).gogPos : stageWater(t).gogPos;
      focusPts.gog.copy(boatGogPos);
    }
    // ── AYAH: air beat 16 memeras ──
    else if (t >= 45.06 && t < 48.1) {
      const bob = sea.heightAt(1.05, -.65, t) * .5, kick = Math.sin(t * 5.2);
      pressK = Math.max(.38 * env(t, 45.45, 45.78, 46.42, 46.62), ss(seg(t, 46.42, 46.85)) * (1 - ss(seg(t, 47.6, 48.05))), // loop12 peras mulai terlihat di still Kal16
        Math.max(0, Math.sin(Math.max(0, t - 46.42) * 4.4)) * env(t, 46.42, 46.6, 47.5, 48.0) * .8);
      const fwd = .24 + .04 * pressK; // loop12 tangan menekan perut sinkron squeeze
      const spearGrip16 = V(1.42, .35 + bob, -.28), spearDir16 = V(.55, .62, .45).normalize();
      spearGrip16Pt.copy(spearGrip16); focusPts.ayah.set(1.05, .55 + bob, -.65); focusPts.red.set(1.02, .72 + bob, -.58);
      const S = { pos: V(1.05, -.18 + bob - pressK * .10, -.65), yaw: 1.15, lean: .85 + .32 * pressK, roll: Math.sin(t * 2.6) * .06 + pressK * .16, twist: .1 + pressK * .22, // loop14 badan turun+condong+putar peras // loop13 badan ikut memeras: turun+condong+putar sinkron limpa
        hipY: .62, head: { pitch: .32 },
        feet: { L: { ank: V(.6, -.28 + kick * .13, -1.45), pitch: .5 }, R: { ank: V(1.35, -.3 - kick * .13, -1.5), pitch: .5 } },
        hands: { L: { chest: [fwd, .14, -.32], kind: 'open', palmB: [-1, 0, 0] }, R: barH(spearGrip16, spearDir16) } };
      { const v53f = env(t, 46.62, 46.85, 47.35, 47.65) + env(t, 45.55, 45.72, 45.95, 46.12); S.lean += v53f * .40; S.roll += v53f * .24; S.twist += v53f * .27; S.pos.y += v53f * .10; S.pos.z += v53f * .08; } // loop54 verb memeras translasi staging p90 grip tetap
      ayah.draw(S, t, [1.05, .4, 2.5]);
      ayahChestPt = ayah.p.J ? ayah.p.J.Mid.clone().addScaledVector(ayah.p.J.Fc, .24 + .04 * pressK).addScaledVector(ayah.p.J.Lc, .14).addScaledVector(ayah.p.J.Tup, -.012) : V(0, -9, 0);
      tombakHero.group.visible = true; tombakHero.group.position.copy(spearGrip16);
      tombakHero.group.quaternion.setFromUnitVectors(V(0, 1, 0), spearDir16);
      tombakHero.group.updateMatrixWorld(true);
      if (ayah.p.J) tombakHero.setBand(tombakHero.group.worldToLocal(ayah.p.J.haR.clone()), pressK);
      if (ayah.p.J) swFeet.push({ ank: ayah.p.J.anL, kn: ayah.p.J.knL, wet: .85, surfY: 0, yaw: 1.15, vel: [.15, .1] },
        { ank: ayah.p.J.anR, kn: ayah.p.J.knR, wet: .85, surfY: 0, yaw: 1.15, vel: [.15, .1] });
    } else if (!waterActive(t)) { tombakHero.group.visible = false; pressK = 0;
      const bob = sea.heightAt(-5.7, -1.55, t);
      let S = R6.sit(ayah.p.G, V(-5.55, .28 + bob, -1.75), 1.05, .34);
      S = A.over(S, { hands: { R: { a: [.55, .3, -.62], kind: 'grip' }, L: { a: [.3, .35, -.75], kind: 'open' } } });
      ayah.draw(S, t, t < 34 ? [0, 2.2, -3.6] : [-.85, 2.3, -3.55]);
    }
    // ── BALITA + IBU di air (beat 9 kiri jetty; beat 16 kiri ayah) ──
    { const in16 = t >= 45.06 && t < 48.1;
      // beat9 ibu di timur laut balita (fix kontak G4): posisi lama (-5.05,-1.42)
      // membuat bahu R→ketiak timur 0,84–0,87 m > lengan 0,61 m (FAIL 205,1 mm).
      const bx = in16 ? .48 : -4.30, bz = in16 ? -.48 : -.80, ix = in16 ? -.30 : -3.92, iz = in16 ? -.98 : -1.04; // loop19 ibu+balita utuh dalam frame dekat ayah, tidak kepotong tepi
      const kick = Math.sin(t * 9), bob = sea.heightAt(bx, bz, t) * .6;
      const S = { pos: V(bx, (in16 ? -.60 : -.52) + bob, bz), yaw: 1.45, lean: .38, hipY: .52, head: { pitch: 0 },
        feet: { L: { ank: V(bx - .22, -.08 + kick * .09, bz - .33), pitch: .6 }, R: { ank: V(bx + .2, -.1 - kick * .09, bz - .35), pitch: .6 } },
        hands: { L: { a: [.75, .55, -.35 + kick * .12], kind: 'open' }, R: { a: [.75, .55, -.35 - kick * .12], kind: 'open' } } };
      balita.draw(S, t, [bx, .8, 2]);
      balitaArmpits = balita.p.J ? [balita.p.J.shR.clone().addScaledVector(balita.p.J.Tup, -.06),
        balita.p.J.shL.clone().addScaledVector(balita.p.J.Tup, -.06)]
        : [V(bx - .18, .3 + bob, bz - .08), V(bx + .18, .3 + bob, bz - .08)];
      let SI = R6.stand(ibu.p.G, V(ix, -.62, iz), in16 ? 1.30 : 1.98, t, { seed: 9, crouch: .9 });
      // balitaArmpits[0]=barat (sisi R balita, hadap +Z), [1]=timur (sisi L balita).
      // Beat9 tangan ibu tidak menyilang: L→timur, R→barat (bahu→target 0,35–0,52 m).
      SI = { ...SI, lean: in16 ? .48 : .34, hands: in16 // loop19 ibu condong ke balita/ayah saat peras
        ? { L: { grip: balitaArmpits[0], kind: 'open' }, R: { grip: balitaArmpits[1], kind: 'open' } }
        : { L: { grip: balitaArmpits[1], kind: 'open' }, R: { grip: balitaArmpits[0], kind: 'open' } } };
      if (in16) { const v53i = env(t, 46.70, 46.92, 47.35, 47.65); SI.lean += v53i * .20; SI.bob = (SI.bob || 0) - v53i * .06; SI.twist = (SI.twist || 0) + v53i * .14; if (SI.pos) { SI.pos.z += v53i * .10; SI.pos.y += v53i * .08; } } else { const v54i = env(t, 25.15, 25.32, 25.55, 25.72) + env(t, 26.05, 26.22, 26.45, 26.62); SI.lean += v54i * .48; SI.bob = (SI.bob || 0) - v54i * .09; SI.twist = (SI.twist || 0) + v54i * .22; } ibu.draw(SI, t, in16 ? [1.05, .62, -.65] : [-2.4, .95, 2.2]); // loop54 verb ibu balita lima fase p90 kontak ketiak
      ibuHands = [ibu.p.palm('L') || V(0, -9, 0), ibu.p.palm('R') || V(0, -9, 0)]; }
    // ── ANAK: posisi per beat (fix4/crowd.md), wajah tidak membelakangi ──
    if (!boatWorld(t)) { let pos, S;
      if (t < 27.4) { pos = V(-4.15, DECKS, -3.05); S = R6.stand(anak.p.G, pos, 1.90, t, { seed: 5 });
        S = A.over(S, A.point([-4.55, .35, -.85], { side: 'R', k: env(t, 25.7, 26.1, 27.0, 27.4) || .35 }));
        if (t > 26.4) S = A.react(S, 'cheer', t, 26.48 + 2 / 30, { k: .55 }); }
      else if (t < 29.7) { const path = q => { const u = Math.min(1, q / 2.35);
          return V(lerp(-4.15, -1.85, u), DECKS, lerp(-3.05, -2.80, u) + Math.sin(u * Math.PI) * .18); };
        const jogS = fixRun(A.run(anak.p.G, path, trapU(seg(t, 27.55, 29.15)) * 2.35, { stride: .95, amp: .85, lean: .24 }), DECKS);
        if (t < 27.55) S = A.stepInto(anak.p.G, R6.stand(anak.p.G, V(-4.15, DECKS, -3.05), 1.90, t, { seed: 5 }),
          jogS.pos, jogS.yaw, ss(seg(t, 27.4, 27.55)), { to: jogS });
        else if (t < 29.15) S = jogS;
        else S = A.stepInto(anak.p.G, fixRun(A.run(anak.p.G, path, 2.35, { stride: .95, amp: .85, lean: .24 }), DECKS),
          V(-1.85, DECKS, -2.80), .55, ss(seg(t, 29.15, 29.7)),
          { to: R6.stand(anak.p.G, V(-1.85, DECKS, -2.80), .55, t, { seed: 5, crouch: .88 }) });
        pos = S.pos; }
      else if (t < 34.34) { pos = V(-1.85, DECKS, -2.80); S = R6.stand(anak.p.G, pos, .55, t, { seed: 5, crouch: .88 });
        const sweepYaw = Math.sin((t - 32.76) * 2.6) * .18 * ss(seg(t, 32.76, 33.1));
        const p11a = phase5(t, 30.92) + phase5(t, 31.44) + phase5(t, 31.96) + phase5(t, 32.48) + phase5(t, 33.0) + phase5(t, 33.52) + phase5(t, 34.04); // loop22 peristiwa kal11
        const v53a = env(t, 31.55, 31.69, 31.83, 31.97) + env(t, 32.15, 32.29, 32.43, 32.57); S = { ...S, lean: .38 + p11a * .19 + v53a * .38, bob: (S.bob || 0) + p11a * .09 - v53a * .12, twist: (S.twist || 0) + p11a * .10 + v53a * .27, head: { yaw: sweepYaw + p11a * .30 },
          hands: { L: A.hold({ side: 'L', at: [.22, .1 + p11a * .13, -.3] }).hands.L, R: A.hold({ side: 'R', at: [.22, .1 - p11a * .13, -.3] }).hands.R } }; if (S.pos) S.pos.z += v53a * .32; } // loop35 kal11 drag verb badan burst tap
      else if (t < 37.22) { pos = V(-1.70, DECKS, -2.90); S = R6.stand(anak.p.G, pos, .85, t, { seed: 5, crouch: .92 });
        S = A.react(S, 'jump', t, 35.68 + 9 / 30); if (t > 36.35) // rantai twist +9f
         S = A.over(S, A.armsUp(ss(seg(t, 36.35, 36.85)) * (1 - ss(seg(t, 37.0, 37.22))) * .85)); }
      else if (t < 39.54) { pos = V(-9.85, .72, -5.20); S = R6.sit(anak.p.G, pos, 1.95, .5);
        const swing = Math.sin(t * 4.2);
        S.feet = { L: { ank: V(-9.98, .86 + swing * .09, -4.80), pitch: .4 }, R: { ank: V(-9.72, .86 - swing * .09, -4.80), pitch: .4 } }; }
      else if (t < 42.32) { pos = V(2.45, DECK, -3.05); S = R6.sit(anak.p.G, pos, 1.60, .5);
        const swing = Math.sin(t * 4.4);
        S.feet = { L: { ank: V(2.3, DECK + .16 + swing * .1, -2.62), pitch: .4 }, R: { ank: V(2.62, DECK + .16 - swing * .1, -2.62), pitch: .4 } };
        if (t > 41.7) S = A.react(S, 'cheer', t, 41.76 + 2 / 30, { k: .6 }); }
      else if (t < 45.06) { pos = V(-1.38, DECKS, -3.30); S = R6.stand(anak.p.G, pos, 1.05, t, { seed: 5 }); // loop14
        const cupK = env(t, 42.98, 43.4, 44.6, 45.06); // meniru warga delay 3 frame
        S = { ...S, hands: { L: { mix: [{ a: [.1, .2, -.95] }, { chest: [.26, .06, -.28], kind: 'open' }, cupK] },
                             R: { chest: [.26, -.06, -.28], kind: 'open' } } }; } // loop42 penunjuk fragmen tepi makro dicabut dua tangan cup
      else if (t < 48.1) { pos = V(2.15, DECKS, -3.00); S = R6.stand(anak.p.G, pos, 2.00, t, { seed: 5 });
        const mimicK = env(t, 46.72, 46.95, 47.45, 47.75);
        S = { ...S, lean: .42 + mimicK * .14 + env(t, 46.70, 46.92, 47.35, 47.65) * .24, bob: (S.bob || 0) - env(t, 46.70, 46.92, 47.35, 47.65) * .08, twist: (S.twist || 0) + env(t, 46.70, 46.92, 47.35, 47.65) * .16, hands: {
          L: { mix: [{ a: [.55, .3, -.55], kind: 'open' }, { chest: [.26, .08, -.30], kind: 'open' }, mimicK] },
          R: { mix: [{ a: [.55, .3, -.55], kind: 'open' }, { chest: [.26, .08, -.30], kind: 'open' }, mimicK] } } }; }
      else { pos = V(-3.45, DECKS, -2.75); S = R6.stand(anak.p.G, pos, 1.5, t, { seed: 5 }); S = A.over(S, A.wave(t, { side: 'R', k: .7 })); }
      anak.draw(S, t, t < 27.4 ? [-4.55, .35, -.85] : t < 34.34 ? bellyPt.toArray() : t < 37.22 ? [.55, 2.18, -3.55] : t < 39.54 ? [-8.65, 1.9, -4.55] : t < 42.32 ? [4.15, 2.25, -4.05] : t < 45.06 ? [-.85, 2.25, -3.55] : [1.05, .5, -.65]); }
    // ── WARGA dipindai: bangku/berdiri tengah, torso ke kamera miring ──
    { const pos = t < 34.34 ? V(-.75, DECKS, -3.55) : t < 37.22 ? V(.55, DECKS, -3.55) : t >= 45.06 && t < 48.1 ? V(-1.55, DECKS, -3.95) : V(-.85, DECKS, -3.55);
      let S = R6.stand(warga.p.G, pos, 1.32, t, { seed: 13 });
      const liftK = env(t, 31.9, 32.4, 34.2, 34.34);
      S = { ...S, hands: { L: { mix: [{ a: [.08, .2, -.98] }, { chest: [.3, .22, -.32], kind: 'grip' }, liftK] },
                           R: { a: [.08, .2, -.98], kind: 'fist' } } };
      if (t >= 30.66 && t < 34.34) { const p11w = phase5(t, 30.92) + phase5(t, 31.44) + phase5(t, 31.96) + phase5(t, 32.48) + phase5(t, 33.0) + phase5(t, 33.52) + phase5(t, 34.04);
        S = { ...S, lean: (S.lean || 0) + p11w * .012, bob: (S.bob || 0) + p11w * .009, // loop23 warga reaksi tap naik, belly tetap dekat gelTip
          head: { yaw: Math.sin((t - 32.76) * 2.6) * .30 * ss(seg(t, 32.76, 33.1)) + p11w * .50 } }; } // loop35 warga kepala reaksi tap burst
      if (t >= 34.34 && t < 37.22) { const p12 = phase5(t, 34.62) + phase5(t, 35.14) + phase5(t, 35.66) + phase5(t, 36.10); S = { ...S, bob: (S.bob || 0) + Math.sin(t * 2.6) * .030 - p12 * .030, lean: (S.lean || 0) + Math.sin(t * 2.1 + 1) * .075 + p12 * .16, twist: (S.twist || 0) + p12 * .13 }; S = A.react(S, 'gasp', t, 35.88); // loop48 ev kal12 gasp warga hidup lagi pelvis sebelum tangan Astra lapis3
        const bellyK = env(t, 36.15, 36.62, 37.0, 37.22);
        S.hands = { ...S.hands, R: { mix: [{ a: [.08, .2, -.98] }, { chest: [.24, .10, -.40], kind: 'open', palmB: [-1, 0, 0] }, bellyK] } };
        if (t > 36.58) S = A.over(S, A.laugh(t, { k: env(t, 36.58, 36.95, 37.05, 37.22) * .85 })); S.Ekeep = true; } // loop28iter3 laugh twist p90 kal12
      if (t >= 42.32 && t < 45.06) { const breathe = Math.sin(t * 3.1) * .04, press15 = Math.max(0, Math.sin((t - 43.24) * 3.2)) * ss(seg(t, 43.24, 44.26));
        S = { ...S, bob: (S.bob || 0) + breathe - press15 * .10 - reactPulse(t, 42.65, .10, .38, .5) - reactPulse(t, 43.55, .19, .34, .5) - reactPulse(t, 44.45, .24, .38, .5) - reactPulse(t, 44.62, .13, .30, .5) - reactPulse(t, 44.88, .14, .30, .5), lean: (S.lean || 0) + press15 * .30 + reactPulse(t, 43.10, .11, .38, .5) + reactPulse(t, 43.95, .27, .34, .5) + reactPulse(t, 44.52, .20, .32, .5), twist: (S.twist || 0) + Math.sin((t - 43.24) * 3.2) * .11 * ss(seg(t, 43.24, 44.26)), hands: { L: { chest: [.38 + press15 * .07, .46, -.78], kind: 'wave', spread: .8, curl: .55 + press15 * .45, palmB: [-1, 0, 0] }, R: { chest: [.40 + press15 * .07, -.42, -.68], kind: 'wave', spread: .8, curl: .55 + press15 * .45, palmB: [-1, 0, 0] } } }; } // loop48 warga menekan limpa curl penuh peristiwa squeeze Astra lapis6
      if (t >= 39.54 && t < 42.32) S = { ...S, bob: (S.bob || 0) + Math.sin(t * 3.4) * .035, lean: (S.lean || 0) + Math.sin(t * 2.7 + 1) * .09, twist: (S.twist || 0) + Math.sin(t * 2.2) * .06 }; // loop52 verb warga Kal14 p90 MAD pelvis lean twist Astra
      warga.draw(S, t, t < 34.34 ? [.15, 2.1, -3.05] : t < 37.22 ? [-.85, 2.2, -3.3] : [.4, 2.4, 2]);
      wargaBellyHand = warga.p.J ? warga.p.J.Mid.clone().addScaledVector(warga.p.J.Fc, .24).addScaledVector(warga.p.J.Lc, -.10).addScaledVector(warga.p.J.Tup, -.09) : V(0, -9, 0);
      bellyPt = warga.p.J ? warga.p.J.Mid.clone().addScaledVector(warga.p.J.Fc, .255).addScaledVector(warga.p.J.Lc, .045 + Math.sin((t - 32.76) * 2.6) * .10 * ss(seg(t, 32.76, 33.1))).addScaledVector(warga.p.J.Tup, -.04) : V(-.75, 2.15, -3.25);
      if (t >= 30.66 && t < 34.34) { const p11b = phase5(t, 30.92) + phase5(t, 31.44) + phase5(t, 31.96) + phase5(t, 32.48) + phase5(t, 33.0) + phase5(t, 33.52) + phase5(t, 34.04); bellyPt.x -= p11b * .075; bellyPt.y += p11b * .012; } } // loop23 belly ikut tap probe persis, kontak gelTip jaga
    // ── TETANGGA DARAT ──
    { let S;
      if (t >= 34.34 && t < 37.22) { S = R6.stand(tetangga.p.G, V(-.55, DECKS, -3.55), 1.42, t, { seed: 15 });
        S = A.over(S, A.hips({ k: 1 - env(t, 35.68, 36.1, 37.22, 37.22) }));
        S = { ...S, hatOff: true, hands: { ...S.hands, L: { a: [.3, .55, -.45], kind: 'grip' } } };
        S = A.react(S, 'flinch', t, 35.68 + 12 / 30, { k: .6 }); S = { ...S, bob: (S.bob || 0) + Math.sin(t * 2.1 + 2) * .013, lean: (S.lean || 0) + Math.sin(t * 1.8) * .028 }; S.hands = { ...S.hands, L: { a: [.3, .55, -.45], kind: 'grip' } }; } // rantai +12f + hold hidup loop8
      else if (t >= 37.22 && t < 39.54) { S = R6.stand(tetangga.p.G, V(-8.7, .88, -4.6), 1.25, t, { seed: 15 }); S = { ...S, bob: (S.bob || 0) + Math.sin(t * 3.1) * .045, lean: (S.lean || 0) + Math.sin(t * 2.3 + 1) * .085, twist: (S.twist || 0) + Math.sin(t * 2.7) * .085 }; // loop23 tetangga hidup Kal13 anti locked, kepala bergerak nyata
        const shrugK = env(t, 38.6, 39.0, 39.35, 39.54);
        S = A.over(S, A.hips({ k: 1 - shrugK }));
        if (shrugK > 0) S = { ...S, hands: { L: { mix: [S.hands.L, { a: [.25, .85, -.25], kind: 'open', palmB: [0, 1, .3] }, shrugK] },
                                             R: { mix: [S.hands.R, { a: [.25, .85, -.25], kind: 'open', palmB: [0, 1, .3] }, shrugK] } },
          head: { yaw: Math.sin(t * 5.2) * .2 * shrugK, pitch: .05 } };
        S = A.react(S, 'flinch', t, 38.32, { k: .6 }); }
      else { S = R6.stand(tetangga.p.G, V(-7.05, DECKS, -3.85), 1.5, t, { seed: 15 }); S = A.over(S, A.hips({ k: .85 })); }
      tetangga.draw(S, t, t < 34.34 ? [0, 2.2, -3.6] : t < 37.22 ? [-.85, 2.25, -3.55] : t < 39.54 ? [-2, 1.6, -1.5] : [0, 2.2, -3.6]); }
    // ── WARGA2 non-penyelam di rak jemur kanan ──
    { let S = R6.stand(warga2.p.G, V(4.15, DECKS, -3.95), 1.95, t, { seed: 17 });
      const flip = Math.sin(t * (Math.PI * 2 / 3.3) + .7); // balik ikan periode 3,3 fase .7
      S = { ...S, lean: .16 + (t >= 37.22 && t < 42.32 ? Math.sin(t * 2.9 + 2) * .06 : 0), head: { yaw: t >= 37.22 && t < 42.32 ? Math.sin(t * 3.3) * .55 : 0 }, hands: { R: { a: [.72, .3, -.35 + flip * (.22 + .30 * env(t, 29.80, 30.10, 32.30, 32.70))], kind: 'open' }, L: { a: [.3, .35, -.8], kind: 'fist' } }, bob: (S.bob || 0) + env(t, 29.85, 30.05, 30.30, 30.55) * .07, lean: (S.lean || 0) + env(t, 29.85, 30.05, 30.30, 30.55) * .22 }; // loop53 verb warga2 antre scanner p90
      if (t >= 39.54 && t < 42.32) { const shrugK = env(t, 41.7, 42.0, 42.2, 42.32);
        if (shrugK > 0) S = { ...S, hands: { L: { mix: [S.hands.L, { a: [.3, .8, -.2], kind: 'open' }, shrugK] },
                                             R: { mix: [S.hands.R, { a: [.3, .8, -.2], kind: 'open' }, shrugK] } } };
        if (t > 41.76) S = A.over(S, A.laugh(t, { k: env(t, 41.76, 42.0, 42.25, 42.32) * .8 })); S.Ekeep = true; }
      warga2.draw(S, t, [4.6, 2.7, -4.55]); }
    // ── PENELITI: tiba beat 10, berlutut probe beat 11, menunjuk twist ──
    { let S;
      if (t < 27.4) { S = R6.stand(peneliti.p.G, V(3.6, DECKS, -2.95), 2.6, t, { seed: 11 }); }
      else if (t < 28.18) { // loop8 jog masuk berhenti sebelum still makro
        const jogS = fixRun(A.run(peneliti.p.G, q => V(3.6 - q * .72, DECKS, -2.95 - q * .1), trapU(seg(t, 27.45, 28.18)) * 3.4, { stride: 1.35, amp: .8, lean: .22 }), DECKS);
        S = t < 27.55 ? A.stepInto(peneliti.p.G, R6.stand(peneliti.p.G, V(3.6, DECKS, -2.95), 2.6, t, { seed: 11 }),
          jogS.pos, jogS.yaw, ss(seg(t, 27.4, 27.55)), { to: jogS }) : jogS; }
      else if (t < 28.72) { const stop = fixRun(A.run(peneliti.p.G, q => V(3.6 - q * .72, DECKS, -2.95 - q * .1), 3.4, { stride: 1.35, amp: .8, lean: .22 }), DECKS);
        S = A.stepInto(peneliti.p.G, stop, V(1.08, DECKS, -3.18), 1.92, ss(seg(t, 28.18, 28.72)),
          { to: R6.stand(peneliti.p.G, V(1.08, DECKS, -3.18), 1.92, t, { seed: 11 }) }); }
      else if (t < 30.66) { S = R6.stand(peneliti.p.G, V(1.08, DECKS, -3.18), 1.92, t, { seed: 11 }); // loop13 peneliti tatapan ke kamera, yaw aman kaki
        const pointK = env(t, 28.48, 28.8, 29.5, 29.9);
        S = A.over(S, A.point([.72, DECK + .85, -3.86], { side: 'L', k: pointK }));
        S = { ...S, hands: { ...S.hands, R: { a: [.35, .25, -.7], kind: 'grip' } } };
        if (t > 29.54) S = { ...S, head: { yaw: Math.sin(t * 4.6) * .14 * env(t, 29.54, 29.8, 30.3, 30.66), pitch: .04 } }; }
      else if (t < 34.34) { // berlutut dekat warga; probe di tangan (hold+inHand), kepala ke bellyPt joint warga
        const kneelS = R6.kneel(peneliti.p.G, V(-.02, DECKS, -2.92), 2.05, 1, 'R');
        if (t < 31.3) S = A.stepInto(peneliti.p.G, R6.stand(peneliti.p.G, V(1.08, DECKS, -3.18), 1.92, t, { seed: 11 }),
          V(-.02, DECKS, -2.92), 2.05, ss(seg(t, 30.66, 31.3)), { to: kneelS });
        else S = kneelS;
        const reachK = ss(seg(t, 31.95, 32.45)); // loop26 probe kontak perut dulu, sweep/tap sesudahnya
        // jalur grip keyframe murni t (kontak.md 3.3: tidak membaca bellyPt);
        // konstanta dituning dari staging warga (-.75,DECKS,-3.55) yaw 1.32
        const sweep = Math.sin((t - 32.76) * 2.6) * ss(seg(t, 32.76, 33.1));
        const p11 = phase5(t, 30.92) + phase5(t, 31.44) + phase5(t, 31.96) + phase5(t, 32.48) + phase5(t, 33.0) + phase5(t, 33.52) + phase5(t, 34.04); // loop22 tap probe tiap 0,52 dtk ev>=1,58
        const gripPath = V(-.503 + .097 * sweep - p11 * .075, 2.206 + p11 * .012, -3.227 - .025 * sweep); // loop23 tap tekan -x 75mm (pulse +x flip siku IK, palm meleset 87mm terbukti lokal)
        probeGrip.copy(V(-.30, DECK + .62, -3.08)).lerp(gripPath, reachK);
        const v53p = env(t, 31.62, 31.76, 31.90, 32.04) + env(t, 32.22, 32.36, 32.50, 32.64); S = { ...S, lean: .36 - p11 * .13 + v53p * .34, bob: (S.bob || 0) + p11 * .04 - v53p * .10, twist: (S.twist || 0) + v53p * .24, head: { yaw: Math.sin((t - 32.76) * 2.6) * .26 * ss(seg(t, 32.76, 33.1)) + p11 * .26, pitch: .10 + p11 * .14 }, hands: { R: { grip: probeGrip, kind: 'grip', pole: screenPole(1, camRightAt(t), .5, 1.3) }, L: { aim: [.72, DECK + .8, -3.86], kind: 'point' } } }; if (S.pos) S.pos.z += v53p * .28; } // loop38 probe elbow keluar kanan-bawah sapuan menekan badan
      else if (t < 37.22) { S = R6.stand(peneliti.p.G, V(-0.05, DECKS, -4.15), 1.25, t, { seed: 11 }); S = { ...S, lean: .18 + .22 * env(t, 35.68, 35.95, 36.8, 37.22), hands: { R: { mix: [{ a: [.1, .2, -.95], kind: 'open' }, { aim: [.30, 1.86, -2.60], kind: 'point' }, env(t, 35.68, 35.92, 36.9, 37.22)] }, L: { a: [.1, .2, -.95], kind: 'open' } } }; // loop19 hold twist: peneliti tunjuk chip BAJO, badan condong
        S = A.over(S, A.point([.55, 2.18, -3.4], { side: 'R', k: env(t, 35.55, 35.72, 36.95, 37.22) }));
        if (t > 36.58) S = A.over(S, A.nod(seg(t, 36.58, 37.15), { n: 2, amp: .12 }));
        S = { ...S, hands: { ...S.hands, L: { a: [.32, .28, -.72], kind: 'grip' } } };
        S = A.react(S, 'lean', t, 35.68, { k: .8 }); }
      else if (t < 42.32) { S = R6.stand(peneliti.p.G, t < 39.54 ? V(1.15, DECKS, -3.25) : V(.95, DECKS, -3.30), t < 39.54 ? 2.9 : .85, t, { seed: 11 });
        S = A.over(S, A.point(t < 39.54 ? [-8.6, 1.95, -4.55] : [4.15, 2.25, -4.0], { side: 'R', k: .75 }));
        if (t > 41.4) S = A.over(S, A.nod(seg(t, 41.4, 42.2), { n: 2, amp: .14 })); }
      else if (t < 45.06) { S = R6.stand(peneliti.p.G, V(.55, DECKS, -3.15), 1.95, t, { seed: 11 });
        const cupK = env(t, 42.88, 43.3, 43.6, 43.95);
        S = { ...S, hands: { L: { mix: [{ a: [.15, .25, -.9] }, { chest: [.28, .07, -.26], kind: 'open' }, cupK] },
                             R: { mix: [{ a: [.15, .25, -.9] }, { chest: [.28, .07, -.26], kind: 'open' }, cupK] } } };
        if (t > 43.74) S = A.over(S, A.point([-.7 + Math.sin(t * 2.2) * .06, 2.32 + Math.sin(t * 2.2) * .12, -3.42], { side: 'R', k: env(t, 43.74, 44.05, 44.85, 45.06) })); }
      else { S = R6.stand(peneliti.p.G, V(1.15, DECKS, -3.25), 1.3, t, { seed: 11 }); }
      if (t >= 27.4 && t < 28.38 && S.pos) { // tangan R bar handle scanner (kontak 3.2)
        const settleH = ss(seg(t, 27.98, 28.22)); // loop11 scanner duduk sebelum makro t28.32
        const carryH = V(S.pos.x - .38, DECK + .48, S.pos.z + .30).lerp(V(.72, DECK + .554, -3.86), settleH);
        const handlePt = carryH.clone().add(V(0, .48, 0));
        S = { ...S, hands: { ...S.hands, R: { bar: { p: handlePt, d: V(Math.cos(2.2), 0, Math.sin(2.2)), len: .2 }, p: handlePt, kind: 'grip' } } };
        peneliti._scanHandle = handlePt; }
      peneliti.draw(S, t, t < 28.20 ? [.72, DECK + .85, -3.86] : t < 30.66 ? [-.3, 2.05, .4] : t < 34.34 ? bellyPt.toArray() : t < 37.22 ? [-.85, 2.25, -3.55] : t < 39.54 ? [-8.65, 1.9, -4.55] : t < 42.32 ? [4.15, 2.25, -4.05] : [-.85, 2.25, -3.55]); } // loop13 tatapan ke kamera Kal10
    // scanner: ditenteng masuk beat10, ditaruh di peti 28,48-28,75, diam sesudahnya
    if (t >= 24.74 && t < 28.75) {
      const settle = ss(seg(t, 27.98, 28.22)); // loop11 settle awal: layar frontal di still Kal10
      const pp = peneliti.S && peneliti.S.pos ? peneliti.S.pos : V(3.6, DECK, -2.95);
      const carryPos = V(pp.x - .38, DECK + .48, pp.z + .30);
      scan.group.position.copy(carryPos).lerp(V(.72, DECK + .554, -3.86), settle);
      scan.group.rotation.set(0, lerp(.55, .12, settle), (1 - settle) * .10); // loop11 layar scanner frontal Kal10
    } else { scan.group.position.set(.72, DECK + .554, -3.86); scan.group.rotation.set(0, .12, 0); }
    scan.group.updateMatrixWorld(true);
    // probe: tangan R beat11, tangan L rendah beat12, holster selain itu
    if (t >= 30.66 && t < 34.34) {
      probe.group.position.copy(probeGrip);
      const dir = V(-.62, .65, -.42).normalize(); // arah probe keyframe staging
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
    const scanOn = ss(seg(t, 27.55, 27.95)); // loop10 scanner menyala makro sejak masuk
    const p11s = t >= 30.66 && t < 34.34 ? Math.max(0, phase5(t, 30.92) + phase5(t, 31.44) + phase5(t, 31.96) + phase5(t, 32.48) + phase5(t, 33.0) + phase5(t, 33.52) + phase5(t, 34.04)) : 0;
    scan.screen.material.emissiveIntensity = scanOn * (2.4 + p11s * 2.2); // loop23 layar denyut tiap tap probe kuat
    scan.power.material.emissiveIntensity = scanOn * 2.2;
    // bekas gel di perut warga sesudah kontak pertama, bertahan beat12
    gelDrops.forEach((d, i) => { const show = t >= 32.76 && t < 37.22 && warga.p.J;
      d.visible = !!show;
      if (show) { const J = warga.p.J;
        d.position.copy(J.Mid).addScaledVector(J.Fc, .26).addScaledVector(J.Lc, -.06 + i * .07).addScaledVector(J.Tup, -.04 + (i % 2) * .03); } });
    // ── ANTREAN PINDAI diagonal kanan: maju berantai 33,46 +0/+3/+6 frame ──
    { const base = [[1.85, -4.02, 2.50], [2.75, -4.42, 2.60], [3.65, -4.02, 2.50]];
      const dest = [[1.38, -4.00], [2.28, -4.40], [3.20, -4.04]];
      queue.forEach((q, i) => { const [bx, bz, yaw] = base[i], t0 = 33.46 + i * 3 / 30; const verb52 = t >= 37.22 && t < 42.32 ? Math.sin(t * 3.1 + i * 2.1) : 0; // loop52 verb antrean p90
        let S;
        if (t >= 27.4 && t < 30.66) { // far timur duduk, belum maju
          S = R6.sit(q.p.G, V(3.55 + i * .85, DECK, -4.40 - (i % 2) * .25), 2.45, .55);
        } else if (i === 0 && t >= 34.34 && t < 37.22) {
          S = R6.stand(q.p.G, V(1.80, DECKS, -4.15), 2.35, t, { seed: q.seed });
          S = { ...S, hands: { L: { head: [.35, .75, .5], kind: 'grip' }, R: { a: [.1, .2, -.95], kind: 'fist' } } };
          S = A.react(S, 'gasp', t, 35.68 + 11 / 30, { k: .7 });
          S.hands = { ...S.hands, L: { head: [.35, .75, .5], kind: 'grip' } };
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
            : R6.stand(q.p.G, V(bx, DECKS, bz), yaw, t, { seed: q.seed });
          S = A.stepInto(q.p.G, from, V(dest[i][0], DECKS, dest[i][1]), yaw, ss(seg(t, t0, t0 + .62)),
            { to: R6.stand(q.p.G, V(dest[i][0], DECKS, dest[i][1]), yaw, t, { seed: q.seed }) });
        } else { const [x, z] = t >= t0 + .62 ? dest[i] : [bx, bz];
          S = R6.stand(q.p.G, V(x, DECKS, z), yaw, t, { seed: q.seed }); }
        if (i === 0 && t >= 30.66 && t < 34.34) S = { ...S, hands: { L: { head: [.35, .75, .5], kind: 'grip' }, R: { a: [.1, .2, -.95], kind: 'fist' } } };
        if (t >= 30.66 && t < 34.34) { const p11q = phase5(t, 30.92 + i * .1) + phase5(t, 31.44 + i * .1) + phase5(t, 31.96 + i * .1) + phase5(t, 32.48 + i * .1) + phase5(t, 33.0 + i * .1) + phase5(t, 33.52 + i * .1) + phase5(t, 34.04 + i * .1);
          S = { ...S, bob: (S.bob || 0) + p11q * .05, lean: (S.lean || 0) + p11q * .09, head: { yaw: p11q * .35 } }; } // loop23 antrean reaksi tap berantai +3 frame/orang
        if (i === 1) S = { ...S, hands: { L: { chest: [.3, .14, -.42], kind: 'open' }, R: { chest: [.3, .14, -.42], kind: 'open' } } };
        if (i === 2) S = { ...S, hands: { R: { a: [.5, .25, -.6], kind: 'grip' }, L: { a: [.1, .2, -.95], kind: 'fist' } } }; // tongkat
        if (verb52) S = { ...S, lean: (S.lean || 0) + verb52 * .06, twist: (S.twist || 0) + verb52 * .07, head: { yaw: verb52 * .65 } }; { const v53q = env(t, 29.85 + i * .07, 30.02 + i * .07, 30.28 + i * .07, 30.50 + i * .07) + env(t, 31.60 + i * .07, 31.77 + i * .07, 32.05 + i * .07, 32.30 + i * .07) + env(t, 33.55 + i * .07, 33.72 + i * .07, 34.00 + i * .07, 34.25 + i * .07); S = { ...S, bob: (S.bob || 0) - v53q * .17, lean: (S.lean || 0) + v53q * .68, twist: (S.twist || 0) + v53q * .42 }; if (S.pos) { S.pos.z += v53q * 1.85; S.pos.x -= v53q * .82; } } // loop54 translasi antre ke kamera p90 pelvis lean twist jendela ketiga
        q.draw(S, t, [-.75, 2.15, -3.4]);
        if (i === 1) { const J = q.p.J, kidPos = J ? J.N.clone().addScaledVector(J.Lc, -.34).add(V(0, -.52, 0)) : V(bx + .3, DECK + .75, bz + .2);
          const swing = Math.sin(t * 3.4);
          queueKid.draw({ pos: V(kidPos.x, DECK + .42, kidPos.z), yaw, hipY: .62, lean: .12, head: { pitch: .1 },
            feet: { L: { ank: V(kidPos.x - .12, DECK + .38 + swing * .06, kidPos.z + .18), pitch: .4 },
                    R: { ank: V(kidPos.x + .14, DECK + .38 - swing * .06, kidPos.z + .18), pitch: .4 } },
            hands: { L: { chest: [.2, .3, -.3], kind: 'open' }, R: { chest: [.2, .3, -.3], kind: 'open' } } }, t, [-.75, 2.15, -3.4]); } }); }
    // ── CARRIER terkunci beat (fix4/crowd.md §5) + kontak handle anti-tautologi ──
    { let S = null, basketPos = null, carrying = false, side = 'R', look = [0, 2.2, -3.6];
      const walkSeg = (x0, x1, z, yBase, tA, tB, jog = false) => {
        const dist = Math.abs(x1 - x0), sDist = trapU(seg(t, tA, tB)) * dist, dirS = x1 >= x0 ? 1 : -1;
        const path = q => V(x0 + dirS * q, yBase, z);
        const ws = jog ? A.run(bg.carrier.p.G, path, sDist, { stride: 1.25, amp: .75, lean: .2 })
          : R6.walk(bg.carrier.p.G, path, sDist, { stride: .92, amp: .9, seed: 27 });
        return { S: ws, x: ws.pos.x, z, yBase, dirS }; };
      const carry = (w, basketY) => { carrying = true; side = w.dirS > 0 ? 'R' : 'L';
        basketPos = V(w.x - w.dirS * .05 + Math.sin(t * 3.1) * .04,
          basketY + Math.abs(Math.sin(t * 3.1)) * .03, w.z + .40);
        look = [w.x + w.dirS * 3, w.yBase + 1.4, w.z]; return w.S; };
      if (t >= 24.74 && t < 27.4) { const w = walkSeg(-2.3, -.9, -4.35, DECKS, 25.9, 27.2); S = carry(w, DECK + .22); look = [-4.55, .5, -.85]; }
      else if (t >= 27.4 && t < 28.2) { const w = walkSeg(-.9, -3.45, -4.05, DECKS, 27.4, 28.2, true); S = carry(w, DECK + .22); }
      else if (t >= 28.2 && t < 30.66) { // loop22 A.load: jongkok angkat keranjang dua tangan kontak sisi >=3 sel, bawa, taruh parkir warung
        const crate22 = { p: V(-3.45, DECK + .04, -3.65), size: [.5, .3, .44] }, deck22 = { p: V(-3.45, DECK + .04, -4.30) };
        const loadAt = u => A.load(bg.carrier.p.G, crate22, deck22, u, { stand: V(-3.90, DECKS, -3.70) });
        if (t < 28.45) { S = A.stepInto(bg.carrier.p.G, R6.stand(bg.carrier.p.G, V(-3.45, DECKS, -3.90), .90, t, { seed: 27 }),
            loadAt(0).pos, loadAt(0).yaw, ss(seg(t, 28.2, 28.45)), { to: loadAt(0) });
          basketPos = V(-3.45, DECK + .22 - .18 * ss(seg(t, 28.2, 28.45)), -3.65); }
        else if (t < 30.30) { S = loadAt(seg(t, 28.45, 30.30)); basketPos = S.crate.p.clone(); }
        else { S = A.stepInto(bg.carrier.p.G, loadAt(1), V(-3.45, DECKS, -3.90), .90, ss(seg(t, 30.30, 30.66)),
            { to: R6.stand(bg.carrier.p.G, V(-3.45, DECKS, -3.90), .90, t, { seed: 27 }) });
          basketPos = V(-3.45, DECK + .04, -4.30); }
        look = [1.15, DECK + 1.4, -3.25]; }
      else if (t >= 37.22 && t < 39.54) { const w = walkSeg(-7.6, -6.9, -6.30, .72, 37.8, 39.3); S = carry(w, .72 + .22); look = [-8.65, 1.9, -4.55]; }
      else if (t >= 39.54 && t < 42.32) { const w = walkSeg(1.6, 2.9, -4.55, DECKS, 40.2, 42.0); S = carry(w, DECK + .22); look = [4.15, 2.25, -4.0]; }
      else if (t >= 45.06 && t < 48.1) { const w = walkSeg(3.4, 4.6, -4.45, DECKS, 45.4, 47.6); S = carry(w, DECK + .22); look = [1.05, .6, -.65]; }
      else { // latar: jalan santai bolak-balik, putar berlangkah (trap di ujung, tanpa teleport yaw)
        const cyc = ((t / 30 + .38) % 1 + 1) % 1, leg = cyc < .5 ? cyc * 2 : 2 - cyc * 2, dirS = cyc < .5 ? 1 : -1;
        const sDist = trapU(leg) * 12.6, x = dirS > 0 ? -6.4 + sDist : 6.2 - sDist;
        const path = q => V(dirS > 0 ? -6.4 + q : 6.2 - q, DECKS, -2.78);
        const ws = R6.walk(bg.carrier.p.G, path, sDist, { stride: .92, amp: .85, seed: 27 });
        const turnK = ss(seg(leg, .94, 1)) * (dirS > 0 ? 1 : -1);
        ws.yaw += turnK * .9;
        const w = { S: ws, x, z: -2.78, yBase: DECKS, dirS }; S = carry(w, DECK + .22); }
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
      const weave = Math.sin(t * (Math.PI * 2 / 2.9) + .8);
      SN = { ...SN, lean: .2, hands: { R: { a: [.68, .3, -.3 + weave * .2], kind: 'grip' }, L: { a: [.62, .42, -.42 - weave * .16], kind: 'open' } } };
      bg.netMan.draw(SN, t, [-2.0, 2.7, -10.9]);
      const cycB = ((t / 13 + .3) % 1 + 1) % 1, legB = cycB < .5 ? cycB * 2 : 2 - cycB * 2, dirB = cycB < .5 ? -1 : 1;
      const sB = trapU(legB) * 3.8, zb = dirB < 0 ? -4.9 - sB : -8.7 + sB;
      const SB = R6.walk(bg.bridgeKid.p.G, q => V(3.2, DECK + .05, dirB < 0 ? -4.9 - q : -8.7 + q), sB, { stride: .54, amp: .9, narrow: true, seed: 31 });
      SB.yaw += ss(seg(legB, .93, 1)) * (dirB < 0 ? 1 : -1) * .8;
      bg.bridgeKid.draw(SB, t, [3.2, DECK + 1.2, zb + dirB * 3]);
      [[bg.warungA, -2.70], [bg.warungB, -1.60]].forEach(([act, x], i) => {
        let SW = R6.sit(act.p.G, V(x, 1.58, -5.55), 1.5, .46);
        const per = i === 0 ? 3.7 : 4.3, ph = i === 0 ? 0 : 1.9; // gelas periode/fase beda
        const lift = env(((t + ph) % per), 0, .5, 1.5, 2.1);
        SW = { ...SW, hands: { R: { mix: [{ a: [.45, .2, -.55], kind: 'grip' }, { head: [.62, .3, -.25], kind: 'grip' }, lift] },
                               L: { a: [.4, .3, -.6], kind: 'open' } } };
        if (i === 0 && t >= 27.4 && t < 30.66) SW = A.over(SW, A.wave(t, { side: 'L', k: env(t, 28.48, 28.8, 29.4, 29.9) * .6 }));
        act.draw(SW, t, t > 27.4 && t < 30.66 ? [1.15, DECK + 1.4, -3.25] : [x, 2.6, -2]); });
      const sanderPos = t >= 39.54 && t < 42.32 ? V(5.95, .02, -4.70) : V(6.9, .02, -5.15);
      let SS = R6.kneel(bg.sander.p.G, sanderPos, 2.30, 1, 'L');
      const scrub = Math.sin(t * (Math.PI * 2 / 1.7) + .3) * (0.35 + 0.65 * env(t % 5.1, 0, .4, 4.2, 5.1)); // gosok 1,7 jeda tiap 3
      SS = { ...SS, lean: .42 + scrub * .20, bob: (SS.bob || 0) + scrub * .03, hands: { R: { a: [.8, .25, -.25 + scrub * .3], kind: 'open' }, L: { a: [.65, .45, -.5], kind: 'open' } } };
      bg.sander.draw(SS, t, [5.9, .8, -5.6]);
      const weaverPos = t >= 39.54 && t < 42.32 ? V(-1.85, DECK, -4.45) : V(-6.35, DECK, -4.05);
      let SWE = R6.sit(bg.weaver.p.G, weaverPos, 1.35, .48);
      const sew = Math.sin(t * (Math.PI * 2 / 2.9) + 1.4); // sulam periode 2,9 fase 1,4
      SWE = { ...SWE, lean: .22, hands: { R: { chest: [.34, .16, -.3 + sew * .14], kind: 'grip' }, L: { chest: [.34, .16, -.38 - sew * .1], kind: 'open' } } };
      bg.weaver.draw(SWE, t, [weaverPos.x, DECK + .7, weaverPos.z + .65]);
      let SK = R6.stand(bg.windowKid.p.G, V(5.7, 1.64, -10.55), 1.5, t, { seed: 41 });
      SK = A.over(SK, A.wave(t, { side: 'R', k: env(t, 26.55, 26.8, 27.3, 27.6) })); // wave sekali 26,55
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
      } else if (boatWorld(t)) {
        // dunia perahu/air: hanya ayah+anak; crowd/scanner/probe OFF (set_perahu)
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
      diaW = lerp(.34, .51, grow) + Math.sin(Math.min(1, grow) * Math.PI) * .012; rulerW = ss(seg(t, 36.58, 36.9)); } // loop14
    else if (t >= 37.22 && t < 42.32) { kW = .55; diaW = .51; } // loop14
    else if (t >= 42.32 && t < 45.06) { kW = 1; diaW = .80; // loop38 makro limpa hold plateau bukan pulse
      flowW = ss(seg(t, 43.24, 44.26)); sweepW = -.85; rulerW = ss(seg(t, 43.6, 44.0)); }
    const snap15 = (t >= 42.32 && t < 45.06) ? .13 * env(t, 42.68, 42.78, 42.94, 43.12) + .17 * env(t, 43.66, 43.74, 43.86, 44.02) + .14 * env(t, 44.64, 44.74, 44.88, 45.02) : 0; // loop39iter3 ev kal15 snap i14 pisah plateau
    const sqW = env(t, 43.74, 44.10, 44.62, 44.92); placeXray(xrWarga, warga, { k: kW, dia: diaW * (1 + .32 * env(t, 43.2, 43.74, 44.85, 45.06) + .08 * sqW + snap15 + .12 * env(t, 44.35, 44.50, 44.60, 44.78)), sweepX: sweepW, gateK: gateW, flow: flowW, t, squeeze: 1 - .44 * sqW, rulerK: rulerW, tall: 1 + 2.15 * env(t, 43.2, 43.74, 44.85, 45.06) + snap15 * .6 }); // loop55 tall organ turun bukan papan selancar h tetap di atas lantai
    // tetangga: hanya beat 12–13, Ø0,23, denyut sekali beat 13
    let kT = 0; const diaT = .34 * (t >= 37.96 && t < 38.7 ? 1 + Math.sin((t - 37.96) / .74 * Math.PI) * .20 : 1); // loop11 skala limpa Kal13 terbaca // loop14
    if (t >= 34.34 && t < 39.54) kT = ss(seg(t, 34.34, 34.7)) * (1 - ss(seg(t, 39.25, 39.54)));
    placeXray(xrTetangga, tetangga, { k: kT, dia: diaT, t, rulerK: t >= 34.34 && t < 37.22 ? ss(seg(t, 36.58, 36.9)) : t >= 37.22 && t < 39.54 ? ss(seg(t, 37.7, 38.0)) : 0 });
    // warga2: samar lalu menyala "tetap besar" 41,76
    const k2 = t >= 39.54 && t < 42.32 ? .3 + .7 * ss(seg(t, 41.4, 41.9)) : 0;
    placeXray(xrWarga2, warga2, { k: k2, dia: .51, t }); // loop14 tetap besar 1,5x
    // ayah beat 16: memeras 1→0,72 sinkron "memerasnya" 46,42, aliran menguat
    let kA = 0, squeeze = 1, flowA = 0;
    if (t >= 45.06 && t < 48.1) { kA = ss(seg(t, 45.15, 45.6));
      squeeze = 1 - .78 * pressK; // loop14 peras gepeng peristiwa penuh // loop13 peras gepeng peristiwa, bukan band
      flowA = .55 + 1.35 * ss(seg(t, 46.42, 47.0)); } // loop14 aliran O2 menyembur saat peras
    placeXray(xrAyah, ayah, { k: kA, dia: .63, flow: flowA, t, squeeze }); // loop14 limpa Kal16 makro // loop11 limpa Kal16 makro
    // dua chip rasio HANYA beat 12, pop di kata "lima" 35,68, diam, urutan ikut tubuh
    const chipK = t >= 34.34 && t < 37.22 ? ss(seg(t, 35.68, 35.92)) * (1 - ss(seg(t, 37.02, 37.22))) : 0;
    const chipK13 = t >= 37.22 && t < 39.54 ? ss(seg(t, 37.45, 37.7)) * (1 - ss(seg(t, 39.25, 39.54))) : 0; // loop10 chip skala Kal13
    chipDarat.material.opacity = Math.max(chipK, chipK13); chipDarat.visible = Math.max(chipK, chipK13) > .01;
    chipDarat.scale.set(.34, .34, 1); // loop24 rasio skala <=.34 canvas 768x192
    if (chipK13 > .01) chipDarat.position.set(xrTetangga.spleenPos.x + .72, xrTetangga.spleenPos.y + .30, xrTetangga.spleenPos.z + .65); // loop31 chip darat ikatan pendek lepas wajah
    else chipDarat.position.set(-.60, 2.20, -2.60); // loop40iter3 DARAT D utuh dalam frame t36
    chipBajo.material.opacity = chipK; chipBajo.visible = chipK > .01;
    chipBajo.scale.set(.34, .34, 1); // loop24 rasio skala <=.34
    chipBajo.position.set(.28, 1.98, -2.60); // loop21 sebaris DARAT
    fgCrates.visible = t >= 27.40 && t < 37.22; fgCrates.position.y = -.02; fgCrates.position.z = t < 30.66 ? .35 : 1.18; fgCrates.scale.setScalar(1.02); // loop21 foreground scanner mundur crowding turun
    leadDarat.set(chipDarat.position.clone().add(V(.10, .10, 0)), xrTetangga.spleenPos.clone().add(V(-.02, -.16, 0)), Math.max(chipK, chipK13));
    leadBajo.set(chipBajo.position.clone().add(V(-.10, .10, 0)), xrWarga.spleenPos.clone().add(V(.02, -.18, 0)), chipK);
    // chip O2 beat 15-16, bar naik sinkron aliran/memeras
    const o2K = (t >= 42.32 && t < 48.1) ? ss(seg(t, 43.24, 43.6)) * (1 - ss(seg(t, 47.85, 48.1))) : 0;
    chipO2sp.material.opacity = o2K; chipO2sp.visible = o2K > .01;
    if (t < 45.06) { const o2pop = .34 * (1 + .12 * env(t, 43.66, 43.74, 43.86, 44.02)); chipO2sp.scale.set(o2pop, o2pop, 1); // loop39iter3 ev kal15 O2 pop i14 HUD tegas
      chipO2sp.position.set(xrWarga.spleenPos.x + .36, xrWarga.spleenPos.y + .60, xrWarga.spleenPos.z + .30); // loop42 HUD O2 warga keluar balik limpa makro
      chipO2sp.userData.redraw(Math.min(.85, ss(seg(t, 43.24, 43.60)) * .30 + ss(seg(t, 43.90, 44.02)) * .28 + ss(seg(t, 44.74, 44.86)) * .27)); // loop39iter2 O2 bar step selaras snap
      leadO2.set(chipO2sp.position.clone().add(V(-.10, -.08, 0)), xrWarga.spleenPos.clone().add(V(.08, .18, 0)), o2K); }
    else { chipO2sp.scale.set(.34, .34, 1); // loop40 O2 ayah skala tegas masuk frame
      chipO2sp.position.set(xrAyah.spleenPos.x + .38, xrAyah.spleenPos.y + .30, xrAyah.spleenPos.z + .34); // loop55 O2 ayah clamp0 margin pra-klem di atas enam px
      chipO2sp.userData.redraw(.85 - .50 * ss(seg(t, 46.42, 47.6)));
      leadO2.set(chipO2sp.position.clone().add(V(-.12, -.07, 0)), xrAyah.spleenPos, o2K); } // loop30 tick O2 ayah tepi pelat ikatan
    { const cam = ctx.camera; cam.updateMatrixWorld(); const e = cam.matrixWorld.elements, cR = V(e[0], e[1], e[2]), cU = V(e[4], e[5], e[6]), cF = V(-e[8], -e[9], -e[10]); // loop42 HUD klem proyeksi layar basis kamera
      const pxOf = p => { const q = p.clone().project(cam); return [(q.x * .5 + .5) * 1080, (-q.y * .5 + .5) * 1920]; }; // loop42 proyeksi px HUD dump ROI
      const bboxOf = (pos, w, h) => { const pts = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => pxOf(pos.clone().addScaledVector(cR, a * w / 2).addScaledVector(cU, b * h / 2))); // loop42 bbox pelat empat sudut proyeksi
        return [Math.round(Math.min(...pts.map(p => p[0]))), Math.round(Math.min(...pts.map(p => p[1]))), Math.round(Math.max(...pts.map(p => p[0]))), Math.round(Math.max(...pts.map(p => p[1])))]; };
      let clampDx = 0, clampDy = 0, o2Pre = null;
      if (chipO2sp.visible) { const bb = bboxOf(chipO2sp.position, chipO2sp.scale.x, chipO2sp.scale.x / 2.4); o2Pre = bb; // loop55 bbox O2 pra-klem margin terukur glyph utuh
        const dx = bb[0] < 40 ? 40 - bb[0] : bb[2] > 1010 ? 1010 - bb[2] : 0, dy = bb[1] < 120 ? 120 - bb[1] : bb[3] > 1500 ? 1500 - bb[3] : 0;
        if (dx || dy) { const dist = chipO2sp.position.clone().sub(cam.position).dot(cF), mpp = 2 * dist * Math.tan(cam.fov * Math.PI / 360) / 1920; // loop42 meter per px klem HUD
          chipO2sp.position.addScaledVector(cR, dx * mpp).addScaledVector(cU, -dy * mpp); clampDx = dx; clampDy = dy; } }
      const boxPxObj = o => { if (!o) return null; o.updateWorldMatrix(true, true); const bb = new THREE.Box3().setFromObject(o); if (!isFinite(bb.min.x)) return null; const pts = []; for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) pts.push(pxOf(V(x, y, z))); return [Math.round(Math.min(...pts.map(q => q[0]))), Math.round(Math.min(...pts.map(q => q[1]))), Math.round(Math.max(...pts.map(q => q[0]))), Math.round(Math.max(...pts.map(q => q[1])))]; }; // loop52 bbox objek proyeksi delapan sudut
      const boxPxNamed = nm => boxPxObj(ctx.scene.getObjectByName(nm)); // loop52 dump bbox bernama warung lepa
      const houseBboxes = () => { const out = {}; village.group.traverse(o => { if (o.name && (o.name.startsWith('rumah') || o.name === 'warung' || o.name === 'surau kecil' || o.name === 'gudang kopra')) out[o.name] = boxPxObj(o); }); return out; }; // loop52 dump houseBbox gate0 tabel9
      const organRows = () => { const bb = bboxOf(xrWarga.spleenPos, xrWarga.spleen.scale.x, xrWarga.spleen.scale.y * .62); return { bbox: bb, w: bb[2] - bb[0], h: bb[3] - bb[1] }; }; // loop52 organMaskRows proksi bbox organ dump
      const gk = env(t, 43.2, 43.74, 44.70, 45.06); // loop42 glove fg plateau makro saja
      gloveFg.forEach((sp, i) => { const J = warga.p.J, pa = J && (i ? J.paR : J.paL); sp.visible = gk > .01 && !!pa; sp.material.opacity = gk; // loop42 glove fg ikut telapak warga squeeze
        if (pa) { const sqK = env(t, 43.74, 44.10, 44.62, 44.92); const gt = xrWarga.spleenPos.clone().addScaledVector(cR, .07 + (i ? 1 : -1) * (.38 - .30 * sqK)).addScaledVector(cU, .02 + .04 * sqK); sp.position.copy(pa).lerp(gt, gk).addScaledVector(cF, -.30); sp.scale.set(.47 * (1 + .10 * sqK), .47 * (1 - .30 * sqK), 1); sp.material.rotation = (i ? -1 : 1) * (.55 + .45 * sqK); } }); // loop55 glove dua sisi tengah organ squeeze masuk gepeng terbaca
      if (typeof window !== 'undefined') window.__bajoHudDump = { t, cam: { W: 1080, H: 1920, proj: cam.projectionMatrix.elements.slice(), view: cam.matrixWorldInverse.elements.slice() }, // loop42 dump HUD ROI alpha aktual harness
        tags: { o2: { bboxPx: bboxOf(chipO2sp.position, chipO2sp.scale.x, chipO2sp.scale.x / 2.4), bboxPrePx: o2Pre, marginPrePx: o2Pre ? 1010 - o2Pre[2] : null, opacity: o2K, visible: chipO2sp.visible, clampDxPx: clampDx, clampDyPx: clampDy },
          darat: { bboxPx: bboxOf(chipDarat.position, .34, .085), opacity: chipDarat.material.opacity, visible: chipDarat.visible },
          bajo: { bboxPx: bboxOf(chipBajo.position, .34, .085), opacity: chipBajo.material.opacity, visible: chipBajo.visible },
          depth: { bboxPx: bboxOf(hudDepth.sprite.position, .26 * hudDepth.sprite.scale.x, .0975 * hudDepth.sprite.scale.y), opacity: hudDepth.sprite.material.opacity, visible: hudDepth.sprite.visible, text: hudDepth.sprite.userData.text || '', anchorPx: hudDepth.sprite.userData.anchorPos ? pxOf(hudDepth.sprite.userData.anchorPos).map(Math.round) : null, tickEndPx: hudDepth.sprite.userData.tickEndPos ? pxOf(hudDepth.sprite.userData.tickEndPos).map(Math.round) : null, tickGapPx: hudDepth.sprite.userData.anchorPos && hudDepth.sprite.userData.tickEndPos ? Math.round(Math.hypot(pxOf(hudDepth.sprite.userData.anchorPos)[0] - pxOf(hudDepth.sprite.userData.tickEndPos)[0], pxOf(hudDepth.sprite.userData.anchorPos)[1] - pxOf(hudDepth.sprite.userData.tickEndPos)[1]) * 10) / 10 : null, faktor: hudDepth.sprite.userData.faktor || null, kJarak: hudDepth.sprite.userData.kJarak || null }, // loop55 dump depth anchor tickGap faktor lantai gerbang
          time: { bboxPx: bboxOf(hudInfo.sprite.position, .26 * hudInfo.sprite.scale.x, .0975 * hudInfo.sprite.scale.y), opacity: hudInfo.sprite.material.opacity, visible: hudInfo.sprite.visible, text: hudInfo.sprite.userData.text || '', anchorPx: hudInfo.sprite.userData.anchorPos ? pxOf(hudInfo.sprite.userData.anchorPos).map(Math.round) : null, tickEndPx: hudInfo.sprite.userData.tickEndPos ? pxOf(hudInfo.sprite.userData.tickEndPos).map(Math.round) : null, tickGapPx: hudInfo.sprite.userData.anchorPos && hudInfo.sprite.userData.tickEndPos ? Math.round(Math.hypot(pxOf(hudInfo.sprite.userData.anchorPos)[0] - pxOf(hudInfo.sprite.userData.tickEndPos)[0], pxOf(hudInfo.sprite.userData.anchorPos)[1] - pxOf(hudInfo.sprite.userData.tickEndPos)[1]) * 10) / 10 : null, faktor: hudInfo.sprite.userData.faktor || null, kJarak: hudInfo.sprite.userData.kJarak || null } }, // loop55 dump time anchor tickGap faktor lantai gerbang
        spleenPx: { warga: pxOf(xrWarga.spleenPos).map(Math.round), ayah: pxOf(xrAyah.spleenPos).map(Math.round) },
        facePx: { warga: warga.p.J ? pxOf(warga.p.J.Hc).map(Math.round) : null, ayah: ayah.p.J ? pxOf(ayah.p.J.Hc).map(Math.round) : null },
        glovePx: gloveFg.map(sp => pxOf(sp.position).map(Math.round)), gloveBbox: gloveFg.map(sp => bboxOf(sp.position, sp.scale.x, sp.scale.y)), gloveInkBbox: gloveFg.map(sp => bboxOf(sp.position, sp.scale.x * .67, sp.scale.y * .78)), organBbox: bboxOf(xrWarga.spleenPos, xrWarga.spleen.scale.x, xrWarga.spleen.scale.y * .62), wm: { alpha: alphaState(t).wm, display: alphaState(t).wmDisplay }, // loop47 dump organ+glove ink nol absen
        warungBbox: boxPxNamed('warungBajo'), lepaBbox: boxPxNamed('lepaName'), houseBbox: houseBboxes(), headBbox: { warga: warga.p.J ? bboxOf(warga.p.J.Hc, .34, .34) : null, ayah: ayah.p.J ? bboxOf(ayah.p.J.Hc, .34, .34) : null, anak: anak.p.J ? bboxOf(anak.p.J.Hc, .30, .30) : null }, organMaskRows: organRows(), // loop52 dump bbox gate0 fragmen head organ rows
        subj: { ayah: ayah.p.J ? { px: pxOf(ayah.p.J.Hc).map(v => Math.round(v * 10) / 10), dist: Math.round(ayah.p.J.Hc.distanceTo(cam.position) * 1000) / 1000 } : null, anak: anak.p.J ? { px: pxOf(anak.p.J.Hc).map(v => Math.round(v * 10) / 10), dist: Math.round(anak.p.J.Hc.distanceTo(cam.position) * 1000) / 1000 } : null, gog: { px: pxOf(focusPts.gog).map(v => Math.round(v * 10) / 10), dist: Math.round(focusPts.gog.distanceTo(cam.position) * 1000) / 1000 } } }; } // loop43 dump perpindahan subjek layar jarak warn
    if (typeof window !== 'undefined') window.__bajoHudAlpha = { t, o2: o2K, o2Pos: chipO2sp.position.toArray(), o2Scale: chipO2sp.scale.x, o2Visible: chipO2sp.visible,
      darat: Math.max(chipK, chipK13), daratPos: chipDarat.position.toArray(), bajo: chipK, bajoPos: chipBajo.position.toArray(),
      depth: hudDepth.sprite.material.opacity, depthPos: hudDepth.sprite.position.toArray(), depthScale: hudDepth.sprite.scale.x,
      time: hudInfo.sprite.material.opacity, timePos: hudInfo.sprite.position.toArray(), timeScale: hudInfo.sprite.scale.x,
      spleenWarga: xrWarga.spleenPos.toArray(), spleenAyah: xrAyah.spleenPos.toArray() }; // loop41 HUD ROI alpha aktual diekspos harness
  }

  const api = {
    dur: L.DUR, camAt, alphaAt: alphaState, // loop19 alpha endcard/watermark terukur per frame
    cuts: [
      { t: 3.9, why: 'detail kacamata -> wide analogi lima jam (kata lima)' },
      { t: 5.66, why: 'analogi sore -> pagi sungguhan ikat kacamata (kata Pagi)' },
      { t: 22.28, why: 'bawah air -> permukaan beat 8 (kata Orang)' },
      { t: 24.74, why: 'perahu -> kampung di bawah glint jembatan (kal.9)' },
      { t: 30.66, why: 'peneliti tiba -> insert makro scanner+probe (kal.10/11)' },
      { t: 34.34, why: 'detail pindai -> frontal dua tubuh x-ray (twist kal.12)' },
      { t: 37.22, why: 'kampung -> tetangga darat (kontras tempat kal.13)' },
      { t: 39.54, why: 'darat -> kampung wide (bukti jumlah kal.14)' },
      { t: 42.32, why: 'wide rak ikan -> makro torso warga (kal.15; cut terdaftar, staging makro terpisah)' },
      { t: 45.06, why: 'makro limpa -> ayah di air di bawah dip-to-dark (kal.16)' },
      { t: 48.1, why: 'memeras -> wide sore perahu sama (kata Sore)' },
    ],
    noDof: [],
    _lastKey: null,
    update(ts, tc) { const tsRaw = ts, tcRaw = tc; this._tcRaw = tcRaw; // loop50iter1 kamera+focus waktu asli lepas warp, scene tetap tw35
      { const W35 = [1.50, 4.45, 52.45, 6.20, 12.15, 15.90, 17.25, 19.85, 22.80, 23.75, 31.15, 32.35, 34.95, 38.55, 40.35, 42.95, 45.85, 47.10, 53.60, 55.85] // iter17 jendela49,90/50,95 cabut spike kal17/18; // iter14 ev kal12 jendela35,95 cabut, tambah 6,20/49,90/53,60 p90 // loop35 REK O jendela burst verb+hold (kal18 dicabut ev)
        const S35 = W35; // loop50iter4 semua jendela lunak slope 0,53-1,34 sesudah enam jendela iter2 tahan
        const tw35 = t => { let o = 0; for (const a of W35) { if (t <= a || t >= a + .92) continue; const soft = S35.includes(a), u = seg(t, a + (soft ? .60 : .44), a + .92), v = seg(t, a, a + (soft ? .60 : .44)), off = soft ? .15 : .38; o += off * ((v - Math.sin(2 * Math.PI * v) / (2 * Math.PI) * .35) - u); } return t + o; }; // loop50iter2 tanpa kompensasi madK phase5
        ts = tw35(ts); tc = tw35(tc); }
      const key = ts + '/' + tc;
      if (this._lastKey === key) return; this._lastKey = key;
      const t = tc, C = camAt(tsRaw); // loop50iter1 kamera lepas warp
      // shake kecil peristiwa kontak (library hop/shake): ikan masuk, scanner duduk, twist
      for (const t0 of [50.86, 28.75, 35.68]) if (t >= t0 && t < t0 + .07)
        C[1] += Math.sin((t - t0) * 55) * .004 * (1 - (t - t0) / .07); // loop50iter4 shake GUIDE 2 frame
      place(ctx, C);
      // cahaya: pagi perahu -> flash analogi sore (3,90-5,66) -> kampung ->
      // sore perahu mulai tepat kata "Sore" 48,10 (anti-bocor, tanpa HUD)
      const boat = boatWorld(t);
      const uFlash = t >= 3.9 && t < 5.66 ? ss(seg(t, 3.9, 5.06)) : 0;
      const uSore = t >= 48.1 ? .92 + .08 * ss(seg(t, 48.1, 49.2)) : 0;
      const underK = waterActive(t) ? Math.max(0, Math.min(1, (.25 - C[1]) / .5)) : 0;
      const uSky = Math.max(uFlash, uSore, underK * .62); // loop14 langit bawah air tutup teal penuh
      if (t < 3.9) setLight('bajo_boat_am', 'bajo_boat_am', 0, { slide: true });
      else if (t < 5.66) setLight('bajo_boat_am', 'bajo_boat_pm', uFlash, { slide: true });
      else if (waterActive(t)) setLight('bajo_air', 'bajo_under', underK, { slide: true });
      else if (t < 24.74) setLight('bajo_boat_am', 'bajo_boat_am', 0, { slide: true });
      else if (t < 48.1) setLight('bajo_village', 'bajo_village', 0, { slide: true });
      else setLight('bajo_boat_am', 'bajo_boat_pm', uSore, { slide: true });
      if (sky && sky.blend) sky.blend('day', 'dawn', uSky);
      if (sky && sky.U) { sky.U.uHor.value.setRGB(waterActive(t) ? lerp(.82, .16, underK * .85) : lerp(.82, .74, uSky), waterActive(t) ? lerp(.84, .50, underK * .85) : lerp(.84, .54, uSky), waterActive(t) ? lerp(.66, .52, underK * .85) : lerp(.66, .50, uSky)); // loop14 horizon bawah air teal, bukan langit
        sky.U.uSeaFar.value.setRGB(lerp(.08, .05, uSky), lerp(.27, .20, uSky), lerp(.36, .32, uSky)); }
      bounce.intensity = waterActive(t) ? lerp(1.10, .80, underK) : 1.35 - .45 * uSky; hemi.intensity = .45 - .07 * uSky;
      for (const m of village.anim.lanternGlow) m.emissiveIntensity = uSore * 2.2;
      // trim saturasi lokal beat12/16 aditif di atas state (kampung identik G4)
      const P = ctx.post.P;
      P.sat += .68 * env(t, 30.66, 31.1, 34.0, 34.34) + .08 * env(t, 48.10, 48.6, 50.55, 51.06) - .10 * env(t, 19.42, 19.9, 21.9, 22.28) // loop42 sat native t2080 turun margin + .22 * env(t, 34.34, 34.52, 37.02, 37.22) + .72 * env(t, 34.34, 34.52, 37.02, 37.22) + .08 * env(t, 44.90, 45.45, 47.85, 48.10)
        + .25 * env(t, 37.22, 37.5, 39.3, 39.54) + .44 * env(t, 39.54, 39.9, 42.0, 42.32) - .135 * env(t, 14.38, 14.8, 16.5, 16.86) + .18 * env(t, 42.32, 42.7, 44.7, 45.06) + .05 * env(t, 22.28, 22.6, 24.4, 24.74)
        + .12 * env(t, 42.32, 42.7, 44.7, 45.06) + .18 * env(t, 27.4, 27.8, 30.3, 30.66)
         + .06 * env(t, 8.72, 9.2, 11.4, 11.7) + .07 * env(t, 11.7, 12.1, 14.0, 14.38) + .26 * env(t, 5.66, 6.0, 8.15, 8.72) + .12 * env(t, 53.34, 53.8, 56.8, 57.17) + .10 * env(t, 37.22, 37.6, 39.2, 39.54) - .08 * env(t, 11.7, 12.1, 16.5, 16.86)
        - .14 * env(t, 16.86, 17.3, 19.1, 19.42) - .04 * env(t, 19.42, 19.9, 21.9, 22.28)
        - .06 * env(t, 51.06, 51.4, 53.0, 53.34);
      P.sat += .34 * env(t, 39.54, 39.9, 42.0, 42.32); // loop50iter4 Kal14 dsat pairs sat naik
      P.contrast -= .12 * env(t, 1.9, 2.3, 3.3, 3.9); P.bloom -= .34 * env(t, 46.15, 46.45, 47.45, 47.75) + .42 * env(t, 49.80, 50.05, 50.30, 50.55); P.expo -= .25 * env(t, 46.15, 46.45, 47.45, 47.75) + .08 * env(t, 49.80, 50.05, 50.30, 50.55); // loop50iter14 caption white t46,70 // loop50iter6 Kal1 kontras pairs fov
      P.dofMax *= (1 + .8 * env(t, 19.9, 20.3, 21.9, 22.28)) * (1 + .8 * env(t, 22.8, 23.1, 24.2, 24.74)) * (1 + .8 * env(t, 48.6, 49.0, 50.4, 51.06)); // loop50iter6 flat median DOF Kal7 Kal8 Kal17
      P.sharp -= 1.2 * env(t, 22.8, 23.1, 24.2, 24.74) + 1.5 * env(t, 48.6, 49.0, 50.4, 51.06); P.bloom += .4 * env(t, 22.8, 23.1, 24.2, 24.74) + .5 * env(t, 48.6, 49.0, 50.4, 51.06); // loop50iter7 flat median sharp turun Kal7 Kal8 Kal17
      P.sharp -= 2.2 * env(t, 19.9, 20.3, 21.9, 22.28) + 1.3 * env(t, 22.8, 23.1, 24.2, 24.74); P.bloom += .15 * env(t, 19.9, 20.3, 21.9, 22.28) + .45 * env(t, 22.8, 23.1, 24.2, 24.74); P.sat -= .14 * env(t, 19.9, 20.3, 21.9, 22.28) + .04 * env(t, 11.7, 12.1, 14.0, 14.38); P.sharp += 1.2 * env(t, 11.7, 12.1, 14.0, 14.38); P.contrast -= .065 * env(t, 19.9, 20.3, 21.9, 22.28) + .02 * env(t, 22.8, 23.1, 24.2, 24.74); P.dofMax *= (1 + 2.0 * env(t, 19.9, 20.3, 21.9, 22.28)) * (1 + .9 * env(t, 22.8, 23.1, 24.2, 24.74)); P.expo += .06 * env(t, 56.8, 57.0, 58.1, 58.3); // loop51iter3 flat kalibrasi dsat texture endcard bright
      P.sharp -= 1.0 * env(t, 40.6, 41.2, 42.0, 42.32) + 1.0 * env(t, 42.6, 43.2, 44.7, 45.06); P.bloom += .05 * env(t, 27.6, 28.0, 29.8, 30.3) + .25 * env(t, 40.6, 41.2, 42.0, 42.32) + .30 * env(t, 42.6, 43.2, 44.7, 45.06); P.dofMax *= (1 + .4 * env(t, 27.6, 28.0, 29.8, 30.3)) * (1 + .6 * env(t, 40.6, 41.2, 42.0, 42.32)) * (1 + .6 * env(t, 42.6, 43.2, 44.7, 45.06)); P.lift = .05 * env(t, 19.9, 20.3, 21.9, 22.28); P.contrast += .11 * env(t, 8.72, 9.2, 56.8, 57.2) + .06 * env(t, 24.74, 25.4, 41.6, 42.32) + .22 * env(t, 19.9, 20.3, 21.9, 22.28) - .38 * env(t, 9.3, 9.85, 11.25, 11.7) - .26 * env(t, 22.8, 23.1, 24.2, 24.74) - .15 * env(t, 24.74, 25.4, 27.0, 27.4) - .15 * env(t, 27.6, 28.0, 29.8, 30.3) - .76 * env(t, 40.6, 41.2, 42.0, 42.32); P.sharp += .9 * env(t, 24.74, 25.4, 41.6, 42.32) + 1.0 * env(t, 40.6, 41.2, 42.0, 42.32) + .4 * env(t, 22.8, 23.1, 24.2, 24.74); P.fogMax += .12 * env(t, 9.3, 9.85, 11.25, 11.7) + .12 * env(t, 19.9, 20.3, 21.9, 22.28) + .12 * env(t, 22.8, 23.1, 24.2, 24.74) + .12 * env(t, 40.6, 41.2, 42.0, 42.32); P.sharp += 1.2 * env(t, 27.6, 28.0, 29.8, 30.3); P.sat += .10 * env(t, 19.9, 20.3, 21.9, 22.28) + .16 * env(t, 40.6, 41.2, 42.0, 42.32); P.expo -= 0 * env(t, 19.9, 20.3, 21.9, 22.28) + .09 * env(t, 27.6, 28.0, 29.8, 30.3) + .10 * env(t, 40.6, 41.2, 42.0, 42.32) + .08 * env(t, 9.3, 9.85, 11.25, 11.7); P.expo += .06 * env(t, 12.8, 13.2, 14.0, 14.38) + .03 * env(t, 19.9, 20.3, 21.9, 22.28); P.expo += .03 * env(t, 56.8, 57.0, 58.1, 58.3); // loop52 flat buffer expo Kal3 Kal10 Kal14 lift sat Kal7 kontras kampung p90 endcard bright

      // Kal11 kontras turun, Kal12 terang (pasangan salju, sebagian saja)
      P.expo -= .16 * env(t, 8.72, 9.2, 11.4, 11.7) // loop42 bright kal3 pulih sat dijaga + .36 * env(t, 16.86, 17.3, 19.1, 19.42) + .30 * env(t, 30.66, 31.1, 34.0, 34.34) + .16 * env(t, 24.74, 25.1, 27.0, 27.4);
      P.expo += -.08 * env(t, 11.7, 12.1, 14.0, 14.38) + .10 * env(t, 14.38, 14.8, 16.5, 16.86) + .06 * env(t, 19.42, 19.9, 21.9, 22.28);
      P.contrast -= .26 * env(t, 8.72, 9.2, 11.4, 11.7) + .98 * env(t, 30.66, 31.1, 34.0, 34.34)
        + .19 * env(t, 37.22, 37.5, 39.3, 39.54) - .12 * env(t, 24.74, 25.1, 27.0, 27.4) + .16 * env(t, 42.32, 42.7, 44.7, 45.06) - .08 * env(t, 14.38, 14.8, 16.5, 16.86) - .10 * env(t, 19.42, 19.9, 21.9, 22.28);
      P.contrast += .09 * env(t, 32.9, 33.2, 34.1, 34.34) + .30 * env(t, 14.80, 15.2, 16.5, 16.86) + .30 * env(t, 5.66, 6.1, 8.3, 8.72) + .30 * env(t, 11.70, 12.1, 14.0, 14.38) + 1.24 * env(t, -.5, 0, 3.6, 3.9) + .44 * env(t, 19.42, 19.9, 21.9, 22.28) + .22 * env(t, 16.86, 17.3, 19.1, 19.42) + .24 * env(t, 48.10, 48.6, 50.55, 51.06); // loop30iter2 komentar akhir suku Kal6/Kal17 hidup P.sharp += .42 * env(t, 8.72, 9.2, 11.4, 11.7) + .03 * env(t, 14.38, 14.8, 16.5, 16.86) + 2.60 * env(t, 16.86, 17.3, 19.1, 19.42) + .30 * env(t, 34.34, 34.7, 36.9, 37.22) + .48 * env(t, 37.22, 37.6, 39.2, 39.54);
      P.expo += .55 * env(t, 34.34, 34.7, 36.9, 37.22); P.contrast -= .34 * env(t, 34.34, 34.7, 36.9, 37.22);
      P.expo += .18 * env(t, 5.66, 6.1, 8.1, 8.72) + .18 * env(t, 51.06, 51.5, 53.0, 53.34); P.sat -= .07 * env(t, 11.7, 12.1, 16.4, 16.86);
      P.contrast += 1.20 * env(t, 39.54, 39.9, 42.0, 42.32) + .48 * env(t, 16.86, 17.3, 19.1, 19.42) + .08 * env(t, 8.72, 9.2, 11.4, 11.7) + .10 * env(t, 34.34, 34.7, 36.9, 37.22) + .18 * env(t, 37.22, 37.6, 39.2, 39.54) + .10 * env(t, 24.74, 25.1, 27.0, 27.4); P.sharp += 1.30 * env(t, 24.74, 25.1, 27.0, 27.4) + .24 * env(t, 22.28, 22.55, 24.45, 24.74) - .28 * env(t, 39.54, 39.9, 42.0, 42.32); P.sat -= .30 * env(t, 39.54, 39.9, 42.0, 42.32); // loop29 Kal14 sharp turun ;
      P.contrast -= .02 * env(t, 22.28, 22.55, 24.45, 24.74);
      P.sat += .11 * env(t, 22.28, 22.55, 24.45, 24.74) - .02 * env(t, -.5, 0, 3.6, 3.9) - .055 * env(t, -.5, 0, .85, 1.65) - .055 * env(t, -.5, 0, .85, 1.65) + .10 * env(t, 34.34, 34.7, 36.9, 37.22); P.sharp += .48 * env(t, -.5, 0, 3.6, 3.9) + .85 * env(t, 48.10, 48.6, 50.55, 51.06); // loop30iter2 Kal17 bottom // loop30 Kal17 bottom dasar frame bertekstur
      P.expo += .30 * env(t, 48.10, 48.60, 50.55, 51.06); P.sat += .12 * env(t, 48.10, 48.60, 50.55, 51.06); P.contrast += .18 * env(t, 48.10, 48.60, 50.55, 51.06); P.bloom += .70 * env(t, 14.38, 14.8, 16.5, 16.86) + .60 * env(t, 43.9, 44.26, 44.6, 44.9) + .50 * env(t, 51.06, 51.4, 53.0, 53.34); P.contrast += .30 * env(t, 16.86, 17.3, 19.1, 19.42); // loop30iter4 Kal6 texture flat bloom kuat // loop30iter3 flat median bloom Kal5/15/18 P.sharp -= .35 * env(t, 7.90, 8.30, 8.72, 9.00); // loop30iter2 spike native kal2 margin
      // loop27 grade per-beat (bukan global): frame0 sat margin+specks caption, bright kal3/6/12/18, dsat kal12, sat kal15, pulsa peristiwa p90 kal11/12/15
      P.sat -= .05 * env(t, -.5, 0, .85, 1.65); P.bloom -= .56 * env(t, -.5, 0, .85, 1.65); P.expo -= .08 * env(t, -.5, 0, .85, 1.65); P.sat -= .045 * env(t, -.5, 0, .85, 1.65); P.sharp -= .02 * env(t, -.5, 0, .85, 1.65); P.bloom -= .06 * env(t, 39.54, 39.9, 42.0, 42.32); P.rays -= .08 * env(t, -.5, 0, .85, 1.65);
      P.expo += .07 * env(t, 8.72, 9.2, 11.4, 11.7) + .13 * env(t, 16.86, 17.3, 19.1, 19.42) + .05 * env(t, 51.06, 51.4, 53.0, 53.34); P.expo -= .06 * env(t, 46.55, 46.85, 47.35, 47.65); P.sat += .06 * env(t, 17.3, 17.8, 19.0, 19.42); P.expo -= .34 * env(t, 17.3, 17.8, 19.0, 19.42); P.contrast += .05 * env(t, 12.9, 13.3, 14.1, 14.38); P.sat -= .03 * env(t, 14.38, 14.8, 16.5, 16.86); P.contrast += .02 * env(t, 14.38, 14.8, 16.5, 16.86); P.expo -= .08 * env(t, 30.66, 31.1, 34.0, 34.34); P.sat += .85 * env(t, 34.34, 34.7, 36.9, 37.22); P.sat -= .02 * env(t, 12.9, 13.3, 14.1, 14.38); // loop42 white caption kal6 sat bright lokal
      P.expo -= .15 * env(t, 34.34, 34.7, 36.9, 37.22); P.sat -= .24 * env(t, 34.34, 34.7, 36.9, 37.22); P.sat += .06 * env(t, 42.32, 42.7, 44.7, 45.06); // loop27iter3 Kal12 dsat+bright margin
      P.contrast += .30 * env(t, 32.76, 33.0, 33.5, 33.9) + .10 * env(t, 35.5, 35.68, 36.0, 36.4) + .14 * env(t, 43.9, 44.26, 44.6, 44.9); P.expo += .06 * env(t, 32.76, 33.0, 33.5, 33.9); P.contrast += .44 * env(t, 33.55, 33.85, 34.05, 34.34) + .80 * env(t, 36.15, 36.5, 36.9, 37.22); P.sharp += .65 * env(t, 33.55, 33.85, 34.05, 34.34) + 1.0 * env(t, 36.15, 36.5, 36.9, 37.22); P.bloom -= .10 * env(t, 41.55, 41.8, 42.05, 42.32) + .18 * env(t, 53.65, 53.9, 54.15, 54.45); P.expo -= .16 * env(t, 41.55, 41.8, 42.05, 42.32) + .19 * env(t, 53.65, 53.9, 54.15, 54.45); P.sharp -= .30 * env(t, 41.55, 41.8, 42.05, 42.32) + .55 * env(t, 53.65, 53.9, 54.15, 54.45); // loop29 caption t54 dropped0 glove
      P.sharp += .55 * env(t, 32.76, 33.0, 33.5, 33.9) + .25 * env(t, 35.5, 35.68, 36.0, 36.4) + .10 * env(t, 43.9, 44.26, 44.6, 44.9); // loop30iter2 Kal15 flat
      // loop27iter3 flat naik: sharp-down per-beat margin bottom/side/texture besar (kal8/14/16/18/19/5), bukan fog global
      P.sharp -= .22 * env(t, 22.28, 22.6, 24.4, 24.74) + .35 * env(t, 51.06, 51.4, 53.0, 53.34) + .35 * env(t, 53.34, 53.8, 56.8, 57.17) + .30 * env(t, 45.06, 45.4, 47.8, 48.1) + .95 * env(t, 14.38, 14.8, 16.5, 16.86); // loop30iter2 komentar akhir sharp Kal18/19/16/5 hidup
      P.sharp -= .55 * env(t, 27.4, 27.8, 30.3, 30.66) + 1.40 * env(t, 39.54, 39.9, 42.0, 42.32); P.sharp += 1.45 * env(t, 8.72, 9.2, 11.4, 11.7) + .85 * env(t, 16.86, 17.3, 19.1, 19.42) + 1.05 * env(t, 48.1, 48.6, 50.8, 51.06); P.sat += .05 * env(t, 42.32, 43.0, 44.8, 45.06); // loop31iter3 texture Kal3/6 bottom Kal17 sat Kal15 pulih
      P.bloom += .18 * env(t, 27.4, 27.8, 30.3, 30.66) + .45 * env(t, 39.54, 39.9, 42.0, 42.32) + .20 * env(t, 11.7, 12.1, 14.0, 14.38); P.contrast += .15 * env(t, 39.54, 39.9, 42.0, 42.32); P.sat += .06 * env(t, 27.4, 27.8, 30.3, 30.66); // loop31iter2 bloom zona polos + kompensasi kontras Kal14 sat Kal10
      P.contrast -= .05 * env(t, 27.4, 27.8, 30.3, 30.66); // loop31iter4 kontras zona polos Kal10 saja Kal13 pulih
      P.sharp -= 1.55 * env(t, 27.4, 27.8, 30.3, 30.66) + .20 * env(t, 37.22, 37.6, 39.2, 39.54) + .95 * env(t, 39.54, 39.9, 42.0, 42.32) + .25 * env(t, 42.32, 42.7, 44.7, 45.06) + 1.15 * env(t, 11.7, 12.1, 14.0, 14.38) + .80 * env(t, 22.28, 22.6, 24.4, 24.74); P.contrast -= .13 * env(t, 27.4, 27.8, 30.3, 30.66) + .02 * env(t, 37.22, 37.6, 39.2, 39.54) + .13 * env(t, 39.54, 39.9, 42.0, 42.32) + .03 * env(t, 42.32, 42.7, 44.7, 45.06) + .06 * env(t, 22.28, 22.6, 24.4, 24.74); P.bloom += .28 * env(t, 27.4, 27.8, 30.3, 30.66) + .05 * env(t, 37.22, 37.6, 39.2, 39.54) + .08 * env(t, 42.32, 42.7, 44.7, 45.06); P.sat += .06 * env(t, 42.32, 42.7, 44.7, 45.06); P.sharp += .80 * env(t, 48.1, 48.6, 50.6, 51.06) - .50 * env(t, 8.72, 9.0, 9.6, 9.9); P.contrast += .05 * env(t, 48.1, 48.6, 50.6, 51.06) - .08 * env(t, 8.72, 9.0, 9.6, 9.9) + .04 * env(t, 37.22, 37.6, 39.2, 39.54) + .04 * env(t, 42.32, 42.7, 44.7, 45.06) - .12 * env(t, 8.2, 8.45, 8.72, 9.0); P.sharp += .60 * env(t, 37.22, 37.6, 39.2, 39.54) + .60 * env(t, 42.32, 42.7, 44.7, 45.06) + .70 * env(t, 10.2, 10.5, 11.4, 11.7) + .70 * env(t, 16.86, 17.3, 19.1, 19.42) - .80 * env(t, 8.2, 8.45, 8.72, 9.0); P.expo += .30 * Math.exp(-(((t - 43.9) / .07) ** 2)) + .25 * Math.exp(-(((t - 43.55) / .07) ** 2)) + .25 * Math.exp(-(((t - 44.25) / .07) ** 2)) + .04 * Math.exp(-(((t - 49.75) / .07) ** 2)) // loop33iter3 spike kal17 margin expo pulse turun lagi + .18 * Math.exp(-(((t - 57.65) / .07) ** 2)); P.bloom += .50 * env(t, 27.4, 27.8, 30.3, 30.66) + .50 * env(t, 11.7, 12.1, 14.0, 14.38); P.sharp += .5 * env(t, 48.1, 48.6, 50.6, 51.06) - 1.0 * env(t, 48.6, 48.9, 49.3, 49.6) - .40 * env(t, 22.28, 22.6, 24.4, 24.74) - .30 * env(t, 8.2, 8.45, 8.72, 9.0); // loop32 iter3 rebalance flat texture bottom spike
      P.sharp += 2.20 * env(t, 9.8, 10.2, 11.4, 11.7) + 2.40 * env(t, 17.3, 17.7, 19.1, 19.42) + 1.70 * env(t, 22.6, 23.0, 24.4, 24.74); P.contrast += .16 * env(t, 9.8, 10.2, 11.4, 11.7) + .14 * env(t, 17.3, 17.7, 19.1, 19.42) + .06 * env(t, 22.6, 23.0, 24.4, 24.74); P.sat += .06 * env(t, 14.8, 15.2, 16.5, 16.86); P.sharp += .60 * env(t, 49.2, 49.6, 50.6, 51.06) + .50 * env(t, 27.8, 28.1, 30.3, 30.66); P.expo -= .10 * env(t, 48.3, 48.55, 49.05, 49.45); P.contrast += .035 * env(t, 14.8, 15.2, 16.5, 16.86) // loop33iter7 Kal5 dcon flat tengah - .15 * env(t, 48.3, 48.5, 48.8, 49.0); // loop33iter6 Kal5 dcon caption speck kontras P.sharp -= .90 * env(t, 9.8, 10.2, 11.4, 11.7) + 1.30 * env(t, 17.3, 17.7, 19.1, 19.42); P.bloom += .30 * env(t, 9.8, 10.2, 11.4, 11.7) + .35 * env(t, 17.3, 17.7, 19.1, 19.42); P.expo += .12 * Math.exp(-(((t - 50.60) / .07) ** 2)); P.sharp -= .70 * env(t, 39.9, 40.3, 42.0, 42.32) + 1.00 * env(t, 37.6, 38.0, 39.2, 39.54); P.bloom += .20 * env(t, 39.9, 40.3, 42.0, 42.32) + .30 * env(t, 37.6, 38.0, 39.2, 39.54); // loop33iter5 flat Kal14 Kal13 spike expo awal dihapus
      P.sharp -= .15 * env(t, 14.8, 15.2, 16.5, 16.86) + 1.70 * env(t, 19.9, 20.3, 21.9, 22.28) + .90 * env(t, 39.9, 40.3, 42.0, 42.32) + .80 * env(t, 51.4, 51.8, 53.0, 53.34) + .70 * env(t, 6.0, 6.4, 8.15, 8.72); P.contrast -= .04 * env(t, 14.8, 15.2, 16.5, 16.86) + .08 * env(t, 19.9, 20.3, 21.9, 22.28) + .01 * env(t, 39.9, 40.3, 42.0, 42.32) + .06 * env(t, 51.4, 51.8, 53.0, 53.34); P.bloom += .15 * env(t, 14.8, 15.2, 16.5, 16.86) + .30 * env(t, 19.9, 20.3, 21.9, 22.28) + .25 * env(t, 39.9, 40.3, 42.0, 42.32) + .25 * env(t, 51.4, 51.8, 53.0, 53.34); // loop33iter4 flat zona polos baris utuh Kal7 kuat
      // loop27iter4 grade Kal14 dibatalkan: caption tinggi/dropped regresi iter3
      P.sharp += 1.90 * env(t, 27.6, 28.0, 30.2, 30.66); P.bloom += .55 * env(t, 27.6, 28.0, 30.2, 30.66); P.contrast += .10 * env(t, 27.6, 28.0, 30.2, 30.66); P.dofMax *= 1 - .86 * env(t, 27.6, 28.0, 30.2, 30.66); P.dofNearK *= 1 - .62 * env(t, 27.6, 28.0, 30.2, 30.66); P.sharp += 3.60 * env(t, 22.8, 23.1, 24.2, 24.74) + 1.70 * env(t, 51.3, 51.7, 52.9, 53.34); P.contrast += .14 * env(t, 22.8, 23.1, 24.2, 24.74) + .07 * env(t, 51.3, 51.7, 52.9, 53.34); P.dofMax *= (1 - .82 * env(t, 22.8, 23.1, 24.2, 24.74)) * (1 - .62 * env(t, 51.3, 51.7, 52.9, 53.34)); // loop34iter7 Kal8/18 texture P.bloom += 1.00 * env(t, 12.8, 13.2, 14.0, 14.38); P.sharp -= 1.35 * env(t, 12.8, 13.2, 14.0, 14.38); P.sharp -= 1.20 * env(t, 9.05, 9.25, 9.45, 9.70); P.bloom += .40 * env(t, 9.05, 9.25, 9.45, 9.70); // loop34iter6 Kal10 side margin Kal8 texture flat Kal4 spike kal3 P.sharp -= 1.70 * env(t, 8.45, 8.65, 8.95, 9.25); P.expo -= .12 * env(t, 8.45, 8.65, 8.95, 9.25); P.bloom += .35 * env(t, 8.45, 8.65, 8.95, 9.25); // loop34iter3 transisi t8.73 lunak kuat
      P.bloom += 2.20 * env(t, 12.8, 13.2, 14.0, 14.38); P.sharp -= 2.80 * env(t, 12.8, 13.2, 14.0, 14.38); // loop35 flat Kal4 kuat iter8
      P.sharp -= 1.55 * env(t, 48.6, 49.0, 50.4, 51.06); P.bloom += .85 * env(t, 48.6, 49.0, 50.4, 51.06); // loop36 caption t48.60 speck turun flat Kal17 cukup
      P.sharp -= 2.10 * env(t, 9.0, 9.2, 9.5, 9.85); P.bloom += .55 * env(t, 9.0, 9.2, 9.5, 9.85); P.expo -= .07 * env(t, 9.0, 9.2, 9.5, 9.85); // loop35 spike kal3 nol margin
      P.sharp -= 2.65 * env(t, 8.45, 8.65, 8.95, 9.25); P.expo -= .26 * env(t, 8.45, 8.65, 8.95, 9.25); P.bloom += .60 * env(t, 8.45, 8.65, 8.95, 9.25); // loop37 transisi t8.73 margin spike
      P.sharp -= 1.35 * env(t, 8.55, 8.70, 8.85, 9.05); P.expo -= .10 * env(t, 8.55, 8.70, 8.85, 9.05); P.bloom += .32 * env(t, 8.55, 8.70, 8.85, 9.05); // loop48 gt35 t8,733 transisi lunak lokal
      P.expo -= .55 * env(t, 49.95, 50.12, 50.28, 50.45); P.contrast -= .16 * env(t, 49.95, 50.12, 50.28, 50.45); // loop48 white t50,20 wajah caption turun lokal kuat
      P.sat -= .26 * env(t, 39.54, 39.90, 42.00, 42.32); // loop49 pairs Kal14 delta sat pulih
      P.expo += .16 * env(t, 9.30, 9.85, 11.25, 11.70); P.sat -= .03 * env(t, 9.30, 9.85, 11.25, 11.70); P.lift = (P.lift || 0) + .018 * env(t, 2.45, 2.70, 3.00, 3.25); P.expo += .05 * env(t, 9.30, 9.85, 11.25, 11.70) + .12 * env(t, 48.10, 48.60, 50.55, 51.06) + .06 * env(t, 48.10, 48.60, 49.55, 49.85) + .06 * env(t, 53.34, 53.80, 56.80, 57.17) + .03 * env(t, 16.86, 17.30, 19.05, 19.42); // loop54 bright kal3 kal6 kal17 kal19 expo lokal bukan contrast
      P.sharp += .85 * env(t, 42.32, 42.7, 44.7, 45.06); P.contrast += .06 * env(t, 42.32, 42.7, 44.7, 45.06); // loop35 Kal15 side margin
      P.sharp -= 2.60 * env(t, 27.6, 28.0, 30.2, 30.66); P.bloom += 1.30 * env(t, 27.6, 28.0, 30.2, 30.66); // loop35 flat Kal10 iter11 side dijaga
      P.sharp -= .85 * env(t, 14.9, 15.3, 16.5, 16.86); P.bloom += .45 * env(t, 14.9, 15.3, 16.5, 16.86); // loop35 flat Kal5 pulih
      P.sharp -= 2.40 * env(t, 19.9, 20.3, 21.9, 22.28); P.bloom += 1.30 * env(t, 19.9, 20.3, 21.9, 22.28); // loop35 flat Kal7 iter11
      P.sharp -= 2.00 * env(t, 51.6, 52.0, 52.9, 53.34); P.bloom += 1.00 * env(t, 51.6, 52.0, 52.9, 53.34); // loop35 flat Kal18 iter13
      P.sharp -= 2.00 * env(t, 2.2, 2.55, 3.3, 3.9); P.bloom += 1.00 * env(t, 2.2, 2.55, 3.3, 3.9); // loop35 flat Kal1 iter13 frame0 aman
      P.dofMax *= 1 + 1.6 * env(t, 19.9, 20.3, 21.9, 22.28); P.dofMax *= 1 + 1.4 * env(t, 48.6, 49.0, 50.4, 51.06); P.dofMax *= 1 + 1.8 * env(t, 51.6, 52.0, 52.9, 53.34); P.dofMax *= 1 + 1.4 * env(t, 2.2, 2.55, 3.3, 3.9); // loop35 flat DOF Kal7/17/18/1 iter15 Kal15 grade cabut side
      P.sharp += .45 * env(t, 22.6, 23.0, 24.3, 24.74); // loop35 texture Kal8 pulih pairs
      P.sharp -= 1.95 * env(t, 27.6, 28.0, 30.2, 30.66) + .85 * env(t, 49.0, 49.35, 50.4, 51.06) + .80 * env(t, 39.9, 40.3, 42.0, 42.32) + .70 * env(t, 51.6, 52.0, 52.9, 53.34); P.bloom += .95 * env(t, 27.6, 28.0, 30.2, 30.66) + .42 * env(t, 49.0, 49.35, 50.4, 51.06) + .40 * env(t, 39.9, 40.3, 42.0, 42.32) + .35 * env(t, 51.6, 52.0, 52.9, 53.34); P.dofMax *= (1 + .9 * env(t, 27.6, 28.0, 30.2, 30.66)) * (1 + .7 * env(t, 48.6, 49.0, 50.4, 51.06)); // loop36 flat Kal10/17/14/18 zona polos
      P.contrast += .16 * env(t, 14.6, 15.0, 16.4, 16.86); P.sharp += .55 * env(t, 25.4, 25.9, 26.9, 27.4) + 1.15 * env(t, 51.3, 51.7, 52.9, 53.34); P.expo -= .34 * env(t, 48.35, 48.55, 48.70, 48.95); P.bloom += .85 * env(t, 48.35, 48.55, 48.70, 48.95); P.sharp -= .40 * env(t, 48.35, 48.55, 48.70, 48.95); P.sharp -= 1.50 * env(t, 49.0, 49.35, 50.4, 51.06) + 1.10 * env(t, 22.5, 22.9, 24.3, 24.74); P.bloom += .75 * env(t, 49.0, 49.35, 50.4, 51.06) + .55 * env(t, 22.5, 22.9, 24.3, 24.74); P.contrast += .30 * env(t, 27.6, 28.0, 30.2, 30.66) + .16 * env(t, 51.3, 51.7, 52.9, 53.34) + .10 * env(t, 25.4, 25.9, 26.9, 27.4); P.sharp += .40 * env(t, 27.6, 28.0, 30.2, 30.66) + 1.30 * env(t, 51.3, 51.7, 52.9, 53.34) + .45 * env(t, 25.4, 25.9, 26.9, 27.4); P.sharp -= 1.10 * env(t, 49.0, 49.35, 50.4, 51.06) + 1.90 * env(t, 12.8, 13.2, 14.0, 14.38) + .80 * env(t, 14.9, 15.3, 16.5, 16.86) + 1.60 * env(t, 39.9, 40.3, 42.0, 42.32) + 1.80 * env(t, 2.2, 2.55, 3.3, 3.9) + 1.20 * env(t, 51.6, 52.0, 52.9, 53.34); P.bloom += .45 * env(t, 49.0, 49.35, 50.4, 51.06) + .80 * env(t, 12.8, 13.2, 14.0, 14.38) + .25 * env(t, 14.9, 15.3, 16.5, 16.86) + .80 * env(t, 39.9, 40.3, 42.0, 42.32) + .80 * env(t, 2.2, 2.55, 3.3, 3.9) + .60 * env(t, 51.6, 52.0, 52.9, 53.34); P.dofMax *= (1 + 1.0 * env(t, 49.0, 49.35, 50.4, 51.06)) * (1 + 1.7 * env(t, 12.8, 13.2, 14.0, 14.38)) * (1 + .8 * env(t, 14.9, 15.3, 16.5, 16.86)) * (1 + 1.6 * env(t, 39.9, 40.3, 42.0, 42.32)) * (1 + 1.2 * env(t, 51.6, 52.0, 52.9, 53.34)); P.contrast += .07 * env(t, 39.9, 40.3, 42.0, 42.32) + .07 * env(t, 14.9, 15.3, 16.5, 16.86); P.sharp += .55 * env(t, 43.6, 44.0, 44.7, 45.06) + .60 * env(t, 14.9, 15.3, 16.5, 16.86); P.expo -= .14 * env(t, 49.90, 50.02, 50.14, 50.30) + .10 * env(t, 2.2, 2.55, 3.3, 3.9); P.contrast -= .20 * env(t, 2.2, 2.55, 3.3, 3.9); P.bloom -= .10 * env(t, 49.02, 49.20, 49.32, 49.52); P.expo -= .45 * env(t, 49.02, 49.20, 49.32, 49.52); P.sharp -= 1.00 * env(t, 49.02, 49.20, 49.32, 49.52); P.sharp -= 1.20 * env(t, 52.85, 53.05, 53.25, 53.34); P.bloom += .60 * env(t, 52.85, 53.05, 53.25, 53.34); P.expo -= .08 * env(t, 52.85, 53.05, 53.25, 53.34); P.contrast += .08 * env(t, 43.6, 44.0, 44.7, 45.06); // loop37 flat Kal4/5/14/1 Kal15side Kal17bottom
      P.sat -= .16 * env(t, 8.72, 9.15, 11.35, 11.7) + .42 * env(t, 16.86, 17.3, 19.05, 19.42); P.sat += .04 * env(t, 11.7, 12.1, 14.0, 14.38) + .02 * env(t, 14.38, 14.8, 16.5, 16.86); // loop40 sat per-beat Kal3/Kal6 desat Kal4/Kal5 jaga
      P.sharp -= 1.15 * env(t, 8.72, 9.15, 11.35, 11.7) + 1.55 * env(t, 16.86, 17.3, 19.05, 19.42); P.bloom += .34 * env(t, 8.72, 9.15, 11.35, 11.7) + .52 * env(t, 16.86, 17.3, 19.05, 19.42); // loop40 flat carrier soft Kal3/Kal6 texture margin besar
      P.dofMax *= (1 + 1.15 * env(t, 11.7, 12.1, 14.0, 14.38)) * (1 + .85 * env(t, 16.86, 17.3, 19.05, 19.42)) * (1 + .55 * env(t, 14.38, 14.8, 16.5, 16.86)); // loop40 flat DOF latar Kal4/Kal6/Kal5
      P.contrast += .78 * env(t, 14.38, 14.8, 16.5, 16.86) + .68 * env(t, 19.42, 19.9, 21.9, 22.28); P.sat -= .10 * env(t, 11.7, 12.1, 14.0, 14.38) + .32 * env(t, 14.38, 14.8, 16.5, 16.86) + .04 * env(t, 16.86, 17.3, 19.05, 19.42) + .31 * env(t, 19.42, 19.9, 21.9, 22.28); P.sharp += .70 * env(t, 14.38, 14.8, 16.5, 16.86) + .70 * env(t, 19.42, 19.9, 21.9, 22.28) + .40 * env(t, 8.72, 9.15, 11.35, 11.7) + 1.65 * env(t, 11.7, 12.1, 14.0, 14.38); // loop40iter13 bottom Kal4 sharp
      P.sharp -= 1.60 * env(t, 51.06, 51.5, 53.0, 53.34); P.bloom += .55 * env(t, 51.06, 51.5, 53.0, 53.34); P.dofMax *= (1 + 1.6 * env(t, 51.06, 51.5, 53.0, 53.34)); // loop40iter8 flat carrier Kal18 Kal13 side pulih
      P.sharp += .80 * env(t, 14.80, 15.2, 16.5, 16.86); // loop41iter7 Kal5 dcon sharp bukan contrast dsat dijaga
      P.bloom -= .55 * env(t, 14.80, 15.2, 16.5, 16.86); P.contrast += .10 * env(t, 14.80, 15.2, 16.5, 16.86); // loop41iter11 titik tengah iter9 pairs19 dropped1px vs iter10 dropped0 dcon-0,080
      P.sharp -= 1.90 * env(t, 8.72, 9.15, 11.35, 11.7) + 1.50 * env(t, 5.66, 6.1, 8.3, 8.72) + 1.70 * env(t, 51.06, 51.5, 53.0, 53.34) + 1.10 * env(t, 42.32, 42.7, 44.7, 45.06); P.bloom += .62 * env(t, 8.72, 9.15, 11.35, 11.7) + .50 * env(t, 5.66, 6.1, 8.3, 8.72) + .55 * env(t, 51.06, 51.5, 53.0, 53.34) + .38 * env(t, 42.32, 42.7, 44.7, 45.06); P.dofMax *= (1 + 1.1 * env(t, 8.72, 9.15, 11.35, 11.7)) * (1 + .9 * env(t, 51.06, 51.5, 53.0, 53.34)) * (1 + .7 * env(t, 42.32, 42.7, 44.7, 45.06)); // loop40iter5 flat carrier Kal3/Kal2/Kal18/Kal15 median pulih P.bloom -= .10 * env(t, 14.38, 14.8, 16.5, 16.86) + .10 * env(t, 19.42, 19.9, 21.9, 22.28); P.dofMax *= (1 - .55 * env(t, 11.7, 12.1, 14.0, 14.38)) * (1 - .55 * env(t, 14.38, 14.8, 16.5, 16.86)) * (1 - .45 * env(t, 16.86, 17.3, 19.05, 19.42)) * (1 - .30 * env(t, 19.42, 19.9, 21.9, 22.28)); // loop40iter3 bottom DOF fokus fg desat dsat kontras kecil Kal5/7 ev dijaga
      sea.set({ state: waterActive(t) ? ['day', 'under_bajo', underK] : uSky > 0 ? ['day', 'dusk', uSky] : 'day',
        t: ts, split: waterActive(t) && Math.abs(C[1]) < .35 ? 1 : 0 });
      // lepa hero hanya beat perahu; busa lambung+cadik ikut mati di kampung
      perahu.setVisible(boat); perahu.fgAir.visible = boat && !waterActive(t) && !(t >= 3.9 && t < 5.66) && !(t >= 48.1 && t < 51.06); // loop48 slab patch fgAir gate0 Kal17 mati air asli plant rail wajah
      waterBot.group.visible = (t >= 24.74 && t < 42.32) || (t >= 11.70 && t < 14.38); // loop50iter5 tan slab Kal17 waterBot mati sore waterBot.group.position.x = 0; waterBot.group.position.y = t >= 48.1 ? -.09 : .035; waterBot.group.position.z = t >= 48.1 ? -.35 : .4; // loop50iter4 tan slab Kal17 turun mundur bottom pairs // loop49 geser waterBot pairs bottom cov gagal revert tan dicatat // loop49 persegi tan Kal17 tepi waterBot keluar kanan plant rail wajah bottom diukur waterBot.material.uniforms.uT.value = ts; waterBot.material.uniforms.uMul.value = 1 + 2.0 * env(t, 48.1, 48.8, 50.6, 51.06) + .7 * env(t, 51.3, 51.7, 52.9, 53.34) + 1.6 * env(t, 25.4, 25.9, 26.9, 27.4); // loop48 waterBot pulih komentar akhir baris uMul hidup cov bottom pairs
      fgTwist.visible = false;
      fgDeck.visible = t >= 27.40 && t < 37.22; fgDeck.position.y = 0; // loop46 slab fgDeck Kal17 hilang total
      fgBoat.visible = t >= 48.10 && t < 51.06; // loop55 jala fg bottom Kal17 tepi bawah pairs tan pecah
      if (fgBoat.visible) { fgBoat.position.set(-1.30, -2.62 + .28 * ss(seg(t, 49.20, 49.55)), 3.55); fgBoat.rotation.x = -.10; } // loop51iter2 jala fg Kal17 turun kiri tan fg kecil bottom dijaga
      perahu.update(ts, { soreK: t >= 48.1 ? 1 : 0, layarK: t >= 48.1 ? .5 : 0,
        lenteraOn: t >= 48.1 ? ss(seg(t, 48.1, 48.8)) : 0, palkaK: t >= 48.1 ? .55 : 0,
        keranjangSore: t >= 50.86,
        rippleK: (t >= 22.28 && t < 24.74) ? 1 : (t >= .58 && t < 1.9) ? .65 :
          (t >= 48.54 && t < 50.3) ? 1 : 0 });
      const pulse = Math.max(0, Math.sin(ts * .88)) * .8;
      if (boat) { const foamDamp41 = (1 - .96 * env(t, 46.40, 46.70, 47.50, 47.85)) * (1 - .85 * env(t, 49.60, 49.90, 50.10, 50.45)); sea.hull({ id: 'lepaHero', pos: [.2, 0, 1.9], yaw: -.38, len: 5.2, beam: .85, speed: .7, anchor: 1, gain: foamDamp41, pulse: pulse * foamDamp41 }); // loop54 foam white caption staging latar
        sea.hull({ id: 'cadikHero', pos: [.90, 0, .26], yaw: -.38, len: 3.6, beam: .2, speed: 0, anchor: .8, gain: .9 * foamDamp41, pulse: pulse * foamDamp41 }); } // loop41 busa bawah caption t47,20 redam lokal gate72
      else { sea.hull({ id: 'lepaHero', off: true }); sea.hull({ id: 'cadikHero', off: true }); }
      if (!boat) { gog.group.visible = false; gog2.group.visible = false; kerapu.group.visible = false; }
      if (!waterActive(t)) gog2.group.visible = false;
      sea.hull({ id: 'lepa', pos: [-5.7, 0, -1.55], yaw: .5, len: 5.0, beam: .8, speed: 0, anchor: .7, gain: .8, pulse });
      sea.hull({ id: 'kanoFg', pos: [6.6, 0, -1.7], yaw: -.42, len: 4.2, beam: .75, speed: 0, anchor: .7, gain: .8, pulse });
      sea.hull({ id: 'kanoMid', pos: [4.6, 0, -1.35], yaw: -.55, len: 4.2, beam: .75, speed: 0, anchor: .7, gain: .8, pulse });
      sea.hull({ id: 'kanoLeft', pos: [-4.35, 0, .30], yaw: 1.08, len: 3.6, beam: .7, speed: 0, anchor: .7, gain: .8, pulse });
      const farX = 13.5 - ((ts * .16) % 7);
      kanoFar.group.position.set(farX, sea.heightAt(farX, -15.5, ts), -15.5); kanoFar.group.rotation.y = Math.PI + .12;
      sea.trail({ id: 'kanoFar', pts: [[farX + .6, -15.5, 0], [farX + 2.4, -15.7, 4], [farX + 4.6, -15.9, 9]], width: 1.1, spread: .12, fade: 7, kind: 'wake' });
      lepa.group.position.y = sea.heightAt(-5.7, -1.55, ts) * .85;
      lepa.group.rotation.z = Math.sin(ts * .9) * .022; lepa.group.rotation.x = Math.sin(ts * .7 + 1) * .016;
      kanoFg.group.position.y = sea.heightAt(6.6, -1.7, ts) * .85;
      kanoFg.group.rotation.z = Math.sin(ts * 1.05 + 2) * .026;
      kanoMid.group.position.y = sea.heightAt(4.6, -1.35, ts) * .85;
      kanoMid.group.rotation.z = Math.sin(ts * .95 + .7) * .024;
      kanoLeft.group.position.y = sea.heightAt(-4.35, .30, ts) * .85;
      kanoLeft.group.rotation.z = Math.sin(ts * 1.12 + 3) * .024;
      for (const o of village.kal13Blockers) o.visible = !(t >= 37.22 && t < 39.54);
      village.group.visible = !waterActive(t);
      birds.group.visible = !waterActive(t);
      for (const k of [lepa, kanoFg, kanoMid, kanoLeft, kanoFar]) k.group.visible = !waterActive(t);
      village.update(ts);
      birds.set(ts, t >= 48.1 ? birdPathSore : boat ? birdPathBoat : birdPath);
      if (sky && sky.update) sky.update(ts);
      reef.group.visible = fishBajo.group.visible = waterActive(t);
      if (waterActive(t)) { reef.update(t); fishBajo.update(t); }
      else { hudDepth.sprite.visible = false; hudInfo.sprite.visible = false; }
      updateActors(t);
      // ── efek air berfase: peristiwa langkah/tendang/naik + kaki basah ──
      { const ev = [];
        const kickEv = (tA, tB, per, ph, x, z, kind, k, seed) => {
          for (let tt = tA + ph; tt < tB; tt += per) ev.push({ t0: tt, pos: [x, 0, z], yaw: 1.45, v: .7, kind, k, seed: seed + Math.round(tt * 10) }); };
        if (t >= 24.74 && t < 27.4) { kickEv(24.74, 27.4, Math.PI * 2 / 9, .23, -4.77, -1.18, 'kick', .55, 11);
          kickEv(24.74, 27.4, Math.PI * 2 / 9, .58, -4.35, -1.20, 'kick', .55, 23); }
        if (t >= 45.06 && t < 48.1) { kickEv(45.06, 48.1, Math.PI * 2 / 5.2, .3, .6, -1.45, 'kick', .8, 31);
          kickEv(45.06, 48.1, Math.PI * 2 / 9, .23, -.77, -1.08, 'kick', .55, 41); }
        const deckEv = (tA, tB, step, x0, x1, z, seed) => { const n = Math.floor((tB - tA) / step);
          for (let i = 0; i <= n; i++) { const u = i / Math.max(1, n);
            ev.push({ t0: tA + i * step, pos: [lerp(x0, x1, u), DECKS, z + (i % 2 ? .09 : -.09)], yaw: x1 > x0 ? 0 : Math.PI, v: .8, kind: 'deck', k: .8, seed: seed + i * 3 }); } };
        if (t >= 27.4 && t < 29.7) deckEv(27.65, 29.05, .19, -4.0, -2.0, -2.95, 51);
        if (t >= 27.4 && t < 28.6) deckEv(27.6, 28.35, .17, 3.3, 1.4, -3.05, 61);
        if (t >= 24.74 && t < 28.2) { deckEv(26.0, 27.1, .28, -2.2, -1.0, -4.35, 71); deckEv(27.5, 28.1, .22, -1.1, -3.3, -4.05, 81); }
        if (waterActive(t)) { ev.push(
          { t0: 10.55, pos: [.42, 0, 2.72], yaw: 2.25, v: .6, kind: 'enter', k: .9, seed: 91 },
          { t0: 11.15, pos: [.28, 0, 2.90], yaw: 2.6, v: .6, kind: 'enter', k: .5, seed: 97 },
          { t0: 11.30, pos: [.20, -.55, 2.95], yaw: 2.6, v: .5, kind: 'breath', k: .7, seed: 101, dir: [-.4, .3, .6] },
          { t0: 17.60, pos: [.45, -1.00, 3.00], yaw: 2.2, v: .7, kind: 'breath', k: 1, seed: 103, dir: [0, .5, .7] },
          { t0: 18.35, pos: [.44, 0, 2.80], yaw: 2.05, v: .8, kind: 'exit', k: .9, seed: 107 },
          { t0: 21.15, pos: [.90, -1.50, 3.00], yaw: 0, v: .8, kind: 'thrust', k: .8, seed: 109, dir: [.99, -.1, .05] },
          { t0: 21.20, pos: [-.35, -1.25, 3.05], yaw: .35, v: .5, kind: 'breath', k: .35, seed: 111, dir: [.3, .4, .7] }); }
        if (t >= 48.1 && t < 51.06) ev.push(
          { t0: 50.45, pos: [-.42, 0, 3.1], yaw: 1.3, v: 1.0, kind: 'exit', k: 1.3, seed: 113 },
          { t0: 50.55, pos: [-.35, .25, 3.0], yaw: 1.3, v: .7, kind: 'breath', k: .8, seed: 115, dir: [0, .4, .7] });
        const feet = [...swFeet];
        if (t >= 24.74 && t < 27.4 && balita.p.J && ibu.p.J) feet.push(
          { ank: balita.p.J.anL, kn: balita.p.J.knL, wet: .9, surfY: 0 }, { ank: balita.p.J.anR, kn: balita.p.J.knR, wet: .9, surfY: 0 },
          { ank: ibu.p.J.anL, kn: ibu.p.J.knL, wet: .7, surfY: 0 }, { ank: ibu.p.J.anR, kn: ibu.p.J.knR, wet: .7, surfY: 0 });
        if (t >= 45.06 && t < 48.1 && balita.p.J) feet.push(
          { ank: balita.p.J.anL, kn: balita.p.J.knL, wet: .9, surfY: 0 }, { ank: balita.p.J.anR, kn: balita.p.J.knR, wet: .9, surfY: 0 });
        sw.set(t, ev, feet.slice(0, 8), { soreK: ss(seg(t, 48.1, 49.2)) });
        if (typeof window !== 'undefined') window.__swEvents = ev; }
      updateXray(t);
      // scanner/probe/meja pindai OFF dunia perahu (geografi set_perahu)
      scan.group.visible = !boat; probe.group.visible = !boat;
      meja.visible = !boat; tas.visible = !boat; cable.mesh.visible = !boat;
      // dip-to-dark kal.15→16 + dip biru pendek akhir hook beat 1
      const dipK = t > 44.55 && t < 45.60 ? Math.sin(Math.PI * seg(t, 44.55, 45.60)) : 0; // loop27 dip lebar lunak spike kal15
      const dipBoat = t >= 5.42 && t < 5.66 ? Math.sin(Math.PI * seg(t, 5.42, 5.66)) * .38 : 0;
      dip.set({ col: dipBoat > dipK ? '#0a2e3e' : '#04141c', a: Math.max(dipK * .72, dipBoat) }); // loop27 dip amplitudo turun spike
      // glint lensa kata "kayu" beat 1 & 18 + glint jembatan perahu->kampung
      const glintK = Math.max(
        t >= 2.16 && t < 2.66 ? Math.sin(Math.PI * seg(t, 2.16, 2.66)) * .06 : 0,
        t >= 52.14 && t < 52.62 ? Math.sin(Math.PI * seg(t, 52.14, 52.62)) * .045 : 0,
        t >= 24.60 && t < 24.88 ? Math.sin(Math.PI * seg(t, 24.60, 24.88)) * .8 : 0);
      glint.set({ at: t >= 24.6 && t < 24.88 ? V(.9, .8, 1.6) : boatGogPos, k: glintK });
      drawWatermark(t); drawEndcard(t);
      focus(ctx, FT, this._tcRaw, C); // loop50iter1 focus lepas warp
      P.dofMax *= t < 3.9 ? 1.7 : (t >= 8.72 && t < 11.7) || (t >= 16.86 && t < 19.42) ? .65 : t >= 19.42 && t < 22.28 ? 1.7 : t >= 22.28 && t < 39.54 ? 1.45 : t >= 3.9 && t < 8.72 ? 1.9 : 2.6; P.dofFarK *= .50; P.dofRange *= .78; P.dofNearK *= t >= 22.28 && t < 37.22 ? 2.2 : .78; P.dofSky = .5; P.dofMax *= 1 + 2.0 * env(t, 1.9, 2.3, 8.3, 8.72) + 0.30 * env(t, 16.86, 17.3, 19.1, 19.42) + 2.10 * env(t, 19.42, 19.9, 21.9, 22.28) + 1.8 * env(t, 22.28, 22.6, 24.4, 24.74) + 1.45 * env(t, 51.06, 51.4, 53.0, 53.34) + .45 * env(t, 53.34, 53.8, 56.8, 57.17) + 1.2 * env(t, 45.06, 45.4, 47.8, 48.1) + 2.50 * env(t, 39.54, 39.9, 42.0, 42.32) + .5 * env(t, 11.7, 12.1, 14.0, 14.38) + 2.0 * env(t, 14.38, 14.8, 16.5, 16.86) + .25 * env(t, 24.74, 25.1, 27.0, 27.4) + 2.8 * env(t, 27.4, 27.8, 30.3, 30.66) + .3 * env(t, 37.22, 37.6, 39.2, 39.54) + .4 * env(t, 42.32, 42.7, 44.7, 45.06); P.dofNearK *= 1 - .55 * env(t, 48.1, 48.6, 50.6, 51.06); P.dofMax *= (1 - .55 * env(t, 48.1, 48.6, 50.6, 51.06)) * (1 - .60 * env(t, 42.32, 42.7, 44.7, 45.06)) * (1 - .50 * env(t, 37.22, 37.6, 39.2, 39.54)) * (1 - .40 * env(t, 8.72, 9.2, 11.4, 11.7)) * (1 - .40 * env(t, 16.86, 17.3, 19.1, 19.42)); P.dofMax *= 1 + .5 * env(t, 19.42, 19.9, 21.9, 22.28) + .25 * env(t, 22.28, 22.6, 24.4, 24.74) + 1.2 * env(t, 11.7, 12.1, 14.0, 14.38) + .3 * env(t, 27.4, 27.8, 30.3, 30.66); P.dofNearK *= 1 - .25 * env(t, 48.1, 48.6, 50.6, 51.06); P.dofMax *= 1 + 1.6 * env(t, 19.9, 20.3, 21.9, 22.28) + .7 * env(t, 27.8, 28.1, 30.3, 30.66) + .8 * env(t, 49.2, 49.6, 50.6, 51.06); // loop33iter8 flat DOF Kal7 Kal10 Kal17 side spike pulih P.dofMax *= 1 - .30 * env(t, 9.8, 10.2, 11.4, 11.7) + .0 * env(t, 48.1, 48.6, 50.6, 51.06); // loop33iter2 DOF Kal17 spike aman Kal3 texture tajam // loop32 DOF latar zona polos Kal10/13/15 // loop30 DOF Kal14 texture Kal5 flat Kal9 texture bottom8,0 pantau // loop29 DOF Kal6/7 flat Kal14/18 texture satu langkah // loop28iter2 DOF Kal1/2/8/14/16/18, Kal5/10/15 dibatalkan flat/bottom // loop27iter4 DOF latar flat naik kal8/14/16/18/19 hero fokus // loop25 iter4 DOF kal7 ev pulih flat naik // loop25 iter3 DOF flat naik nyata // loop25 iter2 DOF flat naik, jendela cakupan/sisi/bawah dijaga
    },
    subjects(t) { this.update(t, t);
      const who = (act, name, key) => { const J = act.p.J, a = p => p ? [p.x, p.y, p.z] : null;
        const feet = act.S && act.S.pos ? [act.S.pos.x, act.S.pos.y, act.S.pos.z] : null;
        const plant = {};
        if (act.S && act.S.feet) for (const k of ['L', 'R']) { const f = act.S.feet[k];
          const boatPlant = (name === 'ayah perahu' || name === 'anak perahu') && act.S._soleLocal;
          plant[k] = f && f.p && !f.lift && !(f.ank && !boatPlant) && name !== 'ayah memeras' &&
            !(name === 'peneliti' && t < 29.1) &&
            ![5.66, 8.72, 22.28, 34.34, 37.22, 39.54, 42.32, 45.06, 48.1, 51.06, 53.34].some(c => Math.abs(t - c) < .08)
            ? (boatPlant ? act.S._soleLocal[k] : [f.p.x, f.p.y, f.p.z]) : null; }
        return { name, key, head: a(J && J.Hc), feet, face: a(J && J.F), plant }; };
      return [
        who(balita, 'balita', t >= 24.74 && t < 27.4),
        who(ibu, 'ibu penopang balita', t >= 24.74 && t < 27.4),
        who(peneliti, 'peneliti', t >= 28.20 && t < 34.34),
        who(warga, 'warga dipindai', (t >= 30.66 && t < 37.22) || (t >= 42.32 && t < 45.06)),
        who(tetangga, 'tetangga darat', t >= 34.34 && t < 39.54),
        who(warga2, 'warga tidak menyelam', t >= 39.54 && t < 42.32),
        who(ayah, boatWorld(t) ? 'ayah perahu' : 'ayah memeras',
          boatWorld(t) ? (t < 8.72 || waterActive(t) || t >= 49.22) : (t >= 45.06 && t < 48.1)),
        who(anak, boatWorld(t) ? 'anak perahu' : 'anak',
          (boatWorld(t) && ((t >= 5.66 && t < 8.72) || waterActive(t) || (t >= 22.28 && t < 24.74) ||
            (t >= 48.1 && t < 51.06) || t >= 53.34)) || (t >= 27.4 && t < 28.20)),
      ]; },
    contacts(t) { this.update(t, t); const out = [], a = p => [p.x, p.y, p.z];
      // pasangan mengikuti target tangan sebenarnya beat9: L→ketiak timur [1], R→barat [0]
      if (t >= 24.74 && t < 27.4) { out.push({ name: 'tangan ibu L ↔ ketiak balita', a: a(ibuHands[0]), b: a(balitaArmpits[1]), max: .01 });
        out.push({ name: 'tangan ibu R ↔ ketiak balita', a: a(ibuHands[1]), b: a(balitaArmpits[0]), max: .01 }); }
      if (t >= 32.76 && t < 33.4) { const palm = peneliti.p.palm('R');
        if (palm) out.push({ name: 'tangan peneliti ↔ grip probe', a: a(palm), b: a(probeGrip), max: .01 });
        out.push({ name: 'gelTip probe ↔ kulit perut warga', a: a(probeGelTip), b: a(bellyPt), max: .01 }); }
      if (t >= 36.62 && t < 36.98) { const palm = warga.p.palm('R');
        if (palm) out.push({ name: 'tangan warga ↔ perut sendiri', a: a(palm), b: a(wargaBellyHand), max: .01 }); }
      if (t >= 45.20 && t < 48.0) { const palm = ayah.p.palm('L');
        if (palm) out.push({ name: 'tangan ayah ↔ sisi perut (memeras)', a: a(palm), b: a(ayahChestPt), max: .01 }); }
      const cp = carrierCarrying && t >= 24.74 && t < 48.1 ? bg.carrier.p.palm(carrierSide) : null;
      if (cp) out.push({ name: 'tangan pembawa ↔ handle keranjang', a: a(cp), b: a(carrierHandlePt), max: .01 });
      if (t >= 27.5 && t < 28.38 && peneliti._scanHandle) { const palm = peneliti.p.palm('R');
        if (palm) out.push({ name: 'tangan peneliti R ↔ handle scanner', a: a(palm), b: a(peneliti._scanHandle), max: .01 }); }
      if (t >= 28.85 && t < 34.34) out.push({ name: 'scanner ↔ atas peti',
        a: a(scan.group.position), b: [.72, DECK + .555, -3.86], max: .01 });
      if (t >= 45.20 && t < 48.0) { const palm = ayah.p.palm('R');
        if (palm) out.push({ name: 'tangan ayah R ↔ grip tombak', a: a(palm), b: a(spearGrip16Pt), max: .01 }); }
      // kaki dermaga: sol IK vs plant (stance)
      for (const [act, nm, tA, tB] of [[peneliti, 'peneliti', 28.6, 30.66], [warga, 'warga dipindai', 30.66, 37.22],
          [tetangga, 'tetangga darat', 34.34, 37.22], [warga2, 'warga tidak menyelam', 39.54, 42.32]]) {
        if (t >= tA && t < tB && act.p.J && act.S && act.S.feet) for (const k of ['L', 'R']) {
          const f = act.S.feet[k]; if (f && f.p && !f.lift) out.push({ name: `kaki ${nm} ${k} ↔ dermaga`,
            a: a(act.p.J['an' + k].clone().add(V(0, -act.p.G.ankle, 0))), b: a(f.p), max: .01 }); } }
      if (boatWorld(t)) for (const c of boatContactList)
        if (c.a && c.b) out.push({ name: c.name, a: a(c.a), b: a(c.b), max: c.max });
      return out; },
  };
  return api;
}
