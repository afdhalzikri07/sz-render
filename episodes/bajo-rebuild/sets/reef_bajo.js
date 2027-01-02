// sets/reef_bajo.js — dunia bawah air penuh beat 3-7 (loop1/bawah_air.md):
// reef flat Banggai di bawah lepa, 4 lapis, clean lane x -1,7..1,5 z 1,7..3,6.
// Benda bernama: staghorn Acropora formosa, meja A. hyacinthus, boulder Porites,
// brain Platygyra, soft coral Sarcophyton, anemon Heteractis, spons tong
// Xestospongia, kima Tridacna, lamun Enhalus + Thalassia, bulu babi Diadema,
// bintang laut Linckia, pasir karbonat+rubble, punggungan haze, tali jangkar,
// shaft cahaya skala karang, marine snow. Murni fungsi t, hash deterministik.
import * as THREE from 'three';
import * as M from '../kit/mat.js';
import { canvasTex, poisson2D, fbm, rng } from '../core/util.js'; // loop22 poisson+noise github_world
import { branchingCoral, seaFan, tableCoral, rockCoral, seagrassClumps } from './reef31_lib.js'; // loop31 generator uji_reef31

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = u => { u = clamp(u); return u * u * (3 - 2 * u); };
const seg = (t, a, b) => clamp((t - a) / (b - a));
let _sd = 20261220;
const rnd = () => (_sd = (_sd * 1103515245 + 12345) % 2147483648) / 2147483648;

export function buildReef(ctx) {
  _sd = 20261220;
  const g = new THREE.Group(); g.name = 'reef_bajo'; g.visible = false; ctx.scene.add(g);
  const mesh = (geo, mat, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, mat);
    o.position.set(x, y, z); o.castShadow = false; o.receiveShadow = true; g.add(o); return o; };
  const matte = (c, r = .92) => new THREE.MeshStandardMaterial({ color: c, roughness: r, envMapIntensity: .45 });

  // ── dasar pasir karbonat beriak + rubble ──
  const sandTex = canvasTex(512, 512, (c, w, h) => {
    c.fillStyle = '#aa9a76'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 5) { c.fillStyle = `rgba(92,98,78,${(.13 + .05 * Math.sin(y * .4 + ((y * 37) % 10) * .36)) * (.7 + ((y * 53) % 10) / 10 * .45)})`; // loop40iter8 streak plane lembut flat carrier // loop39iter2 streak flat carrier jaga // loop38iter1b streak tengah texture pairs // loop38 streak pasir alpha<=.13 riak geometri yang bicara // loop33iter3 riak pasir terbaca texture Kal3/5/6 // loop23 crowding riak pasir lembut
      c.beginPath(); for (let x = 0; x <= w; x += 16) c.lineTo(x, y + Math.sin(x * .05 + y * .3) * 3); c.lineTo(w, y + 4); c.lineTo(0, y + 4); c.fill(); }
    for (let i = 0; i < 1000; i++) { c.fillStyle = rnd() > .5 ? 'rgba(246,240,220,.10)' : 'rgba(88,94,76,.08)'; // loop51iter3 speckle tengah bottom // loop51 speckle pasir turun flat // loop40iter8 speckle plane lembut flat // loop39iter2 speckle flat jaga // loop38iter1b speckle tengah // loop38 speckle alpha<=.08 spec // loop33 speckle pasir 1200 alpha.08 spec
      c.fillRect(rnd() * w, rnd() * h, 3 + rnd() * 4, 3); } // loop40iter4 speckle besar terbaca skala 270
    // loop2: bercak gelap/terang + caustic dapple supaya pasir wide tidak bidang polos
    for (let i = 0; i < 55; i++) { const x = rnd() * w, y = rnd() * h, r = 22 + rnd() * 60; // loop32 bercak pasir besar gradasi rendah
      const gr = c.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, rnd() > .6 ? 'rgba(46,110,104,.25)' : rnd() > .3 ? 'rgba(122,102,58,.26)' : 'rgba(245,232,190,.23)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); // loop33iter3 bercak pasir kontras texture
      c.fillStyle = gr; c.beginPath(); c.ellipse(x, y, r, r * .42, rnd() * 3, 0, 7); c.fill(); }
    c.strokeStyle = 'rgba(250,246,220,.32)'; c.lineWidth = 2; // loop49 sand caustic terbaca bukan flat olive // loop40iter8 caustic plane lembut flat // loop33iter3 caustic pasir terbaca texture
    for (let i = 0; i < 18; i++) { const x = rnd() * w, y = rnd() * h;
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 14, y - 5, x + 30 + rnd() * 22, y + 2); c.stroke(); }
  }, { repeat: true });
  sandTex.repeat.set(2.9, 2.2); // loop40iter8 repeat plane lembut flat carrier
  const _sdSave = _sd; _sd = 777001; // loop40iter8 tekstur keras crest/mound bottom tanpa geser rnd reef
  const sandTexHard = canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#b3a075'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 5) { c.fillStyle = `rgba(74,74,74,${.30 + .08 * Math.sin(y * .4)})`; c.beginPath(); for (let x = 0; x <= w; x += 16) c.lineTo(x, y + Math.sin(x * .05 + y * .3) * 3); c.lineTo(w, y + 4); c.lineTo(0, y + 4); c.fill(); } // loop40iter9 streak keras netral sat
    for (let i = 0; i < 1600; i++) { c.fillStyle = rnd() > .5 ? 'rgba(252,252,252,.30)' : 'rgba(58,58,58,.28)'; c.fillRect(rnd() * w, rnd() * h, 3 + rnd() * 4, 3); } // loop40iter9 speckle keras netral sat
    c.strokeStyle = 'rgba(252,248,226,.48)'; c.lineWidth = 3; for (let i = 0; i < 22; i++) { const x = rnd() * w, y = rnd() * h; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 14, y - 5, x + 30 + rnd() * 22, y + 2); c.stroke(); } }, { repeat: true });
  sandTexHard.repeat.set(3.8, 3.0); _sd = _sdSave; // loop40iter8 crest/mound bottom edge keras plane tetap polos // loop38 repeat longgar streak tidak periodik rapat // loop33iter3 pasir fitur rapat texture Kal3/6 flat dijaga zona polos
  const sand = mesh(new THREE.PlaneGeometry(30, 14, 48, 30),
    new THREE.MeshStandardMaterial({ map: sandTex, vertexColors: true, roughness: .96, envMapIntensity: .35 }), 0, -3.2, -1.2);
  sand.rotation.x = -Math.PI / 2;
  { const p = sand.geometry.attributes.position, cols = []; // loop38 riak pasir skala besar lambda~1m + vertex-color puncak/lembah (Astra 5 skala, tri sama 48x30)
    const crest = new THREE.Color('#c9b98e'), trough = new THREE.Color('#7d6e4f'), tmp = new THREE.Color(); // loop40iter8 riak vertex plane lembut flat
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i);
      const rip = Math.sin(x * 2.9 + y * 1.15 + Math.sin(y * .8) * 1.3);
      p.setZ(i, Math.sin(x * .55 + y * .3) * .07 + rip * .055 + Math.sin(x * 6.5 - y * 2.6) * .014 - Math.max(0, -y - 4) * .06);
      tmp.copy(trough).lerp(crest, .5 + .5 * rip); cols.push(tmp.r, tmp.g, tmp.b); }
    sand.geometry.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    sand.geometry.computeVertexNormals(); }
  // rubble pecahan karang/cangkang (instanced)
  { const rubPts = poisson2D(rng(22022), 46, 14, 8, (x, y) => .55 + Math.abs(x - 7) * .07, // loop22 poisson variable-density, tepi jarang
      (x, y) => Math.abs(x - 7) < 1.7 && y > 3.7); // exclusion lane hero x-1,7..1,7 z>1,2
    const rub = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.055, 0), matte('#c2a878', .95), rubPts.length);
    const o = new THREE.Object3D();
    rubPts.forEach(([px, pz], i) => { o.position.set(-7 + px, -3.16 + rnd() * .05, -2.5 + pz);
      o.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3);
      o.scale.set(.6 + rnd() * 1.2, .4 + rnd() * .6, .6 + rnd() * .9); o.updateMatrix(); rub.setMatrixAt(i, o.matrix); });
    for (let i = 0; i < 308; i++) rnd(); // jaga urutan rnd reef sesudah rubble
    rub.receiveShadow = true; g.add(rub); }

  // ── staghorn Acropora formosa: cabang rekursif instanced + ujung terang ──
  const branches = [], tips = [];
  let curClump = 0;
  const grow = (base, dir, len, rad, depth) => {
    const end = base.clone().addScaledVector(dir, len);
    branches.push({ a: base.clone(), b: end.clone(), rad, clump: curClump });
    if (depth <= 0) { tips.push({ p: end, clump: curClump }); return; }
    const n = depth === 3 ? 3 : 2;
    for (let i = 0; i < n; i++) { const d = dir.clone();
      d.x += (rnd() - .5) * .95; d.z += (rnd() - .5) * .95; d.y += rnd() * .35; d.normalize();
      grow(end, d, len * (.62 + rnd() * .18), rad * .68, depth - 1); } };
  const stagClumps = [
    [-4.35, -3.2, 4.55, 1.35], [4.45, -3.2, 4.6, 1.25],           // loop24 fg staghorn exclusion sisi
    [-2.5, -3.2, 1.15, 1.25], [2.55, -3.2, 1.0, 1.15],           // L3 tepi jalur
    [-3.9, -3.2, -.4, 1.5], [4.1, -3.2, -.6, 1.4], // loop33 stag 11 ke 9 ganti hero midground
    [-5.6, -3.2, -2.2, 1.7], [5.8, -3.2, -2.4, 1.6], [0.2, -3.2, -2.0, 1.2]];
  stagClumps.forEach(([x, y, z, s], ci) => { curClump = ci;
    for (let i = 0; i < 5; i++) grow(V(x + (rnd() - .5) * .55 * s, y, z + (rnd() - .5) * .45 * s),
      V((rnd() - .5) * .5, 1, (rnd() - .5) * .5).normalize(), .42 * s, .045 * s, 3); });
  { const cyl = new THREE.CylinderGeometry(.55, 1, 1, 7); cyl.translate(0, .5, 0);
    const inst = new THREE.InstancedMesh(cyl, matte('#ffffff', .9), branches.length);
    { const cols = ['#7d6650', '#8f7350', '#6f7050', '#7d5c4e', '#6e5a68', '#7d6650', '#8f7350', '#6f7050', '#7d5c4e', '#7d6650', '#8f7350'].map(hx => new THREE.Color(hx));
      branches.forEach((br, i) => inst.setColorAt(i, cols[br.clump % cols.length])); } // satu famili per rumpun
    const o = new THREE.Object3D(), up = V(0, 1, 0), d = new THREE.Vector3();
    branches.forEach((br, i) => { d.subVectors(br.b, br.a); const len = d.length();
      o.position.copy(br.a); o.quaternion.setFromUnitVectors(up, d.normalize());
      o.scale.set(br.rad, len, br.rad); o.updateMatrix(); inst.setMatrixAt(i, o.matrix); });
    inst.receiveShadow = true; g.add(inst);
    const tipInst = new THREE.InstancedMesh(new THREE.SphereGeometry(.016, 8, 6), matte('#ffffff', .8), tips.length);
    { const cols = ['#7d6650', '#8f7350', '#6f7050', '#7d5c4e', '#6e5a68', '#7d6650', '#8f7350', '#6f7050', '#7d5c4e', '#7d6650', '#8f7350'].map(hx => new THREE.Color(hx));
      tips.forEach((tp, i) => tipInst.setColorAt(i, cols[tp.clump % cols.length].clone().lerp(new THREE.Color('#e8e2cc'), .25))); }
    tips.forEach((tp, i) => { o.position.copy(tp.p); o.quaternion.identity(); o.scale.setScalar(.7 + (i % 4) * .1);
      o.updateMatrix(); tipInst.setMatrixAt(i, o.matrix); });
    g.add(tipInst); }

  // ── meja Acropora hyacinthus x3 ──
  for (const [x, z, r, ry] of []) { // loop33 meja cakram lama dihapus table branchlet satu-satunya
    const stem = mesh(new THREE.CylinderGeometry(.13, .2, .62, 10), matte('#6e5a3e'), x, -2.9, z);
    const topGeo = new THREE.CylinderGeometry(r, r * .78, .09, 23);
    { const pp = topGeo.attributes.position;
      for (let vi = 0; vi < pp.count; vi++) { const vx = pp.getX(vi), vz = pp.getZ(vi);
        const rr2 = Math.hypot(vx, vz); if (rr2 > r * .5) { const j = 1 + (Math.sin(Math.atan2(vz, vx) * 23.7 + ry * 41) * .5 + Math.sin(Math.atan2(vz, vx) * 7.3) * .5) * .12;
          pp.setX(vi, vx * j); pp.setZ(vi, vz * j); } }
      topGeo.computeVertexNormals(); }
    const top = mesh(topGeo, matte(x < 0 ? '#6c6a4e' : '#5f6c52', .92), x, -2.56, z);
    top.scale.z = .78; top.rotation.y = ry; top.rotation.z = .05; stem.rotation.z = .10;
    const under = mesh(new THREE.CylinderGeometry(r * .7, r * .45, .07, 17), matte('#454236', .95), x, -2.64, z);
    under.scale.z = .75; }

  // ── boulder Porites + brain Platygyra (satu hero celah ayah beat 5) ──
  const brainTex = canvasTex(512, 256, (c, w, h) => { c.fillStyle = '#77806a'; c.fillRect(0, 0, w, h);
    // alur meander Platygyra: titik disimpan dulu, lembah+punggung satu path
    for (let i = 0; i < 74; i++) { let x = rnd() * w, y = rnd() * h, a = rnd() * 6.28; // loop17 alur brain rapat terbaca crop
      const pts = [[x, y]];
      for (let st = 0; st < 30; st++) { a += (rnd() - .5) * .7; x += Math.cos(a) * 9; y += Math.sin(a) * 9; pts.push([x, y]); }
      for (const [lw, col, off] of [[7, '#3e4c38', 2], [3, '#b4bc96', 0]]) { // loop13 lembah+punggung brain kontras
        c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.beginPath();
        pts.forEach(([px, py], j) => j ? c.lineTo(px + off, py + off) : c.moveTo(px + off, py + off));
        c.stroke(); } }
    for (let i = 0; i < 500; i++) { c.fillStyle = rnd() > .5 ? 'rgba(240,230,190,.12)' : 'rgba(60,64,40,.14)'; // loop22 crowding brain speckle lembut
      c.fillRect(rnd() * w, rnd() * h, 2, 2); } }, { repeat: true });
  brainTex.repeat.set(2.3, 1.45); // loop17 meander rapat
  const brainMat = new THREE.MeshStandardMaterial({ map: brainTex, roughness: .92, envMapIntensity: .4 });
  const brainGeo = new THREE.SphereGeometry(.50, 26, 18); { const bp = brainGeo.attributes.position; for (let vi = 0; vi < bp.count; vi++) { const n = 1 + (fbm(bp.getX(vi) * 5.2 + 8.3, bp.getY(vi) * 5.2 + bp.getZ(vi) * 4.0, 3) - .5) * .10; bp.setXYZ(vi, bp.getX(vi) * n, bp.getY(vi) * n, bp.getZ(vi) * n); } brainGeo.computeVertexNormals(); } // loop24 brain displace tipis
  const brainHero = mesh(brainGeo, brainMat, -1.32, -2.32, 2.72);
  brainHero.scale.set(1.28, 1.0, .92); brainHero.position.y = -2.40; // loop21 brain hero skala spec, puncak kontak
  for (const [x, y, z, r] of []) { // loop33 brain non-hero pipih dihapus rockCoral ganti
    const b = mesh(new THREE.SphereGeometry(r, 22, 16), brainMat, x, y, z); b.scale.y = .45; }
  for (const [x, y, z, r] of [[-4.1, -2.92, 1.9, .62], [4.2, -2.95, 1.75, .56], [-5.6, -2.85, -.8, .85], [5.8, -2.88, -1.0, .8]]) { // loop18 domes tengah dihapus, tepi pipih
    const geo = new THREE.SphereGeometry(r, 24, 17), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const n = 1 + (fbm(p.getX(i) * 3.1 + 9.2, p.getY(i) * 3.1 + p.getZ(i) * 2.2, 3) - .5) * .24; // loop22 noise-displace dome github_world, bukan sphere mulus
      p.setXYZ(i, p.getX(i) * n, p.getY(i) * n, p.getZ(i) * n); }
    geo.computeVertexNormals();
    const b = mesh(geo, matte(['#9a8558','#8a7a52','#a08a5e','#7d6e4a'][Math.abs(Math.round(x * 3)) % 4], .95), x, y, z); b.scale.y = .58 + (Math.abs(Math.round(x * 7)) % 3) * .08; } // loop21 domes bervolume bukan pancake

  // ── soft coral Sarcophyton ──
  for (const [x, z, s] of [[-2.95, 2.15, 1], [3.1, 2.3, .85], [-4.6, .6, 1.2]]) {
    mesh(new THREE.CylinderGeometry(.09 * s, .13 * s, .34 * s, 10), matte('#c09a68'), x, -3.03, z);
    const cap = mesh(new THREE.SphereGeometry(.34 * s, 20, 13), matte('#d4ae7c', .88), x, -2.82, z);
    cap.scale.set(1, .42, .9); }

  // ── anemon Heteractis hero + tentakel instanced (berdenyut di update) ──
  const anemone = new THREE.Group(); anemone.position.set(1.52, -3.08, 1.72); anemone.scale.setScalar(.82); g.add(anemone); // loop44 anemon masuk scene lane badut
  { const rockGeo = new THREE.SphereGeometry(.38, 18, 12), rp = rockGeo.attributes.position;
    for (let vi = 0; vi < rp.count; vi++) { const n = 1 + Math.sin(rp.getX(vi) * 17 + rp.getY(vi) * 13) * .10;
      rp.setXYZ(vi, rp.getX(vi) * n, rp.getY(vi) * n * .55, rp.getZ(vi) * n); }
    rockGeo.computeVertexNormals();
    const disc = new THREE.Mesh(rockGeo, matte('#5e4c44', .95)); // loop46 alas anemon gelap pisah pasir
    disc.position.y = .08; disc.receiveShadow = true; anemone.add(disc);
    const disc2 = new THREE.Mesh(new THREE.CylinderGeometry(.30, .34, .10, 20), matte('#5a5046', .95)); // loop46 alas2 anemon gelap
    disc2.position.y = .20; anemone.add(disc2);
    const tent = new THREE.InstancedMesh(new THREE.CylinderGeometry(.021, .058, .36, 7), matte('#ffffff', .85), 95); // loop38 tentakel variasi instance // loop24 tentakel cone ujung runcing // loop18 tentakel terbaca // loop16 anemone tentakel pendek gemuk ujung terbaca, bukan silinder datar
    const o = new THREE.Object3D();
    for (let i = 0; i < 95; i++) { const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * .32;
      o.position.set(Math.cos(a) * r, .36, Math.sin(a) * r);
      o.rotation.set(Math.sin(a) * r * 1.4, 0, -Math.cos(a) * r * 1.4);
      o.scale.setScalar((.85 + rnd() * .35) * (i < 68 ? 1 : .002)); o.updateMatrix(); tent.setMatrixAt(i, o.matrix);
      tent.setColorAt(i, new THREE.Color(['#a88a9c', '#967e94', '#b49aa4', '#8c7c90'][i % 4]).multiplyScalar(.78 + rnd() * .40)); } // loop46 tentakel anemon rentang nilai organik 68 tampil
    anemone.add(tent); }

  // ── spons tong Xestospongia x2 background ──
  for (const [x, z, s, rz] of [[-4.35, -1.5, 1.15, .16], [4.55, -1.7, .95, -.2]]) {
    const prof = [[.2, 0], [.3, .18], [.34, .55], [.36, .85], [.32, .92], [.26, .86], [.27, .55], [.24, .2]]
      .map(([r, y]) => [r * s, y * s]);
    const sp = mesh(M.G.lathe(prof, 20), matte('#6e6276', .94), x, -3.2, z); sp.rotation.z = rz;
    sp.material = sp.material.clone(); sp.material.side = THREE.DoubleSide; }

  // ── kima Tridacna (menutup pelan saat bayangan lewat, update) ──
  const clam = new THREE.Group(); clam.position.set(-2.35, -3.14, 2.95); clam.rotation.y = .7; g.add(clam);
  const clamShells = [];
  for (const sg of [-1, 1]) { const sh = new THREE.Mesh(new THREE.SphereGeometry(.3, 20, 13, 0, Math.PI * 2, 0, Math.PI * .55),
      matte('#8d8474', .9));
    sh.scale.set(1.25, .75, .62); sh.position.z = sg * .09; sh.rotation.x = sg * .55;
    sh.castShadow = false; sh.receiveShadow = true; clam.add(sh); clamShells.push(sh); }
  { const mantle = new THREE.Mesh(new THREE.SphereGeometry(.24, 18, 12),
      new THREE.MeshStandardMaterial({ color: '#4a8a94', roughness: .55, emissive: '#2a5a64', emissiveIntensity: .35 }));
    mantle.scale.set(1.3, .38, .72); mantle.position.y = .1; clam.add(mantle); }

  // ── lamun Enhalus (pita lebar tepi) + Thalassia (petak rapat), instanced ──
  const bladeGeo = (() => { const geo = new THREE.PlaneGeometry(.07, 1, 1, 6); geo.translate(0, .5, 0);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setZ(i, y * y * .34); p.setX(i, p.getX(i) * (1 - y * .55)); }
    geo.computeVertexNormals(); return geo; })();
  const grass = (n, col, wScale, hMin, hMax, area, showFrac = .88) => { // loop26 fraksi tampil per petak
    const mat = new THREE.MeshStandardMaterial({ color: col, roughness: .9, side: THREE.DoubleSide, envMapIntensity: .4 });
    const inst = new THREE.InstancedMesh(bladeGeo, mat, n); const o = new THREE.Object3D();
    { const base = new THREE.Color(col), tmp = new THREE.Color();
      for (let i = 0; i < n; i++) { tmp.copy(base).offsetHSL((rnd() - .5) * .04, (rnd() - .5) * .15, (rnd() - .5) * .09);
        inst.setColorAt(i, tmp); } }
    for (let i = 0; i < n; i++) { const [cx, cz, rx, rz] = area[i % area.length];
      o.position.set(cx + (rnd() - .5) * rx, -3.19, cz + (rnd() - .5) * rz);
      o.rotation.set((rnd() - .5) * .22, rnd() * Math.PI, (rnd() - .5) * .3);
      o.scale.set(wScale, (hMin + rnd() * (hMax - hMin)) * (i < n * showFrac ? 1 : .002), 1); o.updateMatrix(); inst.setMatrixAt(i, o.matrix); } // loop26 lamun declutter per petak
    inst.receiveShadow = true; g.add(inst); return inst; };
  const enhalus = grass(18, '#5a7a62', 1.5, .80, 1.20,
    [[-3.15, 3.9, .9, 1.6], [3.25, 3.85, .9, 1.6], [-3.5, 1.5, 1.1, 1.4], [3.6, 1.4, 1.1, 1.4]], .85); // loop38 enhalus tampil 85% (15/18)
  const thalassia = grass(55, '#5f8266', .85, .30, .52,
    [[-2.7, 2.6, 2.2, 2.4], [2.8, 2.5, 2.2, 2.4], [-1.2, .7, 3.4, 1.5], [1.6, .55, 3.2, 1.5], [0, 4.15, 4.6, .8]], .88); // loop39 thalassia tampil 88% bottom

  // ── bulu babi Diadema + bintang laut Linckia ──
  { const centers = [[2.95, -3.08, 2.15], [3.25, -3.1, 1.85], [-3.05, -3.09, 1.75], [-2.8, -3.11, 1.45], [2.7, -3.1, 2.5], [-3.3, -3.1, 2.05]];
    for (const [x, y, z] of centers) mesh(new THREE.SphereGeometry(.085, 13, 10), matte('#26202e', .7), x, y, z);
    const spines = new THREE.InstancedMesh(new THREE.ConeGeometry(.006, .3, 5), matte('#332b3e', .65), centers.length * 42);
    const o = new THREE.Object3D(), up = V(0, 1, 0); let idx = 0;
    for (const [x, y, z] of centers) for (let i = 0; i < 42; i++) { if (i >= 34) { rnd(); rnd(); rnd(); o.scale.setScalar(.001); o.position.set(x, y, z); o.updateMatrix(); spines.setMatrixAt(idx++, o.matrix); continue; } // loop22 spine 42->24 crowding
      const th = rnd() * Math.PI * 2, ph = Math.acos(1 - rnd() * 1.55);
      const d = V(Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th));
      o.position.set(x + d.x * .17, y + d.y * .17, z + d.z * .17);
      o.quaternion.setFromUnitVectors(up, d); o.scale.setScalar(.8 + rnd() * .5);
      o.updateMatrix(); spines.setMatrixAt(idx++, o.matrix); }
    g.add(spines); }
  for (const [x, z, ry] of [[-1.85, 3.55, .6], [2.05, 3.7, 2.2]]) {
    const star = new THREE.Group(); star.position.set(x, -3.14, z); star.rotation.y = ry; g.add(star);
    const sm = matte('#4a6a9e', .85);
    const core = new THREE.Mesh(new THREE.SphereGeometry(.085, 13, 10), sm); core.scale.y = .45; star.add(core);
    for (let i = 0; i < 5; i++) { const arm = new THREE.Mesh(new THREE.CylinderGeometry(.028, .052, .3, 9), sm);
      const a = i / 5 * Math.PI * 2;
      arm.position.set(Math.cos(a) * .17, 0, Math.sin(a) * .17);
      arm.rotation.set(Math.sin(a) * Math.PI / 2, 0, -Math.cos(a) * Math.PI / 2 + Math.PI / 2);
      arm.rotation.order = 'YXZ'; arm.rotation.y = -a; arm.rotation.z = Math.PI / 2; arm.scale.y = 1; star.add(arm); } }

  // ── loop2 pasir foreground wide: gundukan, petak lamun rendah, rubble besar,
  // cangkang/bintang, cabang karang mati di tepi bawah frame (bukan lane aktor) ──
  for (const [x, z, r] of [[-3.2, 4.9, 1.0], [3.2, 4.85, .95], [-1.6, 5.35, .8], [1.8, 5.3, .75]]) {
    const geo = new THREE.SphereGeometry(r, 26, 16), pp = geo.attributes.position;
    for (let i = 0; i < pp.count; i++) { const px = pp.getX(i), py = pp.getY(i), pz = pp.getZ(i);
      const n = 1 + Math.sin(px * 9.1 + z * 3) * .10 + Math.sin(py * 13.7 + px * 5.3) * .07 + Math.sin(pz * 11.3 + x) * .08;
      pp.setXYZ(i, px * n, py * n, pz * n); }
    geo.computeVertexNormals();
    const mound = mesh(geo, new THREE.MeshStandardMaterial({ map: sandTexHard, roughness: .97, envMapIntensity: .35 }), x, -3.38, z); // loop40iter8 mound tekstur keras bottom
    mound.scale.set(1.45, .16, .85); mound.rotation.y = x * .7; }
  { const fgGeo = new THREE.IcosahedronGeometry(.085, 1); // loop33 fg radius geo .085 efektif <=.09 { const fp = fgGeo.attributes.position; for (let vi = 0; vi < fp.count; vi++) { const n = 1 + (fbm(fp.getX(vi) * 9.1 + 3.7, fp.getY(vi) * 9.1 + fp.getZ(vi) * 7.0, 3) - .5) * .42; fp.setXYZ(vi, fp.getX(vi) * n, fp.getY(vi) * n * .82, fp.getZ(vi) * n); } fgGeo.computeVertexNormals(); } // loop30 fg bentuk batu terdisplace bukan bola faset
    const fgRub = new THREE.InstancedMesh(fgGeo, new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .97, flatShading: false, envMapIntensity: .4 }), 85); // loop30 fg smooth tampil 28
    const o = new THREE.Object3D();
    const fgPts = poisson2D(rng(23023), 85, 3.6, 1.7, (x, y) => .28 + Math.abs(x - 1.8) * .16, null); // loop23 variable-density rapat tengah
    const fgCols = ['#756a58', '#ab9d7e', '#7f725e', '#98876b'].map(hx => new THREE.Color(hx)); // loop44 rubble warna pulih bottom kal4 iter5-7 ditolak
    for (let i = 0; i < 85; i++) { const [px, pz] = fgPts[i % fgPts.length];
      o.position.set(-2.45 + px * 1.36, -2.96 + rnd() * .04, 4.26 + pz * 1.00); // loop44 rubble y pulih bottom kal4 geometri iter5 ditolak
      o.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); // loop39iter5 fg rotasi pulih komentar telan kode
      o.scale.set((2.30 + rnd() * .90) * (i < 85 ? 1 : .002), (1.45 + rnd() * .75) * 1.05 * (i < 85 ? 1 : .002), (1.75 + rnd() * .70) * (i < 85 ? 1 : .002)); o.updateMatrix(); fgRub.setMatrixAt(i, o.matrix); // loop42 rubble pipih terkubur pecahan karang bukan bola
      fgRub.setColorAt(i, fgCols[i % 4]); }
    fgRub.receiveShadow = true; g.add(fgRub); }
  { const cl = seagrassClumps(3107, { clumps: 8, cap: 64 }); cl.group.position.set(0, -3.19, 3.55); g.add(cl.group); } // loop38 lamun terdaftar 177 tampil ~130
  for (const [x, z, ry] of [[-1.55, 4.55, .9], [1.25, 4.7, 2.6], [.15, 4.15, 1.7]]) {
    const star = new THREE.Group(); star.position.set(x, -3.10, z); star.rotation.y = ry; g.add(star);
    const sm = matte('#c46a3a', .85); // loop27 bintang fg kontras terbaca
    const core = new THREE.Mesh(new THREE.SphereGeometry(.10, 12, 9), sm); core.scale.y = .42; star.add(core);
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2;
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(.026, .055, .36, 8), sm); // loop27 lengan bintang terbaca
      arm.rotation.order = 'YXZ'; arm.rotation.y = -a; arm.rotation.z = Math.PI / 2;
      arm.position.set(Math.cos(a) * .19, 0, Math.sin(a) * .19); star.add(arm); } }
  for (const [x, y, z, r, col] of [[-2.65, -2.86, 2.55, .88, '#4a5a50'], [2.75, -2.92, 2.75, .80, '#52645a'], [0.15, -3.15, 4.35, 1.05, '#cbb98d']]) { // loop40iter3 crest bertekstur flat Kal3 pulih bottom sedang
    const geo = new THREE.SphereGeometry(r, 26, 18), pp = geo.attributes.position;
    for (let i = 0; i < pp.count; i++) { const px = pp.getX(i), py = pp.getY(i), pz = pp.getZ(i);
      const n = 1 + Math.sin(px * 9.7 + z * 4) * .17 + Math.sin(py * 13.1 + px * 7.3) * .12 + Math.sin(pz * 11.3 + x * 3) * .14 + Math.sin((px + pz) * 17.9) * .06;
      pp.setXYZ(i, px * n, py * n * .66, pz * n); }
    geo.computeVertexNormals();
    const rk = mesh(geo, new THREE.MeshStandardMaterial({ map: sandTexHard, color: col, roughness: .97, envMapIntensity: .35 }), x, y, z); rk.scale.set(1.25, .58, .9); rk.rotation.y = x * .8; } // loop40iter8 crest tekstur keras bottom
  grass(40, '#355244', 1.30, .44, .68, // loop40iter3 lamun fg gelap sedang bottom
    [[-2.6, 5.15, 2.4, .7], [2.6, 5.1, 2.4, .7], [0, 4.45, 3.4, .6 ]], .95); // loop39iter12 lamun fg 95% bottom Kal5
  // loop31 grass(16) dihapus: lamun terdaftar 18+55+40+rumpun<=64 <=180
  { const br31 = branchingCoral(3101, { stems: 6, depth: 3, cap: 360, scale: 1.20 }); // loop38 branching kiri-belakang lepas fan/table
    br31.group.position.set(-3.05, -3.18, .35); br31.group.rotation.y = .4; g.add(br31.group);
    const fan31 = seaFan(3102, { depth: 6, cap: 300, scale: 1.82 }); // loop38 fan PINDAH celah tengah lepas brain(-1.32,2.72) scale/cap sama
    fan31.group.position.set(.35, -3.18, -.55); fan31.group.rotation.y = .22; fan31.group.scale.set(1.18, 1.04, .55); g.add(fan31.group); // loop49 fan miring lattice organik bukan jaring datar table anemon beku
    const tab31 = tableCoral(3103, { r: .82, branchlets: 100 }); // loop38 table r.92 spec .85-.95 utuh lepas anemon(2.55,1.15)
    tab31.group.position.set(.84, -2.92, .92); tab31.group.rotation.y = 1.1; tab31.group.rotation.z = .10; g.add(tab31.group); // loop44 table masuk scene cakram strut foot pasir
    for (const [sd, x, z, r] of [[3204, -3.3, 2.6, .40], [3304, 3.35, 2.45, .36]]) {
      const rk = rockCoral(sd, { r }); rk.group.position.set(x, -3.05, z); g.add(rk.group); } } // loop31 tiga bentuk hero uji31 ganti dead2/meja cakram
  for (const [x, z, ry] of []) { // loop33 dead fg dihapus ganti hero midground
    const dead = new THREE.Group(); dead.position.set(x, -3.18, z); dead.rotation.y = ry; g.add(dead);
    const dm = matte('#e0d2a8', .94);
    for (let i = 0; i < 7; i++) { const br = new THREE.Mesh(new THREE.CylinderGeometry(.018, .034, .62, 7), dm);
      br.position.set((rnd() - .5) * .5, .24, (rnd() - .5) * .3);
      br.rotation.set((rnd() - .5) * .9, 0, (rnd() - .5) * 1.1); br.receiveShadow = true; dead.add(br); } }

  // ── punggungan karang 2 tingkat penutup horizon (haze makin pucat) ──
  for (const [z, y, col, s] of [[-4.4, -3.12, '#2e545c', 1], [-6.8, -2.95, '#3a666e', 1.45]]) // loop39iter2 ridge gelap kontras Kal5/7
    for (let i = 0; i < 11; i++) { const x = -10 + i * 2.0 + (rnd() - .5);
      const geo = new THREE.SphereGeometry((1.05 + rnd() * .65) * s, 20, 14), pp = geo.attributes.position;
      for (let j = 0; j < pp.count; j++) { const n = 1 + Math.sin(pp.getX(j) * 6.1 + i * 2.7) * .14
          + Math.sin(pp.getY(j) * 9.3 + pp.getZ(j) * 5.2) * .10 + Math.sin(pp.getX(j) * 17.3 + i) * .05;
        pp.setXYZ(j, pp.getX(j) * n, pp.getY(j) * n, pp.getZ(j) * n); }
      geo.computeVertexNormals();
      const b = mesh(geo, matte(col, .97), x, y + rnd() * .22, z + (rnd() - .5) * .8);
      b.scale.set(1.35, .40, .8); b.rotation.y = rnd() * 3; } // loop24 punggungan volume anti-pancake
  { // siluet kepala karang horizon 1 InstancedMesh (bukan 40 cone terpisah)
    const o = new THREE.Object3D(), hc = new THREE.Color(); // loop38 heads 4 geometri seed beda x7, warna acak desat bukan i%2
    for (let v = 0; v < 4; v++) { const headGeo = new THREE.SphereGeometry(1, 14, 10); { const hp = headGeo.attributes.position; for (let vi = 0; vi < hp.count; vi++) { const n = 1 + (fbm(hp.getX(vi) * 2.4 + 4.1 + v * 7.3, hp.getY(vi) * 2.4 + hp.getZ(vi) * 1.8 + v * 3.1, 3) - .5) * .26; hp.setXYZ(vi, hp.getX(vi) * n, hp.getY(vi) * n, hp.getZ(vi) * n); } headGeo.computeVertexNormals(); }
      const heads = new THREE.InstancedMesh(headGeo, matte('#ffffff', .97), 7);
      for (let j = 0; j < 7; j++) { const i = v * 7 + j, hgt = (.55 + rnd() * .80) * (1 - Math.abs(i - 13.5) / 24);
        o.position.set(-11.5 + i * .53 + (rnd() - .5) * .72, -1.78 + hgt / 2 + (rnd() - .5) * .30, -5.2 - rnd() * 2.4);
        o.scale.set(.55 + rnd() * 1.1, hgt * (.36 + rnd() * .30), .45 + rnd() * .45);
        o.rotation.set((rnd() - .5) * .25, rnd() * 3, (rnd() - .5) * .25);
        o.updateMatrix(); heads.setMatrixAt(j, o.matrix);
        heads.setColorAt(j, hc.set(['#3a6468', '#466e70', '#40686e', '#52787c'][Math.floor(rnd() * 4)]).multiplyScalar(.85 + rnd() * .3)); }
      heads.instanceMatrix.needsUpdate = true; if (heads.instanceColor) heads.instanceColor.needsUpdate = true;
      g.add(heads); } }
  // loop2 dinding teal: BUKAN bidang datar. Dua lapis siluet punggungan
  // ber-alpha tak rata (atas di bawah permukaan, tidak memotong langit/perahu),
  // gradasi kedalaman + kepala karang jauh; parallax antar lapis saat kamera arc.
  for (const [z, yTop, hgt, colTop, colBot, seedOff] of [
      [-9.5, -0.50, 3.4, '#55787e', '#37555c', 0], [-7.2, -0.95, 2.9, '#4a6e74', '#2f4f55', 37]]) { // loop39iter3 dinding abu-teal desat sat t18,60
    const wallTex = canvasTex(1024, 320, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      const topAt = x => h * .34 + Math.sin(x * .011 + seedOff) * h * .16
        + Math.sin(x * .0047 + seedOff * 2.1) * h * .18 + Math.sin(x * .031 + seedOff) * h * .07
        + Math.sin(x * .083 + seedOff * 3.7) * h * .035 - Math.max(0, Math.sin(x * .017 + seedOff)) ** 3 * h * .16;
      const gr = c.createLinearGradient(0, h * .1, 0, h);
      gr.addColorStop(0, colTop); gr.addColorStop(.55, colBot); gr.addColorStop(1, '#0e3542');
      c.fillStyle = gr; c.beginPath(); c.moveTo(0, h);
      for (let x = 0; x <= w; x += 8) c.lineTo(x, topAt(x));
      c.lineTo(w, h); c.closePath(); c.fill();
      // kepala karang / meja jauh menyembul di garis atas + tekstur bintik haze
      for (let i = 0; i < 70; i++) { const x = rnd() * w, bw = 18 + rnd() * 80, bh = 18 + rnd() * 66;
        c.fillStyle = `rgba(10,44,54,${.30 + rnd() * .40})`;
        c.beginPath(); c.ellipse(x, topAt(x) + bh * .18, bw, bh, 0, 0, 7); c.fill(); }
      for (let i = 0; i < 300; i++) { c.fillStyle = rnd() > .5 ? 'rgba(220,240,238,.05)' : 'rgba(16,44,52,.07)'; // loop27 speckle dinding declutter flat
        c.fillRect(rnd() * w, h * .3 + rnd() * h * .7, 2 + rnd() * 4, 2); }
      // shaft jauh pudar di dinding (bukan bidang rata)
      for (let i = 0; i < 7; i++) { const x = 60 + i * 145 + rnd() * 40;
        const sg = c.createLinearGradient(x, 0, x + 70, h);
        sg.addColorStop(0, 'rgba(240,248,225,.16)'); sg.addColorStop(1, 'rgba(240,248,225,0)');
        c.fillStyle = sg; c.beginPath(); c.moveTo(x, topAt(x)); c.lineTo(x + 34, topAt(x + 34));
        c.lineTo(x + 105, h); c.lineTo(x + 45, h); c.closePath(); c.fill(); } });
    const wall = mesh(new THREE.PlaneGeometry(36, hgt),
      new THREE.MeshBasicMaterial({ map: wallTex, transparent: true, depthWrite: false }), 0, yTop - hgt / 2, z);
    wall.receiveShadow = false; wall.renderOrder = 1; }

  // ── tali jangkar lepa turun ke pasir + batu jangkar ──
  { const rope = mesh(M.G.tube([[-.15, .05, 1.55], [-.42, -1.1, 1.35], [-.72, -2.3, 1.18], [-.95, -3.12, 1.05]], .02, 8),
      M.rope()); rope.castShadow = false;
    const stone = mesh(new THREE.IcosahedronGeometry(.3, 1), matte('#6e6a5e', .95), -.98, -3.08, 1.02);
    stone.scale.set(1.25, .62, .9); }

  // ── shaft cahaya skala karang: quad aditif miring, denyut beda fase ──
  const shaftTex = canvasTex(128, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, w, 0);
      gr.addColorStop(0, 'rgba(255,244,205,0)'); gr.addColorStop(.5, 'rgba(255,244,205,.85)'); gr.addColorStop(1, 'rgba(255,244,205,0)');
      c.fillStyle = gr; c.fillRect(0, 0, w, h);
      const gv = c.createLinearGradient(0, 0, 0, h);
      gv.addColorStop(0, 'rgba(0,0,0,0)'); gv.addColorStop(1, 'rgba(0,0,0,1)');
      c.globalCompositeOperation = 'destination-out'; c.fillStyle = gv; c.fillRect(0, 0, w, h); });
  const shafts = [];
  for (let i = 0; i < 7; i++) { const m = new THREE.MeshBasicMaterial({ map: shaftTex, transparent: true,
      opacity: .1, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(.55 + (i % 3) * .3, 3.4), m);
    sh.position.set(-3.4 + i * 1.15, -1.55, .35 + (i % 2) * .75);
    sh.rotation.z = .14; sh.renderOrder = 4; g.add(sh); shafts.push({ sh, m, ph: i * 1.37 }); }

  // ── marine snow ±220 partikel ──
  let snow;
  { const n = 240, pos = new Float32Array(n * 3); // loop27 marine snow declutter caption/flat
    for (let i = 0; i < n; i++) { pos[i * 3] = -6 + rnd() * 12; pos[i * 3 + 1] = -3.1 + rnd() * 3.1; pos[i * 3 + 2] = -1.5 + rnd() * 6.5; }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    snow = new THREE.Points(geo, new THREE.PointsMaterial({ color: '#cfe0da', size: .016, transparent: true, opacity: .36, depthWrite: false })); // loop27 snow declutter bintik putih caption
    snow.renderOrder = 4; g.add(snow); }

  // loop17 penghapusan fg: siluet boulder/table/brain/anemone foreground tepi bawah dihapus (oval/bantal fg), lane bersih
  { const bdTex = canvasTex(512, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, '#7fa8ac'); gr.addColorStop(.45, '#5f8f96'); gr.addColorStop(1, '#47737e');
      c.fillStyle = gr; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 9; i++) { const x = 20 + i * 58; const sg = c.createLinearGradient(x, 0, x + 60, h);
        sg.addColorStop(0, 'rgba(240,248,225,.20)'); sg.addColorStop(1, 'rgba(240,248,225,0)');
        c.fillStyle = sg; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 26, 0); c.lineTo(x + 86, h); c.lineTo(x + 40, h); c.closePath(); c.fill(); }
      c.fillStyle = 'rgba(52,84,88,.55)';
      for (let i = 0; i < 26; i++) { const x = (i * 83) % w, bw = 40 + (i * 37) % 90, bh = 22 + (i * 29) % 48;
        c.beginPath(); c.ellipse(x, h - bh * .3, bw, bh, 0, 0, 7); c.fill(); }
      for (let i = 0; i < 220; i++) { c.fillStyle = i % 2 ? 'rgba(235,245,240,.08)' : 'rgba(40,70,76,.07)'; // loop27 speckle backdrop declutter flat
        c.fillRect((i * 197) % w, (i * 89) % h, 2, 2); }
      c.strokeStyle = 'rgba(240,248,230,.16)'; c.lineWidth = 2; // loop23 caustic backdrop lembut
      for (let i = 0; i < 20; i++) { const x = (i * 113) % w, y = (i * 61) % h; // loop27 caustic backdrop declutter
        c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 16, y - 6, x + 36, y + 2); c.stroke(); } });
    const bd = new THREE.Mesh(new THREE.PlaneGeometry(36, 7.5), new THREE.MeshBasicMaterial({ map: bdTex, fog: false }));
    bd.position.set(0, .7, -7.5); g.add(bd); }
  const brainTop = V(-1.32, brainHero.position.y + .50 * brainHero.scale.y + .01, 2.72); // loop24 brainTop terhitung puncak hero +-0,03
  function update(t) {
    const calm7 = 1 - .88 * Math.min(1, Math.max(0, (t - 20.30) / .25)) * Math.min(1, Math.max(0, (21.05 - t) / .25));
    enhalus.rotation.z = Math.sin(t * .9) * .018 * calm7; thalassia.rotation.z = Math.sin(t * 1.15 + 1) * .014 * calm7;
    anemone.scale.setScalar(.82); // loop45 anemon terbaca diam hold kal7
    const clamClose = .55 - .3 * (ss(seg(t, 15.9, 16.5)) - ss(seg(t, 17.2, 17.9)));
    clamShells[0].rotation.x = -clamClose; clamShells[1].rotation.x = clamClose;
    for (const s of shafts) s.m.opacity = .05 + .03 * calm7 * (0.5 + 0.5 * Math.sin(t * .7 + s.ph)); // loop23 shaft pulih sebagian
    snow.position.set(Math.sin(t * .11) * .22 * calm7, Math.sin(t * .07) * .1 * calm7, 0);
  }
  return { group: g, update, brainTop, anemonePos: V(1.52, -2.72, 1.92) }; // loop46 anemonePos segaris badut
}
