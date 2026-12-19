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
export function kacamata(ctx) {
  const g = new THREE.Group(); g.name = 'kacamata_kayu';
  const wood = M.timber('#7d4f2a', { tile: .16, worn: .55 }), woodDark = M.timber('#5e3a1e', { tile: .14, worn: .4 });
  const resin = M.matte('#8a7a62', .95), rubber = M.matte('#33261e', .9), red = M.matte('#b03a2a', .8);
  const lensMat = new THREE.MeshPhysicalMaterial({ color: '#9fc4b4', roughness: .08, metalness: 0, transparent: true, opacity: .38, envMapIntensity: 1.6, side: THREE.DoubleSide });
  const dropMat = new THREE.MeshPhysicalMaterial({ color: '#cfe8ee', roughness: .05, transparent: true, opacity: .75, envMapIntensity: 2 });
  const cup = (sg, R) => { const c = new THREE.Group();
    // profil lathe: bibir depan tebal membulat → dinding menirus → flange belakang
    const prof = [[.62, -.052], [.86, -.05], [.97, -.032], [1.0, -.005], [.99, .022], [.9, .042], [.78, .052], [.7, .055]].map(([r, y]) => [r * R, y]);
    const body = mesh(G.lathe(prof, 36), wood); body.rotation.x = Math.PI / 2; c.add(body);
    const inner = mesh(G.lathe([[.66, -.04], [.8, -.02], [.84, .01], [.76, .045]].map(([r, y]) => [r * R, y]), 32), woodDark);
    inner.rotation.x = Math.PI / 2; inner.material = woodDark; c.add(inner);
    const lens = mesh(new THREE.CircleGeometry(R * .78, 36), lensMat, false); lens.position.z = .038; c.add(lens);
    const seal = mesh(new THREE.TorusGeometry(R * .8, R * .09, 10, 36), resin); seal.position.z = .04; c.add(seal);       // cincin segel resin kasar
    for (let i = 0; i < 5; i++) { const lash = mesh(new THREE.TorusGeometry(R * .9, .0035, 6, 32), M.rope()); lash.position.z = -.028 + i * .009; c.add(lash); } // lashing senar leher cup
    for (let i = 0; i < 4; i++) { const a = -0.9 + i * .55, d = mesh(new THREE.SphereGeometry(.006 + (i % 2) * .003, 10, 8), dropMat, false);
      d.position.set(Math.sin(a) * R * .92, -Math.cos(a) * R * .95, .045); d.scale.y = 1.35; c.add(d); }                    // tetes air bibir bawah
    c.position.x = sg * .108; if (sg > 0) { const notch = mesh(G.rbox(.012, .01, .02, .003), woodDark); notch.position.set(.02, R * .98, .01); c.add(notch); }
    return c; };
  const cupL = cup(-1, .092), cupR = cup(1, .089); g.add(cupL, cupR);
  // jembatan: 2 lilit senar gelap sag tipis + benang merah 3 putaran sisi kiri
  for (const dy of [-.008, .008]) { const pts = [[-.03, dy, .01], [0, dy - .006, .016], [.03, dy, .01]];
    g.add(mesh(G.tube(pts, .0032, 6), M.matte('#2e2a26', .7))); }
  for (let i = 0; i < 3; i++) { const wrap = mesh(new THREE.TorusGeometry(.011, .0038, 6, 18), red);
    wrap.position.set(-.026 + i * .008, -.002, .013); wrap.rotation.y = Math.PI / 2.4; g.add(wrap); }
  // strap karet pipih melingkar ke belakang + simpul + ujung menjuntai kanan
  const strapPts = []; for (let i = 0; i <= 20; i++) { const a = i / 20 * Math.PI; strapPts.push([Math.cos(a) * .21, .01 + Math.sin(a) * .015, -.02 - Math.sin(a) * .24]); }
  const strap = mesh(G.tube(strapPts, .011, 8), rubber); strap.scale.y = .55; g.add(strap);
  const knot = mesh(new THREE.SphereGeometry(.017, 12, 10), rubber); knot.position.set(.215, .005, -.03); knot.scale.set(1.2, .8, .9); g.add(knot);
  for (const [dx, len] of [[0, .13], [.02, .1]]) g.add(mesh(G.tube([[.215 + dx, 0, -.03], [.23 + dx, -len * .55, -.015], [.225 + dx, -len, -.03]], .0075, 6), rubber));
  return { group: g, anchors: { grip: V(0, 0, .015), cupL: V(-.108, 0, .04), cupR: V(.108, 0, .04), strapEndR: V(.225, -.12, -.03) } };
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
    c.save(); c.translate(cx-40,205); c.rotate(-.35); c.beginPath(); c.moveTo(-38,0);
    c.quadraticCurveTo(-36,-24,0,-23); c.quadraticCurveTo(38,-22,38,1); c.quadraticCurveTo(36,17,9,15);
    c.quadraticCurveTo(0,4,-11,15); c.quadraticCurveTo(-35,17,-38,0); c.closePath();
    c.fillStyle='#6e4248'; c.fill(); c.lineWidth=3; c.strokeStyle='#c8d4d8'; c.stroke(); c.restore(); // limpa kacang di layar
    c.strokeStyle = 'rgba(159,216,200,.75)'; c.lineWidth = 3; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + 120, cy + 275); c.stroke(); // sweep line, tanpa teks
    c.fillStyle = 'rgba(200,220,230,.75)'; for (let i = 0; i < 6; i++) c.fillRect(w - 34, 60 + i * 52, 16, 3); });
  const scr = mesh(new THREE.PlaneGeometry(.38, .28), new THREE.MeshStandardMaterial({ map: screenTex, emissive: '#ffffff', emissiveMap: screenTex, emissiveIntensity: .0, roughness: .35 }), false);
  scr.position.set(-.02, .24, .068); g.add(scr);
  // bezel BINGKAI berlubang (4 batang), layar terlihat penuh recessed di belakangnya
  for (const [bw, bh, bx, by] of [[.44, .028, -.02, .24 + .155], [.44, .028, -.02, .24 - .155],
      [.028, .29, -.02 - .205, .24], [.028, .29, -.02 + .205, .24]])
    g.add(put(mesh(G.rbox(bw, bh, .018, .006), darkM), bx, by, .07));
  for (const [sx, sy] of [[-.185, .36], [.145, .36], [-.185, .09], [.145, .09]]) {          // sekrup bezel
    const screw = mesh(new THREE.CylinderGeometry(.008, .008, .006, 10), M.steel(.35), false);
    screw.rotation.x = Math.PI / 2; screw.position.set(sx, sy, .077); g.add(screw); }
  for (let i = 0; i < 4; i++) { const knob = mesh(new THREE.CylinderGeometry(.026, .028, .022, 18), darkM);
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
  const head = mesh(G.rbox(.09, .062, .036, .014), darkM); head.position.set(.132, 0, 0); g.add(head);
  const faceM = new THREE.MeshStandardMaterial({ color: '#8fd0dd', roughness: .25, emissive: '#3a7a8a', emissiveIntensity: .15 });
  const face = mesh(G.rbox(.014, .055, .032, .005), faceM, false); face.position.set(.182, 0, 0); g.add(face);
  const gel = mesh(new THREE.SphereGeometry(.032, 14, 10), new THREE.MeshPhysicalMaterial({ color: '#cfe8ee', roughness: .05, transparent: true, opacity: .75, envMapIntensity: 1.8 }), false);
  gel.position.set(.196, 0, 0); gel.scale.set(.45, 1, .8); g.add(gel);
  const gelRing = mesh(new THREE.TorusGeometry(.036, .010, 8, 20), gel.material, false);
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
  } else for (let i = 0; i < 4; i++) { const f = ikanJemur(ctx, ['#b8c4c2', '#9fb4ae', '#c8b490'][i % 3], false);
    f.scale.setScalar(r * 1.15); f.position.set((i % 2 - .5) * r * .8, r * 1.0, (Math.floor(i / 2) - .5) * r * .7);
    f.rotation.y = i * 1.1; g.add(f); }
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
  for (let i = 0; i < 7; i++) { const salt = mesh(new THREE.SphereGeometry(.008, 6, 5), M.matte('#f2eee2', .95), false);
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
export function chipRasio(ctx, label, angka, col, big) {
  const tex = canvasTex(640, 360, (c, w, h) => { c.clearRect(0, 0, w, h);
    c.beginPath(); c.roundRect(8, 8, w - 16, h - 16, 52); c.fillStyle = 'rgba(13,32,44,.94)'; c.fill();
    c.lineWidth = 4; c.strokeStyle = 'rgba(255,255,255,.35)'; c.stroke();
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '800 58px Montserrat, sans-serif'; c.fillText(label, w / 2, 80);
    const wid = big ? 225 : 150, cx = w / 2, cy = 190, s = wid / 144;
    c.save(); c.translate(cx, cy); c.rotate(-.35); c.scale(s, s);
    c.beginPath(); c.moveTo(-72, 0); c.quadraticCurveTo(-70, -52, 0, -50); c.quadraticCurveTo(74, -48, 72, 2);
    c.quadraticCurveTo(70, 34, 18, 30); c.quadraticCurveTo(0, 8, -22, 30); c.quadraticCurveTo(-68, 34, -72, 0);
    c.closePath(); c.fillStyle = col; c.fill(); c.lineWidth = 5 / s; c.strokeStyle = '#fff'; c.stroke(); c.restore();
    c.fillStyle = '#fff'; c.font = '800 88px Montserrat, sans-serif'; c.fillText(angka, w / 2, 332); });
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0 }));
  sp.scale.set(.54, .305, 1); sp.renderOrder = 30; return sp;
}
// chip O2 + bar tangki beat 15-16; bar digambar ulang via redraw(k)
export function chipO2(ctx) {
  const cv = document.createElement('canvas'); cv.width = 640; cv.height = 360;
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  let lastK = -1; const draw = k => { if (Math.abs(k - lastK) < .01) return; lastK = k; const c = cv.getContext('2d'); c.clearRect(0, 0, 640, 360);
    c.beginPath(); c.roundRect(8, 8, 624, 344, 52); c.fillStyle = 'rgba(13,32,44,.94)'; c.fill();
    c.lineWidth = 4; c.strokeStyle = 'rgba(255,255,255,.35)'; c.stroke();
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '800 96px Montserrat, sans-serif'; c.fillText('O', 292, 140);
    c.font = '800 58px Montserrat, sans-serif'; c.fillText('2', 362, 158);
    c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.roundRect(130, 196, 380, 64, 32); c.fill();
    if (k > .02) { c.fillStyle = '#e2543e'; c.beginPath(); c.roundRect(130, 196, 380 * Math.min(1, k), 64, 32); c.fill(); }
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3;
    for (const u of [.25, .5, .75]) { c.beginPath(); c.moveTo(130 + 380 * u, 196); c.lineTo(130 + 380 * u, 260); c.stroke(); }
    tex.needsUpdate = true; };
  draw(0);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0 }));
  sp.scale.set(.54, .305, 1); sp.renderOrder = 30; sp.userData.redraw = draw; return sp;
}
// garis pemimpin chip -> limpa
export function leaderLine(ctx) {
  const tubeM = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, 1, 8),
    new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0 }));
  tubeM.renderOrder = 29; tubeM.frustumCulled = false;
  const dot = new THREE.Mesh(new THREE.SphereGeometry(.028, 12, 9),
    new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0 }));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.034, .007, 6, 18),
    new THREE.MeshBasicMaterial({ color: '#24313a', transparent: true, opacity: 0 }));
  dot.renderOrder = ring.renderOrder = 29; ctx.scene.add(tubeM, dot, ring);
  const up = new THREE.Vector3(0, 1, 0);
  return { set(a, b, op) { const d = b.clone().sub(a), len = Math.max(.001, d.length());
      tubeM.position.copy(a).lerp(b, .5); tubeM.scale.set(1, len, 1);
      tubeM.quaternion.setFromUnitVectors(up, d.normalize());
      tubeM.material.opacity = op * .9; dot.material.opacity = ring.material.opacity = op;
      dot.position.copy(b); ring.position.copy(b);
      tubeM.visible = dot.visible = ring.visible = op > .01; } };
}
