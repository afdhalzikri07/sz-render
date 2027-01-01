// sets/perahu.js — DUNIA PERAHU rebuild Bajo (beat 1-2, 8, 17-19).
// Lepa hero 5,2 m bernama "LEPA", cadik sisi jauh (-Z lokal), mast+boom+
// layar tanja, dressing dek bernama lengkap, jeriken "AIR", jala bibiran,
// keranjang pagi/sore, lentera boom, ikan jemur, palka anyaman, bui karang,
// pancang foreground, perahu layar jauh, camar hinggap, cincin riak selam.
// Anchor dunia (0,2; 0; 1,9), yaw -0,38: haluan kanan-depan kamera,
// kampung G4 asli jadi background. Hero ON hanya beat perahu (film.js).
// deckPoint(local, t) = satu transform bob untuk aktor/prop dek/kontak.
import * as THREE from 'three';
import * as M from '../kit/mat.js';
import { canvasTex } from '../core/util.js';
import { kacamata, keranjang, peti, karung, ikanJemur, tombak } from '../props/bajo_props.js';
import { lantern } from '../props/hand_lantern.js';
const { G } = M, V = (x, y, z) => new THREE.Vector3(x, y, z);
const mesh = (g, m, cast = true) => { const o = new THREE.Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; return o; };
const put = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
const bx = (w, h, d, m, r = .012) => mesh(G.boxUV(G.rbox(w, h, d, r)), m);
const cyl = (r0, r1, h, m, seg = 10) => mesh(new THREE.CylinderGeometry(r0, r1, h, seg), m);
const tube = (pts, r, m) => mesh(G.tube(pts, r, 7), m);
export const BOAT_ANCHOR = [0.2, 0, 1.9], BOAT_YAW = -0.38;

export function buildPerahu(ctx, { sea } = {}) {
  const g = new THREE.Group(); g.name = 'lepa_hero';
  g.position.set(...BOAT_ANCHOR); g.rotation.y = BOAT_YAW;
  const named = [];
  const woodDark = M.timber('#5e4226', { tile: .8, worn: .35 }), woodMid = M.timber('#8a6a42', { tile: .8, worn: .4 }); // loop23 crowding kayu perahu lembut
  const bamboo = M.timber('#a8894e', { tile: .6, worn: .3 }), ropeM = M.rope(), ropeDark = M.matte('#4a3a28', .9);

  // ── LAMBUNG papan 5,2 m: haluan runcing naik, buritan lebih rendah ──
  const sheerAt = u => .40 + .34 * Math.pow(Math.max(0, u - .55) / .45, 2.2) + .16 * Math.pow(Math.max(0, .45 - u) / .45, 2);
  const beamAt = u => .425 * Math.pow(Math.sin(Math.PI * Math.min(.985, Math.max(.015, u))), .5) + .008;
  // tekstur lace busa (acting/air): alpha berlubang, bukan lingkaran/torus utuh
  const laceTex = canvasTex(256, 256, (c, w, h) => { c.clearRect(0, 0, w, h);
    let sd = 9182; const rnd = () => (sd = (sd * 1103515245 + 12345) % 2147483648) / 2147483648;
    for (let i = 0; i < 900; i++) { const a = rnd() * 6.283, r = Math.pow(rnd(), .55) * 118;
      const px = 128 + Math.cos(a) * r, py = 128 + Math.sin(a) * r * .92, rad = 2 + rnd() * 9 * (1 - r / 150);
      const gr = c.createRadialGradient(px, py, 0, px, py, rad);
      gr.addColorStop(0, `rgba(255,255,255,${.10 + rnd() * .30 * (1 - r / 140)})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = gr; c.beginPath(); c.arc(px, py, rad, 0, 7); c.fill(); }
    c.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 260; i++) { const a = rnd() * 6.283, r = Math.pow(rnd(), .7) * 112;
      c.beginPath(); c.arc(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, 1.5 + rnd() * 6, 0, 7); c.fill(); } });
  { const N = 20, pos = [], idx = [], uv = [];
    for (let i = 0; i <= N; i++) { const u = i / N, x = (u - .5) * 5.2, b = beamAt(u), sh = sheerAt(u), keel = -.21 * Math.pow(Math.sin(Math.PI * Math.min(.98, Math.max(.02, u))), .6);
      for (const [yy, zz] of [[sh, -b], [sh * .52, -b * 1.04], [.03, -b * .9], [keel, 0], [.03, b * .9], [sh * .52, b * 1.04], [sh, b]]) {
        pos.push(x, yy, zz); uv.push(x, yy); } }
    for (let i = 0; i < N; i++) for (let j = 0; j < 6; j++) { const a = i * 7 + j, b2 = a + 7; idx.push(a, b2, a + 1, b2, b2 + 1, a + 1); }
    const hg = new THREE.BufferGeometry();
    hg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    hg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); hg.setIndex(idx); hg.computeVertexNormals();
    const hullM = M.wood({ boards: 4, tile: 2.6, worn: .25, painted: .78, paintCol: '#3d7a72', seed: 23 }).clone(); // loop23 crowding lambung papan besar lembut
    hullM.side = THREE.DoubleSide;
    g.add(mesh(hg, hullM)); named.push('lambung lepa 5,2m papan cat hijau-biru aus');
    // garis lumut bawah garis air + stripe krem aus sisi kamera
    for (const [dy, col, r] of [[-.30, '#4a6a4a', .02], [-.13, '#e8dcc0', .014]]) {
      const pts = []; for (let i = 2; i <= 18; i++) { const u = i / 20; pts.push([(u - .5) * 5.2, sheerAt(u) + dy, beamAt(u) * 1.02]); }
      g.add(tube(pts, r, M.matte(col, .85))); }
    named.push('lumut garis air + stripe krem aus');
    // nama LEPA cat tangan putih di haluan sisi kamera + motif gelombang
    const nameTex = canvasTex(512, 160, (c, w, h) => { c.clearRect(0, 0, w, h);
      c.fillStyle = 'rgba(16,44,46,.88)'; c.beginPath(); c.roundRect(14, 16, w - 28, h - 32, 26); c.fill(); // loop23 papan nama gelap LEPA terbaca di lambung
      c.strokeStyle = 'rgba(232,220,192,.75)'; c.lineWidth = 5; c.stroke();
      c.font = '900 128px sans-serif'; c.textAlign = 'center';
      c.save(); c.translate(w / 2, 112); c.rotate(-.025);
      c.lineWidth = 16; c.strokeStyle = 'rgba(18,52,54,.92)'; c.lineJoin = 'round'; c.strokeText('LEPA', 0, 0);
      c.fillStyle = 'rgba(255,250,238,.98)'; c.fillText('LEPA', 0, 0); c.restore();
      c.strokeStyle = 'rgba(250,246,235,.85)'; c.lineWidth = 7; c.beginPath();
      for (let x = 70; x <= w - 70; x += 8) c.lineTo(x, 140 + Math.sin(x / 34) * 7); c.stroke();
      c.globalCompositeOperation = 'destination-out';
      let s = 77; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
      for (let i = 0; i < 90; i++) { c.beginPath(); c.arc(rnd() * w, rnd() * h, 1 + rnd() * 4, 0, 7); c.fill(); } });
    const name = mesh(new THREE.PlaneGeometry(.62, .19),
      new THREE.MeshStandardMaterial({ map: nameTex, transparent: true, roughness: .8, polygonOffset: true, polygonOffsetFactor: -2 }), false);
    put(name, -.24, .25, .475, -.06, .05, .02); name.scale.setScalar(1.0); name.name = 'lepaName'; g.add(name); named.push('nama LEPA cat tangan haluan'); // loop40iter5 LEPA geser kanan fragmen t48/49 frame0 utuh, g.add eksplisit bukan tertelan komentar g.add(name); // loop12 LEPA utuh Kal17 lepas badan ayah // loop10 LEPA utuh di atas keranjang frame0/Kal17 named.push('nama LEPA cat tangan haluan'); // loop7: dulu g.add tertelan komentar // loop54 LEPA naik lepas caption fragmen
  }
  // bibiran kayu aus mengikuti sheer + 6 pasak + lilitan rotan sisi kamera
  for (const sg of [-1, 1]) { const pts = [];
    for (let i = 0; i <= 16; i++) { const u = i / 16; pts.push([(u - .5) * 5.2, sheerAt(u) + .015, sg * beamAt(u)]); }
    g.add(tube(pts, .03, woodDark)); }
  named.push('bibiran kayu aus');
  for (let i = 0; i < 6; i++) { const x = -2.05 + i * .82, u = x / 5.2 + .5;
    const peg = cyl(.022, .026, .17, woodDark); put(peg, x, sheerAt(u) + .05, beamAt(u) - .01, .18, 0, (i % 2 ? .1 : -.08)); g.add(peg);
    const wrap = mesh(new THREE.TorusGeometry(.032, .009, 6, 14), ropeM);
    put(wrap, x, sheerAt(u) + .015, beamAt(u) - .01, Math.PI / 2 + .18); g.add(wrap); }
  named.push('pasak bibiran x6 + lilitan rotan');
  // dek plank 9 + bangku ayah/anak
  for (let i = 0; i < 9; i++) { const z = -.30 + i * .075;
    g.add(put(bx(4.35 - Math.abs(i - 4) * .16, .035, .068, i % 2 ? woodMid : M.timber('#9a7a52', { tile: .9, worn: .4, seed: i + 3 })), -.05, .105, z)); }
  named.push('dek plank 9');
  for (const sx of [-.15, .55]) { g.add(put(bx(.36, .055, .64, woodDark), sx, .395, 0));
    for (const dz of [-.24, .24]) g.add(put(bx(.30, .28, .05, woodMid), sx, .24, dz)); }
  named.push('bangku ayah + bangku anak');

  // ── CADIK sisi jauh: 2 aka + pelampung bambu 3,6m 7 ruas + lashing silang ──
  for (const ax of [-1.4, 1.5]) {
    g.add(tube([[ax, .48, -.28], [ax, .42, -1.0], [ax, .30, -1.78]], .036, bamboo));
    for (const [lx, ly, lz] of [[ax, .47, -.34], [ax, .30, -1.72]])
      for (const s of [-1, 1]) g.add(tube([[lx - .09, ly + .05, lz - .05], [lx + .09, ly - .05, lz + .05]], .011, ropeM)),
        g.add(tube([[lx + .09, ly + .05, lz - .05], [lx - .09, ly - .05, lz + .05]], .011, ropeM)); }
  { const float = mesh(G.lathe([[.001, -1.8], [.055, -1.45], [.082, -.6], [.082, .6], [.055, 1.45], [.001, 1.8]], 16), bamboo);
    float.rotation.z = Math.PI / 2; float.position.set(.05, .02, -1.75); g.add(float);
    for (let i = 0; i < 3; i++) { const ring = mesh(new THREE.TorusGeometry(.084, .008, 6, 16), M.timber('#7d6234', { tile: .3 })); // loop24 lashing cadik jarang
      ring.rotation.y = Math.PI / 2; ring.position.set(-1.5 + i * .5, .02, -1.75); g.add(ring); } }
  named.push('cadik pelampung bambu 3,6m 7 ruas', 'aka x2 + lashing rotan silang');
  // loop17 cadik sisi kamera: aka diagonal + pelampung bambu beruas + lashing +
  // tali jala gantung + gabus, mengisi bawah frame Kal17 sebagai dunia terbaca
  // (bukan slab jala/template). Aka di x -1.55/+1.65 lepas garis aksi tengah.
  const cadikNear = new THREE.Group(); cadikNear.name = 'cadik_sisi_kamera'; g.add(cadikNear);
  for (const ax of [-1.55, 1.65]) {
    cadikNear.add(tube([[ax, .50, .30], [ax, .40, 1.05], [ax, .26, 1.78]], .042, bamboo));
    for (const [lx, ly, lz] of [[ax, .49, .36], [ax, .27, 1.70]])
      for (const s of [-1, 1]) cadikNear.add(tube([[lx - .10, ly + .06, lz - .05], [lx + .10, ly - .06, lz + .05]], .013, ropeM)),
        cadikNear.add(tube([[lx + .10, ly + .06, lz - .05], [lx - .10, ly - .06, lz + .05]], .013, ropeM)); }
  { const floatN = mesh(G.lathe([[.001, -2.05], [.06, -1.65], [.095, -.7], [.095, .7], [.06, 1.65], [.001, 2.05]], 16), bamboo);
    floatN.rotation.z = Math.PI / 2; floatN.position.set(.05, .03, 1.82); cadikNear.add(floatN);
    for (let i = 0; i < 3; i++) { const ring = mesh(new THREE.TorusGeometry(.097, .010, 6, 16), M.timber('#7d6234', { tile: .3 })); // loop24 lashing cadik dekat jarang
      ring.rotation.y = Math.PI / 2; ring.position.set(-1.75 + i * .5, .03, 1.82); cadikNear.add(ring); }
    // tali dari aka ke pelampung + gabus miring di tali (benda, bukan bidang)
    cadikNear.add(tube([[-1.55, .30, 1.55], [-.7, .10, 1.86], [.2, .16, 1.78], [1.1, .09, 1.88], [1.65, .28, 1.58]], .016, ropeM));
    for (let i = 0; i < 3; i++) { const ck = mesh(new THREE.SphereGeometry(.058, 11, 8), // loop24 gabus besar jarang
        M.matte(i % 2 ? '#c86a4a' : '#e0d2ae', .85));
      ck.scale.set(1.55, .58, .8); ck.rotation.z = (i % 3 - 1) * .28;
      ck.position.set(-1.25 + i * .52, .10 + (i % 2) * .05, 1.86 + (i % 2) * .07); cadikNear.add(ck); }
    // dayung sandar aka kanan + keranjang kecil di pelampung kiri
    cadikNear.add(tube([[1.95, .62, .55], [1.78, .30, 1.35], [1.72, .08, 1.95]], .026, woodMid));
    const blade = bx(.16, .42, .03, woodMid); put(blade, 1.70, .02, 2.02, .5, 0, .12); cadikNear.add(blade); }
  // loop17 pancang foreground + tali sag + gabus + ikan jemur: dunia terbaca
  // mengisi bawah frame Kal17 (bukan slab), tiang di tepi lepas garis aksi
  for (const px of [-2.38, 2.28]) { // loop23 pancang sisi keluar exclusion tepi frame
    const post = cyl(.045, .055, 1.30, bamboo, 10); put(post, px, .34, 2.20, .06, 0, px < 0 ? .05 : -.04); cadikNear.add(post); // loop18 pancang rendah tepi, lepas wajah
    for (let i = 0; i < 3; i++) { const ring = mesh(new THREE.TorusGeometry(.052, .009, 6, 14), M.timber('#7d6234', { tile: .3 }));
      put(ring, px, .10 + i * .34, 2.20, Math.PI / 2); cadikNear.add(ring); } // loop18
    const cap = mesh(new THREE.SphereGeometry(.06, 10, 8), woodDark); put(cap, px, 1.02, 2.20); cadikNear.add(cap); } // loop18
  cadikNear.add(tube([[-2.38, .96, 2.20], [-.8, .50, 2.30], [-.1, .42, 2.34], [.6, .52, 2.30], [2.28, .96, 2.20]], .010, ropeM)); // loop23 tali sag ikut pancang keluar tepi
  cadikNear.add(tube([[-2.38, .58, 2.24], [-.7, .26, 2.38], [.1, .20, 2.42], [.8, .28, 2.38], [2.28, .58, 2.24]], .008, ropeM)); // loop23 tali bawah ikut pancang
  for (let i = 0; i < 3; i++) { const ck = mesh(new THREE.SphereGeometry(.045, 11, 8), // loop24 gabus pancang besar jarang
      M.matte(i % 2 ? '#c86a4a' : '#e0d2ae', .85));
    ck.scale.set(1.55, .58, .8); ck.rotation.z = (i % 3 - 1) * .3;
    ck.position.set(-1.15 + i * .36, .42 - Math.sin(i / 6 * Math.PI) * .08, 2.32); ck.scale.multiplyScalar(.55); cadikNear.add(ck); } // loop19 gabus kecil di tali, bukan oval
  for (const [fx, fy] of [[-1.35, .38], [1.45, .42]]) { // loop18 ikan jemur tepi rendah, bukan oval tengah
    const ik = mesh(new THREE.SphereGeometry(.06, 12, 9), M.matte('#c8a878', .8));
    ik.scale.set(.45, 1.5, .22); ik.rotation.z = .12; ik.position.set(fx, fy, 2.34); cadikNear.add(ik);
    cadikNear.add(tube([[fx, fy + .10, 2.34], [fx, fy + .22, 2.32]], .006, ropeM)); }
  cadikNear.position.set(0, .05, .28);
  named.push('cadik sisi kamera aka+pelampung beruas+lashing+tali+gabus+dayung+pancang foreground');

  // ── MAST + BOOM + LAYAR TANJA (tergulung pagi, setengah buka sore) ──
  const mastTop = V(-.92, 2.72, -.05);
  { const mast = cyl(.026, .038, 2.62, bamboo, 12); put(mast, -.95, 1.43, -.05, 0, 0, .022); g.add(mast);
    for (let i = 0; i < 5; i++) { const node = mesh(new THREE.TorusGeometry(.037 - i * .002, .007, 6, 14), M.timber('#7d6234', { tile: .3 }));
      put(node, -.95 + i * .012, .55 + i * .52, -.05, Math.PI / 2); g.add(node); }
    g.add(tube([[-.95, 2.46, -.05], [-1.7, 2.02, -.03], [-2.45, 1.64, -.02]], .027, bamboo)); }
  named.push('mast bambu 5 node', 'boom miring buritan');
  const sailTex = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#d8c8a4'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? 'rgba(160,84,58,.34)' : 'rgba(84,118,112,.28)'; c.fillRect(0, i * h / 6, w, h / 12); }
    c.strokeStyle = 'rgba(90,70,40,.5)'; for (let i = 0; i <= 6; i++) { c.beginPath(); c.moveTo(0, i * h / 6); c.lineTo(w, i * h / 6); c.stroke(); } }, { repeat: true });
  const sailM = new THREE.MeshStandardMaterial({ map: sailTex, roughness: .92, side: THREE.DoubleSide });
  const sailRolled = mesh(new THREE.CapsuleGeometry(.085, 1.42, 4, 10), sailM);
  put(sailRolled, -1.72, 1.94, -.03, 0, 0, Math.PI / 2 - .505); g.add(sailRolled);
  const sailOpen = new THREE.Group(); sailOpen.position.set(-.95, 2.46, -.05); g.add(sailOpen);
  { const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, -1.5, -.82, .03, -1.32, -1.52, .06, -.18, -.95, .02], 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 1, 1, .6, .9, 0, .1, .2], 2));
    geo.setIndex([0, 1, 2, 0, 2, 3]); geo.computeVertexNormals();
    sailOpen.add(mesh(geo, sailM)); }
  named.push('layar tanja tergulung/setengah buka');
  // tali-temali sag (tidak memotong wajah: mast->haluan tinggi, mast->buritan)
  g.add(tube([[mastTop.x, mastTop.y, mastTop.z], [.7, 1.85, .02], [2.52, .72, .02 ]], .005, ropeDark));
  g.add(tube([[mastTop.x, mastTop.y, mastTop.z], [-1.9, 1.95, -.1], [-2.55, .58, -.02 ]], .005, ropeDark));
  g.add(tube([[-2.45, 1.64, -.02], [-2.62, 1.05, .05], [-2.55, .58, .08 ]], .005, ropeDark));
  named.push('tali-temali mast-haluan-buritan sag');
  // tali jangkar haluan -> air + 3 simpul kain merah
  g.add(tube([[2.45, .64, .10], [2.78, .34, .48], [2.95, .02, .82], [3.02, -.3, .98]], .013, ropeM));
  for (const [kx, ky, kz] of [[2.60, .50, .28], [2.82, .24, .60], [2.93, .06, .80]]) {
    const knot = mesh(new THREE.ConeGeometry(.035, .11, 8), M.matte('#b03a2a', .85));
    put(knot, kx, ky, kz, .6, 0, -.7); g.add(knot); }
  named.push('tali jangkar + 3 simpul kain merah');

  // ── PALKA anyaman pandan tengah (tertutup pagi, terbuka sore) ──
  const weaveTex = canvasTex(256, 256, (c, w, h) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      c.fillStyle = (x + y) % 2 ? '#c2a06c' : '#d6ba84'; c.fillRect(x * 16, y * 16, 16, 16);
      c.fillStyle = 'rgba(120,88,44,.35)'; if ((x + y) % 2) c.fillRect(x * 16, y * 16 + 12, 16, 3); else c.fillRect(x * 16 + 12, y * 16, 3, 16); }
    c.strokeStyle = 'rgba(96,68,34,.28)'; for (let i = 0; i <= 16; i++) { c.beginPath(); c.moveTo(i * 16, 0); c.lineTo(i * 16, h); c.stroke(); } }, { repeat: true });
  weaveTex.repeat.set(2.2, 2.2); // loop23 crowding anyaman perahu skala besar
  const weaveM = new THREE.MeshStandardMaterial({ map: weaveTex, roughness: .92, side: THREE.DoubleSide });
  g.add(put(bx(.78, .16, .62, M.matte('#241a12', .95)), -.58, .10, -.02));                    // rongga gelap
  for (const [fx, fz, fw, fd] of [[-.58, .30, .82, .05], [-.58, -.34, .82, .05], [-.99, -.02, .05, .66], [-.17, -.02, .05, .66]])
    g.add(put(bx(fw, .07, fd, woodDark), fx, .19, fz));
  const hatchLid = new THREE.Group(); hatchLid.position.set(-.58, .225, -.325); g.add(hatchLid);
  hatchLid.add(put(bx(.68, .035, .54, weaveM), 0, 0, .29));
  hatchLid.add(put(bx(.68, .045, .05, woodMid), 0, .01, .55));
  for (let i = 0; i < 5; i++) hatchLid.add(put(bx(.66, .02, .035, bamboo), 0, .028, .08 + i * .11)); // bilah bambu penekan anyaman
  for (const dx of [-.30, .30]) hatchLid.add(put(bx(.04, .02, .52, woodDark), dx, .028, .29));
  hatchLid.add(tube([[-.12, .04, .52], [0, .12, .58], [.12, .04, .52]], .012, ropeM)); // pegangan tali palka
  named.push('palka anyaman pandan');

  // ── JERIKEN AIR biru pudar tutup merah ──
  { const jer = new THREE.Group(); jer.position.set(-1.08, .12, .16); jer.rotation.y = .85; jer.scale.setScalar(.78); g.add(jer); // jeriken mundur+menyamping, AIR tidak menang
    jer.add(put(bx(.34, .44, .20, M.paint('#5a84a8', { rough: .55, worn: undefined }), .035), 0, .22, 0));
    jer.add(tube([[-.11, .44, 0], [-.11, .53, 0], [.11, .53, 0], [.11, .44, 0]], .018, M.paint('#4a7498', { rough: .55 })));
    const cap = cyl(.045, .05, .06, M.matte('#b03a2a', .6), 14); put(cap, .12, .47, .04); jer.add(cap);
    const labTex = canvasTex(256, 160, (c, w, h) => { c.clearRect(0, 0, w, h);
      c.font = '900 84px sans-serif'; c.textAlign = 'center'; c.lineWidth = 10; c.strokeStyle = 'rgba(16,44,66,.55)'; c.lineJoin = 'round';
      c.strokeText('AIR', w / 2, 108); c.fillStyle = 'rgba(255,250,238,.62)'; c.fillText('AIR', w / 2, 108);
      c.globalCompositeOperation = 'destination-out'; let s = 31;
      const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
      for (let i = 0; i < 55; i++) { c.beginPath(); c.arc(rnd() * w, rnd() * h, 1 + rnd() * 3.5, 0, 7); c.fill(); } });
    const lab = mesh(new THREE.PlaneGeometry(.26, .16),
      new THREE.MeshStandardMaterial({ map: labTex, transparent: true, roughness: .7, polygonOffset: true, polygonOffsetFactor: -2 }), false);
    put(lab, 0, .24, .103); jer.add(lab); }
  named.push('jeriken biru AIR tutup merah');

  // ── JALA terlipat bibiran dekat: 12 pemberat timah, 5 pelampung gabus ──
  const netGroup = new THREE.Group(); netGroup.position.set(1.45, .50, .33); g.add(netGroup);
  { const netTex = canvasTex(256, 256, (c, w, h) => { c.clearRect(0, 0, w, h);
      c.strokeStyle = 'rgba(60,70,62,.95)'; c.lineWidth = 3;
      for (let i = -8; i < 16; i++) { c.beginPath(); c.moveTo(i * 32, 0); c.lineTo(i * 32 + h, h); c.stroke();
        c.beginPath(); c.moveTo(i * 32, 0); c.lineTo(i * 32 - h, h); c.stroke(); } }, { repeat: true });
    netTex.repeat.set(1.7, 1.25); // loop23 crowding jala perahu skala besar
    const netM = new THREE.MeshStandardMaterial({ map: netTex, transparent: true, alphaTest: .25, side: THREE.DoubleSide, roughness: .9 });
    const drape = mesh(new THREE.PlaneGeometry(.95, .62, 12, 6), netM);
    const dp = drape.geometry.attributes.position;
    for (let i = 0; i < dp.count; i++) { const x = dp.getX(i), y = dp.getY(i);
      dp.setZ(i, Math.sin(x * 7) * .035 + Math.max(0, .18 - Math.abs(y)) * .55); }
    drape.geometry.computeVertexNormals();
    put(drape, 0, -.16, .06, .22, .12); netGroup.add(drape);
    const fold = mesh(new THREE.TorusGeometry(.20, .075, 8, 20), netM); put(fold, -.18, .03, -.02, Math.PI / 2.3); netGroup.add(fold);
    for (let i = 0; i < 5; i++) { const wgt = mesh(new THREE.SphereGeometry(.034, 8, 6), M.iron(.45)); // loop24 pemberat jala besar jarang
      wgt.scale.y = 1.5; put(wgt, -.44 + i * .08, -.50 - Math.sin(i * 1.3) * .03, .13); netGroup.add(wgt); }
    for (let i = 0; i < 3; i++) { const cork = mesh(new THREE.CapsuleGeometry(.042, .09, 3, 8), M.matte('#c97a4a', .8)); // loop24 gabus jala besar jarang
      put(cork, -.40 + i * .20, .10, .02, 0, 0, Math.PI / 2 + (i % 2 ? .25 : -.2)); netGroup.add(cork); }
    netGroup.add(tube([[.42, -.30, .10], [.52, -.62, .22], [.48, -.95, .30]], .012, netM)); } // ujung menjuntai ke air
  named.push('jala bibiran 12 pemberat timah 5 pelampung gabus');

  // ── KERANJANG foreground: pagi 1 ikan kecil / sore penuh pengisi ──
  const basketPagi = keranjang(ctx, .30, 'pagi'); put(basketPagi, .34, .13, .40, 0, .5); g.add(basketPagi); // loop10 keranjang bebas huruf A
  const basketSore = keranjang(ctx, .30, 'sore'); put(basketSore, .34, .13, .40, 0, .5); basketSore.visible = false; g.add(basketSore);
  named.push('keranjang anyaman dek foreground');

  // ── LENTERA minyak tergantung boom + cahaya hangat sore ──
  g.add(tube([[-1.42, 2.14, .02], [-1.40, 2.02, .16], [-1.38, 1.94, .26]], .007, ropeDark));
  const lentera = lantern(ctx, { parent: g, halo: .75 });
  const lenteraLight = new THREE.PointLight(0xffb45e, 0, 4.2, 2); lenteraLight.position.set(-1.38, 1.72, .30); g.add(lenteraLight);
  named.push('lentera minyak boom');

  // ── IKAN JEMUR 4 pagi -> 2 sore di tali mast-haluan ──
  const jemur = [];
  g.add(tube([[-.95, 2.08, -.30], [.6, 1.62, -.28], [2.25, .84, -.18]], .006, ropeDark));
  for (let i = 0; i < 4; i++) { const u = .16 + i * .24;
    const x = -.95 + u * 3.2, y = 2.08 - u * 1.24 - Math.sin(u * Math.PI) * .10, z = -.30 + u * .12;
    const hang = new THREE.Group(); hang.position.set(x, y, z); g.add(hang);
    hang.add(tube([[0, 0, 0], [0, -.09, 0]], .004, ropeM));
    const f = ikanJemur(ctx, ['#c8b490', '#b8a888', '#d0b898', '#bcae94'][i], false);
    f.scale.setScalar(.50); f.rotation.z = Math.PI / 2.15; f.position.y = -.20; hang.add(f);
    jemur.push({ hang, ph: i * 1.7 }); }
  named.push('ikan jemur 4->2 tali mast');

  // ── PASAK MAST + kacamata cadangan (tanpa benang merah: hero satu-satunya) ──
  { const peg = cyl(.018, .022, .30, woodDark); put(peg, -.95, 1.58, .02, Math.PI / 2.4); g.add(peg);
    const coilSpare = mesh(new THREE.TorusGeometry(.11, .035, 8, 20), ropeM || M.rope());
    put(coilSpare, -.95, 1.50, .13, Math.PI / 2.3, .15, .1); g.add(coilSpare); }
  named.push('pasak mast + gulungan tali (tanpa kacamata cadangan)');
  // tombak bersandar mast, mata + karet terbaca
  const spear = tombak(ctx); put(spear.group, -1.24, .98, -.20, -.10, .2, .40); g.add(spear.group);
  named.push('tombak beruas bersandar mast');
  // ember seng + gayung batok
  { const ember = new THREE.Group(); ember.position.set(-1.30, .12, .30); g.add(ember);
    const body = mesh(G.lathe([[.13, 0], [.16, .03], [.185, .30], [.19, .34]], 20), M.steel(.42)); ember.add(body);
    const rim = mesh(new THREE.TorusGeometry(.19, .012, 6, 24), M.steel(.35)); put(rim, 0, .34, 0, Math.PI / 2); ember.add(rim);
    const water = mesh(new THREE.CircleGeometry(.175, 20),
      new THREE.MeshPhysicalMaterial({ color: '#2a6a7a', roughness: .08, envMapIntensity: 1.6 }), false);
    put(water, 0, .30, 0, -Math.PI / 2); ember.add(water);
    ember.add(tube([[-.19, .33, 0], [0, .52, .04], [.19, .33, 0]], .008, M.iron(.5)));
    const gayung = mesh(new THREE.SphereGeometry(.085, 16, 10, 0, Math.PI * 2, Math.PI * .45, Math.PI * .55), M.timber('#6e4a2c', { tile: .2 }));
    gayung.material = gayung.material.clone(); gayung.material.side = THREE.DoubleSide;
    put(gayung, .24, .06, .10, .4, 0, .8); ember.add(gayung);
    ember.add(tube([[.24, .10, .10], [.36, .22, .14]], .011, woodMid)); }
  named.push('ember seng + gayung batok');
  // peti kayu + pisau + batu asah
  { const crate = peti(ctx, .42); put(crate, -1.52, .12, -.26, 0, .3); g.add(crate);
    const knife = new THREE.Group(); knife.position.set(-1.50, .47, -.24); knife.rotation.y = .7; g.add(knife);
    const blade = mesh(G.rbox(.20, .008, .038, .004), M.steel(.25)); blade.position.x = .12; knife.add(blade);
    const handle = mesh(G.rbox(.11, .026, .032, .01), woodDark); handle.position.x = -.04; knife.add(handle);
    g.add(put(bx(.17, .035, .07, M.matte('#8a8d90', .95)), -1.38, .465, -.38, 0, -.4)); }
  named.push('peti kayu + pisau + batu asah');
  // gulungan tali pasak haluan
  for (let i = 0; i < 3; i++) { const coil = mesh(new THREE.TorusGeometry(.15 - i * .018, .032, 8, 22), ropeM);
    put(coil, 2.02, .16 + i * .055, .04, Math.PI / 2); g.add(coil); }
  named.push('gulungan tali haluan');
  // dayung cadangan sisi jauh + dayung kemudi buritan
  { const paddle = (x, y, z, rz, rx) => { const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.set(rx, 0, rz); g.add(p);
      p.add(cyl(.018, .021, 1.35, woodMid, 9));
      const blade = bx(.15, .58, .024, woodMid, .05); blade.position.y = -.92; p.add(blade); return p; };
    paddle(.95, .34, -.36, Math.PI / 2.12, .12);
    paddle(-2.48, .52, .18, .85, -.35); }
  named.push('dayung cadangan + dayung kemudi');
  // tikar pandan tergulung + karung beras kecil + botol minyak kelapa
  { const tikar = mesh(new THREE.CylinderGeometry(.085, .085, .78, 14), weaveM);
    put(tikar, -2.20, .21, .20, 0, .35, Math.PI / 2); g.add(tikar);
    for (const dx of [-.22, .22]) { const strap = mesh(new THREE.TorusGeometry(.088, .01, 6, 16), ropeDark);
      put(strap, -2.20 + dx * Math.cos(.35), .21, .20 - dx * Math.sin(.35), 0, .35 + Math.PI / 2); g.add(strap); }
    const sack = karung(ctx, '#c2ac84'); sack.scale.setScalar(.68); put(sack, -2.08, .12, -.24, 0, .8); g.add(sack);
    const bottle = mesh(G.lathe([[.001, 0], [.05, .01], [.058, .12], [.03, .20], [.018, .26], [.022, .29]], 16),
      new THREE.MeshPhysicalMaterial({ color: '#7a9a5a', roughness: .12, transparent: true, opacity: .72, envMapIntensity: 1.6 }));
    put(bottle, -1.12, .12, -.32); g.add(bottle);
    g.add(put(cyl(.016, .019, .035, M.timber('#c9a86a', { tile: .1 }), 10), -1.12, .425, -.32)); }
  named.push('tikar pandan tergulung', 'karung beras kecil', 'botol kaca minyak kelapa');

  // ── BUI KARANG x3 + PANCANG FOREGROUND + CAMAR HINGGAP ──
  const buoys = [];
  const makeBuoy = (x, z, s, flag) => { const b = new THREE.Group(); b.position.set(x, 0, z); b.scale.setScalar(s); g.add(b);
    const float = mesh(G.lathe([[.001, -.12], [.16, -.05], [.20, .10], [.13, .24], [.001, .30]], 14), M.paint('#c96a4a', { rough: .6 }));
    b.add(float);
    b.add(put(cyl(.022, .03, .95, bamboo, 8), 0, .62, 0));
    if (flag) { const fl = mesh(new THREE.PlaneGeometry(.34, .20), M.matte('#e8dcc0', .9));
      fl.material = fl.material.clone(); fl.material.side = THREE.DoubleSide; put(fl, .18, .98, 0); b.add(fl); }
    buoys.push({ b, x, z, ph: x * 1.3 + z }); return b; };
  makeBuoy(3.6, -2.9, 1, true); makeBuoy(-4.1, -2.4, .9, true); makeBuoy(5.6, -5.2, 1.15, false);
  named.push('bui karang x3 berbendera');
  const fgPost = new THREE.Group(); fgPost.position.set(2.85, 0, .55); fgPost.rotation.z = -.07; g.add(fgPost); // loop11 pancang+camar sisi haluan: dulu dunia (2.08,5.40) persis kamera Kal2 = slab+arc
  fgPost.add(put(cyl(.055, .07, 1.9, woodDark, 10), 0, .55, 0));
  for (let i = 0; i < 3; i++) { const wrap = mesh(new THREE.TorusGeometry(.068, .013, 6, 14), ropeM);
    put(wrap, 0, 1.18 + i * .09, 0, Math.PI / 2); fgPost.add(wrap); }
  fgPost.add(tube([[0, 1.30, 0], [-.7, .75, -.5], [-1.5, .18, -.9]], .014, ropeM));
  const fgPost2 = new THREE.Group(); fgPost2.position.set(-2.35, 0, 2.15); fgPost2.rotation.z = .09; g.add(fgPost2);
  fgPost2.add(put(cyl(.05, .065, 1.7, woodMid, 10), 0, .45, 0));
  named.push('pancang foreground x2 + tali tambat');
  const perched = new THREE.Group(); perched.position.set(0, 1.52, 0); perched.scale.setScalar(.50); fgPost.add(perched); // loop11 camar kecil tepi frame
  { const white = M.matte('#f3f2ec', .85), grey = M.matte('#aab3bb', .85);
    const body = mesh(new THREE.SphereGeometry(.105, 14, 10), white); body.scale.set(1.9, .95, .95); perched.add(body);
    const wing = mesh(new THREE.SphereGeometry(.09, 12, 8), grey); wing.scale.set(1.8, .5, .9); wing.position.set(-.03, .045, 0); perched.add(wing);
    const head = mesh(new THREE.SphereGeometry(.062, 12, 10), white); head.position.set(.20, .085, 0); perched.add(head);
    const beak = mesh(new THREE.ConeGeometry(.018, .11, 8), M.matte('#e0a02a', .6));
    put(beak, .30, .075, 0, 0, 0, -Math.PI / 2); perched.add(beak);
    const tailF = bx(.20, .025, .09, grey, .01); put(tailF, -.24, .01, 0, 0, 0, .16); perched.add(tailF);
    for (const dz of [-.035, .035]) perched.add(put(cyl(.006, .006, .13, M.matte('#c97a4a', .7), 6), .02, -.13, dz)); }
  named.push('camar hinggap pancang');

  // ── PERAHU LAYAR JAUH satu siluet + cincin riak/ikan permukaan + busa ──
  const farSail = new THREE.Group(); farSail.position.set(13, 0, -19); g.add(farSail);
  { const hull = bx(2.6, .34, .5, M.matte('#4a5a66', .9), .08); hull.position.y = .18; farSail.add(hull);
    farSail.add(put(cyl(.03, .04, 2.9, woodDark, 8), -.2, 1.7, 0));
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute([-.2, 3.05, 0, -.2, .45, 0, 1.35, .5, 0], 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0], 2)); geo.setIndex([0, 1, 2]); geo.computeVertexNormals();
    farSail.add(mesh(geo, sailM)); }
  named.push('perahu layar jauh siluet');
  const ringM = new THREE.MeshBasicMaterial({ map: laceTex, color: '#eaf6f2', transparent: true, opacity: .5, depthWrite: false });
  const rings = [];
  const makeRing = (x, z, base, ph, dive) => { const r = mesh(new THREE.PlaneGeometry(base * 2.4, base * 2.4), ringM.clone(), false);
    r.rotation.set(-Math.PI / 2, 0, ph * 6); r.position.set(x, .035, z); r.renderOrder = 3; g.add(r);
    rings.push({ r, base, ph, dive: !!dive }); return r; };
  makeRing(.05, 1.18, .30, 0, true); makeRing(.05, 1.18, .30, .5, true); makeRing(2.95, .85, .22, .25, false);
  for (const [x, z, ph] of [[-1.9, 1.55, .1], [2.2, 1.7, .55], [-3.1, -1.2, .8], [3.9, -.6, .35]]) {
    makeRing(x, z, .20, ph, false);
    const sf = ikanJemur(ctx, '#7a9aa8', false); sf.scale.set(.55, .3, .55);
    put(sf, x, .015, z, 0, ph * 6); g.add(sf); }
  named.push('cincin riak titik selam + ikan permukaan');
  const bubbles = [];
  for (let i = 0; i < 10; i++) { const b = mesh(new THREE.SphereGeometry(.016 + (i % 3) * .007, 8, 6),
      new THREE.MeshPhysicalMaterial({ color: '#dff2f2', roughness: .05, transparent: true, opacity: .75, envMapIntensity: 1.8 }), false);
    b.position.set(.05, 0, 1.18); g.add(b); bubbles.push({ b, ph: i / 10, dx: Math.sin(i * 2.4) * .14, dz: Math.cos(i * 1.9) * .12 }); }
  const foamM = new THREE.MeshBasicMaterial({ map: laceTex, color: '#f4faf6', transparent: true, opacity: .5, depthWrite: false });
  const foams = [];
  for (let i = 0; i < 9; i++) { const x = -2.2 + i * .55, u = x / 5.2 + .5;
    const f = mesh(new THREE.PlaneGeometry(.55, .34), foamM.clone(), false);
    f.rotation.set(-Math.PI / 2, 0, i * 1.3); f.position.set(x, .022, beamAt(u) + .13); f.renderOrder = 2; g.add(f);
    foams.push({ f, ph: i * .9 }); }
  for (let i = 0; i < 5; i++) { const f = mesh(new THREE.CircleGeometry(.15, 16), foamM.clone(), false);
    f.rotation.x = -Math.PI / 2; f.scale.set(1.8, .5, 1); f.position.set(-1.5 + i * .78, .022, -1.75); f.renderOrder = 2; g.add(f);
    foams.push({ f, ph: 2 + i * 1.1 }); }
  named.push('busa lambung + cadik');
  const shadowBlob = mesh(new THREE.CircleGeometry(1, 28),
    new THREE.MeshBasicMaterial({ color: '#0d3038', transparent: true, opacity: .20, depthWrite: false }), false);
  shadowBlob.rotation.x = -Math.PI / 2; shadowBlob.scale.set(2.4, .62, 1); shadowBlob.position.set(0, .014, -.35);
  shadowBlob.renderOrder = 1; g.add(shadowBlob);

  // ── AIR FOREGROUND PADAT (G2): busa/refleksi/ikan/bui/karang/jala bawah frame ──
  // Subgroup counter-bob: air tidak ikut roll perahu. Lokal z 1,1-3,4 = strip
  // bawah frame kamera perahu; tall object hanya di sisi, band caption bersih.
  const fgAir = new THREE.Group(); g.add(fgAir);
  const crests = [], streakMats = [], corks = [], fgMats = [], splash = new THREE.Group();
  { let sd = 4211; const rnd = () => (sd = (sd * 1103515245 + 12345) % 2147483648) / 2147483648;
    const crestM = new THREE.MeshBasicMaterial({ map: laceTex, color: '#eefaf4', transparent: true, opacity: .72, depthWrite: false }); // loop20 busa bawah frame0 terbaca
    const crestM2 = new THREE.MeshBasicMaterial({ map: laceTex, color: '#cfe8de', transparent: true, opacity: .42, depthWrite: false });
    fgMats.push({ m: crestM, o: .55, pagi: [.93, .98, .96], sore: [1, .95, .85] }, { m: crestM2, o: .42, pagi: [.81, .91, .87], sore: [.95, .88, .72] });
    for (let row = 0; row < 7; row++) { const z = 1.15 + row * .42, n = 7 + row;
      for (let i = 0; i < n; i++) { const x = -2.9 + (i + rnd() * .8) * (5.8 / n), r = .16 + rnd() * .30 + row * .035;
        const arc = mesh(new THREE.PlaneGeometry(r * 2.6, r * 1.5), (i + row) % 2 ? crestM : crestM2, false);
        arc.rotation.set(-Math.PI / 2, 0, rnd() * 6.28);
        arc.position.set(x, .028 + rnd() * .02, z + (rnd() - .5) * .22); arc.renderOrder = 4; fgAir.add(arc);
        crests.push({ o: arc, ph: rnd() * 6.28, x }); } }
    // refleksi memanjang ke kamera (pagi pucat -> sore emas di update)
    const streakTex = canvasTex(64, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.35, 'rgba(255,255,255,.85)');
      gr.addColorStop(.7, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = gr; c.fillRect(0, 0, w, h);
      c.globalCompositeOperation = 'destination-out';
      for (let i = 0; i < 46; i++) c.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 9, 3 + rnd() * 12); });
    for (let i = 0; i < 14; i++) { const m = new THREE.MeshBasicMaterial({ map: streakTex, color: '#e8f2e8', transparent: true, opacity: .30, depthWrite: false });
      streakMats.push(m);
      const st = mesh(new THREE.PlaneGeometry(.09 + rnd() * .13, .8 + rnd() * 1.2), m, false); // loop10 streak refleksi bawah hidup
      st.rotation.set(-Math.PI / 2, 0, (rnd() - .5) * .35);
      st.position.set(.3 + rnd() * 2.5, .024, 1.35 + rnd() * 2.0); st.renderOrder = 3; fgAir.add(st); }
    // petak karang/rumput laut gelap di bawah permukaan + batu foreground sudut
    const patchM = new THREE.MeshBasicMaterial({ color: '#0e3540', transparent: true, opacity: .70, depthWrite: false });
    const patchM2 = new THREE.MeshBasicMaterial({ color: '#17503e', transparent: true, opacity: .62, depthWrite: false });
    fgMats.push({ m: patchM, o: .70, soreO: .92 }, { m: patchM2, o: .62, soreO: .88 });
    for (let i = 0; i < 16; i++) { const p = mesh(new THREE.PlaneGeometry(.9 + rnd() * .8, .5 + rnd() * .4), i % 2 ? patchM : patchM2, false); // loop20 petak karang persegi bertekstur, bukan oval
      p.rotation.x = -Math.PI / 2; p.scale.set(1.5 + rnd(), .55 + rnd() * .5, 1);
      p.position.set(-2.9 + rnd() * 5.8, .018, 1.3 + rnd() * 2.1); p.renderOrder = 2; fgAir.add(p); }
    for (let i = 0; i < 14; i++) { const side = i % 2 ? 1 : -1;
      const rock = mesh(new THREE.SphereGeometry(.13 + rnd() * .17, 10, 7), M.matte(i % 3 ? '#5a6258' : '#6e6250', .95));
      rock.scale.set(1.25, .38, .9); rock.position.set(side * (1.85 + rnd() * 1.15), .01, 2.45 + rnd() * 1.0);
      rock.rotation.y = rnd() * 3; fgAir.add(rock);
      const weed = tube([[rock.position.x, .03, rock.position.z], [rock.position.x + (rnd() - .5) * .2, .16 + rnd() * .12, rock.position.z + .08],
        [rock.position.x + (rnd() - .5) * .34, .26 + rnd() * .14, rock.position.z + .14]], .012, M.matte('#2a6a4e', .9));
      fgAir.add(weed); }
    // siluet ikan kecil di bawah permukaan foreground
    const fishShape = new THREE.Shape(); fishShape.moveTo(.30, 0);
    fishShape.quadraticCurveTo(.08, .11, -.16, .05); fishShape.lineTo(-.30, .14); fishShape.lineTo(-.24, 0);
    fishShape.lineTo(-.30, -.14); fishShape.lineTo(-.16, -.05); fishShape.quadraticCurveTo(.08, -.11, .30, 0);
    const fishGeo = new THREE.ShapeGeometry(fishShape);
    const fishM = new THREE.MeshBasicMaterial({ color: '#174e5c', transparent: true, opacity: .78, depthWrite: false, side: THREE.DoubleSide });
    for (let i = 0; i < 9; i++) { const f = mesh(fishGeo, fishM, false);
      f.rotation.set(-Math.PI / 2, 0, rnd() * 6.28); const sc = .8 + rnd() * .9; f.scale.set(sc, sc, 1);
      f.position.set(-2.5 + rnd() * 5.0, .022, 1.45 + rnd() * 1.9); f.renderOrder = 3; fgAir.add(f);
      crests.push({ o: f, ph: rnd() * 6.28, x: f.position.x, fish: true, rz: f.rotation.z }); }
    // bui gabus + tali diagonal sudut bawah (terpotong frame, foreground jujur)
    const corkCols = ['#c97a4a', '#e8dcc0', '#b03a2a', '#c97a4a', '#e8dcc0'];
    const corkPts = [[-2.55, 2.75], [-1.75, 3.15], [-.85, 3.45], [1.55, 3.35], [2.45, 2.95]];
    corkPts.forEach(([x, z], i) => { const ck = mesh(new THREE.CapsuleGeometry(.075, .16, 4, 10), M.matte(corkCols[i], .8));
      ck.rotation.set(Math.PI / 2.3, 0, .7 + i * .35); ck.position.set(x, .055, z); fgAir.add(ck);
      corks.push({ o: ck, ph: i * 1.35 }); });
    fgAir.add(tube([[-2.85, .05, 2.6], [-1.75, .045, 3.15], [-.85, .05, 3.45]], .016, ropeM));
    fgAir.add(tube([[1.55, .05, 3.35], [2.45, .045, 2.95], [3.05, .05, 2.7]], .016, ropeM));
    // tepi jala terhampar di air sudut bawah kiri/kanan
    const netTex2 = canvasTex(256, 256, (c, w, h) => { c.clearRect(0, 0, w, h);
      c.strokeStyle = 'rgba(38,52,46,.95)'; c.lineWidth = 4;
      for (let i = -8; i < 16; i++) { c.beginPath(); c.moveTo(i * 32, 0); c.lineTo(i * 32 + h, h); c.stroke();
        c.beginPath(); c.moveTo(i * 32, 0); c.lineTo(i * 32 - h, h); c.stroke(); } }, { repeat: true });
    netTex2.repeat.set(2.2, 1.5); // loop23 crowding jala2 perahu skala besar
    const netM2 = new THREE.MeshBasicMaterial({ map: netTex2, transparent: true, opacity: .82, alphaTest: .2, depthWrite: false, side: THREE.DoubleSide });
    for (const [x, z, rz] of [[-2.55, 3.05, .45], [2.65, 3.25, -.4]]) { // loop19 jala air tengah OFF, sudut saja
      const np = mesh(new THREE.PlaneGeometry(1.7, 1.0), netM2, false);
      np.rotation.set(-Math.PI / 2, 0, rz); np.position.set(x, .03, z); np.renderOrder = 4; fgAir.add(np); }
    // gelembung foreground dekat titik selam
    for (let i = 0; i < 18; i++) { const b = mesh(new THREE.SphereGeometry(.014 + rnd() * .02, 8, 6),
        new THREE.MeshPhysicalMaterial({ color: '#e2f4f2', roughness: .05, transparent: true, opacity: .8, envMapIntensity: 1.8 }), false);
      b.position.set(-.7 + rnd() * 1.6, .03 + rnd() * .05, 1.25 + rnd() * .9); fgAir.add(b);
      corks.push({ o: b, ph: rnd() * 6.28 }); }
    for (let i = 0; i < 9; i++) { const arc = mesh(new THREE.PlaneGeometry(1.1 + rnd() * .7, .55 + rnd() * .35), i % 2 ? crestM : crestM2, false);
      arc.rotation.set(-Math.PI / 2, 0, rnd() * 6.28);
      arc.position.set(-2.6 + i * .65 + (rnd() - .5) * .3, .032, 3.75 + (rnd() - .5) * .35); arc.renderOrder = 4; fgAir.add(arc);
      crests.push({ o: arc, ph: rnd() * 6.28, x: arc.position.x }); }
    for (let i = 0; i < 8; i++) { const p = mesh(new THREE.PlaneGeometry(1.0 + rnd() * .7, .55 + rnd() * .35), i % 2 ? patchM : patchM2, false); // loop20 bukan oval
      p.rotation.x = -Math.PI / 2; p.scale.set(1.6, .6, 1);
      p.position.set(-2.7 + i * .75 + (rnd() - .5) * .3, .02, 3.55 + (rnd() - .5) * .4); p.renderOrder = 2; fgAir.add(p); } }
  { // loop5: strip foreground terdekat (z 4,0-4,9) isi tepi bawah frame
    let sd5 = 991; const r5 = () => (sd5 = (sd5 * 1103515245 + 12345) % 2147483648) / 2147483648;
    const laceM = new THREE.MeshBasicMaterial({ map: laceTex, color: '#f2faf2', transparent: true, opacity: .74, depthWrite: false }); // loop44 busa foreground coverage kal18
    const darkM5 = new THREE.MeshBasicMaterial({ color: '#0c2e38', transparent: true, opacity: .78, depthWrite: false });
    const weedM5 = new THREE.MeshBasicMaterial({ color: '#14503e', transparent: true, opacity: .72, depthWrite: false });
    fgMats.push({ m: laceM, o: .74, pagi: [.95, .98, .95], sore: [1, .92, .78] }, { m: darkM5, o: .78, soreO: .94 });
    for (let i = 0; i < 26; i++) { const arc = mesh(new THREE.PlaneGeometry(1.2 + r5() * 1.1, .6 + r5() * .5), i % 3 ? laceM : darkM5, false);
      arc.rotation.set(-Math.PI / 2, 0, r5() * 6.28);
      arc.position.set(-3.4 + i * .28 + (r5() - .5) * .3, .034, 2.95 + (i % 3) * .38 + (r5() - .5) * .25);
      arc.renderOrder = 4; fgAir.add(arc); crests.push({ o: arc, ph: r5() * 6.28, x: arc.position.x }); }
    for (let i = 0; i < 14; i++) { const p5 = mesh(new THREE.CircleGeometry(.5 + r5() * .45, 18), i % 2 ? darkM5 : weedM5, false);
      p5.rotation.x = -Math.PI / 2; p5.scale.set(1.7, .62, 1);
      p5.position.set(-3.3 + i * .52 + (r5() - .5) * .3, .022, 3.15 + (i % 2) * .5); p5.renderOrder = 2; fgAir.add(p5); }
    for (const [x, z] of [[-3.1, 3.3], [3.15, 3.25], [-2.2, 3.7], [2.3, 3.75]]) {
      const rock = mesh(new THREE.SphereGeometry(.34, 12, 8), M.matte('#4e5a52', .95));
      rock.scale.set(1.5, .42, 1); rock.position.set(x, .01, z); fgAir.add(rock); }
    // loop6: petak gelap+busa besar z 2,5-3,9 tutup bawah polos sore/frame0
    for (let i = 0; i < 22; i++) { const p6 = mesh(new THREE.CircleGeometry(.55 + r5() * .55, 18), i % 2 ? darkM5 : weedM5, false);
      p6.rotation.x = -Math.PI / 2; p6.scale.set(1.8, .66, 1);
      p6.position.set(-3.6 + i * .35 + (r5() - .5) * .3, .026, 2.55 + (i % 4) * .42 + (r5() - .5) * .25);
      p6.renderOrder = 2; fgAir.add(p6); }
    for (let i = 0; i < 18; i++) { const a6 = mesh(new THREE.PlaneGeometry(1.5 + r5() * 1.2, .7 + r5() * .5), laceM, false);
      a6.rotation.set(-Math.PI / 2, 0, r5() * 6.28);
      a6.position.set(-3.5 + i * .42 + (r5() - .5) * .3, .038, 2.7 + (i % 3) * .5 + (r5() - .5) * .3);
      a6.renderOrder = 4; fgAir.add(a6); crests.push({ o: a6, ph: r5() * 6.28, x: a6.position.x }); }
    // loop8 baris terdekat kamera sore/pagi: busa+petak gelap z 4,2-5,1 isi tepi bawah
    for (let i = 0; i < 16; i++) { const a8 = mesh(new THREE.PlaneGeometry(1.6 + r5() * 1.3, .8 + r5() * .6), i % 3 ? laceM : darkM5, false);
      a8.rotation.set(-Math.PI / 2, 0, r5() * 6.28);
      a8.position.set(-3.6 + i * .48 + (r5() - .5) * .3, .040, 4.25 + (i % 3) * .42 + (r5() - .5) * .25);
      a8.renderOrder = 4; fgAir.add(a8); crests.push({ o: a8, ph: r5() * 6.28, x: a8.position.x }); }
    for (let i = 0; i < 10; i++) { const p8 = mesh(new THREE.CircleGeometry(.55 + r5() * .5, 18), i % 2 ? darkM5 : weedM5, false);
      p8.rotation.x = -Math.PI / 2; p8.scale.set(1.8, .66, 1);
      p8.position.set(-3.4 + i * .75 + (r5() - .5) * .3, .024, 4.4 + (i % 2) * .55);
      p8.renderOrder = 2; fgAir.add(p8); } }
  { // cipratan ayah naik dari air (beat17, ikut rippleK) + busa cincinnya
    splash.position.set(-.42, 0, 2.57); fgAir.add(splash); // kompensasi geser fgAir
    // loop10fix5 tali jala+gabus melintang bawah frame (jetty dicabut: slab Kal2)
    fgAir.add(tube([[-3.1, .05, 3.30], [-1.6, .045, 3.85], [0, .05, 3.45], [1.6, .045, 3.90], [3.1, .05, 3.35]], .022, ropeM));
    fgAir.add(tube([[-3.1, .04, 4.15], [-1.4, .04, 3.70], [.2, .045, 4.25], [1.8, .04, 3.75], [3.1, .04, 4.20]], .018, ropeM));
    for (let i = 0; i < 9; i++) { const ck2 = mesh(new THREE.SphereGeometry(.048, 10, 8), M.matte(i % 2 ? '#c86a4a' : '#e0d2ae', .85)); // loop13 gabus air kecil
      ck2.scale.set(1.5, .6, .8); ck2.rotation.z = (i % 3 - 1) * .25; ck2.position.set(-2.8 + i * .7, .055, 3.55 + (i % 2) * .38); fgAir.add(ck2); }
    // loop11 foreground bawah Kal17: tali jala diagonal + gabus besar dekat kamera, tekstur tepi bawah
    fgAir.add(tube([[-3.4, .05, 5.55], [-1.7, .04, 6.05], [0, .05, 5.65], [1.7, .04, 6.10], [3.4, .05, 5.60]], .026, ropeM)); // loop11fix2 foreground Kal17 masuk frame
    fgAir.add(tube([[-3.4, .04, 6.35], [-1.5, .045, 5.90], [.3, .04, 6.45], [1.9, .045, 5.95], [3.4, .04, 6.40]], .020, ropeM));
    for (let i = 0; i < 10; i++) { const ck3 = mesh(new THREE.SphereGeometry(.062, 11, 8), M.matte(i % 2 ? '#c86a4a' : '#e0d2ae', .85)); // loop13 gabus foreground bukan telur
      ck3.scale.set(1.5, .6, .8); ck3.rotation.z = (i % 3 - 1) * .25; ck3.position.set(-3.05 + i * .68, .06, 5.78 + (i % 2) * .42); fgAir.add(ck3); }
    const dropM = new THREE.MeshBasicMaterial({ color: '#f4fbf6', transparent: true, opacity: .92, depthWrite: false });
    fgMats.push({ m: dropM, o: .92, splash: true });
    let sd3 = 733; const rr = () => (sd3 = (sd3 * 1103515245 + 12345) % 2147483648) / 2147483648;
    for (let i = 0; i < 26; i++) { const a = rr() * 6.28, r = .12 + rr() * .5;
      const d = mesh(new THREE.SphereGeometry(.018 + rr() * .03, 8, 6), dropM, false);
      d.position.set(Math.cos(a) * r, .04 + rr() * .34 * (1 - r), Math.sin(a) * r * .7); d.renderOrder = 5; splash.add(d); }
    for (let i = 0; i < 6; i++) { const arc = mesh(new THREE.TorusGeometry(.22 + i * .11, .02, 5, 24, 2.4), dropM, false);
      arc.rotation.set(Math.PI / 2, 0, i * 1.05); arc.scale.set(1.35, .62, 1);
      arc.position.y = .035; arc.renderOrder = 5; splash.add(arc); } }
  named.push('air foreground padat: busa/refleksi/ikan/bui gabus/karang/jala/gelembung');
  // smear refleksi tokoh + lentera di air bawah perahu (air_perahu 6)
  const smears = [];
  for (const [x, col, w] of [[-.15, '#24505c', .5], [.55, '#b98a3a', .38], [-1.38, '#e8a83a', .3]]) {
    const sm = mesh(new THREE.PlaneGeometry(w, 1.5),
      new THREE.MeshBasicMaterial({ map: laceTex, color: col, transparent: true, opacity: .16, depthWrite: false }), false);
    sm.rotation.set(-Math.PI / 2, 0, .12); sm.position.set(x, .02, 2.40); sm.renderOrder = 3; fgAir.add(sm); smears.push(sm); }
  named.push('smear refleksi ayah/anak/lentera');

  const anchors = { seatAyah: V(-.15, .12, 0), seatAnak: V(.55, .12, .02), keranjang: V(.18, .13, .40),
    keranjangTop: V(.18, .55, .40), keranjangIsiTop: V(.18, .47, .40), railAyah: V(-.15, .47, .40), railAnak: V(.55, .47, .40),
    mastTop, lanternHang: V(-1.38, 1.94, .26), bowTip: V(2.6, .74, 0), stern: V(-2.6, .56, 0),
    dive: V(.05, 0, 1.18), hatch: V(-.58, .23, -.02), jeriken: V(-1.55, .35, .18) };

  function update(t, { soreK = 0, layarK = 0, lenteraOn = 0, palkaK = 0, keranjangSore = false, rippleK = 0 } = {}) {
    const bob = sea ? sea.heightAt(BOAT_ANCHOR[0], BOAT_ANCHOR[2], t) : Math.sin(t * .9) * .04;
    g.position.y = bob * .82;
    g.rotation.set(Math.sin(t * .72 + 1) * .014, BOAT_YAW, Math.sin(t * .88) * .020);
    g.updateMatrixWorld(true);
    hatchLid.rotation.x = -palkaK * 1.13;
    sailOpen.visible = layarK > .02; sailOpen.scale.set(1, .22 + .78 * layarK, 1);
    sailRolled.scale.set(1 - .4 * layarK, 1, 1 - .4 * layarK);
    basketPagi.visible = !keranjangSore; basketSore.visible = keranjangSore;
    jemur.forEach((j, i) => { j.hang.visible = soreK > .5 ? (i === 0 || i === 2) : true;
      j.hang.rotation.x = Math.sin(t * 1.7 + j.ph) * .10; j.hang.rotation.z = Math.sin(t * 1.25 + j.ph) * .06; });
    const swing = Math.sin(t * 1.45) * .13;
    lentera.set({ p: [anchors.lanternHang.x + Math.sin(t * 1.45) * .035, anchors.lanternHang.y, anchors.lanternHang.z],
      fwd: [1, 0, .35], swing, on: lenteraOn * (1 + Math.sin(t * 11.3) * .05), show: g.visible });
    lenteraLight.intensity = lenteraOn * 2.4 * (1 + Math.sin(t * 11.3) * .06);
    lenteraLight.position.set(-1.38 + Math.sin(t * 1.45) * .05, 1.72, .32);
    netGroup.rotation.x = Math.sin(t * .95) * .035;
    for (const b of buoys) { b.b.position.y = (sea ? sea.heightAt(b.x, b.z, t) * .7 : Math.sin(t * 1.4 + b.ph) * .05) - bob * .82;
      b.b.rotation.z = Math.sin(t * 1.15 + b.ph) * .07; b.b.rotation.x = Math.sin(t * .9 + b.ph) * .05; }
    fgPost.position.y = -bob * .82 + Math.sin(t * 1.1) * .012;
    fgPost2.position.y = -bob * .82 + Math.sin(t * 1.25 + 2) * .012;
    perched.rotation.y = Math.sin(t * .55) * .45; perched.position.y = 1.52 + Math.abs(Math.sin(t * 2.1)) * .012;
    farSail.position.x = 13 - ((t * .20) % 6); farSail.position.y = Math.sin(t * .8) * .06 - bob * .82;
    farSail.rotation.z = Math.sin(t * .7) * .025;
    for (const r of rings) { const u = ((t * .42 + r.ph) % 1 + 1) % 1;
      const s = .45 + u * .95; r.r.scale.set(s * 1.35, s, 1);
      r.r.material.opacity = (r.dive ? rippleK : .35) * (1 - u) * .34;
      r.r.visible = r.r.material.opacity > .015; }
    for (const bb of bubbles) { const u = ((t * .30 + bb.ph) % 1 + 1) % 1;
      bb.b.position.set(.05 + bb.dx * u, -.34 + u * .36, 1.18 + bb.dz * u);
      bb.b.visible = rippleK > .05 && u < .96; }
    for (const f of foams) f.f.material.opacity = (.38 + Math.sin(t * 1.35 + f.ph) * .10) * (1 - .3 * soreK);
    fgAir.position.y = -bob * .82; fgAir.position.z = -1.35; fgAir.rotation.x = -g.rotation.x; fgAir.rotation.z = -g.rotation.z; // loop7 strip foreground masuk frame
    for (const c of crests) { c.o.position.x = c.x + Math.sin(t * .55 + c.ph) * (c.fish ? .14 : .045);
      if (c.fish) c.o.rotation.z = c.rz + Math.sin(t * 2.2 + c.ph) * .10; }
    for (const c of corks) c.o.position.y = .05 + Math.sin(t * 1.5 + c.ph) * .022;
    splash.visible = false; // cipratan blob lama mati: diganti kit/step_water.js (rise berfase)
    for (const f of fgMats) { if (f.splash) f.m.opacity = f.o * rippleK;
      if (f.pagi) f.m.opacity = f.o * (1 - .10 * soreK); // loop8 busa sore tetap isi lower-third
      if (f.soreO) f.m.opacity = f.o + (f.soreO - f.o) * soreK;
      if (f.sore) f.m.color.setRGB(f.pagi[0] + (f.sore[0] - f.pagi[0]) * soreK, f.pagi[1] + (f.sore[1] - f.pagi[1]) * soreK, f.pagi[2] + (f.sore[2] - f.pagi[2]) * soreK); }
    for (const sm of smears) sm.material.opacity = .14 + .10 * soreK;
    for (const m of streakMats) { m.color.setRGB(.91 + .09 * soreK, .95 - .27 * soreK, .91 - .55 * soreK); m.opacity = .12 + .02 * soreK; }
  }
  return { group: g, fgAir, cadikNear, named, anchors, // loop17
    railPoint(x, sg = 1) { const u = x / 5.2 + .5; return V(x, sheerAt(u) + .015, sg * beamAt(u)); },
    deckPoint(local, t) { g.updateMatrixWorld(true); return (local.isVector3 ? local.clone() : V(...local)).applyMatrix4(g.matrixWorld); },
    setVisible(v) { g.visible = v; if (!v) lentera.set({ show: false }); },
    update };
}
