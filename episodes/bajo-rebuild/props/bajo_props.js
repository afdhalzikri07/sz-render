// props/bajo_props.js — prop hero Bajo rebuild (props_hero.md): kacamata dua cup
// kayu + lensa kaca + benang merah, scanner ultrasound tenteng + probe, kano
// cadik kecil, ikan jemur, peti/tempayan/keranjang dressing, chip HUD sprite.
// Semua builder mengembalikan anchor bernama; prop tidak melayang (kontak
// tangan/wajah/dek/air diatur film.js).
import * as THREE from 'three';
import * as M from '../kit/mat.js';
import { canvasTex } from '../core/util.js';
const { G } = M, V = (x, y, z) => new THREE.Vector3(x, y, z), TAU2 = Math.PI * 2;
const mesh = (g, m, cast = true) => { const o = new THREE.Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; return o; };
const put = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };

// ── KACAMATA KAYU: dua cup lathe terpisah, jembatan senar + benang merah 3
// putaran sisi kiri, strap karet pipih + simpul kanan, segel resin, tetes air.
// Origin = tengah jembatan (grip), cup menghadap +Z, lebar total ≈0,40 m
// (0,78H, H = lebar kepala 0,52). Cup kiri Ø 3% lebih besar.
export function kacamata(ctx, { red = true } = {}) {
  const g = new THREE.Group(); g.name = 'kacamata_kayu';
  const wood = M.timber('#9a6a38', { tile: .16, worn: .45 }), woodDark = M.timber('#6e4522', { tile: .14, worn: .35 }); // loop17 hero kayu terang terbaca
  const resin = M.matte('#8a7a62', .95), rubber = M.matte('#33261e', .9);
  const lensMat = new THREE.MeshPhysicalMaterial({ color: '#9fc4b4', roughness: .08, metalness: 0, transparent: true, opacity: .22, envMapIntensity: 1.6, side: THREE.DoubleSide });
  const dropMat = new THREE.MeshPhysicalMaterial({ color: '#cfe8ee', roughness: .05, transparent: true, opacity: .75, envMapIntensity: 2 });
  const cup = (sg, R) => { const c = new THREE.Group();
    // profil lathe: bibir depan tebal membulat → dinding menirus → flange belakang
    const prof = [[.62, -.026], [.86, -.024], [.97, -.014], [1.0, .002], [.99, .02], [.9, .034], [.78, .04], [.7, .042]].map(([r, y]) => [r * R, y]);
    const body = mesh(G.lathe(prof, 36), wood); body.rotation.x = Math.PI / 2; c.add(body);
    const inner = mesh(G.lathe([[.66, -.018], [.8, -.006], [.84, .008], [.76, .034]].map(([r, y]) => [r * R, y]), 32), woodDark);
    inner.rotation.x = Math.PI / 2; inner.material = woodDark; c.add(inner);
    const lens = mesh(new THREE.CircleGeometry(R * .78, 36), lensMat, false); lens.position.z = .028; c.add(lens);
    const streak = mesh(G.rbox(R * .7, R * .09, .002, .001), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .30 }), false); // loop17 kilau lensa hero
    streak.position.set(-R * .12, R * .28, .032); streak.rotation.z = -.62; c.add(streak);
    const seal = mesh(new THREE.TorusGeometry(R * .8, R * .15, 10, 36), resin); seal.position.z = .032; c.add(seal);       // loop17 segel tebal terbaca
    for (let i = 0; i < 5; i++) { const lash = mesh(new THREE.TorusGeometry(R * .9, .0035, 6, 32), M.rope()); lash.position.z = -.016 + i * .008; c.add(lash); } // lashing senar leher cup
    for (let i = 0; i < 4; i++) { const a = -0.9 + i * .55, d = mesh(new THREE.SphereGeometry(.006 + (i % 2) * .003, 10, 8), dropMat, false);
      d.position.set(Math.sin(a) * R * .92, -Math.cos(a) * R * .95, .04); d.scale.y = 1.35; c.add(d); }                    // tetes air bibir bawah
    c.position.x = sg * .115; if (sg > 0) { const notch = mesh(G.rbox(.012, .01, .02, .003), woodDark); notch.position.set(.02, R * .98, .01); c.add(notch); }
    return c; };
  const cupL = cup(-1, .114), cupR = cup(1, .111); cupL.scale.setScalar(1.20); cupR.scale.setScalar(1.20); g.add(cupL, cupR); // loop20 cup hero terbaca frame0, anchor flange tetap // loop17 cup hero besar 2-3x terbaca audit buta
  // jembatan: 2 lilit senar gelap sag tipis + benang merah 3 putaran sisi kiri
  for (const dy of [-.008, .008]) { const pts = [[-.034, dy, .018], [0, dy - .006, .03], [.034, dy, .018]];
    g.add(mesh(G.tube(pts, .0032, 6), M.matte('#2e2a26', .7))); }
  for (let i = 0; i < (red ? 5 : 0); i++) { const wrap = mesh(new THREE.TorusGeometry(.020, .008, 7, 20), M.matte('#c23b2a', .8)); // loop17 benang merah hero
    wrap.position.set(-.04 + i * .013, -.002, .048); wrap.rotation.y = Math.PI / 2.4; g.add(wrap); }
  // strap karet pipih melingkar ke belakang + simpul + ujung menjuntai kanan
  const strapPts = []; for (let i = 0; i <= 20; i++) { const a = i / 20 * Math.PI; strapPts.push([Math.cos(a) * .20, .168 + Math.sin(a) * .014, -.030 - Math.sin(a) * .24]); } // loop38 strap lengkung keluar siluet wajah lepas dahi/mata
  const strap = mesh(G.tube(strapPts, .011, 8), M.matte('#4a3428', .9)); g.add(strap); // loop38 strap tipis keluar siluet
  const knot = mesh(new THREE.SphereGeometry(.024, 12, 10), rubber); knot.position.set(.205, .135, -.03); knot.scale.set(1.2, .8, .9); g.add(knot); // loop38 simpul naik lepas pipi/mata
  // ujung juntai dinamis: segmen silinder simpul -> titik tarik (setStrap dari film,
  // kontak.md 2.2: tangan menarik ujung strap sungguhan, bukan titik karangan)
  const tails = [];
  for (let i = 0; i < 2; i++) { const tm = mesh(new THREE.CylinderGeometry(.012, .009, 1, 7), M.matte('#4a3428', .9)); g.add(tm); tails.push(tm); }
  const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _d = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0);
  function setStrap(pullLocal, knotLocal) {
    if (knotLocal) knot.position.copy(knotLocal);
    const pull = pullLocal || V(.225, -.01, -.03); // loop35 ujung strap lepas mata/pipi
    tails.forEach((tm, i) => {
      _a.copy(knot.position).add(V(i * .018, -i * .006, i * .008));
      _b.copy(pull).add(V(i * .02, i * .025, i * .01));
      _d.subVectors(_b, _a); const len = Math.max(.01, _d.length());
      tm.position.copy(_a).addScaledVector(_d, .5);
      tm.scale.set(1, len, 1);
      tm.quaternion.setFromUnitVectors(_up, _d.normalize());
    });
  }
  setStrap(null, null);
  return { group: g, setStrap, anchors: { grip: V(0, 0, .015), cupL: V(-.115, 0, .032), cupR: V(.115, 0, .032),
    sealL: V(-.115, 0, .032), sealR: V(.115, 0, .032), flangeL: V(-.115, 0, -.026), flangeR: V(.115, 0, -.026),
    cupSideL: V(-.208, 0, -.01), cupSideR: V(.208, 0, -.01), strapKnot: V(.22, .09, -.03), // loop17 sisi cup besar
    strapEndL: V(-.215, .09, -.015), strapEndR: V(.225, -.01, -.03) } }; // loop35 strapEnd lepas mata
}

// ── SCANNER ultrasound tenteng: badan 0,44×0,34×0,12, layar canvas kipas
// pindai + busur limpa kecil, 4 knob, tombol power hijau, handle. Origin =
// tengah bawah badan (duduk di peti). Probe terpisah, origin = grip, kepala
// di +X 0,17 m.
export function scanner(ctx) {
  const g = new THREE.Group(); g.name = 'scanner';
  const bodyM = M.paint('#4a525a', { rough: .45 }), darkM = M.matte('#22262b', .7);
  g.add(put(mesh(G.rbox(.50, .38, .13, .025), bodyM), 0, .21, 0));
  for (const fx of [-.2,.2]) for (const fz of [-.045,.045]) g.add(put(mesh(G.rbox(.07,.035,.05,.01), darkM), fx, .018, fz)); // 4 kaki karet
  const screenTex = canvasTex(512, 384, (c, w, h) => { c.fillStyle = '#1a3a4a'; c.fillRect(0, 0, w, h);
    const cx = w / 2, cy = 30; let seed = 12345; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648; for (let i = 0; i < 2600; i++) { const a = (rnd() - .5) * 1.5, r = 40 + rnd() * 300;
      const x = cx + Math.sin(a) * r, y = cy + Math.cos(a) * r * .92; if (x < 8 || x > w - 8 || y > h - 8) continue;
      const v = 70 + rnd() * 120; c.fillStyle = `rgb(${v * .85},${v},${v * 1.05})`; c.fillRect(x, y, 3, 3); }
    c.strokeStyle = 'rgba(170,220,235,.9)'; c.lineWidth = 4; c.beginPath(); c.moveTo(cx, cy);
    c.arc(cx, cy, 315, Math.PI * .28, Math.PI * .72); c.closePath(); c.stroke();
    c.save(); c.translate(cx-30,215); c.rotate(-.35); c.scale(2.3,2.3); c.beginPath(); c.moveTo(-38,0);
    c.quadraticCurveTo(-36,-24,0,-23); c.quadraticCurveTo(38,-22,38,1); c.quadraticCurveTo(36,17,9,15);
    c.quadraticCurveTo(0,4,-11,15); c.quadraticCurveTo(-35,17,-38,0); c.closePath();
    c.fillStyle='#a83a44'; c.fill(); c.lineWidth=3; c.strokeStyle='#c8d4d8'; c.stroke(); c.restore(); // limpa kacang di layar
    c.strokeStyle = 'rgba(159,216,200,.75)'; c.lineWidth = 3; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + 120, cy + 275); c.stroke(); // sweep line, tanpa teks
    c.fillStyle = 'rgba(200,220,230,.75)'; for (let i = 0; i < 6; i++) c.fillRect(w - 34, 60 + i * 52, 16, 3); });
  const scr = mesh(new THREE.PlaneGeometry(.38, .28), new THREE.MeshStandardMaterial({ map: screenTex, emissive: '#ffffff', emissiveMap: screenTex, emissiveIntensity: .34, roughness: .35 }), false);
  scr.position.set(-.02, .24, .068); g.add(scr);
  // bezel BINGKAI berlubang (4 batang), layar terlihat penuh recessed di belakangnya
  for (const [bw, bh, bx, by] of [[.44, .028, -.02, .24 + .155], [.44, .028, -.02, .24 - .155],
      [.028, .29, -.02 - .205, .24], [.028, .29, -.02 + .205, .24]])
    g.add(put(mesh(G.rbox(bw, bh, .018, .006), darkM), bx, by, .07));
  for (const [sx, sy] of [[-.185, .36], [.145, .36], [-.185, .09], [.145, .09]]) {          // sekrup bezel
    const screw = mesh(new THREE.CylinderGeometry(.008, .008, .006, 10), M.steel(.35), false);
    screw.rotation.x = Math.PI / 2; screw.position.set(sx, sy, .077); g.add(screw); }
  for (let i = 0; i < 4; i++) { const knob = mesh(new THREE.CylinderGeometry(.026, .028, .022, 18), M.matte('#8b949c', .55));
    knob.rotation.x = Math.PI / 2; knob.position.set(-.15 + i * .085, .052, .07); g.add(knob);
    const mark = mesh(G.rbox(.004, .015, .004, .001), M.matte('#e8e0cc', .6), false);
    mark.position.set(-.15 + i * .085 + Math.sin(i * 1.7) * .012, .052 + Math.cos(i * 1.7) * .012, .083); mark.rotation.z = i * 1.7; g.add(mark); }
  const power = mesh(new THREE.CylinderGeometry(.018, .018, .01, 16),
    new THREE.MeshStandardMaterial({ color: '#1d3a24', emissive: '#2fe07a', emissiveIntensity: 0, roughness: .4 }), false);
  power.rotation.x = Math.PI / 2; power.position.set(.185, .052, .068); g.add(power);
  for (let i = 0; i < 5; i++) g.add(put(mesh(G.rbox(.006, .022, .004, .002), darkM, false), .225, .13 + i * .035, .066)); // speaker grill kolom
  for (const [cx2, cy2] of [[-.24, .05], [.24, .05], [-.24, .37], [.24, .37]]) g.add(put(mesh(G.rbox(.035, .07, .13, .012), darkM), cx2, cy2, 0)); // bumper sudut
  const port = mesh(new THREE.CylinderGeometry(.02, .026, .07, 12), darkM); port.rotation.z = Math.PI / 2; port.position.set(.27, .12, -.02); g.add(port); // port kabel berusuk
  const holster = mesh(G.rbox(.05, .16, .09, .01), darkM); holster.position.set(-.275, .20, 0); g.add(holster); // klip holster probe
  const handle = mesh(G.tube([[-.14, .40, 0], [-.14, .48, 0], [.14, .48, 0], [.14, .40, 0]], .016, 10), darkM); g.add(handle);
  return { group: g, screen: scr, power, anchors: { screen: V(-.02, .24, .07), powerBtn: V(.185, .052, .07), cablePort: V(.305, .12, -.02), handleGrip: V(0, .48, 0), probeHolster: V(-.275, .20, 0) } };
}
export function probe(ctx) {
  const g = new THREE.Group(); g.name = 'probe';
  const m = M.paint('#e8e4da', { rough: .35 }), darkM = M.matte('#3c4248', .6);
  const grip = mesh(G.lathe([[.001, -.095], [.03, -.09], [.034, -.02], [.032, .04], [.023, .08]], 20), m);
  grip.rotation.z = -Math.PI / 2; g.add(grip);
  const band = mesh(new THREE.TorusGeometry(.035, .009, 8, 20), M.matte('#1f5a5e', .55), false);
  band.rotation.y = Math.PI / 2; band.position.x = -.01; g.add(band); // band teal tengah grip
  const head = mesh(G.rbox(.11, .075, .045, .016), darkM); head.position.set(.135, 0, 0); g.add(head);
  const faceM = new THREE.MeshStandardMaterial({ color: '#8fd0dd', roughness: .25, emissive: '#3a7a8a', emissiveIntensity: .15 });
  const face = mesh(G.rbox(.016, .068, .040, .005), faceM, false); face.position.set(.186, 0, 0); g.add(face);
  const gel = mesh(new THREE.SphereGeometry(.032, 14, 10), new THREE.MeshPhysicalMaterial({ color: '#cfe8ee', roughness: .05, transparent: true, opacity: .75, envMapIntensity: 1.8 }), false);
  gel.position.set(.198, 0, 0); gel.scale.set(.5, 1.25, 1.0); g.add(gel);
  const gelRing = mesh(new THREE.TorusGeometry(.045, .013, 8, 20), gel.material, false);
  gelRing.rotation.y = Math.PI / 2; gelRing.position.set(.188, 0, 0); gelRing.scale.set(1, 1, .8); g.add(gelRing);
  for (let i = 0; i < 4; i++) { const rib = mesh(new THREE.TorusGeometry(.033, .0035, 6, 18), darkM, false);
    rib.rotation.y = Math.PI / 2; rib.position.x = -.055 + i * .032; g.add(rib); }
  const tail = mesh(new THREE.CylinderGeometry(.012, .015, .055, 12), darkM); tail.rotation.z = Math.PI / 2; tail.position.x = -.115; g.add(tail);
  return { group: g, anchors: { grip: V(0, 0, 0), head: V(.19, 0, 0), gelTip: V(.21, 0, 0), tail: V(-.145, 0, 0) } };
}

// ── KANO CADIK kecil (lepa): lambung papan teal mengelupas, float + 2 beam
// lashing X, bangku, dayung. Origin tengah lambung di garis air, haluan +X.
export function kano(ctx, { col = '#2e6a72', len = 4.6 } = {}) {
  const g = new THREE.Group(); g.name = 'kano_cadik';
  const hullM = M.wood({ boards: 5, tile: 1.1, worn: .55, painted: .4, paintCol: col }), woodM = M.timber('#8a6a42', { tile: .5, worn: .5 });
  const N = 14, pos = [], idx = [];
  for (let i = 0; i <= N; i++) { const u = i / N, x = (u - .5) * len, taper = Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(.02, u))), .55);
    const beam = .34 * taper + .015, sheer = .34 + .3 * Math.pow(Math.abs(u - .5) * 2, 3.2), keel = -.22 * taper;
    for (const [yy, zz] of [[sheer, -beam], [sheer * .45, -beam * 1.02], [keel, 0], [sheer * .45, beam * 1.02], [sheer, beam]]) pos.push(x, yy, zz); }
  for (let i = 0; i < N; i++) for (let j = 0; j < 4; j++) { const a = i * 5 + j, b = a + 5; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); hg.setIndex(idx); hg.computeVertexNormals();
  const uv = []; for (let i = 0; i < pos.length; i += 3) uv.push(pos[i], pos[i + 1]); hg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  const hull = mesh(hg, hullM); hull.material = hullM.clone(); hull.material.side = THREE.DoubleSide; g.add(hull);
  for (const sx of [-1.1, .1, 1.25]) g.add(put(mesh(G.rbox(.3, .045, .58, .01), woodM), sx, .26, 0));       // bangku melintang
  g.add(put(mesh(G.rbox(len * .72, .04, .4, .01), woodM), 0, -.08, 0));                                      // lantai papan
  const rail = mesh(G.tube(Array.from({ length: 15 }, (_, i) => { const u = i / 14; return [(u - .5) * len, .36 + .3 * Math.pow(Math.abs(u - .5) * 2, 3.2), .35 * Math.pow(Math.sin(Math.PI * Math.max(.02, u)), .55)]; }), .022, 8), M.timber('#5e4226', { tile: .4 }));
  g.add(rail); const rail2 = rail.clone(); rail2.scale.z = -1; g.add(rail2);
  // cadik: float menirus + 2 beam + lashing X
  const float = mesh(G.lathe([[.001, -1.9], [.07, -1.55], [.095, -.6], [.095, .6], [.07, 1.55], [.001, 1.9]], 16), woodM);
  float.rotation.z = Math.PI / 2; float.position.set(0, -.02, 1.05); g.add(float);
  for (const bx of [-1.15, 1.15]) { const beam = mesh(new THREE.CylinderGeometry(.032, .032, 1.5, 10), woodM);
    beam.rotation.x = Math.PI / 2; beam.position.set(bx, .34, .42); g.add(beam);
    for (const s of [-1, 1]) { const lash = mesh(G.tube([[bx - .09, .42, 1.0], [bx + .09, .3, 1.1]], .012, 6), M.rope()); g.add(lash);
      const lash2 = mesh(G.tube([[bx + .09, .42, 1.0], [bx - .09, .3, 1.1]], .012, 6), M.rope()); g.add(lash2); } }
  const paddle = new THREE.Group(); const shaft = mesh(new THREE.CylinderGeometry(.02, .023, 1.5, 10), woodM); paddle.add(shaft);
  const blade = mesh(G.rbox(.16, .62, .025, .05), woodM); blade.position.y = -.95; paddle.add(blade);
  paddle.position.set(.55, .32, -.12); paddle.rotation.set(.25, .3, 1.25); g.add(paddle);
  const basket = keranjang(ctx, .34); basket.position.set(-1.55, .02, 0); g.add(basket);
  return { group: g, anchors: { seat: V(.1, .3, 0), bow: V(len / 2, .55, 0) } };
}

// keranjang anyaman: lathe + pita anyaman + rim
export function keranjang(ctx, r = .3, isi = 'ikan') {
  const g = new THREE.Group(); const weave = canvasTex(256, 256, (c, w, h) => { c.fillStyle = isi === 'kebun' ? '#8a5f34' : '#a87c4c'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { c.fillStyle = (x + y) % 2 ? (isi === 'kebun' ? '#8a5f34' : '#966e3e') : (isi === 'kebun' ? '#c49a62' : '#bc8c56'); c.fillRect(x * 32, y * 32, 32, 32);
      c.strokeStyle = isi === 'kebun' ? 'rgba(52,34,14,.65)' : 'rgba(70,45,18,.5)'; c.strokeRect(x * 32, y * 32, 32, 32); } }, { repeat: true });
  weave.repeat.set(isi === 'kebun' ? 3.2 : 6, isi === 'kebun' ? 1.1 : 1.4);
  const body = mesh(G.lathe([[.02, 0], [r * .72, .01], [r * .92, r * .5], [r, r * .95], [r * .96, r * 1.05]], 24),
    new THREE.MeshStandardMaterial({ map: weave, roughness: .9, side: THREE.DoubleSide }));
  g.add(body); const rim = mesh(new THREE.TorusGeometry(r * .98, r * .07, 8, 28), M.timber('#7a5830', { tile: .3 }));
  rim.rotation.x = Math.PI / 2; rim.position.y = r * 1.04; g.add(rim);
  const handle = mesh(G.tube([[-r * .95, r * 1.0, 0], [-r * .5, r * 1.62, 0], [0, r * 1.78, 0], [r * .5, r * 1.62, 0], [r * .95, r * 1.0, 0]], r * .07, 8), M.timber('#7a5830', { tile: .3 }));
  g.add(handle); g.userData.handleTop = new THREE.Vector3(0, r * 1.78, 0);
  const leaf = mesh(new THREE.CircleGeometry(r * .9, 20), M.matte('#5e7a4a', .95), false);   // daun pisang + gundukan ikan
  leaf.rotation.x = -Math.PI / 2; leaf.position.y = r * .92; g.add(leaf);
  if (isi === 'kebun') {
    for (let i = 0; i < 5; i++) { const ubi = mesh(new THREE.CylinderGeometry(.035, .05, .42, 9), M.matte('#8a6a4a', .9));
      const a = i / 5 * TAU2; ubi.position.set(Math.cos(a) * r * .45, r * 1.05, Math.sin(a) * r * .45);
      ubi.rotation.set(Math.sin(a) * .5, 0, Math.cos(a) * .5); g.add(ubi);
      const cut = mesh(new THREE.CylinderGeometry(.036, .036, .012, 9), M.matte('#e8dcc0', .9), false);
      cut.position.copy(ubi.position).y += .2; cut.rotation.copy(ubi.rotation); g.add(cut); }
    for (let i = 0; i < 7; i++) { const cab = mesh(new THREE.ConeGeometry(.018, .07, 8), M.matte(i % 2 ? '#d87a34' : '#c23b2a', .7), false);
      const a = i * 2.4; cab.position.set(Math.cos(a) * r * .62, r * 1.02, Math.sin(a) * r * .62); cab.rotation.z = 2.6; g.add(cab); }
    for (let i = 0; i < 3; i++) { const daun = mesh(new THREE.CircleGeometry(.09, 9), M.matte('#527a4a', .9), false);
      daun.position.set((i - 1) * r * .5, r * 1.06, r * .3); daun.rotation.set(-1.1, i, 0); g.add(daun); }
  } else if (isi === 'pagi') { // nyaris kosong: 1 ikan kecil di dasar daun
    const f = ikanJemur(ctx, '#5f756a', false); f.scale.setScalar(r * 1.25); // loop28iter2 ikan pagi gelap caption dropped
    f.position.set(-r * .18, r * 1.04, r * .1); f.rotation.y = .7; g.add(f);
  } else { // 'ikan' default lama 4 ekor; 'sore' pengisi 4 ekor bertumpuk (kerapu hero ditambah film di atasnya)
    const n = isi === 'sore' ? 4 : 4;
    for (let i = 0; i < n; i++) { const f = ikanJemur(ctx, ['#6e857c', '#637a6e', '#8a744e', '#6e7f63'][i % 4], false); // loop28iter2 ikan keranjang gelap caption dropped
      f.scale.setScalar(r * (isi === 'sore' ? 1.05 : 1.15));
      f.position.set((i % 2 - .5) * r * .8, r * (isi === 'sore' ? 1.02 + (i > 1 ? .16 : 0) : 1.0), (Math.floor(i / 2) - .5) * r * .7);
      f.rotation.y = i * 1.1 + (isi === 'sore' ? .35 : 0); f.rotation.z = isi === 'sore' ? (i % 2 ? .18 : -.14) : 0; g.add(f); } }
  return g;
}
// peti papan berbatten + paku (meja scanner / dressing)
export function peti(ctx, s = .62) {
  const g = new THREE.Group(); const woodM = M.wood({ boards: 4, tile: .8, worn: .5 }), batM = M.timber('#6e4f2c', { tile: .4, worn: .5 });
  g.add(put(mesh(G.rbox(s, s * .78, s, .015), woodM), 0, s * .39, 0));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(put(mesh(G.rbox(.07, s * .8, .07, .01), batM), sx * (s / 2 - .035), s * .4, sz * (s / 2 - .035)));
  for (const yy of [.08, s * .7]) { g.add(put(mesh(G.rbox(s + .015, .07, .03, .008), batM), 0, yy, s / 2)); g.add(put(mesh(G.rbox(s + .015, .07, .03, .008), batM), 0, yy, -s / 2)); }
  return g;
}
// tempayan air / barrel kayu berhoop besi
export function tempayan(ctx, s = 1) {
  const g = new THREE.Group(); const woodM = M.wood({ boards: 9, tile: .7, worn: .55 });
  const body = mesh(G.lathe([[.02, 0], [.26, .02], [.31, .3], [.29, .58], [.24, .72], [.25, .76]], 24), woodM); body.scale.setScalar(s); g.add(body);
  for (const [y, r] of [[.12, .295], [.42, .315], [.66, .27]]) { const hoop = mesh(new THREE.TorusGeometry(r * s, .014 * s, 6, 28), M.iron());
    hoop.rotation.x = Math.PI / 2; hoop.position.y = y * s; g.add(hoop); }
  const water = mesh(new THREE.CircleGeometry(.225 * s, 24), new THREE.MeshPhysicalMaterial({ color: '#2a6a7a', roughness: .08, envMapIntensity: 1.6 }), false);
  water.rotation.x = -Math.PI / 2; water.position.y = .7 * s; g.add(water); return g;
}
// karung kopra/beras terikat
export function karung(ctx, col = '#b09a72') {
  const g = new THREE.Group(); const m = M.burlap ? M.burlap() : M.matte(col, .95);
  const body = mesh(G.lathe([[.02, 0], [.3, .03], [.36, .3], [.3, .55], [.14, .68], [.09, .76]], 20), m); body.scale.z = .82; g.add(body);
  const tie = mesh(new THREE.TorusGeometry(.1, .018, 6, 18), M.rope()); tie.rotation.x = Math.PI / 2; tie.position.y = .68; g.add(tie); return g;
}
// ikan jemur kering pipih pucat (bukan kerapu sunu): badan + ekor + mata
export function ikanJemur(ctx, col = '#c8b490', accent = false) {
  const g = new THREE.Group(); const m = M.matte(accent ? '#d87a34' : col, .75);
  const body = mesh(new THREE.SphereGeometry(.16, 18, 12), m); body.scale.set(1.5, .62, .2); g.add(body);
  for (const sgn of [-1, 1]) { const tail = mesh(G.rbox(.15, .085, .016, .025), m);   // ekor bercabang
    tail.position.set(-.29, sgn * .055, 0); tail.rotation.z = sgn * .42; g.add(tail); }
  const split = mesh(G.rbox(.3, .012, .042, .004), M.matte('#8a7452', .85), false); split.position.set(-.02, 0, 0); g.add(split);
  for (let i = 0; i < 7; i++) { const salt = mesh(new THREE.SphereGeometry(.007, 6, 5), M.matte('#d8d2c0', .95), false); // loop28 garam tidak putih caption
    salt.position.set(-.14 + (i % 4) * .09, .045 - Math.floor(i / 4) * .07, .03); g.add(salt); }
  const fin = mesh(G.rbox(.16, .07, .014, .02), m); fin.position.set(-.02, .1, 0); fin.rotation.z = -.2; g.add(fin);
  for (const sz of [-1, 1]) { const eye = mesh(new THREE.SphereGeometry(.018, 10, 8), M.matte('#1e1a16', .4), false);
    eye.position.set(.17, .035, sz * .032); g.add(eye); }
  const gill = mesh(new THREE.TorusGeometry(.075, .006, 6, 20, Math.PI), M.matte('#8a7452', .8), false);
  gill.position.set(.1, 0, .033); gill.rotation.z = Math.PI / 2; g.add(gill);
  return g;
}
// chip rasio terpisah berjangkar (prop_hud §2.3): DARAT 1,0x / BAJO 1,5x,
// siluet limpa kacang, pop di kata "lima" 35,68 (diatur film.js).
// loop2 HUD in-world (hud.md §3-4): pelat ukur plane di ruang dunia, satu
// baris, sudut siku, slate kusam; bukan sprite pil, tanpa ikon limpa/bar ruas.
function hudPlate(tex, aspect = 2.94) { // loop27 aspek pelat = aspek canvas
  const sp = new THREE.Mesh(new THREE.PlaneGeometry(1, 1 / aspect),
    new THREE.MeshStandardMaterial({ map: tex, transparent: true, depthTest: true,
      depthWrite: false, roughness: .92, side: THREE.DoubleSide, opacity: 0 }));
  sp.renderOrder = 12; sp.frustumCulled = false; return sp;
}
export function chipRasio(ctx, label, angka, col, big) {
  const tex = canvasTex(768, 192, (c, w, h) => { c.clearRect(0, 0, w, h); // loop24 canvas rasio 768x192
    c.beginPath(); c.roundRect(6, 10, w - 12, h - 20, 12);
    c.fillStyle = 'rgba(255,244,214,.97)'; c.fill(); // loop9 pelat krem: bukan slate dek
    c.lineWidth = 10; c.strokeStyle = col; c.stroke();
    c.fillStyle = col; c.fillRect(6, 10, 26, h - 20);
    c.fillStyle = '#2a1c14'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = '800 118px CapFont, sans-serif'; // loop31 Montserrat800 glyph rasio >=65% canvas
    c.fillText(`${label} ${angka}`, w / 2 + 8, h / 2 + 2); });
  const sp = hudPlate(tex, 4); sp.scale.set(.56, .56, 1); return sp; // loop27 rasio plane 1x.25 glyph tidak melar
}
// tag O2 beat 15-16: teks O₂ + garis level tipis (bukan health bar beruas)
export function chipO2(ctx) {
  const cv = document.createElement('canvas'); cv.width = 384; cv.height = 160; // loop27 canvas O2 384x160 aspek 2,4
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; // loop41 O2 anisotropy tajam
  let lastK = -1; const draw = k => { if (Math.abs(k - lastK) < .01) return; lastK = k; const c = cv.getContext('2d');
    c.clearRect(0, 0, 384, 160);
    c.beginPath(); c.roundRect(6, 8, 372, 144, 12); // loop27 pelat O2 aspek jujur
    c.fillStyle = 'rgba(255,244,214,.95)'; c.fill(); // loop9 O2 krem terbaca
    c.lineWidth = 8; c.strokeStyle = '#a8544a'; c.stroke();
    c.fillStyle = '#7e1a28'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = '800 118px CapFont, sans-serif'; c.fillText('O₂', 192, 68); // loop27 glyph O2 utuh aspek jujur
    c.fillStyle = 'rgba(232,224,204,.22)'; c.fillRect(42, 128, 300, 10); // loop38 bar 78,1% lebar canvas kosong sisi <=15%
    c.fillStyle = '#a8544a'; c.fillRect(42, 128, 300 * Math.min(1, Math.max(0, k)), 10);
    tex.needsUpdate = true; };
  draw(0);
  const sp = hudPlate(tex, 2.4); sp.scale.set(.54, .54, 1); sp.userData.redraw = draw; return sp; // loop27 O2 plane 1x.417
}
// tick ukur pendek pelat -> tepi organ; tanpa bola/ring reticle (hud.md §3.3)
export function leaderLine(ctx) {
  const tubeM = new THREE.Mesh(new THREE.CylinderGeometry(.011, .011, 1, 6),
    new THREE.MeshBasicMaterial({ color: '#e8e0cc', transparent: true, opacity: 0, depthTest: true }));
  tubeM.renderOrder = 12; tubeM.frustumCulled = false; ctx.scene.add(tubeM);
  const up = new THREE.Vector3(0, 1, 0);
  return { set(a, b, op) { const d = b.clone().sub(a), full = Math.max(.001, d.length());
      const len = Math.min(full, .85); // loop31 ikatan menyambung pelat ke organ
      tubeM.position.copy(a).addScaledVector(d.clone().normalize(), len / 2);
      tubeM.scale.set(1, len, 1);
      tubeM.quaternion.setFromUnitVectors(up, d.normalize());
      tubeM.material.opacity = op * .95;
      tubeM.visible = op > .01; } };
}

// ── TOMBAK selam beruas: batang bambu 6 ruas + node ring, grip rotan,
// mata baja pipih berbarb dua sisi, lashing, karet pelontar merah-cokelat,
// tali pengaman pergelangan. Origin = grip, batang sepanjang Y,
// total ±1,78 m (1,15× tinggi ayah). Anchor grip/tip/bandBase/bandWrist.
export function tombak(ctx) {
  const g = new THREE.Group(); g.name = 'tombak_beruas';
  const bamboo = M.timber('#c8a85e', { tile: .3, worn: .45 }), bambooD = M.timber('#8a6c38', { tile: .3, worn: .5 });
  const segLen = .26;
  for (let i = 0; i < 6; i++) { const y0 = -.70 + i * segLen;
    const segm = mesh(new THREE.CylinderGeometry(.0205 - i * .0006, .0215 - i * .0006, segLen, 10), i % 2 ? bambooD : bamboo);
    segm.position.y = y0 + segLen / 2; g.add(segm);
    const node = mesh(new THREE.TorusGeometry(.0175 - i * .0006, .007, 7, 14), bambooD);
    node.rotation.x = Math.PI / 2; node.position.y = y0 + segLen; g.add(node); }
  for (let i = 0; i < 7; i++) { const wrap = mesh(new THREE.TorusGeometry(.024, .0055, 7, 14), M.matte('#4a3826', .92));
    wrap.rotation.x = Math.PI / 2; wrap.position.y = -.09 + i * .03; g.add(wrap); }       // grip rotan gelap tebal
  const steelM = new THREE.MeshStandardMaterial({ color: '#8a8378', metalness: .65, roughness: .45, envMapIntensity: .7 });
  const blade = mesh(G.lathe([[.001, 0], [.040, .06], [.052, .18], [.030, .32], [.001, .44]], 14), steelM);
  blade.scale.z = .32; blade.position.y = .72; g.add(blade);                                // mata baja pipih
  for (const sg of [-1, 1]) { const barb = mesh(new THREE.ConeGeometry(.013, .10, 8), steelM);
    barb.position.set(sg * .050, .86, 0); barb.rotation.z = sg * 2.25; barb.scale.z = .4; g.add(barb); }
  for (let i = 0; i < 5; i++) { const lash = mesh(new THREE.TorusGeometry(.018, .0038, 6, 14), M.matte('#4a3826', .9));
    lash.rotation.x = Math.PI / 2; lash.position.y = .68 + i * .022; g.add(lash); }          // lashing mata
  const rubberM = M.matte('#8a4a34', .75);
  // karet pelontar dinamis pangkal -> pergelangan sungguhan (setBand dari film)
  const bandSegs = [];
  for (let i = 0; i < 4; i++) { const bm = mesh(new THREE.CylinderGeometry(.009, .009, 1, 7), rubberM); g.add(bm); bandSegs.push(bm); }
  const wrist = mesh(new THREE.TorusGeometry(.055, .006, 6, 18), M.rope());
  wrist.position.set(.085, -.055, .04); wrist.rotation.set(.7, .4, 0); g.add(wrist);
  const _ba = new THREE.Vector3(), _bb = new THREE.Vector3(), _bd = new THREE.Vector3(), _bup = new THREE.Vector3(0, 1, 0);
  const bandWristAnchor = V(.085, -.055, .04);
  function setBand(wristLocal, stretchK = 0) {
    const w = wristLocal || bandWristAnchor;
    bandWristAnchor.copy(w); wrist.position.copy(w);
    const sag = .09 * (1 - Math.min(1, stretchK));
    const mids = [V(.09, -.42 - sag, .03), V(-.08, -.45 - sag, -.02)];
    const ends = [w.clone().add(V(.02, .01, 0)), w.clone().add(V(-.02, -.01, 0))];
    bandSegs.forEach((bm, i) => { const a = i % 2 === 0 ? V(0, -.70, 0) : mids[i >> 1];
      const b = i % 2 === 0 ? mids[i >> 1] : ends[i >> 1];
      _ba.copy(a); _bb.copy(b); _bd.subVectors(_bb, _ba); const len = Math.max(.01, _bd.length());
      bm.position.copy(_ba).addScaledVector(_bd, .5); bm.scale.set(1, len, 1);
      bm.quaternion.setFromUnitVectors(_bup, _bd.normalize()); });
  }
  setBand(null, 0);
  return { group: g, setBand, anchors: { grip: V(0, 0, 0), tip: V(0, 1.06, 0), bandBase: V(0, -.70, 0), bandWrist: bandWristAnchor } };
}

// ── KERAPU SUNU hero: badan menirus merah-oranye bintik biru seed tetap,
// perut pucat, ekor bercabang, sirip punggung berduri, sirip dada tembus
// cahaya, garis insang, mulut kerapu, mata highlight, tali lewat insang.
// Origin = titik gantung tali di atas insang; kepala +X, panjang ±0,72 m.
// Ekor subgrup terpisah untuk kepak. Anchor grip/mouth/tail/gill.
export function kerapuSunu(ctx) {
  const g = new THREE.Group(); g.name = 'kerapu_sunu';
  const tex = canvasTex(512, 256, (c, w, h) => {
    const gr = c.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#b84a2e'); gr.addColorStop(.45, '#d06838'); gr.addColorStop(.78, '#e8a878'); gr.addColorStop(1, '#f2ddc0');
    c.fillStyle = gr; c.fillRect(0, 0, w, h);
    let seed = 1917; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
    for (let i = 0; i < 900; i++) { const x = rnd() * w, y = rnd() * h;                     // sisik halus
      c.fillStyle = rnd() > .5 ? 'rgba(255,220,180,.13)' : 'rgba(120,40,20,.13)';
      c.beginPath(); c.arc(x, y, 3 + rnd() * 4, 0, 7); c.fill(); }
    for (let i = 0; i < 150; i++) { const x = rnd() * w, y = Math.pow(rnd(), 1.4) * h * .88; // bintik biru sunu
      c.fillStyle = 'rgba(70,130,220,.92)'; c.beginPath(); c.arc(x, y, 2.6 + rnd() * 3.4, 0, 7); c.fill();
      c.fillStyle = 'rgba(180,220,255,.8)'; c.beginPath(); c.arc(x - 1, y - 1, 1.1, 0, 7); c.fill(); }
  }, { repeat: true });
  const bodyM = new THREE.MeshPhysicalMaterial({ map: tex, roughness: .32, clearcoat: .8, clearcoatRoughness: .25, envMapIntensity: 1.3 });
  const finTex = canvasTex(256, 128, (c, w, h) => { c.fillStyle = '#c65a34'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) { c.strokeStyle = i % 2 ? 'rgba(140,52,26,.75)' : 'rgba(255,190,140,.65)'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(w, h / 2); c.lineTo(0, i * h / 25); c.stroke(); }
    let sd2 = 97; const rr = () => (sd2 = (sd2 * 1103515245 + 12345) % 2147483648) / 2147483648;
    for (let i = 0; i < 70; i++) { c.fillStyle = 'rgba(80,140,225,.85)'; c.beginPath(); c.arc(rr() * w, rr() * h, 2 + rr() * 3, 0, 7); c.fill(); } }, { repeat: true });
  const finM = new THREE.MeshPhysicalMaterial({ map: finTex, roughness: .42, transparent: true, opacity: .7, side: THREE.DoubleSide, envMapIntensity: 1.1 });
  const bodyGeo = new THREE.SphereGeometry(.24, 36, 24), bp = bodyGeo.attributes.position;
  for (let i = 0; i < bp.count; i++) { let x = bp.getX(i), y = bp.getY(i), z = bp.getZ(i);
    const u = x / .24, taper = u < 0 ? 1 + u * .42 : 1 - Math.max(0, u - .55) * .55;         // menirus ke ekor + moncong
    bp.setXYZ(i, x * 1.42, y * .54 * taper + Math.max(0, -u) * .012, z * .30 * taper); }
  bodyGeo.computeVertexNormals();
  const body = mesh(bodyGeo, bodyM); body.position.set(-.02, -.30, 0); g.add(body);
  const tail = new THREE.Group(); tail.position.set(-.34, -.29, 0); g.add(tail);
  for (const sg of [-1, 1]) { const lobe = mesh(new THREE.SphereGeometry(.09, 16, 11), finM);
    lobe.scale.set(1.05, .58, .09); lobe.position.set(-.085, sg * .052, 0); lobe.rotation.z = sg * .40; tail.add(lobe); }     // ekor kipas membulat
  for (let i = 0; i < 8; i++) { const x = .16 - i * .052, hh = .045 + Math.sin(i / 7 * Math.PI) * .035;
    const spine = mesh(new THREE.ConeGeometry(.008, hh + .03, 6), M.matte('#8a3a24', .6));
    spine.position.set(x, -.30 + .145 + hh / 2 - Math.abs(i - 3.5) * .006, 0); spine.rotation.z = -.35; g.add(spine); }
  const dorsal = mesh(G.rbox(.38, .06, .012, .025), finM); dorsal.position.set(-.02, -.155, 0); dorsal.rotation.z = .06; g.add(dorsal);
  for (const sg of [-1, 1]) { const pec = mesh(new THREE.SphereGeometry(.085, 14, 10), finM);
    pec.scale.set(1.25, .62, .14); pec.position.set(.10, -.34, sg * .075); pec.rotation.set(sg * .5, sg * -.4, -.5); g.add(pec);
    const eye = mesh(new THREE.SphereGeometry(.026, 14, 10), M.matte('#181210', .25), false);
    eye.position.set(.235, -.245, sg * .052); g.add(eye);
    const hi = mesh(new THREE.SphereGeometry(.008, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff' }), false);
    hi.position.set(.248, -.232, sg * .068); g.add(hi);
    const gill = mesh(new THREE.TorusGeometry(.085, .007, 6, 22, Math.PI * 1.15), M.matte('#9a4028', .55), false);
    gill.position.set(.135, -.30, sg * .066); gill.rotation.z = Math.PI * .92; if (sg < 0) gill.rotation.y = Math.PI; g.add(gill); }
  const mouth = mesh(new THREE.TorusGeometry(.038, .013, 8, 20), M.matte('#a84a34', .5));
  mouth.position.set(.315, -.335, 0); mouth.rotation.y = Math.PI / 2; mouth.scale.set(1, .82, 1); g.add(mouth); // mulut kerapu
  const dropM = new THREE.MeshPhysicalMaterial({ color: '#cfe8ee', roughness: .05, transparent: true, opacity: .8, envMapIntensity: 2 });
  for (let i = 0; i < 6; i++) { const d = mesh(new THREE.SphereGeometry(.007 + (i % 3) * .003, 8, 6), dropM, false);
    d.position.set(.22 - i * .09, -.425 - (i % 2) * .03, (i % 2 ? .03 : -.03)); d.scale.y = 1.5; g.add(d); }
  g.add(mesh(G.tube([[0, 0, 0], [.05, -.10, .01], [.11, -.19, .02], [.145, -.26, 0]], .006, 6), M.rope())); // tali insang
  const loop = mesh(new THREE.TorusGeometry(.035, .006, 6, 16), M.rope()); loop.position.y = .01; g.add(loop);
  return { group: g, tail, anchors: { grip: V(0, 0, 0), mouth: V(.33, -.335, 0), tail: V(-.52, -.29, 0), gill: V(.145, -.26, 0) } };
}
