// sets/village.js — DUNIA KAMPUNG Bajo rebuild dari nol (world_village.md §2–3).
// 9 rumah panggung bernama fungsi (2 baris), jetty per-bilah + jembatan cabang,
// rak jemur ikan, jemuran pakaian, warung, rumah perahu, surau kecil, gudang
// kopra, tanah kering tetangga darat + kebun, mangrove + bukit haze penutup
// horizon. Air y=0, jetty dek y=1,35 z=−3,4, rumah depan z≈−7,5, belakang
// z≈−12,5. Papan diagram DILARANG — tidak ada di modul ini.
import * as THREE from 'three';
import * as M from '../kit/mat.js';
import { canvasTex, rng, poisson2D } from '../core/util.js'; // loop23 poisson exclusion
import { ikanJemur, keranjang, peti, tempayan, karung, kano, kacamata } from '../props/bajo_props.js';
const { G } = M, V = (x, y, z) => new THREE.Vector3(x, y, z);
const mesh = (g, m, cast = true) => { const o = new THREE.Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; return o; };
const bx = (w, h, d, m, r = .012) => mesh(G.boxUV(G.rbox(w, h, d, r)), m);
const put = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
const cyl = (r0, r1, h, m, seg = 10) => mesh(new THREE.CylinderGeometry(r0, r1, h, seg), m);
const tube = (pts, r, m) => mesh(G.tube(pts, r, 7), m);

export function buildVillage(ctx) {
  const g = new THREE.Group(); g.name = 'kampung_bajo';
  const R = rng(1912);
  const anim = { fish: [], laundry: [], chicken: null, farBoat: null, lanternGlow: [], signs: [], foam: [], ripples: [], surfFish: [], buoys: [], nets: [], refl: [] };
  const named = [];
  const postM = M.timber('#9a7a52', { tile: 1.1, worn: .25 }), darkWood = M.timber('#7a5c38', { tile: .9, worn: .25 }); // loop23 crowding tiang kampung lembut
  const deckM = [M.wood({ col: '#c4a06e', boards: 2, tile: 4.6, worn: .36, gap: .075 }), M.wood({ col: '#b8945e', boards: 2, tile: 4.6, worn: .36, gap: .075, seed: 7 }), M.wood({ col: '#cfae7c', boards: 2, tile: 4.6, worn: .36, gap: .075, seed: 11 })]; // loop33iter4 seam dek tepi bawah Kal17 kuat
  const kal13Blockers = [];
  const DECK = 1.35;

  // ── JETTY per-bilah ──
  const jetty = new THREE.Group(); g.add(jetty); named.push('jetty per-bilah ±40 bilah', 'tiang pancang 2 baris + bracing silang', 'bollard + tali tambat', 'tangga air ×2', 'jembatan cabang');
  for (let i = 0; i < 20; i++) { const x = -7.6 + i * .80;
    jetty.add(put(bx(.786, .07, 2.4, deckM[i % 3], .008), x, DECK + (R() - .5) * .014, -3.4)); } // loop23 celah bilah jetty sempit crowding turun
  for (const zz of [-2.32, -4.48]) jetty.add(put(bx(15.6, .16, .14, darkWood), 0, DECK - .12, zz));            // balok tepi
  for (let i = 0; i < 9; i++) { const x = -7.4 + i * 1.85;
    for (const zz of [-2.5, -4.3]) jetty.add(put(cyl(.085, .1, 2.1, postM), x, .42, zz));
    if (i === 4) for (const zz of [-4.3]) { const br = bx(2.15, .07, .07, postM); // loop24 bracing jetty exclusion sisi/bawah                             // loop23 bracing separuh crowding sisi/bawah
      put(br, x + .92, .55, zz, 0, 0, (i % 2 ? 1 : -1) * .62); jetty.add(br); } }
  for (const x of [-6.8, -3.1, .9, 4.4, 7.1]) { const bol = cyl(.11, .13, .62, darkWood); put(bol, x, DECK + .28, -2.42); jetty.add(bol);
    const coil = mesh(new THREE.TorusGeometry(.15, .04, 8, 20), M.rope()); put(coil, x + .34, DECK + .06, -2.5, Math.PI / 2); jetty.add(coil);
    for (let wi = 0; wi < 1; wi++) { const wrap = mesh(new THREE.TorusGeometry(.125, .018, 6, 18), M.rope()); // loop24 wrap bollard satu
      put(wrap, x, DECK + .42 + wi * .07, -2.42, Math.PI / 2); jetty.add(wrap); if (x === -6.8) kal13Blockers.push(wrap); }
    if (x === -6.8) kal13Blockers.push(bol, coil); }
  for (const x of [-4.8, 5.6]) for (let s = 0; s < 5; s++)                                                     // tangga air turun ke +z
    jetty.add(put(bx(.78, .06, .3, deckM[s % 3]), x, DECK - .24 - s * .27, -2.05 + s * .3));
  // jembatan cabang ke baris rumah belakang
  for (let i = 0; i < 12; i++) jetty.add(put(bx(1.2, .06, .34, deckM[i % 3], .008), 3.2, DECK + .02 + (R() - .5) * .02, -4.75 - i * .38));
  for (let i = 0; i < 4; i += 2) for (const dx of [-.5, .5]) jetty.add(put(cyl(.07, .085, 2.0, postM), 3.2 + dx, .4, -5.2 - i * 1.35)); // loop24 tiang jembatan jarang
  // dressing lantai jetty (tepi jalur, fungsi jelas)
  const dress = [[-6.2, -4.25, () => tempayan(ctx, .95)], [-2.6, -4.3, () => karung(ctx)], [-2.15, -4.35, () => karung(ctx, '#9a8662')],
    [6.3, -4.3, () => peti(ctx, .58)], [6.3, -4.3, () => put(peti(ctx, .46), 0, .46, 0)], [-7.15, -2.6, () => keranjang(ctx, .3)],
    [2.2, -4.35, () => keranjang(ctx, .26)], [-5.9, -4.3, () => peti(ctx, .5)]];
  for (const [x, z, f] of dress) { const o = f(); o.position.x += x; o.position.y += DECK + .04; o.position.z += z; o.rotation.y = R() * 3; jetty.add(o); if (x === -7.15 && z === -2.6) kal13Blockers.push(o); }
  named.push('tempayan air', 'karung ×2', 'peti tumpuk', 'keranjang ikan jetty');

  // ── RUMAH PANGGUNG ──
  // papan ikon fungsi (tanpa teks): siluet cat di papan kecil tergantung eave
  function signBoard(kind, bg, fg) {
    // loop3: ukuran/style papan beda per fungsi (tabel loop3_kampung §4)
    const SZ = { glasses: [.52,.40], fish: [.42,.33], cup: [.40,.30], boat: [.44,.32], pot: [.41,.34], // loop13 sign kembali spec, hierarki fasad
      net: [.47,.33], dome: [.40,.36], shirt: [.50,.37], coconut: [.42,.31] }[kind] || [.46,.35];
    const STYLE = { fish: ['#c8a878','#7a4a26'], cup: ['#7a4a3a','#ffe9b8'], pot: ['#f0e8d4','#8a5a3a'],
      net: ['#c8a878','#5e6e4a'], dome: ['#f0e8d4','#7a9a84'], coconut: ['#6a5c48','#e2d4b8'] }[kind]; // loop7 kopi bukan tanda paling kontras
    if (STYLE) { bg = STYLE[0]; fg = STYLE[1]; }
    const tex = canvasTex(256, 192, (c, w, h) => { c.fillStyle = bg; c.fillRect(0, 0, w, h);
      // serat kayu + pudar cat tangan (bukan vektor generik)
      for (let i = 0; i < 26; i++) { c.strokeStyle = `rgba(80,54,28,${.05 + (i % 5) * .018})`; c.lineWidth = 1.4;
        c.beginPath(); c.moveTo(0, (i * 37) % h); c.lineTo(w, ((i * 37) % h) + ((i % 3) - 1) * 5); c.stroke(); }
      for (let i = 0; i < 4; i++) { c.fillStyle = 'rgba(255,244,214,.14)';
        c.beginPath(); c.ellipse((i * 71 + 40) % w, (i * 53 + 30) % h, 34, 15, i, 0, 7); c.fill(); }
      if (kind === 'pot' || kind === 'coconut') { c.strokeStyle = 'rgba(40,26,16,.8)'; c.lineWidth = 2.5;
        c.beginPath(); c.moveTo(w * .62, 0); c.lineTo(w * .58, h * .3); c.lineTo(w * .66, h * .52); c.stroke(); }
      c.strokeStyle = 'rgba(60,40,20,.55)'; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10);
      c.fillStyle = fg; c.strokeStyle = fg; c.lineWidth = 13; c.lineCap = 'round';
      const cx = w / 2, cy = h / 2;
      if (kind === 'glasses') { for (const dx of [-52, 52]) { c.beginPath(); c.arc(cx + dx, cy, 42, 0, 7); c.stroke(); }
        c.beginPath(); c.moveTo(cx - 12, cy - 8); c.lineTo(cx + 12, cy - 8); c.stroke();
        c.strokeStyle = '#b03a2a'; c.beginPath(); c.moveTo(cx - 94, cy - 30); c.lineTo(cx - 78, cy - 52); c.stroke(); }
      else if (kind === 'fish') { c.beginPath(); c.ellipse(cx - 12, cy, 72, 34, 0, 0, 7); c.fill();
        c.beginPath(); c.moveTo(cx + 52, cy); c.lineTo(cx + 102, cy - 38); c.lineTo(cx + 102, cy + 38); c.closePath(); c.fill();
        c.fillStyle = bg; c.beginPath(); c.arc(cx - 52, cy - 8, 8, 0, 7); c.fill();
        c.strokeStyle = fg; c.beginPath(); c.moveTo(cx - 12, cy - 78); c.lineTo(cx - 12, cy - 36); c.stroke(); }
      else if (kind === 'cup') { c.beginPath(); c.moveTo(cx - 52, cy - 6); c.lineTo(cx + 52, cy - 6); c.lineTo(cx + 38, cy + 58); c.lineTo(cx - 38, cy + 58); c.closePath(); c.fill();
        c.beginPath(); c.arc(cx + 66, cy + 24, 24, -1.2, 1.2); c.stroke();
        for (const dx of [-26, 22]) { c.beginPath(); c.moveTo(cx + dx, cy - 66); c.quadraticCurveTo(cx + dx - 18, cy - 38, cx + dx, cy - 18); c.stroke(); } }
      else if (kind === 'boat') { c.beginPath(); c.moveTo(cx - 88, cy + 18); c.lineTo(cx + 88, cy + 18); c.lineTo(cx + 52, cy + 56); c.lineTo(cx - 52, cy + 56); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(cx, cy + 14); c.lineTo(cx, cy - 66); c.lineTo(cx + 58, cy + 8); c.closePath(); c.fill();
        c.fillRect(cx - 96, cy + 70, 192, 9); }
      else if (kind === 'pot') { c.beginPath(); c.ellipse(cx, cy + 28, 62, 42, 0, 0, 7); c.fill(); c.fillRect(cx - 66, cy - 22, 132, 16);
        for (const dx of [-38, 0, 38]) { c.beginPath(); c.moveTo(cx + dx, cy - 76); c.quadraticCurveTo(cx + dx - 16, cy - 52, cx + dx, cy - 34); c.stroke(); } }
      else if (kind === 'net') { c.lineWidth = 7; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(cx + i * 30 - 44, cy - 62); c.lineTo(cx + i * 30 + 44, cy + 62); c.stroke();
          c.beginPath(); c.moveTo(cx + i * 30 + 44, cy - 62); c.lineTo(cx + i * 30 - 44, cy + 62); c.stroke(); }
        for (const dx of [-66, 0, 66]) { c.beginPath(); c.arc(cx + dx, cy - 70, 13, 0, 7); c.fill(); } }
      else if (kind === 'dome') { c.beginPath(); c.arc(cx, cy + 34, 58, Math.PI, 0); c.fill(); c.fillRect(cx - 78, cy + 34, 156, 34);
        c.beginPath(); c.arc(cx, cy - 44, 13, 0, 7); c.fill(); c.fillRect(cx - 4, cy - 34, 8, 18); }
      else if (kind === 'shirt') { c.beginPath(); c.moveTo(cx - 78, cy - 62); c.lineTo(cx + 78, cy - 62); c.stroke();
        c.beginPath(); c.moveTo(cx - 34, cy - 52); c.lineTo(cx - 74, cy - 8); c.lineTo(cx - 44, cy + 8); c.lineTo(cx - 44, cy + 62);
        c.lineTo(cx + 44, cy + 62); c.lineTo(cx + 44, cy + 8); c.lineTo(cx + 74, cy - 8); c.lineTo(cx + 34, cy - 52);
        c.quadraticCurveTo(cx, cy - 30, cx - 34, cy - 52); c.fill(); }
      else { c.beginPath(); c.arc(cx, cy + 6, 56, Math.PI * .08, Math.PI * 1.05); c.fill();
        c.fillStyle = bg; for (const [dx, dy] of [[-26, -6], [0, 8], [26, -6]]) { c.beginPath(); c.arc(cx + dx, cy + dy, 9, 0, 7); c.fill(); } } });
    const g2 = new THREE.Group();
    const board = mesh(G.rbox(SZ[0], SZ[1], .04, .015), new THREE.MeshStandardMaterial({ map: tex, roughness: .85 }));
    board.position.y = -.14 - SZ[1] / 2; g2.add(board);
    const asym = { fish:.05, pot:.06, coconut:.07, net:.03, shirt:.04, cup:.03, boat:.04 }[kind] || .02;
    for (const dx of [-SZ[0] * .32, SZ[0] * .32]) { const dy = -.14 - (dx > 0 ? asym : 0);
      g2.add(tube([[dx, 0, 0], [dx * .94, dy, 0]], .009, M.rope()));
      const knot = mesh(new THREE.SphereGeometry(.014, 8, 6), M.rope()); knot.position.set(dx * .94, dy, 0); g2.add(knot); }
    return g2;
  }
  const ROOF_WEAR = { 101:'patchL', 202:'bleach', 303:'patch2', 505:'soot', 606:'moss', 707:'neat', 808:'patch2' };
  function thatchM(hex, seed, wear) {
    const tex = canvasTex(512, 256, (c, w, h) => { c.fillStyle = hex; c.fillRect(0, 0, w, h);
      const RR = rng(seed);
      for (let i = 0; i < 140; i++) { const x = RR() * w, y = RR() * h, len = 26 + RR() * 60; // loop23 crowding thatch jarang lagi
        c.strokeStyle = RR() > .5 ? 'rgba(90,66,34,.09)' : 'rgba(255,240,205,.08)'; c.lineWidth = 1 + RR() * 1.2; // loop23 thatch lembut
        c.beginPath(); c.moveTo(x, y); c.lineTo(x + (RR() - .5) * 6, y + len); c.stroke(); }
      for (let i = 0; i < 7; i++) { const px = RR() * w, pw = 40 + RR() * 110;
        c.fillStyle = RR() > .5 ? 'rgba(96,64,30,.30)' : 'rgba(255,238,196,.26)';
        c.fillRect(px, RR() * h * .6, pw, 26 + RR() * 60); }
      for (let y = 0; y < h; y += 42) { c.fillStyle = 'rgba(70,48,22,.18)'; c.fillRect(0, y, w, 5); }
      if (wear === 'patchL' || wear === 'patch2') { c.fillStyle = 'rgba(96,72,40,.42)';
          c.beginPath(); c.ellipse(w * .28, h * .42, w * .17, h * .20, .2, 0, 7); c.fill();
          c.fillStyle = 'rgba(255,242,210,.34)'; c.beginPath(); c.ellipse(w * .74, h * .30, w * .12, h * .14, -.2, 0, 7); c.fill();
          if (wear === 'patch2') { c.fillStyle = 'rgba(255,242,210,.30)';
            c.beginPath(); c.ellipse(w * .55, h * .68, w * .14, h * .12, .1, 0, 7); c.fill(); } }
      else if (wear === 'bleach') for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(255,246,220,.24)';
          c.fillRect(w * (.08 + i * .16) + (i % 2) * 9, 0, 22 + (i % 3) * 10, h); }
      else if (wear === 'soot') { const sg2 = c.createLinearGradient(0, 0, 0, h * .5);
          sg2.addColorStop(0, 'rgba(46,36,28,.55)'); sg2.addColorStop(1, 'rgba(46,36,28,0)');
          c.fillStyle = sg2; c.fillRect(0, 0, w, h * .5); }
      else if (wear === 'moss') { c.fillStyle = 'rgba(104,128,74,.45)';
          c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w; x += 24) c.lineTo(x, h - 30 - Math.abs(Math.sin(x * .05)) * 26);
          c.lineTo(w, h); c.closePath(); c.fill(); }
      const gr = c.createLinearGradient(0, h * .78, 0, h);
      gr.addColorStop(0, 'rgba(70,50,26,0)'); gr.addColorStop(1, 'rgba(70,50,26,.45)');
      c.fillStyle = gr; c.fillRect(0, h * .78, w, h * .22); }, { repeat: true });
    tex.repeat.set(.3, 1.35); // loop23 skala thatch besar lagi
    return new THREE.MeshStandardMaterial({ map: tex, roughness: .96, envMapIntensity: .55 }); }
  function sengM(hex, seed) {
    const tex = canvasTex(512, 256, (c, w, h) => { c.fillStyle = hex; c.fillRect(0, 0, w, h); const RR = rng(seed);
      for (let i = 0; i < 6; i++) { const x = i * w / 6; c.fillStyle = 'rgba(60,70,72,.11)'; c.fillRect(x, 0, 7, h); // loop23 seng lembut
        c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(x + 9, 0, 5, h); } // loop23 seng lembut
      c.fillStyle = 'rgba(60,70,72,.30)'; c.fillRect(0, h * .52, w, 5);
      for (let i = 0; i < 24; i++) { c.fillStyle = 'rgba(150,90,50,.25)'; const x = RR() * w; c.fillRect(x, RR() * h * .5, 4, 30 + RR() * 80); }
      c.fillStyle = 'rgba(40,48,50,.6)'; for (let i = 0; i < 12; i++) { c.beginPath(); c.arc(20 + i * 42, h * .52 + 14, 3, 0, 7); c.fill(); } }, { repeat: true });
    tex.repeat.set(1.35, .8); // loop23 skala seng besar lagi
    return new THREE.MeshStandardMaterial({ map: tex, roughness: .5, metalness: .25, envMapIntensity: 1.1 }); }
  function house({ x, z, w = 3.2, d = 2.6, floor = 1.55, wallH = 1.9, wall = '#bfe3da', roof = '#d8bd8f', pitch = .6,
                   rotY = 0, trim = '#f3e9c8', accent = '#7fa89c', plank = 'v', roofKind = 'rumbia', sign = 'fish',
                   fence = 'baluster', doorX = 0, name, porchKind = 'full', ridge = 'x', signX = null, stairX = null, batten = null, accentGelap = '#6e5e4a',
                   seedV = 101, battenGap = .40, railYs = null, skirtH = .30, curtainSide = -1,
                   flowerBox = true, doorOpen = null, signTilt = 0, lifeSigns = [] }) {
    const RV = rng(seedV);
    const h = new THREE.Group(); h.position.set(x, 0, z); h.rotation.y = rotY; h.name = name; named.push(name);
    // cat menang (rumah.md §2): painted .86 worn .22, kayu dasar pucat, papan 0,20 m
    const wallM = M.wood({ col: '#d8c8a8', boards: 2, tile: 5.0, worn: .04, painted: .96, paintCol: wall, gap: .008, // loop23 crowding dinding papan besar lembut
      rot: plank === 'h' ? Math.PI / 2 : 0, seed: Math.round(x * 10) + 40 });
    const roofM = roofKind === 'seng' ? sengM(roof, Math.round(z * 10) + 60) : thatchM(roof, Math.round(x * 13) + 61, ROOF_WEAR[seedV]);
    const R3 = rng(seedV + 3000);
    const trimM = M.timber(trim, { tile: 1.2, worn: .08 }), accentM = M.matte(accent, .8), battenM = batten ? M.timber(batten, { tile: 1.2, worn: .08 }) : trimM;
    wallM.envMapIntensity = 1.05;
    const top = floor + wallH;
    h.add(put(bx(w, wallH, d, wallM, .02), 0, floor + wallH / 2, 0));
    // skirting + batten vertikal + 2 rel: fasad terpotong sel <=0,5 m
    h.add(put(bx(w + .04, skirtH, d + .04, accentM), 0, floor + skirtH / 2, 0));
    for (let bxX = -w / 2 + .22; bxX < w / 2 - .08; bxX += battenGap * 3.4) // loop24 batten exclusion crowding
      h.add(put(bx(.07, wallH - .3, .05, battenM), bxX + (RV() - .5) * .025, floor + wallH / 2 + .12, d / 2 + .03));
    for (const ry of [(railYs || [.48, wallH - .34])[0]]) h.add(put(bx(w, .07, .05, battenM), 0, floor + ry, d / 2 + .03)); // loop24 rel fasad satu
    for (const sx of [-1, 1]) { for (let bz = -d / 2 + .24; bz < d / 2 - .08; bz += 1.5) // loop24 batten samping jarang
        h.add(put(bx(.05, wallH - .3, .07, battenM), sx * (w / 2 + .03), floor + wallH / 2 + .12, bz));
      for (const ry of [.48]) h.add(put(bx(.05, .07, d, battenM), sx * (w / 2 + .03), floor + ry, 0)); } // loop24 rel samping satu
    for (let sx2 = -w / 2 + .18; sx2 < w / 2; sx2 += 1.15) h.add(put(bx(.05, .3, .03, trimM), sx2, floor + .15, d / 2 + .035));
    // atap: rumbia serat berlapis / seng berusuk; ridge z = gable menghadap kamera
    const ridgeZ = ridge === 'z';
    const slope = ((ridgeZ ? w : d) / 2 + .46) / Math.cos(pitch), rise = Math.tan(pitch) * ((ridgeZ ? w : d) / 2 + .12);
    for (const s of [-1, 1]) {
      if (roofKind === 'seng') {
        const slab = ridgeZ ? bx(slope, .05, d + .58, roofM, .01) : bx(w + .55, .05, slope, roofM, .01);
        slab.castShadow = false;
        if (ridgeZ) put(slab, s * (w / 4 + .13), top + rise / 2 + .03, 0, 0, 0, -s * pitch);
        else put(slab, 0, top + rise / 2 + .03, s * (d / 4 + .13), s * pitch, 0, 0);
        h.add(slab);
        const ribM = M.matte(name.includes('perahu') ? '#8fa3a4' : '#9a8a6e', .45);
        const ribLen = ridgeZ ? d + .5 : w + .5;
        for (let rx = -ribLen / 2; rx <= ribLen / 2; rx += .58) { // loop24 rusuk seng jarang
          const rib = ridgeZ ? bx(slope * .96, .05, .04, ribM) : bx(.04, .05, slope * .96, ribM);
          rib.castShadow = false;
          if (ridgeZ) put(rib, s * (w / 4 + .13), top + rise / 2 + .065, rx, 0, 0, -s * pitch);
          else put(rib, rx, top + rise / 2 + .065, s * (d / 4 + .13), s * pitch, 0, 0);
          h.add(rib); }
        const rust = ridgeZ ? bx(.1, .09, d + .52, M.rust()) : bx(w + .5, .09, .1, M.rust());
        if (ridgeZ) put(rust, s * (w / 2 + .42), top + .02, 0, 0, 0, -s * pitch); else put(rust, 0, top + .02, s * (d / 2 + .42), s * pitch, 0, 0);
        h.add(rust);
      } else {
        const NL = 3; // loop24 lapis rumbia 3 crowding
        for (let li = 0; li < NL; li++) { const u = li / (NL - 1);
          const strip = bx(w + .58, .07, slope / NL + .16, roofM, .012); strip.castShadow = false;
          const zz = s * ((d / 2 + .44) - u * (d / 2 + .32)), yy = top + .02 + u * rise;
          put(strip, (R() - .5) * .03, yy, zz, s * pitch, 0, 0); h.add(strip); }
        if (s > 0) { let gapRun = 0;
          for (let fx = -w / 2 - .2; fx < w / 2 + .25; fx += .35) { // loop24 fringe eave jarang lebar
            const frH = seedV === 707 ? .20 : .13 + RV() * .19; const rotJ = (RV() - .5) * .16;
            const gapP = { 202:.14, 606:.16, 505:.10, 303:.08, 808:.07, 101:.06 }[seedV] || 0;
            if (gapRun < 3 && R3() < gapP) { gapRun++; continue; } gapRun = 0;  // eave ompong
            const fr = bx(.09, frH, .018, roofM); fr.castShadow = false;
            put(fr, fx, top - .08 - (frH - .20) / 2, d / 2 + .47, .12, 0, rotJ); h.add(fr); } }
      } }
    if (roofKind === 'seng') { // tambalan + talang eave depan/samping + pipa turun
      const patch = bx(.7, .02, .9, M.matte('#9db0ae', .55)); patch.castShadow = false;
      if (ridgeZ) put(patch, w / 4 + .1, top + rise / 2 + .09, .5, 0, 0, -pitch); else put(patch, -.6, top + rise / 2 + .09, d / 4 + .13, pitch, 0, 0);
      h.add(patch);
      const gutter = mesh(new THREE.CylinderGeometry(.05, .05, ridgeZ ? d + .6 : w + .6, 10, 1, true, 0, Math.PI), M.matte('#7a8a8c', .5));
      if (ridgeZ) put(gutter, w / 2 + .48, top - .02, 0, Math.PI / 2, 0, 0); else put(gutter, 0, top - .02, d / 2 + .48, 0, 0, Math.PI / 2);
      h.add(gutter);
      h.add(put(cyl(.03, .03, top - floor + .3, M.matte('#7a8a8c', .5), 8), w / 2 + .42, (top + floor) / 2, d / 2 + .42));
      named.push('talang seng + pipa turun'); }
    if (seedV === 101 || seedV === 808) { const patchP = bx(seedV === 101 ? .8 : .62, .03, seedV === 101 ? .5 : .42,
        M.matte(seedV === 101 ? '#b08c58' : '#e8dcc0', .95)); patchP.castShadow = false;
      put(patchP, seedV === 101 ? -.9 : .8, top + rise * .48, d / 4 + .20, pitch, 0, seedV === 101 ? .03 : -.04); h.add(patchP); }
    // fascia terang + garis bayangan eave (bayangan = garis, bukan selimut)
    h.add(put(bx(w + .6, { 303:.13, 202:.09, 606:.09, 808:.12, 404:.10, 909:.10 }[seedV] || .11, .04, seedV === 303 || seedV === 505 || seedV === 909 ? darkWood : seedV === 202 || seedV === 808 || seedV === 404 ? accentM : trimM), 0, top + .01, d / 2 + .46));
    { const shade = bx(w, .30, .015, new THREE.MeshStandardMaterial({ color: '#2e2418', roughness: 1, transparent: true, opacity: .38 }));
      shade.castShadow = false; put(shade, 0, top - .17, d / 2 + .012); h.add(shade); } // eaveShade potong bidang fasad
    const ridgeLen = ridgeZ ? d + .62 : w + .62;
    const ridgeBar = cyl(.06, .06, ridgeLen, darkWood);
    if (ridgeZ) put(ridgeBar, 0, top + rise + .05, 0, Math.PI / 2, 0, 0); else put(ridgeBar, 0, top + rise + .05, 0, 0, 0, Math.PI / 2);
    h.add(ridgeBar);
    for (let lx = -ridgeLen / 2 + .3; lx < ridgeLen / 2; lx += 1.9) { // loop24 lash ridge jarang
      const lash = mesh(new THREE.TorusGeometry(.075, .02, 6, 14), M.rope());
      if (ridgeZ) put(lash, 0, top + rise + .05, lx); else put(lash, lx, top + rise + .05, 0, 0, Math.PI / 2, 0);
      h.add(lash); }
    if (name === 'rumah ayah–anak') for (const sx of [-1, 1]) { const cross = bx(.05, .34, .05, darkWood);
      put(cross, sx * (w / 2 + .3), top + rise + .14, 0, 0, 0, sx * .5); h.add(cross); }
    if (ridgeZ) {
      const gShape = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, rise)]);
      for (const s of [-1, 1]) { const gab = mesh(new THREE.ExtrudeGeometry(gShape, { depth: .06, bevelEnabled: false }), wallM);
        gab.position.set(0, top, s > 0 ? d / 2 - .03 : -d / 2 - .03); h.add(gab); }
      const vent = mesh(new THREE.CircleGeometry(.175, 24), M.matte('#4a4038', .9), false);
      put(vent, 0, top + rise * .48, d / 2 + .045); h.add(vent);
      const ventRing = mesh(new THREE.TorusGeometry(.175, .022, 6, 24), trimM); put(ventRing, 0, top + rise * .48, d / 2 + .05); h.add(ventRing);
      h.add(put(bx(.035, .35, .03, trimM), 0, top + rise * .48, d / 2 + .055));
      h.add(put(bx(.35, .035, .03, trimM), 0, top + rise * .48, d / 2 + .055));
      named.push('gable depan + lubang angin berjeruji');
    } else {
      const gShape = new THREE.Shape([new THREE.Vector2(-d / 2, 0), new THREE.Vector2(d / 2, 0), new THREE.Vector2(0, rise)]);
      for (const s of [-1, 1]) { const gab = mesh(new THREE.ExtrudeGeometry(gShape, { depth: .06, bevelEnabled: false }), wallM);
        gab.rotation.y = Math.PI / 2; gab.position.set(s * (w / 2 - .03), top, 0); h.add(gab);
        for (const dx of [-.55, 0, .55]) { const bh = rise * (1 - Math.abs(dx) / (d / 2)) * .92;
          if (bh > .12) h.add(put(bx(.04, bh, .06, battenM), s * (w / 2 + .035), top + bh / 2, dx)); }
        const vent = mesh(new THREE.CircleGeometry(.17, 20), M.matte('#4a4038', .9), false);
        put(vent, s * (w / 2 + .04), top + rise * .45, 0, 0, s * Math.PI / 2, 0); h.add(vent); }
    }
    // teras + atap teras pitch landai + celah cahaya
    const tz = d / 2 + .55;
    h.add(put(bx(w * .94, .07, 1.18, deckM[1]), 0, floor - .02, tz));
    if (porchKind !== 'none') {
      const pw = porchKind === 'half' ? w * .55 : w * .94, px = porchKind === 'half' ? -w * .2 : 0;
      const pd = porchKind === 'narrow' ? .82 : 1.05;
      for (const dx of [px - pw / 2 + .18, px + pw / 2 - .18]) h.add(put(cyl(.05, .06, wallH + .55, trimM), dx, floor + (wallH + .55) / 2 - .12, tz + .42));
      let porchM = roofM;
      if (porchKind === 'canopy') { const ctex = canvasTex(256, 128, (c, cw, ch) => { let cx2 = 0;
          [32,24,38,28,34,26,36,30,8].forEach((wd, i) => { c.fillStyle = i % 2 ? (i % 4 === 1 ? '#b4654a' : '#a85a42') : (i % 4 === 0 ? '#e8dcc0' : '#dfd0ae');
            c.fillRect(cx2, 0, wd, ch); cx2 += wd; });
          c.save(); c.translate(150, 62); c.rotate(.12); c.fillStyle = '#e8dcc0'; c.fillRect(-34, -26, 68, 52);
          c.strokeStyle = 'rgba(90,60,30,.6)'; c.strokeRect(-34, -26, 68, 52); c.restore(); }, { repeat: true });
        ctex.repeat.set(1, 1); porchM = new THREE.MeshStandardMaterial({ map: ctex, roughness: .92, side: THREE.DoubleSide }); }
      if (porchKind === 'canopy' || roofKind === 'seng') {
        const slab = bx(pw, .04, pd + .18, porchM, .01); slab.castShadow = false;
        put(slab, px, top + .30, tz + .02, .14, 0, 0); h.add(slab);
      } else for (let li = 0; li < 3; li++) { const strip = bx(pw, .05, .48, roofM, .01); strip.castShadow = false;
        put(strip, px, top + .20 + li * .11, tz + .38 - li * .34, .16, 0, 0); h.add(strip); }
      const under = bx(pw, .02, pd, M.matte('#c9b48c', .95)); under.castShadow = false;
      for (const bxOff of [0]) { const beam = bx(.06, .06, pd, darkWood); beam.castShadow = false; put(beam, px + bxOff, top + .12, tz + .04, .14, 0, 0); h.add(beam); }
      put(under, px, top + .16, tz + .04, .14, 0, 0); h.add(under);
      if (porchKind === 'canopy') { let ti = 0;
        for (let fx = -pw / 2; fx < pw / 2; fx += .34 + (ti % 3) * .05, ti++) { // loop24 fringe canopy jarang
          if (ti === 4 || ti === 11) continue;   // segitiga hilang
          const tri = bx(.16, .13, .015, porchM); tri.castShadow = false;
          put(tri, px + fx, top + .12, tz + .58, .1, 0, .05 + (ti % 5) * .07); h.add(tri); } }
    }
    // pagar teras beda pola per rumah
    const railY = floor + .54, railZ = tz + .54;
    if (fence !== 'none') {
      h.add(put(bx(w * .9, .05, .05, trimM), 0, railY, railZ));
      if (fence === 'baluster' || fence === 'baluster11') { const n = fence === 'baluster11' ? 6 : 5; // loop24 baluster jarang
        for (let i = 0; i < n; i++) h.add(put(bx(.04, .54, .04, trimM), -w * .42 + i * (w * .84 / (n - 1)), floor + .27, railZ)); }
      else if (fence === 'rails') for (const dy of [.18, .36]) h.add(put(bx(w * .9, .04, .04, trimM), 0, floor + dy, railZ));
      else if (fence === 'xcross') for (let i = 0; i < 2; i++) for (const sgn of [-1, 1]) {
        const xb = bx(w * .26, .04, .04, trimM); put(xb, -w * .34 + i * w * .23, floor + .27, railZ, 0, 0, sgn * .62); h.add(xb); }
    }
    const stX = stairX === null ? w * .28 : stairX * w;
    if (stairX !== 99) { for (let s = 0; s < 4; s++) h.add(put(bx(.62, .055, .27, deckM[s % 3]), stX, floor - .28 - s * .3, tz + .74 + s * .26));
    const hand = tube([[stX - .36, floor + .62, tz + .6], [stX - .36, floor - .72, tz + 1.72]], .028, trimM); h.add(hand); }
    // tiang panggung terang + pita basah garis air + bracing
    for (const dx of [-w / 2 + .3, w / 2 - .3]) for (const dz of [-d / 2 + .3, d / 2 + .78]) { // loop24 tiang tengah exclusion
      h.add(put(cyl(.075, .09, floor + .5, postM), dx, (floor - .4) / 2, dz));
      h.add(put(cyl(.088, .095, .38, M.matte('#5e4a34', .6), 10), dx, .12, dz)); }
    for (const s of [1]) { const br = bx(w * .95, .06, .06, postM); put(br, 0, floor * .48, d / 2 + .78, 0, 0, s * .5); h.add(br); } // loop24 bracing kolong satu diagonal
    // jendela: kaca pucat (bukan lubang) + tirai + daun aksen/louver + kotak bunga
    const winM = new THREE.MeshStandardMaterial({ color: '#5d7d84', roughness: .18, envMapIntensity: 1.2 });
    const curtainM = M.matte('#f2e6cc', .95);
    const win = (wx, open, louver) => { const wg = new THREE.Group();
      const wv = rng(seedV + 4000 + Math.round((wx + 2) * 10))(); // RNG lokal, urutan R/RV utuh
      wg.position.set(wx, floor + wallH * (.54 + wv * .09), d / 2 + .03);
      wg.scale.setScalar(.88 + wv * .28);
      wg.add(put(bx(.66, .82, .05, trimM), 0, 0, 0)); wg.add(put(bx(.52, .68, .055, winM), 0, 0, .01));
      wg.add(put(bx(.26, .68, .06, curtainM), curtainSide * .13, 0, .014));      // tirai sisi per rumah
      wg.add(put(bx(.035, .68, .06, trimM), .02, 0, .016));
      const sh = new THREE.Group(); sh.position.set(-.36, 0, .04); sh.rotation.y = open ? -.8 : -.06;
      if (louver) for (let i = 0; i < 3; i++) { const lv = bx(.3, .13, .025, accentM); put(lv, -.15, -.24 + i * .24, 0, .5, 0, 0); sh.add(lv); } // loop24 louver 3 lebar
      else { const panel = bx(.3, .76, .03, accentM); panel.position.x = -.15; sh.add(panel);
        const rail2 = bx(.3, .06, .04, trimM); rail2.position.set(-.15, .2, .01); sh.add(rail2); }
      wg.add(sh);
      const sill = bx(.78, .05, .14, trimM); put(sill, 0, -.45, .05); wg.add(sill);
      if (flowerBox) { const box2 = bx(.6, .14, .16, accentM); put(box2, 0, -.56, .08); wg.add(box2);
        const flCols = seedV === 808 ? ['#f2eee2', '#e8dcc0', '#d8c8a8'] : ['#c97e6a', '#e0b8a0', '#a9bfa0'];
        for (let i = 0; i < 3; i++) { const fl = mesh(new THREE.SphereGeometry(.045 + RV() * .02, 8, 6), // loop24 bunga 3 besar
          M.matte(flCols[Math.floor(RV() * 3)], .9), false);
          put(fl, -.20 + i * .20 + (RV() - .5) * .04, -.46 + (RV() - .5) * .03, .1); wg.add(fl); } }
      else if (seedV % 2 === 0) { const pot = mesh(new THREE.CylinderGeometry(.07, .055, .12, 10), M.matte('#a86a4a', .9));
        put(pot, .24, -.50, .08); wg.add(pot); }   // pot kecil pengganti kotak bunga
      h.add(wg); };
    win(-w * .31, RV() > .35, sign === 'glasses' || sign === 'dome');
    win(w * .33, RV() > .5, sign === 'cup');
    // loop21 H3 tanpa jendela tengah wallpaper; recess jadi bukaan warung
    { const side = name === 'rumah perahu' ? 1 : -1; // jendela samping menghadap kamera
      const wg = new THREE.Group(); wg.position.set(side * (w / 2 + .03), floor + wallH * .58, 0); wg.rotation.y = side * Math.PI / 2; wg.scale.setScalar(.85);
      wg.add(put(bx(.66, .82, .05, trimM), 0, 0, 0)); wg.add(put(bx(.52, .68, .055, winM), 0, 0, .01));
      wg.add(put(bx(.26, .68, .06, curtainM), -.13, 0, .014));
      const sill2 = bx(.78, .05, .14, trimM); put(sill2, 0, -.45, .05); wg.add(sill2); h.add(wg); }
    // pintu aksen terbuka beda sudut + gagang kuningan
    const door = new THREE.Group(); door.position.set(doorX, floor, d / 2 + .03);
    door.add(put(bx(.72, 1.56, .05, trimM), 0, .78, 0)); door.add(put(bx(.58, 1.44, .055, M.matte('#4a4038', .9)), 0, .72, .01));
    const dp = new THREE.Group(); dp.position.set(-.29, 0, .05); dp.rotation.y = -(doorOpen ?? (0.35 + RV() * .65));
    const dpanel = bx(.56, 1.42, .04, accentM); dpanel.position.set(.28, .71, 0); dp.add(dpanel);
    for (const dy of [.35, 1.05]) { const dr = bx(.56, .07, .05, trimM); dr.position.set(.28, dy, .012); dp.add(dr); }
    const knob = mesh(new THREE.SphereGeometry(.035, 10, 8), M.brass()); knob.position.set(.5, .72, .05); dp.add(knob);
    door.add(dp); h.add(door);
    // papan ikon tergantung eave teras, berayun beda fase
    const sb = signBoard(sign, accent, '#f7ecd8');
    sb.position.set((signX === null ? -.36 : signX) * w, ridgeZ ? top - .32 : top + .02, ridgeZ ? d / 2 + .18 : tz + .62);
    sb.rotation.z = signTilt; h.add(sb);
    anim.signs.push({ g: sb, ph: x * 1.7 + z });
    named.push('papan ikon ' + sign);
    // ── tanda hidup spesifik per rumah (kampung_variasi §3, geometri kit) ──
    const fz = d / 2 + .055;
    for (const ls of lifeSigns) {
      if (ls === 'patch') { const pb = bx(.28, .9, .03, M.timber('#d8c8a8', { tile: .4, worn: .3 }));
        put(pb, -w / 2 + .32, floor + .85, fz, 0, 0, .035); h.add(pb);
        for (const [dx, dy] of [[-.1, .38], [.1, .38], [-.1, -.38], [.1, -.38]])
          h.add(put(cyl(.012, .012, .02, darkWood, 6), -w / 2 + .32 + dx, floor + .85 + dy, fz + .02, Math.PI / 2)); }
      else if (ls === 'peel') for (let i = 0; i < 3; i++) {
        const pe = bx(.22 + RV() * .18, .13 + RV() * .1, .012, M.matte('#d8c8a8', .95));
        pe.castShadow = false; put(pe, -w * .31 + (RV() - .5) * .3, floor + .55 + RV() * .25, fz, 0, 0, (RV() - .5) * .3); h.add(pe); }
      else if (ls === 'salt') { const st = bx(w * .9, .18, .015, new THREE.MeshStandardMaterial(
          { color: '#f2eee2', roughness: .95, transparent: true, opacity: .5 }));
        st.castShadow = false; put(st, 0, floor + .12, fz); h.add(st); }
      else if (ls === 'soot') { const so = bx(w * .55, .5, .012, new THREE.MeshStandardMaterial(
          { color: '#4a3a2c', roughness: 1, transparent: true, opacity: .42 }));
        so.castShadow = false; put(so, w * .18, top - .32, fz); h.add(so); }
      else if (ls === 'moss') { const mo = bx(w * .92, .25, .012, new THREE.MeshStandardMaterial(
          { color: '#6e8452', roughness: 1, transparent: true, opacity: .45 }));
        mo.castShadow = false; put(mo, 0, top - .16, fz); h.add(mo); }
      else if (ls === 'chalk') { const cb = bx(.52, .40, .03, M.matte('#454a44', .95)); // loop24 chalk pucat kecil bingkai
        put(cb, -w / 2 + .45, floor + 1.05, fz + .02, 0, 0, -.02); h.add(cb);
        for (let i = 0; i < 4; i++) { const ln = bx(.34 - (i % 2) * .1, .018, .01, M.matte('#e8e4da', .9));
          ln.castShadow = false; put(ln, -w / 2 + .42, floor + 1.2 - i * .1, fz + .045); h.add(ln); } }
      else if (ls === 'schedule') { const cb = bx(.35, .25, .025, M.matte('#e6dcc4', .95));
        put(cb, doorX + .62, floor + 1.25, fz + .015); h.add(cb);
        for (let i = 0; i < 5; i++) { const ln = bx(.24, .012, .01, M.matte('#6e5e4a', .9));
          ln.castShadow = false; put(ln, doorX + .62, floor + 1.34 - i * .045, fz + .035); h.add(ln); } }
      else if (ls === 'height') for (const hy of [.8, .95, 1.1, 1.25]) {
        const ln = bx(.14, .014, .01, M.matte('#5e4a34', .9)); ln.castShadow = false;
        put(ln, doorX + .46, floor + hy, fz + .01); h.add(ln); }
      else if (ls === 'sandals') for (let i = 0; i < 3; i++) for (const dx of [-.05, .05]) {
        const sd = bx(.09, .025, .24, M.matte(['#8a5a3a', '#4a6a72', '#b4654a'][i], .9));
        put(sd, -.42 + i * .34 + dx, floor + .045, tz + .78, 0, (RV() - .5) * .15); h.add(sd); }
      else if (ls === 'kelapa') for (let i = 0; i < 7; i++) {
        const kc = mesh(new THREE.SphereGeometry(.09 + RV() * .04, 11, 9),
          M.matte(i % 2 ? '#6e7a4a' : '#7a6242', .95));
        put(kc, -w / 2 + .35 + (i % 4) * .2, .16 + Math.floor(i / 4) * .15, tz + .35 + (RV() - .5) * .12); h.add(kc); }
      else if (ls === 'rust') for (let i = 0; i < 6; i++) {
        const rs = bx(.035, .5 + RV() * .5, .012, new THREE.MeshStandardMaterial(
          { color: '#9a5f3a', roughness: .9, transparent: true, opacity: .5 }));
        rs.castShadow = false; put(rs, -w / 2 + .3 + i * (w - .6) / 5, top - .45, fz); h.add(rs); }
      else if (ls === 'paintspots') for (const [dx, col] of [[-.5, '#2e6a72'], [.15, '#4a7a9a']]) {
        const ps = bx(.3, .22, .012, M.matte(col, .8)); ps.castShadow = false;
        put(ps, dx, floor + .38, fz, 0, 0, (RV() - .5) * .4); h.add(ps); }
    }
    { const pp6 = rng(seedV + 7000); // tambal papan fisik + paku (RNG lokal)
      for (let i = 0; i < 2; i++) { const pb = bx(.24 + pp6() * .2, .7 + pp6() * .5, .03, M.timber(i ? '#c9b48c' : '#b89a72', { tile: .4, worn: .35 }));
        put(pb, (pp6() - .5) * (w - .8), floor + .6 + pp6() * .7, fz, 0, 0, (pp6() - .5) * .06); h.add(pb);
        for (const dy of [-.3, .3]) h.add(put(cyl(.011, .011, .02, darkWood, 6), pb.position.x, pb.position.y + dy, fz + .02, Math.PI / 2)); } }
    if (lifeSigns.length) named.push('tanda hidup ' + name + ': ' + lifeSigns.join(','));
    g.add(h); return { g: h, floor, tz, w, d, top };
  }
  const H1 = house({ x: -4.88, z: -7.5, w: 3.3, d: 2.7, floor: 1.45, wallH: 1.95, rotY: -.04, wall: '#bfe3da', trim: '#f3e9c8', accent: '#7fa89c', roof: '#c98f5a', pitch: .60, sign: 'glasses', fence: 'baluster', doorX: .8, porchKind: 'full', signX: -.36, stairX: .28, accentGelap: '#5e8578', seedV: 101, battenGap: .40, skirtH: .30, curtainSide: -1, flowerBox: true, doorOpen: .55, lifeSigns: ['patch', 'peel'], name: 'rumah ayah–anak' });
  const H2 = house({ x: -1.55, z: -7.7, w: 2.9, d: 2.4, floor: 1.72, wallH: 1.80, rotY: .03, wall: '#f6d9a8', trim: '#c99a6b', accent: '#c97e52', plank: 'h', roof: '#b4654a', pitch: .58, sign: 'fish', fence: 'rails', doorX: -.7, porchKind: 'half', signX: .34, stairX: -.30, batten: '#b98a5a', accentGelap: '#9a6a42', seedV: 202, battenGap: .34, railYs: [.40, 1.52], skirtH: .24, curtainSide: 1, flowerBox: false, doorOpen: .25, signTilt: .07, lifeSigns: ['salt', 'soot'], name: 'rumah jemur ikan' });
  const H3 = house({ x: 2.15, z: -7.5, w: 4.0, d: 3.0, floor: 1.40, wallH: 2.10, rotY: 0, wall: '#d7e8b8', trim: '#d9c9a0', accent: '#b4654a', roof: '#d8b878', pitch: .56, sign: 'cup', fence: 'none', doorX: 1.2, porchKind: 'canopy', signX: -.38, stairX: 99, accentGelap: '#8a9a72', seedV: 303, battenGap: .46, railYs: [.56, 1.86], skirtH: .36, curtainSide: 1, flowerBox: false, doorOpen: 1.05, signTilt: -.05, lifeSigns: ['chalk'], name: 'warung' });
  const H4 = house({ x: 5.72, // loop20 kampung9 kanan masuk frame
 z: -7.7, w: 3.3, d: 3.1, floor: 1.85, wallH: 1.85, rotY: .05, wall: '#f4c6a5', trim: '#a87a5a', accent: '#7a9aa0', roof: '#aebfc0', roofKind: 'seng', pitch: .68, sign: 'boat', fence: 'xcross', doorX: 0, porchKind: 'narrow', ridge: 'z', signX: 0, stairX: -.38, accentGelap: '#b98a68', seedV: 404, battenGap: .44, railYs: [.44, 1.40], skirtH: .28, curtainSide: -1, flowerBox: false, doorOpen: .15, signTilt: .04, lifeSigns: ['paintspots', 'rust'], name: 'rumah perahu' });
  const H5 = house({ x: -6.35, z: -13.4, w: 3.2, d: 2.6, floor: 3.00, wallH: 1.90, rotY: -.05, wall: '#c3d9ec', trim: '#eef0e2', accent: '#7a9ab8', plank: 'h', roof: '#a87e52', pitch: .64, sign: 'pot', fence: 'baluster', doorX: -.7, porchKind: 'narrow', signX: .32, stairX: -.28, accentGelap: '#5e7a94', seedV: 505, battenGap: .38, railYs: [.52, 1.48], skirtH: .32, curtainSide: 1, flowerBox: false, doorOpen: .75, signTilt: -.08, lifeSigns: ['soot'], name: 'rumah dapur berasap' });
  const H6 = house({ x: -3.15, z: -13.3, w: 3.5, d: 2.5, floor: 2.87, wallH: 1.78, rotY: .02, wall: '#ead9b0', trim: '#b09a6e', accent: '#8a7a52', roof: '#8a9a72', pitch: .56, sign: 'net', fence: 'none', doorX: .9, porchKind: 'none', signX: -.34, stairX: 99, batten: '#a08a5e', accentGelap: '#6e5e3e', seedV: 606, battenGap: .50, railYs: [.42, 1.36], skirtH: .26, curtainSide: -1, flowerBox: false, doorOpen: .45, signTilt: .06, lifeSigns: ['salt', 'moss'], name: 'rumah jala' });
  const H7 = house({ x: .85, z: -13.4, w: 3.0, d: 2.9, floor: 3.23, wallH: 2.05, rotY: 0, wall: '#f4efdd', trim: '#a9bfa0', accent: '#a9bfa0', roof: '#8fae94', pitch: .72, sign: 'dome', fence: 'baluster11', doorX: 0, porchKind: 'full', signX: .30, stairX: 0, batten: '#8aa884', accentGelap: '#7a9474', seedV: 707, battenGap: .36, skirtH: .30, curtainSide: -1, flowerBox: false, doorOpen: .35, lifeSigns: ['sandals', 'schedule'], name: 'surau kecil' });
  const H8 = house({ x: 4.95, z: -13.3, w: 3.6, d: 2.8, floor: 3.17, wallH: 1.92, rotY: -.03, wall: '#f2c9bb', trim: '#f7ecd8', accent: '#c98a7a', plank: 'h', roof: '#c49a72', pitch: .58, sign: 'shirt', fence: 'xcross', doorX: 1.0, porchKind: 'full', signX: -.32, stairX: .30, accentGelap: '#a87a6a', seedV: 808, battenGap: .42, railYs: [.50, 1.54], skirtH: .34, curtainSide: 1, flowerBox: true, doorOpen: .65, signTilt: -.03, lifeSigns: ['patch', 'height'], name: 'rumah keluarga' });
  const H9 = house({ x: 7.85, z: -13.2, w: 3.3, d: 3.0, floor: 2.77, wallH: 2.00, rotY: .06, wall: '#dec49a', trim: '#8a6f4c', accent: '#8a6f4c', roof: '#b7a586', roofKind: 'seng', pitch: .62, sign: 'coconut', fence: 'rails', doorX: -.8, porchKind: 'none', ridge: 'z', signX: 0, stairX: 99, accentGelap: '#6e5638', seedV: 909, battenGap: .48, skirtH: .22, curtainSide: -1, flowerBox: false, doorOpen: .9, signTilt: .09, lifeSigns: ['kelapa', 'rust'], name: 'gudang kopra' });

  // dressing per fungsi rumah
  const at = (H, o, x, y, z, ry = 0) => { o.position.set(x, y, z); o.rotation.y = ry; H.g.add(o); return o; };
  { // H1 ayah: tombak bersandar, kacamata cadangan tergantung, keranjang, lentera teras
    const spear = new THREE.Group(); const shaft = cyl(.018, .024, 2.1, M.timber('#8a6a42', { tile: .5 })); spear.add(shaft);
    const tip = mesh(new THREE.ConeGeometry(.035, .3, 10), M.steel(.25)); tip.position.y = 1.18; spear.add(tip);
    put(spear, -1.35, H1.floor + .95, H1.tz + .3, .32, 0, .18); H1.g.add(spear);
    const spare = kacamata(ctx, { red: false }); spare.group.scale.setScalar(.82); put(spare.group, 1.28, H1.floor + 1.32, H1.d / 2 + .14); H1.g.add(spare.group);
    at(H1, keranjang(ctx, .3), -1.15, H1.floor + .02, H1.tz + .25);
    const lampM = new THREE.MeshStandardMaterial({ color: '#3a3226', emissive: '#ffb45e', emissiveIntensity: 0, roughness: .6 });
    const lamp = mesh(G.rbox(.15, .2, .15, .02), lampM); put(lamp, 1.42, H1.floor + 1.55, H1.tz + .45); H1.g.add(lamp);
    anim.lanternGlow.push(lampM); named.push('tombak bersandar teras', 'kacamata cadangan tanpa benang merah', 'lentera teras rumah ayah'); }
  { // H2 jemur: keranjang garam + timbangan gantung
    at(H2, keranjang(ctx, .27), 1.05, H2.floor + .02, H2.tz + .2);
    const salt = mesh(new THREE.ConeGeometry(.19, .13, 18), M.matte('#f2eee2', .95)); put(salt, 1.05, H2.floor + .32, H2.tz + .2); H2.g.add(salt);
    const beam = bx(.85, .035, .035, darkWood); put(beam, -.95, H2.floor + 1.62, H2.tz + .42, 0, 0, .06); H2.g.add(beam);
    for (const s of [-1, 1]) { H2.g.add(tube([[ -.95 + s * .4, H2.floor + 1.62, H2.tz + .42], [-.95 + s * .4, H2.floor + 1.28, H2.tz + .42]], .006, M.rope()));
      const pan = mesh(new THREE.CylinderGeometry(.16, .1, .045, 18), M.brass()); put(pan, -.95 + s * .4, H2.floor + 1.24, H2.tz + .42); H2.g.add(pan); }
    named.push('keranjang garam', 'timbangan gantung kuningan'); }
  { // H3 warung: counter, toples berderet, bangku, strip nama warna, gelas
    at(H3, put(bx(3.0, .78, .62, M.wood({ boards: 5, tile: 1, worn: .5 })), 0, 0, 0), -.3, H3.floor + .4, H3.tz + .34); // loop14 bukaan H3 counter maju terbaca
    const jarCols = ['#d98a1f', '#c23b2a', '#5e8a3a', '#9a8a9a', '#a88a7a', '#7a8a92']; // loop33 jar H3 isi jenuh kunyit cabai hijau
    jarCols.slice(0, 4).forEach((col, i) => { const jar = mesh(new THREE.CylinderGeometry(.075, .085, .24, 14),
      new THREE.MeshPhysicalMaterial({ color: col, roughness: .15, transparent: true, opacity: .82, envMapIntensity: 1.4 }));
      put(jar, [-1.18, -.80, -.38, .10][i], H3.floor + .93, H3.tz + .1); H3.g.add(jar);
      const lid = cyl(.082, .082, .03, darkWood, 14); put(lid, [-1.18, -.80, -.38, .10][i], H3.floor + 1.07, H3.tz + .1); H3.g.add(lid); });
    for (let i = 0; i < 3; i++) { const glass = mesh(new THREE.CylinderGeometry(.04, .032, .1, 12),
      new THREE.MeshPhysicalMaterial({ color: '#d8e6e2', roughness: .08, transparent: true, opacity: .5, envMapIntensity: 1.8 }), false);
      put(glass, .55 + i * .3, H3.floor + .85, H3.tz + .32); H3.g.add(glass); }
    at(H3, put(bx(2.2, .07, .34, deckM[0]), 0, 0, 0), -.1, H3.floor + .42, H3.tz + .78);
    for (const dx of [-1, .8]) at(H3, put(bx(.09, .42, .3, darkWood), 0, 0, 0), dx, H3.floor + .21, H3.tz + .78);
    const strip = bx(1.05, .34, .04, M.matte('#274b52', .7)); strip.name = 'warungBajo'; put(strip, -1.04, H3.floor + 2.34, H3.d / 2 + 1.18); H3.g.add(strip); // loop20 WARUNG geser kiri+susut utuh Kal10-12 // loop18 WARUNG maju lepas canopy utuh
    for (const dx of [-1.54, -0.54]) { const sp2 = cyl(.035, .04, .78, darkWood, 8); put(sp2, dx, H3.floor + 1.96, H3.d / 2 + 1.14); H3.g.add(sp2); } // loop18 tiang luar huruf
    { const wt = canvasTex(768, 144, (c, w, h) => { c.fillStyle = '#274b52'; c.fillRect(0, 0, w, h); c.strokeStyle = '#e8dcc0'; c.lineWidth = 6; c.strokeRect(8, 8, w - 16, h - 16); c.fillStyle = '#fff6e0'; c.textAlign = 'center'; c.font = '800 92px sans-serif'; c.fillText('WARUNG BAJO', w / 2, 100); });
      const wf = mesh(new THREE.PlaneGeometry(1.00, .32), new THREE.MeshStandardMaterial({ map: wt, color: '#c9c9c9', roughness: .75 }), false); // loop18
      put(wf, -1.04, H3.floor + 2.34, H3.d / 2 + 1.205); H3.g.add(wf); }
    { const recessTex = canvasTex(256, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h);
        gr.addColorStop(0, '#7a5a3a'); gr.addColorStop(1, '#4a3423'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 14; i++) { const x = (i * 67) % w, y = (i * 41) % h, r = 34 + (i % 4) * 16;
          const rg = c.createRadialGradient(x, y, 0, x, y, r);
          rg.addColorStop(0, i % 2 ? 'rgba(160,120,80,.20)' : 'rgba(40,26,16,.22)'); rg.addColorStop(1, 'rgba(0,0,0,0)');
          c.fillStyle = rg; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } });
      const recess = bx(3.05, 1.42, .06, new THREE.MeshStandardMaterial({ map: recessTex, roughness: .98 })); put(recess, -.35, H3.floor + 1.06, H3.d / 2 + .07); H3.g.add(recess); // loop31 recess gradasi frekuensi-rendah hidup bukan hex datar
      for (const sy of [1.28, 1.58]) { const sh24 = bx(2.30, .06, .26, M.matte('#a87e52', .9)); put(sh24, -.35, H3.floor + sy, H3.d / 2 + .20); H3.g.add(sh24); } // loop31 rak tepat dua tingkat tepi terang
      for (const dx of [-1.86, 1.16]) { const jamb = bx(.12, 1.46, .30, darkWood); put(jamb, dx, H3.floor + 1.06, H3.d / 2 + .14); H3.g.add(jamb); } const lintel = bx(3.14, .14, .30, darkWood); put(lintel, -.35, H3.floor + 1.72, H3.d / 2 + .14); H3.g.add(lintel); // loop26 kusen H3 depan dinding
    }
    for (let i = 0; i < 3; i++) { const jar2 = mesh(new THREE.CylinderGeometry(.15, .16, .48, 14), // loop33 jar hero r.15 h.48 rak bawah
      new THREE.MeshPhysicalMaterial({ color: jarCols[i], roughness: .15, transparent: true, opacity: .88, envMapIntensity: 1.4 }));
      put(jar2, -1.35 + i * .62, H3.floor + 1.52, H3.d / 2 + .48); H3.g.add(jar2); // loop33 jar H3 rak bawah 1.28 maju terbaca px
      const lid2 = cyl(.135, .135, .05, darkWood, 14); put(lid2, -1.35 + i * .62, H3.floor + 1.79, H3.d / 2 + .48); H3.g.add(lid2); } // loop33 tutup jar H3 rak bawah gelap
    { const jarR = mesh(new THREE.CylinderGeometry(.13, .14, .42, 14),
      new THREE.MeshPhysicalMaterial({ color: jarCols[3], roughness: .15, transparent: true, opacity: .88, envMapIntensity: 1.4 }));
      put(jarR, .55, H3.floor + 1.74, H3.d / 2 + .30, 0, 0, Math.PI / 2); H3.g.add(jarR);
      const lidR = cyl(.135, .135, .05, darkWood, 14); put(lidR, .79, H3.floor + 1.74, H3.d / 2 + .30, 0, 0, Math.PI / 2); H3.g.add(lidR); } // loop31 jar rebah menyentuh rak tutup ke kamera
    // loop24 rak depan dinding H3 dihapus (rak kini di dalam recess)
    const lampM3 = new THREE.MeshStandardMaterial({ color: '#3a3226', emissive: '#ffb45e', emissiveIntensity: 0, roughness: .6 });
    const lamp3 = mesh(G.rbox(.15, .2, .15, .02), lampM3); put(lamp3, 1.75, H3.floor + 1.75, H3.tz + .45); H3.g.add(lamp3);
    anim.lanternGlow.push(lampM3);
    named.push('counter warung', 'toples berderet ×6', 'rak toples dinding warung', 'lentera eave warung', 'gelas warung', 'bangku panjang warung'); }
  { // H4 rumah perahu: perahu terbalik di ganjalan kolong + ember cat + papan cadangan
    const up = kano(ctx, { col: '#7a5a3a', len: 3.6 }); up.group.rotation.z = Math.PI; up.group.position.set(0, .78, H4.tz + .55); up.group.scale.setScalar(.92); H4.g.add(up.group);
    for (const dx of [-1.1, 1.1]) at(H4, put(bx(.16, .62, .5, darkWood), 0, 0, 0), dx, .31, H4.tz + .55);
    const bucket = mesh(new THREE.CylinderGeometry(.15, .12, .26, 16), M.paint('#2e6a72', { rough: .5 })); put(bucket, 1.45, .14, H4.tz + .8); H4.g.add(bucket);
    for (let i = 0; i < 3; i++) { const plank = bx(1.9, .05, .24, deckM[i % 3]); put(plank, -1.25, .35 + i * .07, H4.tz + .75, 0, .12 * i, .5); H4.g.add(plank); }
    named.push('perahu terbalik diperbaiki', 'ember cat', 'papan cadangan'); }
  { // H5 dapur: cerobong + tumpukan kayu bakar
    const chim = bx(.34, 1.1, .34, M.matte('#8a7a68', .9)); put(chim, -1.0, H5.top + .75, -.4); H5.g.add(chim);
    anim.chimney = new THREE.Vector3(-6.9 - 1.0, H5.top + 1.35, -13.4 - .4); // loop19
    for (let i = 0; i < 9; i++) { const log = cyl(.055, .06, .85, M.timber('#7a5830', { tile: .4 }), 8);
      put(log, 1.15 + (i % 3) * .14, H5.floor + .08 + Math.floor(i / 3) * .12, H5.tz + .25, Math.PI / 2, 0, 0); H5.g.add(log); }
    const lean = bx(1.3, .05, 1.9, thatchM('#e0c298', 77)); lean.castShadow = false;
    put(lean, -1.85, H5.top + .1, 0, 0, 0, .3); H5.g.add(lean);
    named.push('cerobong dapur', 'tumpukan kayu bakar', 'lean-to dapur'); }
  { // H6 jala: jala terbentang + pelampung gabus berderet
    const netTex = canvasTex(256, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(60,58,48,.85)'; c.lineWidth = 2;
      for (let i = -8; i < 16; i++) { c.beginPath(); c.moveTo(i * 32, 0); c.lineTo(i * 32 + h, h); c.stroke(); c.beginPath(); c.moveTo(i * 32 + h, 0); c.lineTo(i * 32, h); c.stroke(); } }, { repeat: true });
    netTex.repeat.set(1.8, 1.25); // loop23 crowding jala kampung skala besar
    const net = mesh(new THREE.PlaneGeometry(2.5, 1.55, 12, 8), new THREE.MeshStandardMaterial({ map: netTex, transparent: true, alphaTest: .12, side: THREE.DoubleSide, roughness: .9 }), false);
    put(net, 0, H6.floor + 1.0, H6.tz + .62); H6.g.add(net); anim.net = net;
    { const RC = rng(606); let cx2 = -1.18;
      for (let i = 0; i < 8; i++) { if (i !== 4) { const cork = mesh(new THREE.SphereGeometry(.05, 10, 8),
          M.matte(i === 2 || i === 6 ? '#b8a888' : i % 2 ? '#b39a72' /* loop28 gabus gelap caption */ : '#c86a4a', .85));
        put(cork, cx2, H6.floor + 1.8, H6.tz + .62); H6.g.add(cork); }
        cx2 += .22 + RC() * .23; } }   // spasi .22-.45, 1 gabus hilang
    named.push('jala terbentang', 'pelampung gabus berderet'); }
  { // H7 surau: atap bertingkat + kubah mini + tempayan wudu + gayung
    const tier = bx(1.7, .5, 1.5, thatchM('#b9cbb2', 88));
    put(tier, 0, H7.top + .78, 0); H7.g.add(tier);
    for (const s of [-1, 1]) { const slab = bx(2.0, .06, 1.05, thatchM('#b9cbb2', 89)); slab.castShadow = false;
      put(slab, 0, H7.top + 1.22, s * .36, s * .62, 0, 0); H7.g.add(slab); }
    const dome = mesh(new THREE.SphereGeometry(.34, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), M.paint('#5e7a72', { rough: .4 }));
    put(dome, 0, H7.top + 1.42, 0); H7.g.add(dome);
    const finial = mesh(new THREE.SphereGeometry(.07, 12, 10), M.brass()); put(finial, 0, H7.top + 1.82, 0); H7.g.add(finial);
    at(H7, tempayan(ctx, .8), 1.35, .55, H7.tz + .5);
    const gayung = mesh(new THREE.CylinderGeometry(.09, .07, .11, 14), M.paint('#4a7a8a', { rough: .5 }));
    put(gayung, 1.62, 1.18, H7.tz + .5, 0, 0, .5); H7.g.add(gayung);
    named.push('kubah mini surau', 'tempayan wudu + gayung'); }
  { // H8 keluarga: ayam di teras (animasi mematuk di film)
    const chicken = new THREE.Group(); const cm = M.matte('#e8e0d0', .9);
    const body = mesh(new THREE.SphereGeometry(.13, 14, 10), cm); body.scale.set(1.25, 1, .85); body.position.y = .17; chicken.add(body);
    const headG = new THREE.Group(); headG.position.set(.15, .28, 0);
    const head = mesh(new THREE.SphereGeometry(.07, 12, 10), cm); headG.add(head);
    const comb = mesh(G.rbox(.05, .07, .02, .015), M.matte('#b03a2a', .8)); comb.position.set(0, .08, 0); headG.add(comb);
    const beak = mesh(new THREE.ConeGeometry(.025, .07, 8), M.matte('#c9a13b', .7)); beak.rotation.z = -Math.PI / 2; beak.position.set(.09, -.01, 0); headG.add(beak);
    chicken.add(headG);
    const tail = mesh(G.rbox(.16, .2, .03, .02), M.matte('#8a6a4a', .9)); put(tail, -.17, .28, 0, 0, 0, -.6); chicken.add(tail);
    for (const dz of [-.05, .05]) { const leg = cyl(.008, .008, .13, M.matte('#c9a13b', .8), 6); put(leg, .02, .06, dz); chicken.add(leg); }
    chicken.position.set(-1.2, H8.floor + .04, H8.tz + .3); H8.g.add(chicken);
    anim.chicken = { g: chicken, head: headG, x0: -1.2, z: H8.tz + .3, y: H8.floor + .04 };
    named.push('ayam teras rumah keluarga'); }
  { // H9 gudang: dinding anyaman, karung berderet, gerobak dorong
    const weave = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#dec49a'; c.fillRect(0, 0, w, h);
      for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { c.fillStyle = (x + y) % 2 ? '#c8aa76' : '#ecd6ac'; c.fillRect(x * 32, y * 32, 32, 32); } }, { repeat: true });
    weave.repeat.set(3, 1.6); // loop23 crowding anyaman kampung skala besar
    const panel = mesh(new THREE.PlaneGeometry(2.9, 1.7), new THREE.MeshStandardMaterial({ map: weave, roughness: .95 }));
    put(panel, 0, H9.floor + .95, H9.d / 2 + .03); H9.g.add(panel);
    for (let i = 0; i < 4; i++) at(H9, karung(ctx, i % 2 ? '#9a8662' : '#b09a72'), -1.15 + i * .62, H9.floor + .02, H9.tz + .3, i * .7);
    const cart = new THREE.Group(); cart.add(put(bx(1.15, .09, .62, deckM[2]), 0, .42, 0));
    const wheel = mesh(new THREE.TorusGeometry(.21, .035, 8, 22), darkWood); put(wheel, .45, .21, 0, 0, Math.PI / 2, 0); cart.add(wheel);
    for (const dz of [-.24, .24]) cart.add(tube([[.1, .42, dz], [-.75, .72, dz]], .025, darkWood));
    for (const dz of [-.24, .24]) cart.add(put(bx(.06, .4, .06, darkWood), -.42, .2, dz));
    put(cart, 1.55, H9.floor + .02, H9.tz + .55, 0, -.5, 0); H9.g.add(cart);
    named.push('dinding anyaman gudang', 'karung kopra berderet ×4', 'gerobak dorong kayu'); }

  // ── RAK JEMUR IKAN mengapit area pindai (jetty tepi belakang) ──
  function fishRack(x, z, ry, nFish, accentAt) {
    const rack = new THREE.Group(); rack.position.set(x, DECK, z); rack.rotation.y = ry;
    for (const dx of [-1.05, 1.05]) { rack.add(put(cyl(.035, .045, 1.75, M.timber('#a88a58', { tile: .5 })), dx, .87, 0));
      rack.add(tube([[dx, .05, -.42], [dx, 1.0, 0]], .024, postM)); rack.add(tube([[dx, .05, .42], [dx, 1.0, 0]], .024, postM)); }
    for (const yy of [1.62, 1.06]) rack.add(put(cyl(.028, .028, 2.35, M.timber('#a88a58', { tile: .5 })), 0, yy, 0, 0, 0, Math.PI / 2));
    const RF = rng(Math.round(x * 100) + 7000); let k = 0;
    const dryCols = ['#c8b490', '#bfae8e', '#d2be9c', '#b39a72', '#a8906e'];
    for (const yy of [1.62, 1.06]) for (let i = 0; i < Math.ceil(nFish / 2); i++) { k++;
      if (RF() < .14 && k !== accentAt) continue;              // slot kosong disengaja
      const fx = -0.92 + i * (1.84 / Math.max(1, Math.ceil(nFish / 2) - 1)) + (RF() - .5) * .1;
      const hang = new THREE.Group(); hang.position.set(fx, yy, 0);
      const ropeLen = .10 + RF() * .14;
      hang.add(tube([[0, 0, 0], [0, -ropeLen, 0]], .005, M.rope()));
      const fish = ikanJemur(ctx, dryCols[Math.floor(RF() * 5)], k === accentAt);
      fish.rotation.z = Math.PI / 2 + (RF() - .5) * .56; fish.rotation.y = (RF() - .5) * .7;
      fish.position.y = -.25 - ropeLen; fish.scale.setScalar(.78 + RF() * .30); hang.add(fish);
      rack.add(hang); anim.fish.push({ g: hang, ph: k * 1.37 + x }); }
    g.add(rack); named.push(`rak jemur ikan (${nFish} ikan)`); return rack;
  }
  fishRack(-2.55, -4.55, .06, 2, 1); fishRack(4.6, -4.55, -.05, 2, -1); // loop26 ikan jemur declutter objek

  // ── JEMURAN PAKAIAN antar rumah ──
  function laundry(a, b, cols) {
    const mid = a.clone().lerp(b, .5); mid.y -= .34;
    g.add(tube([a.toArray(), mid.toArray(), b.toArray()], .008, M.rope()));
    const RL = rng(Math.round(a.x * 100) + 3100);
    cols.forEach((col, i) => { const u = (i + .7) / (cols.length + .4);
      const p = a.clone().lerp(b, u); p.y -= Math.sin(u * Math.PI) * .34;
      const kind = i % 4, sc = .82 + RL() * .36;
      const dims = [[.5, .58], [.45, .9], [.46, .42], [.4, .6]][kind];   // kaos/sarung/celana/handuk
      const cloth = new THREE.Group();
      const cm = new THREE.MeshStandardMaterial({ color: col, roughness: .92, side: THREE.DoubleSide });
      const body = mesh(new THREE.PlaneGeometry(dims[0] * sc, dims[1] * sc, 6, 6), cm, false);
      body.position.y = -dims[1] * sc / 2; cloth.add(body);
      if (kind === 0) for (const sg of [-1, 1]) {                  // lengan kaos
        const sl = mesh(new THREE.PlaneGeometry(.16 * sc, .2 * sc), cm, false);
        sl.position.set(sg * .31 * sc, -.12 * sc, 0); sl.rotation.z = sg * .5; cloth.add(sl); }
      if (kind === 2) { const notch = mesh(new THREE.PlaneGeometry(.1 * sc, .22 * sc),
          new THREE.MeshStandardMaterial({ color: '#20242a', roughness: 1, side: THREE.DoubleSide }), false);
        notch.position.y = -.34 * sc; cloth.add(notch); }          // celah celana
      if (kind === 1 || kind === 3) for (const dx of [-.14, .14]) { // garis sarung/handuk
        const ln = mesh(new THREE.PlaneGeometry(.035, dims[1] * sc * .96),
          new THREE.MeshStandardMaterial({ color: '#e8dcc0', roughness: .95, side: THREE.DoubleSide }), false);
        ln.position.set(dx * sc, -dims[1] * sc / 2, .004); cloth.add(ln); }
      for (const dx of [-.16, .16]) { const pin = bx(.025, .07, .025, darkWood);
        pin.position.set(dx * sc, -.02, 0); cloth.add(pin); }      // jepitan
      cloth.position.copy(p); cloth.rotation.y = Math.atan2(b.x - a.x, b.z - a.z) + Math.PI / 2;
      g.add(cloth); anim.laundry.push({ g: cloth, ph: i * 1.9 + a.x }); });
    named.push('jemuran pakaian berkibar');
  }
  laundry(V(-3.1, 3.35, -6.2), V(-.6, 3.4, -6.3), ['#c86a5a', '#6a8a9a']); // loop26 laundry declutter, kain putih caption band hilang
  laundry(V(3.9, 3.35, -11.6), V(6.0, 3.3, -11.7), ['#c9a13b']); // loop26 laundry declutter
  laundry(V(-6.9, 3.7, -11.7), V(-4.3, 3.65, -11.8), []); // loop27 laundry jauh declutter flat
  // loop5: foreground jetty rendah (peti/keranjang/jala/tali) isi sepertiga bawah Kal12/14
  { const fgCols = ['#8a6a42', '#6e5638', '#7a5a3a', '#5e6a5a'];
    for (const [px23, pz23] of poisson2D(rng(23012), 3, 5.2, .7, (x, y) => .75 + Math.abs(x - 2.6) * .55, null)) { const i = Math.round(px23 * 2); const x = -2.6 + px23, z = -3.15 + pz23; // loop26 peti fg declutter 6->3 besar
      const crate = bx(.72, .36 + (i % 3) * .07, .5, M.timber(fgCols[i % 4], { tile: .35 }));
      put(crate, x, 1.35 + .17 + (i % 3) * .035, z, 0, (i % 3 - 1) * .22, 0); g.add(crate);
      const coil = mesh(new THREE.TorusGeometry(.13, .04, 8, 20), M.rope());
      coil.rotation.x = Math.PI / 2; coil.position.set(x + .48, 1.42, z + .3); g.add(coil); }
    for (const [x, z] of [[0.2, -2.65]]) { // loop24 foreground exclusion sisi: satu tumpukan tengah saja
      [[.28, 1.42, 0], [.22, 1.50, .7], [.17, 1.57, 1.4]].forEach(([rr, yy, ry], ii) => {
        const coil2 = mesh(new THREE.TorusGeometry(rr, .038, 8, 22), M.matte(ii % 2 ? '#46584c' : '#3a4a42', .95));
        coil2.rotation.set(Math.PI / 2, 0, ry); coil2.scale.y = .45; coil2.position.set(x + (ii - 1) * .07, yy, z + (ii % 2) * .08); g.add(coil2); });
      for (let i = 0; i < 3; i++) { const gb2 = mesh(new THREE.SphereGeometry(.042 + i * .009, 10, 8), M.matte(i % 2 ? '#b39a72' /* loop28 gabus gelap caption */ : '#c86a4a', .85));
        gb2.scale.y = .72; gb2.position.set(x - .38 + i * .36, 1.44, z + .34); g.add(gb2); } }
    { // loop23 jala gantung kolong dermaga tengah-bawah Kal12: tepi bawah dari benda, sisi exclusion
      const netTex23 = canvasTex(256, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(38,44,36,.92)'; c.lineWidth = 5;
        for (let i = -6; i < 12; i++) { c.beginPath(); c.moveTo(i * 48, 0); c.lineTo(i * 48 + h, h); c.stroke();
          c.beginPath(); c.moveTo(i * 48 + h, 0); c.lineTo(i * 48, h); c.stroke(); } }, { repeat: true });
      netTex23.repeat.set(1.6, 1);
      const net23 = mesh(new THREE.PlaneGeometry(1.65, .82, 10, 5),
        new THREE.MeshStandardMaterial({ map: netTex23, transparent: true, alphaTest: .12, side: THREE.DoubleSide, roughness: .9 }), false);
      put(net23, 0, .58, -2.42); g.add(net23); anim.nets.push({ g: net23, ph: 4.3 });
      g.add(tube([[-.92, 1.02, -2.42], [0, .94, -2.40], [.92, 1.02, -2.42]], .014, M.rope()));
      for (let i = 0; i < 4; i++) { const cork = mesh(new THREE.SphereGeometry(.062, 10, 8), M.matte(i % 2 ? '#b39a72' : '#c86a4a', .85)); // loop27 gabus jala gelap caption dropped
        cork.scale.y = .75; put(cork, -.72 + i * .48, .97 - Math.sin(i / 3 * Math.PI) * .07, -2.40); g.add(cork); }
      for (const dx of [-.55, .55]) { const kr = keranjang(ctx, .24); kr.position.set(dx, .10, -2.30); g.add(kr); } } }


  // ── TANAH KERING tetangga darat: kebun berlapis (fix4 kal13+rumah+tepi) ──
  { const land = new THREE.Group(); land.position.set(-9.6, 0, -5.2); g.add(land);
    const garden = new THREE.Group(); garden.position.set(9.6, 0, 5.2); land.add(garden); // anak = koordinat dunia
    const soilTex = canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#9a7a52'; c.fillRect(0, 0, w, h); const RR = rng(515);
      for (let i = 0; i < 800; i++) { c.fillStyle = ['#7a5c3a', '#b08c5c', '#c2a06e', '#6e7a4a'][i % 4]; // loop23 crowding tanah jarang
        c.beginPath(); c.ellipse(RR() * w, RR() * h, 2 + RR() * 3, 1.5 + RR() * 2, RR() * 3, 0, 7); c.fill(); }
      c.fillStyle = '#8d8578'; for (let i = 0; i < 90; i++) { c.beginPath(); c.ellipse(RR() * w, RR() * h, 3 + RR() * 5, 2 + RR() * 3, RR() * 3, 0, 7); c.fill(); }
      c.strokeStyle = '#5e7a4a'; c.lineWidth = 2; for (let i = 0; i < 140; i++) { const x = RR() * w, y = RR() * h;
        c.beginPath(); c.moveTo(x, y); c.lineTo(x + (RR() - .5) * 8, y - 6 - RR() * 8); c.stroke(); } }, { repeat: true });
    soilTex.repeat.set(2.6, 2.1); // loop23 skala tanah besar lagi
    const soilMat = new THREE.MeshStandardMaterial({ map: soilTex, bumpMap: soilTex, bumpScale: .035, roughness: 1 });
    const soilDark = soilMat.clone(); soilDark.color = new THREE.Color('#8a6a48');
    const mound = mesh(new THREE.SphereGeometry(2.6, 24, 14), soilMat); mound.scale.set(1.25, .34, 1); mound.position.y = .1; land.add(mound);
    garden.add(put(bx(1.1, .07, .8, M.sandMat ? M.sandMat() : M.matte('#d3ac72', .98)), -7.12, .66, -4.72, 0, .3, 0));
    // terrace + batu penahan
    const terrace = bx(3.1, .5, 2.3, soilMat); put(terrace, -8.55, .47, -4.05, 0, -.18, 0); garden.add(terrace);
    const stoneM = ['#8d8578', '#7a7264', '#9a9182'].map(c => M.matte(c, .95));
    for (let i = 0; i < 16; i++) { const st = mesh(new THREE.DodecahedronGeometry(.09 + R() * .07), stoneM[i % 3]);
      put(st, -9.7 + i * (2.6 / 15), .62, -2.95 + (R() - .5) * .12, R() * 3, R() * 3, 0); garden.add(st); }
    for (let i = 0; i < 10; i++) { const st = mesh(new THREE.DodecahedronGeometry(.09 + R() * .07), stoneM[i % 3]);
      put(st, -7.05 + (R() - .5) * .12, .62, -4.9 + i * .2, R() * 3, R() * 3, 0); garden.add(st); }
    // tanaman bernama
    const leafM = ['#527a4a', '#5a844e', '#4a7244', '#5e8a52'].map(c => M.matte(c, .92));
    const cabai = (x, z, y) => { const grp = new THREE.Group(); grp.position.set(x, y, z); garden.add(grp);
      grp.add(put(cyl(.012, .018, .34, M.timber('#6e5638', { tile: .3 }), 6), 0, .17, 0));
      for (let i = 0; i < 5; i++) { const lm = leafM[i % 3].clone(); lm.flatShading = true; const b = mesh(new THREE.SphereGeometry(.05 + R() * .028, 7, 5), lm, false); // loop14 daun cabai kecil berfaset, tokoh tidak terkubur
        b.scale.y = .8; put(b, (R() - .5) * .22, .38 + R() * .14, (R() - .5) * .22); grp.add(b); }
      for (let i = 0; i < 8; i++) { const f = mesh(new THREE.ConeGeometry(.026, .08, 7), M.matte(i % 2 ? '#d87a34' : '#c23b2a', .7), false);
        const a = i * 1.05; put(f, Math.cos(a) * .15, .34 + (i % 3) * .07, Math.sin(a) * .15, Math.PI, 0, 0); grp.add(f); } };
    const singkong = (x, z, y, hgt) => { const grp = new THREE.Group(); grp.position.set(x, y, z); garden.add(grp);
      grp.add(put(cyl(.016, .024, hgt, M.timber('#8a7350', { tile: .3 }), 7), 0, hgt / 2, 0));
      for (let i = 0; i < 4; i++) { const ring = mesh(new THREE.TorusGeometry(.026, .006, 5, 12), M.timber('#6e5638', { tile: .3 }), false);
        put(ring, 0, hgt * (.25 + i * .2), 0, Math.PI / 2); grp.add(ring); }
      for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2;
        grp.add(tube([[0, hgt, 0], [Math.cos(a) * .16, hgt + .1, Math.sin(a) * .16]], .008, leafM[3]));
        for (let j = 0; j < 5; j++) { const bl = bx(.20, .012, .045, leafM[j % 2]); bl.castShadow = false;
          put(bl, Math.cos(a) * .22, hgt + .12, Math.sin(a) * .22, 0, -a + (j - 2) * .38, -.35); grp.add(bl); } } };
    const talas = (x, z, y) => { const grp = new THREE.Group(); grp.position.set(x, y, z); garden.add(grp);
      for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + .4, hh = .4 + (i % 3) * .07;
        grp.add(tube([[0, 0, 0], [Math.cos(a) * .1, hh * .7, Math.sin(a) * .1], [Math.cos(a) * .2, hh, Math.sin(a) * .2]], .011, leafM[1]));
        const leaf = mesh(new THREE.CircleGeometry(.17, 9), new THREE.MeshStandardMaterial({ color: i % 2 ? '#5e8a52' : '#527a4a', roughness: .92, side: THREE.DoubleSide }), false);
        leaf.scale.set(.68 + (i % 3) * .18, .92 + (i % 2) * .32, 1); put(leaf, Math.cos(a) * .24, hh + .04, Math.sin(a) * .24, -.55 - (i % 3) * .18, -a, (i % 2) * .3); grp.add(leaf); } };
    // 3 bedengan diagonal + alur + isi
    const beds = [[-7.55, -2.80, 2.2, 'cabai', 10], [-7.90, -3.15, 1.9, 'singkong', 7], [-8.20, -3.45, 1.6, 'talas', 6]];
    for (const [cx, cz, len, kind, n] of beds) {
      const bed = bx(len, .14, .42, soilDark); put(bed, cx, .79, cz, 0, .62, 0); garden.add(bed);
      for (let s2 = 0; s2 < 5; s2++) { const strip = bx(len * .96, .03, .05, soilDark);
        const off = -.16 + s2 * .08; put(strip, cx + Math.sin(.62) * off, .87, cz + Math.cos(.62) * off, 0, .62, 0); garden.add(strip); }
      for (let i = 0; i < n; i++) { const u = (i / (n - 1) - .5) * (len - .3);
        const px = cx + Math.cos(.62) * u, pz = cz - Math.sin(.62) * u;
        if (kind === 'cabai') cabai(px, pz, .86); else if (kind === 'singkong') singkong(px, pz, .86, .55 + (i % 3) * .12); else talas(px, pz, .86); } }
    // parit + ember + cangkul + keranjang kebun + karung
    const ditch = bx(2.4, .03, .16, M.matte('#3f6a66', .15)); put(ditch, -7.62, .735, -3.14, 0, .62, 0); garden.add(ditch);
    { const ember = mesh(new THREE.CylinderGeometry(.13, .16, .26, 14), M.matte('#7a8a8c', .6));
      put(ember, -7.42, .85, -3.02); garden.add(ember);
      const wat = mesh(new THREE.CircleGeometry(.12, 14), M.matte('#3f6a66', .1), false);
      put(wat, -7.42, .96, -3.02, -Math.PI / 2); garden.add(wat);
      const hd = mesh(new THREE.TorusGeometry(.15, .012, 6, 18, Math.PI), M.iron()); put(hd, -7.42, .98, -3.02); garden.add(hd); }
    { const cangkul = new THREE.Group(); cangkul.position.set(-7.48, .72, -3.28); cangkul.rotation.set(-.18, 0, .62); garden.add(cangkul);
      cangkul.add(put(cyl(.02, .026, 1.05, M.timber('#8a6a42', { tile: .4 }), 8), 0, .52, 0));
      cangkul.add(put(bx(.26, .17, .03, M.iron()), 0, .02, .06, .5, 0, 0)); }
    { const kb = keranjang(ctx, .27, 'kebun'); kb.position.set(-7.28, .72, -3.62); kb.rotation.y = .5; garden.add(kb);
      const kr = karung(ctx); kr.position.set(-7.12, .72, -4.42); garden.add(kr);
      const tp = tempayan(ctx, .62); tp.position.set(-9.85, .72, -6.55); garden.add(tp); }
    // pagar foreground diagonal + pagar belakang rapat + gerbang anyaman
    const bamM = M.timber('#a88a58', { tile: .4 });
    for (let i = 0; i < 7; i++) { const post = cyl(.028, .034, .85, bamM, 7);
      put(post, -7.62 - i * .16, 1.125, -3.02 - i * .17, 0, 0, (R() - .5) * .1); garden.add(post); }
    garden.add(tube([[-7.62, 1.18, -3.02], [-8.58, 1.18, -4.04]], .02, postM));
    garden.add(tube([[-7.62, 1.44, -3.02], [-8.58, 1.44, -4.04]], .02, postM));
    const anyamanTex = canvasTex(256, 256, (c, w, h) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      c.fillStyle = (x + y) % 2 ? '#a8845a' : '#c8a76a'; c.fillRect(x * 32, y * 32, 32, 32); } }, { repeat: true });
    anyamanTex.repeat.set(2.3, 1.6); // loop23 crowding anyaman2 skala besar
    const anyamanMat = new THREE.MeshStandardMaterial({ map: anyamanTex, roughness: .95 });
    for (let i = 0; i < 13; i++) { const post = cyl(.032, .038, 1.18, bamM, 7);
      put(post, -11.64 + i * .34, 1.18, -6.35, 0, 0, (R() - .5) * .07); garden.add(post); }
    for (const ry of [.92, 1.22, 1.52]) garden.add(tube([[-11.7, ry, -6.35], [-7.5, ry, -6.35]], .02, postM));
    { const gate = bx(.62, .78, .04, anyamanMat); put(gate, -8.75, 1.12, -6.32, 0, -.22, 0); garden.add(gate); }
    // baris tanaman latar + semak cluster (bukan bola polos)
    for (let i = 0; i < 7; i++) singkong(-10.3 + i * .2, -6.05, .72, 1.05 + (i % 3) * .1);
    for (let i = 0; i < 8; i++) cabai(-8.15 + i * .115, -5.85, .66);
    for (let i = 0; i < 6; i++) talas(-9.9 + i * .18, -5.55, .78);
    for (let i = 0; i < 10; i++) { const wx = -11.4 + R() * 3.6, wz = -6.2 + R() * 1.6;
      if (wx > -8.2 && wz > -4.9) continue;
      for (let j = 0; j < 8; j++) { const b = mesh(new THREE.SphereGeometry(.10 + R() * .08, 9, 7), leafM[j % 3], false);
        b.scale.y = .75; put(b, wx + (R() - .5) * .45, .82 + R() * .22, wz + (R() - .5) * .35); garden.add(b); }
      for (let j = 0; j < 6; j++) { const fl = mesh(new THREE.SphereGeometry(.025, 7, 6),
        M.matte(['#e8dcc0', '#c86a5a', '#e0b84a'][j % 3], .9), false);
        put(fl, wx + (R() - .5) * .55, .95 + R() * .25, wz + .18); garden.add(fl); } }
    // kelapa pelepah beranak-daun
    const palm = (x, z, hgt, lean) => { const p = new THREE.Group(); p.position.set(x, .75, z); land.add(p);
      let px = 0, py = 0; for (let i = 0; i < 5; i++) { const segm = cyl(.09 - i * .012, .1 - i * .012, hgt / 5, M.timber('#8a7350', { tile: .4 }), 8);
        put(segm, px + lean * .12, py + hgt / 10, 0, 0, 0, -lean * .24); p.add(segm); px += lean * .24; py += hgt / 5; }
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, dx = Math.cos(a), dz = Math.sin(a);
        const pts = [[px, py + .1, 0], [px + dx * .8, py + .42, dz * .8], [px + dx * 1.55, py + .05, dz * 1.55]];
        p.add(tube(pts, .018, M.timber('#6e7a42', { tile: .3 })));
        for (let j = 0; j < 7; j++) { const u = .18 + j * .12;
          const bx0 = px + dx * 1.55 * u, by0 = py + .1 + Math.sin(u * Math.PI) * .34 - u * .08, bz0 = dz * 1.55 * u;
          for (const sgn of [-1, 1]) { const bl = bx(.36, .012, .05, leafM[(i + j) % 3]); bl.castShadow = false;
            put(bl, bx0 - dz * sgn * .14, by0 - .04, bz0 + dx * sgn * .14, sgn * .5, -a + sgn * .65, -.3); p.add(bl); } } }
      for (let i = 0; i < 5; i++) { const nut = mesh(new THREE.SphereGeometry(.11, 10, 8), M.matte(i % 2 ? '#7f8a4a' : '#6e7a42', .85));
        put(nut, px + Math.cos(i * 1.7) * .16, py - .12, Math.sin(i * 1.7) * .16); p.add(nut); } };
    palm(-1.55, -.85, 3.2, .45); palm(2.0, -1.5, 2.55, -.35);
    // rumpun pisang bertandan
    { const banana = new THREE.Group(); banana.position.set(-7.72, .62, -6.42); garden.add(banana);
      [2.2, 2.45, 2.7].forEach((hh, bi) => { const bx0 = (bi - 1) * .3;
        banana.add(put(cyl(.07, .11, hh, M.matte(bi % 2 ? '#7f9a5a' : '#6e8a52', .9), 9), bx0, hh / 2, (bi % 2) * .18, (bi - 1) * .1, 0, (bi - 1) * .12));
        for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + bi;
          for (let s2 = 0; s2 < 3; s2++) { const seg = bx(.48, .015, .30 - s2 * .05, leafM[(i + s2) % 3]); seg.castShadow = false;
            put(seg, bx0 + Math.cos(a) * (.35 + s2 * .42), hh + .22 - s2 * .2, Math.sin(a) * (.35 + s2 * .42), 0, -a, -.28 - s2 * .3); banana.add(seg); } } });
      for (let i = 0; i < 8; i++) { const pis = mesh(new THREE.ConeGeometry(.035, .16, 8), M.matte('#c9b84a', .8), false);
        put(pis, Math.cos(i * .8) * .12, 1.95 - (i % 3) * .09, Math.sin(i * .8) * .12, .6, 0, .5); banana.add(pis); }
      const jantung = mesh(new THREE.ConeGeometry(.07, .22, 9), M.matte('#8a4a52', .85), false);
      put(jantung, 0, 1.68, 0, Math.PI, 0, 0); banana.add(jantung); }
    // pondok kebun anyaman atap rumbia lean-to
    { const hut = new THREE.Group(); hut.position.set(-10.72, 0, -7.12); hut.rotation.y = .58; garden.add(hut);
      hut.add(put(bx(2.35, .09, 1.85, deckM[1]), 0, .78, 0));
      for (const dx of [-1.05, 1.05]) for (const dz of [-.8, .8]) hut.add(put(cyl(.055, .07, .85, postM, 8), dx, .42, dz));
      hut.add(put(bx(2.2, 1.35, .06, anyamanMat), 0, 1.50, -.87));
      for (const sx of [-1, 1]) hut.add(put(bx(.06, 1.35, 1.7, anyamanMat), sx * 1.07, 1.50, 0));
      hut.add(put(bx(.95, 1.35, .06, anyamanMat), -.58, 1.50, .87));
      hut.add(put(bx(.8, 1.3, .04, M.matte('#4a4038', .95)), .58, 1.48, .62));
      hut.add(put(bx(.44, .5, .03, M.timber('#e8dcc0', { tile: .4 })), -.58, 1.66, .91));
      hut.add(put(bx(.34, .4, .035, M.matte('#5d7d84', .25)), -.58, 1.66, .92));
      hut.add(put(bx(.17, .4, .04, M.matte('#f2e6cc', .95)), -.67, 1.66, .93));
      for (let li = 0; li < 4; li++) { const strip = bx(2.6, .05, .52, thatchM('#e2c69a', 91 + li), .01); strip.castShadow = false;
        put(strip, 0, 2.28 + li * .13, .78 - li * .34, -.34, 0, 0); hut.add(strip); }
      for (let fx = -1.25; fx < 1.3; fx += .11) { const fr = bx(.025, .16, .025, M.matte('#b8945e', .95)); fr.castShadow = false;
        put(fr, fx, 2.16 + (R() - .5) * .04, 1.02, .15, 0, (R() - .5) * .12); hut.add(fr); }
      for (const dx of [-1.05, 1.05]) hut.add(put(cyl(.045, .055, 1.5, postM, 8), dx, 1.55, .95));
      hut.add(tube([[-1.0, 2.02, .95], [1.0, 2.02, .95]], .01, M.rope()));
      for (let i = 0; i < 8; i++) { const ubi = mesh(new THREE.ConeGeometry(.045, .34, 8), M.matte('#a8845e', .9), false);
        put(ubi, -.85 + i * .24, 1.82, .95, Math.PI, 0, 0); hut.add(ubi); } }
    for (let i = 0; i < 14; i++) { const st2 = mesh(new THREE.DodecahedronGeometry(.07 + R() * .06), stoneM[i % 3]);
      put(st2, -9.6 + i * .22 + (R() - .5) * .1, .70, -2.62 - (i % 3) * .16, R() * 3, R() * 3, 0); garden.add(st2);
      const tuft = mesh(new THREE.ConeGeometry(.09, .30, 7), leafM[i % 3], false);
      put(tuft, -9.5 + i * .24, .82, -2.78 - (i % 2) * .2, (R() - .5) * .3, 0, (R() - .5) * .3); garden.add(tuft); }
    named.push('terrace tanah kebun beralur', 'batu penahan tepi tanah', 'bedengan cabai', 'bedengan singkong muda',
      'bedengan talas', 'parit air kebun + ember', 'pagar bambu foreground diagonal', 'pagar belakang + gerbang anyaman',
      'tanaman cabai berbuah', 'singkong daun menjari', 'talas daun lebar', 'rumpun semak kebun berbunga',
      'kelapa pelepah beranak-daun ×2', 'rumpun pisang bertandan', 'pondok kebun anyaman atap rumbia',
      'jemuran singkong pondok', 'tempayan pondok', 'karung kopra tepi terrace', 'cangkul bersandar pagar',
      'keranjang kebun isi singkong + cabai'); }

  // ── SABUK AIR FOREGROUND (air_foreground.md §2): pancang/keramba/jala/busa/
  // bayangan/refleksi/bakau dekat — sepertiga bawah tidak lagi cyan polos ──
  {
    const foamTex = canvasTex(256, 256, (c, w, h) => { c.clearRect(0, 0, w, h);
      const RR = rng(77); for (let i = 0; i < 350; i++) { const a = RR() * Math.PI * 2, r = 52 + RR() * 68; // loop23 crowding busa jarang lagi
        c.fillStyle = `rgba(238,243,238,${.14 + RR() * .34})`; // loop23 busa lembut
        c.beginPath(); c.ellipse(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r, 3 + RR() * 9, 2 + RR() * 4, a, 0, 7); c.fill(); } });
    const foamMat = new THREE.MeshBasicMaterial({ map: foamTex, transparent: true, opacity: .22, depthWrite: false }); // loop27iter3 busa declutter bintik putih caption dropped
    const foamRing = (x, z, sc = 1, op = .8) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.95 * sc, .95 * sc),
        foamMat.clone()); m.material.opacity = op; m.rotation.x = -Math.PI / 2; m.position.set(x, .045, z);
        m.renderOrder = 3; g.add(m); anim.foam.push({ g: m, ph: x * 2.1 + z, op }); return m; };
    const gradTex = (col, a0) => canvasTex(128, 128, (c, w, h) => { const gr = c.createRadialGradient(64, 64, 6, 64, 64, 64);
      gr.addColorStop(0, col + a0); gr.addColorStop(1, col + '00'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
    const flatPatch = (tex, w, d, x, z, op = 1, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: op, depthWrite: false }));
      m.rotation.set(-Math.PI / 2, 0, ry); m.position.set(x, .03, z); m.renderOrder = 2; g.add(m); return m; };
    // bayangan kolong jetty + ritme tiang
    const shadowTex = canvasTex(512, 128, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, 'rgba(18,52,52,0)'); gr.addColorStop(.35, 'rgba(18,52,52,.46)');
      gr.addColorStop(.75, 'rgba(15,44,46,.52)'); gr.addColorStop(1, 'rgba(15,44,46,0)');
      c.fillStyle = gr; c.fillRect(0, 0, w, h);
      c.fillStyle = 'rgba(10,34,36,.34)'; for (let i = 0; i < 18; i++) c.fillRect(14 + i * 28, 8, 7, h - 16); });
    flatPatch(shadowTex, 16.4, 2.9, 0, -3.35, 1);
    // bayangan + refleksi warna dinding 4 rumah depan (streak putus-putus)
    const reflCols = [['#bfe3da', -4.6], ['#f6d9a8', -1.2], ['#d7e8b8', 2.4], ['#f4c6a5', 5.9]];
    for (const [col, hx] of reflCols) {
      flatPatch(gradTex('#1d4e4a', '66'), 3.9, 2.0, hx - .3, -5.7, .85);
      const streak = canvasTex(128, 256, (c, w, h) => { c.clearRect(0, 0, w, h); const RR = rng(Math.round(hx * 31) + 90);
        for (let i = 0; i < 130; i++) { const y = RR() * h, len = 14 + RR() * 60;
          c.fillStyle = col + (RR() > .5 ? '3d' : '26'); c.fillRect(w / 2 - len / 2 + (RR() - .5) * 36, y, len, 3 + RR() * 4); } });
      const rm = flatPatch(streak, 1.15, 2.6, hx - .25, -4.15, .95); anim.refl.push({ g: rm, x0: hx - .25, ph: hx }); }
    // petak dangkal pasir + lamun coretan
    const sandTex = gradTex('#c9b98a', '4d'), lamunTex = canvasTex(256, 256, (c, w, h) => { c.clearRect(0, 0, w, h);
      const RR = rng(31); c.strokeStyle = 'rgba(46,84,58,.5)'; c.lineWidth = 4;
      for (let i = 0; i < 90; i++) { const x = 30 + RR() * (w - 60), y = 40 + RR() * (h - 60);
        c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + (RR() - .5) * 30, y - 26, x + (RR() - .5) * 44, y - 48 - RR() * 30); c.stroke(); } });
    for (const [px, pz, pw] of [[-3.4, -.4, 3.2], [.6, .35, 2.7], [4.9, -.9, 3.4], [-6.8, -1.5, 2.6], [7.6, .1, 2.8], [-.9, -1.75, 2.4]]) {
      flatPatch(sandTex, pw, pw * .55, px, pz, .9, px); flatPatch(lamunTex, pw * .8, pw * .5, px + .3, pz + .1, .85, pz * 2); }
    // pancang tambat foreground x9 + lilitan + band basah + tali ke bollard + busa
    const bollards = [-6.8, -3.1, .9, 4.4, 7.1];
    const pancangX = [-7.4, -5.55, -3.7, -1.85, 0, 1.85, 3.7, 5.55, 7.4];
    pancangX.forEach((px, i) => { const pz = -.95 + (i % 2 ? .16 : -.14), ph2 = .98 + (i % 3) * .09;
      const post = cyl(.07, .09, ph2 + .6, postM, 9); put(post, px, (ph2 - .6) / 2, pz, 0, 0, (i % 2 ? 1 : -1) * .035); g.add(post);
      const tip = mesh(new THREE.ConeGeometry(.07, .14, 9), postM); put(tip, px + (i % 2 ? -.03 : .03), ph2 + .06, pz); g.add(tip);
      const wet = cyl(.088, .095, .3, M.matte('#3d3226', .55), 9); put(wet, px, .06, pz); g.add(wet);
      const wrap = mesh(new THREE.TorusGeometry(.095, .028, 7, 16), M.rope()); put(wrap, px, ph2 - .18, pz, Math.PI / 2); g.add(wrap);
      foamRing(px, pz, 1.05, .8);
      const bx2 = bollards.reduce((a, b) => Math.abs(b - px) < Math.abs(a - px) ? b : a);
      g.add(tube([[px, ph2 - .2, pz], [(px + bx2) / 2, .62, (pz - 2.42) / 2], [bx2, DECK + .42, -2.42]], .015, M.rope())); });
    named.push('pancang tambat foreground ×9 + tali tambat', 'cincin busa kaki tiang', 'bayangan kolong jetty', 'refleksi dinding pastel ×4', 'petak pasir + lamun');
    // busa kaki tiang jetty depan
    for (let i = 0; i < 9; i += 3) foamRing(-7.4 + i * 1.85, -2.5, 1.15, .42); // loop27 cincin busa declutter objek
    // keramba jaring apung
    { const ker = new THREE.Group(); ker.position.set(1.6, 0, -.35); ker.rotation.y = .18; g.add(ker);
      const bam = M.timber('#a88a58', { tile: .5 });
      for (const dz of [-.95, .95]) { const fl = cyl(.07, .07, 2.7, bam, 9); put(fl, 0, .02, dz, 0, 0, Math.PI / 2); ker.add(fl); }
      for (const dx of [-1.3, 1.3]) { const fl = cyl(.07, .07, 2.0, bam, 9); put(fl, dx, .02, 0, Math.PI / 2, 0, 0); ker.add(fl); }
      for (const dx of [-1.3, 1.3]) for (const dz of [-.95, .95]) ker.add(put(cyl(.04, .045, .58, bam, 8), dx, .3, dz));
      for (const dz of [-.95, .95]) { const rail = cyl(.032, .032, 2.7, bam, 8); put(rail, 0, .58, dz, 0, 0, Math.PI / 2); ker.add(rail); }
      for (const dx of [-1.3, 1.3]) { const rail = cyl(.032, .032, 2.0, bam, 8); put(rail, dx, .58, 0, Math.PI / 2, 0, 0); ker.add(rail); }
      const netTex2 = canvasTex(256, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(52,56,44,.9)'; c.lineWidth = 2;
        for (let i = -8; i < 16; i++) { c.beginPath(); c.moveTo(i * 32, 0); c.lineTo(i * 32 + h, h); c.stroke();
          c.beginPath(); c.moveTo(i * 32 + h, 0); c.lineTo(i * 32, h); c.stroke(); } }, { repeat: true });
      netTex2.repeat.set(2.3, .85); // loop23 crowding jala2 kampung skala besar
      const netM = new THREE.MeshStandardMaterial({ map: netTex2, transparent: true, alphaTest: .12, side: THREE.DoubleSide, roughness: .9 });
      for (const dz of [-.95, .95]) { const side = mesh(new THREE.PlaneGeometry(2.6, .85), netM, false); put(side, 0, .16, dz); ker.add(side); }
      for (const dx of [-1.3, 1.3]) { const side = mesh(new THREE.PlaneGeometry(1.9, .85), netM, false); put(side, dx, .16, 0, 0, Math.PI / 2, 0); ker.add(side); }
      for (const [dx, dz] of [[-1.3, -.95], [1.3, .95]]) { const bui = mesh(new THREE.SphereGeometry(.09, 12, 9), M.matte('#c86a4a', .8));
        put(bui, dx, .6, dz); ker.add(bui); }
      foamRing(1.6, -.35, 3.4, .35);
      named.push('keramba jaring apung + bui gabus'); }
    // rangka jala jemur di air kiri + jala gantung antar-pancang kanan
    const netTex3 = canvasTex(256, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(60,58,48,.88)'; c.lineWidth = 2;
      for (let i = -8; i < 16; i++) { c.beginPath(); c.moveTo(i * 32, 0); c.lineTo(i * 32 + h, h); c.stroke();
        c.beginPath(); c.moveTo(i * 32 + h, 0); c.lineTo(i * 32, h); c.stroke(); } }, { repeat: true });
    netTex3.repeat.set(1.8, 1); // loop23 crowding jala3 kampung skala besar
    const netM3 = new THREE.MeshStandardMaterial({ map: netTex3, transparent: true, alphaTest: .12, side: THREE.DoubleSide, roughness: .9 });
    { const fr = new THREE.Group(); fr.position.set(-6.3, 0, -.8); fr.rotation.y = .35; g.add(fr);
      for (const dx of [-1.1, 1.1]) fr.add(put(cyl(.04, .05, 1.55, M.timber('#a88a58', { tile: .5 }), 8), dx, .35, 0));
      const bar = cyl(.03, .03, 2.35, M.timber('#a88a58', { tile: .5 }), 8); put(bar, 0, 1.1, 0, 0, 0, Math.PI / 2); fr.add(bar);
      const net = mesh(new THREE.PlaneGeometry(2.05, 1.05, 10, 6), netM3, false); put(net, 0, .55, 0); fr.add(net);
      anim.nets.push({ g: net, ph: 1.2 });
      for (let i = 0; i < 7; i++) { const cork = mesh(new THREE.SphereGeometry(.045, 9, 7), M.matte(i % 2 ? '#b39a72' /* loop28 gabus gelap caption */ : '#c86a4a', .85));
        put(cork, -.95 + i * .32, 1.08, 0); fr.add(cork); }
      foamRing(-7.3, -.45, .8, .6); foamRing(-5.3, -1.15, .8, .6);
      named.push('rangka jala jemur di air'); }
    { const net = mesh(new THREE.PlaneGeometry(1.75, .82, 10, 5), netM3, false);
      put(net, 2.78, .48, -.95, 0, .06, 0); g.add(net); anim.nets.push({ g: net, ph: 3.4 });
      g.add(tube([[1.85, .92, -.95], [2.78, .72, -.95], [3.7, .92, -.95]], .009, M.rope()));
      for (let i = 0; i < 6; i++) { const cork = mesh(new THREE.SphereGeometry(.04, 9, 7), M.matte(i % 2 ? '#b39a72' /* loop28 gabus gelap caption */ : '#c86a4a', .85));
        put(cork, 2.05 + i * .3, .9 - Math.sin(i / 5 * Math.PI) * .18, -.95); g.add(cork); }
      named.push('jala gantung antar-pancang'); }
    // bui jalur + gulungan tali terapung
    for (const [bx3, bz, col] of [[5.2, -.4, '#c86a4a'], [6.8, -1.1, '#e8dcc0'], [-4.2, -.3, '#e8dcc0'], [-6.0, -1.0, '#c86a4a']]) {
      const bui = mesh(new THREE.SphereGeometry(.11, 13, 10), M.matte(col, .75)); bui.scale.y = .82;
      put(bui, bx3, .03, bz); g.add(bui); anim.buoys.push({ g: bui, x: bx3, z: bz, ph: bx3 * 1.3 });
      foamRing(bx3, bz, .62, .55); }
    for (const [tx, tz] of [[3.15, .28], [-2.2, .42]]) { const coil = mesh(new THREE.TorusGeometry(.22, .055, 8, 22), M.rope());
      put(coil, tx, .035, tz, Math.PI / 2); g.add(coil); anim.buoys.push({ g: coil, x: tx, z: tz, ph: tx }); }
    named.push('bui jalur perahu ×4', 'gulungan tali terapung');
    // ikan permukaan 3 titik + riak makan
    const rippleMat = new THREE.MeshBasicMaterial({ color: '#eef3ee', transparent: true, opacity: .5, depthWrite: false, side: THREE.DoubleSide });
    for (const [cx, cz] of [[1.6, -.35], [-1.2, -1.9], [7.8, -1.6], [-4.55, -.85], [1.8, -.95]]) {
      for (let i = 0; i < 7; i++) { const f = ikanJemur(ctx, i % 2 ? '#5e7a72' : '#7fa8b0', false);
        f.scale.setScalar(.55 + (i % 3) * .1); f.rotation.x = -Math.PI / 2 + .25; g.add(f);
        anim.surfFish.push({ g: f, cx, cz, r: .35 + (i % 4) * .16, sp: .22 + (i % 3) * .07, ph: i * .9 + cx }); }
      for (let i = 0; i < 3; i++) { const ring = new THREE.Mesh(new THREE.RingGeometry(.13, .16, 26), rippleMat.clone());
        ring.rotation.x = -Math.PI / 2; ring.position.set(cx, .05, cz); ring.renderOrder = 3; g.add(ring);
        anim.ripples.push({ g: ring, cx, cz, ph: i * 1.37 + cx }); } }
    named.push('ikan permukaan + riak makan ×5 titik');
    // bakau dekat 2 rumpun: akar tunjang + tajuk + pneumatophora
    for (const [cx, cz, sgn] of [[8.6, -2.6, 1], [-10.6, -2.4, -1]]) {
      for (let ti = 0; ti < 3; ti++) { const tx = cx + (ti - 1) * 1.15, tz = cz + (ti % 2) * .7 - .3;
        const trunk = cyl(.09, .13, 2.0, postM, 8); put(trunk, tx, 1.15, tz, 0, 0, sgn * .1); g.add(trunk);
        for (let ri = 0; ri < 8; ri++) { const a = ri / 8 * Math.PI * 2;
          g.add(tube([[tx, .95, tz], [tx + Math.cos(a) * .42, .42, tz + Math.sin(a) * .42],
            [tx + Math.cos(a) * .72, -.25, tz + Math.sin(a) * .72]], .028, M.timber('#6e5638', { tile: .5 }))); }
        for (let bi = 0; bi < 7; bi++) { const bg8 = new THREE.IcosahedronGeometry(.5 + R() * .38, 2);
            const bp = bg8.attributes.position; // loop8 tajuk berfaset tak beraturan, bukan blob
            for (let vi = 0; vi < bp.count; vi++) { const n = 1 + Math.sin(bp.getX(vi) * 21 + bi * 7) * .13 + Math.cos(bp.getY(vi) * 17 + vi) * .09;
              bp.setXYZ(vi, bp.getX(vi) * n, bp.getY(vi) * n, bp.getZ(vi) * n); }
            bg8.computeVertexNormals();
            const blobM = M.matte(['#3e5c44', '#46684c', '#52755a', '#39543e', '#4c7052', '#5d8060', '#42634a'][bi % 7], .95); blobM.flatShading = true; const blob = mesh(bg8, blobM, false); // loop14 tajuk flatShading berfaset
            blob.scale.set(1.15, .78, 1); blob.rotation.y = R() * 3;
            put(blob, tx + (R() - .5) * 1.25, 2.1 + R() * .65, tz + (R() - .5) * .85); g.add(blob); }
        foamRing(tx, tz, 1.5, .45); }
      const RR2 = rng(sgn > 0 ? 41 : 43);
      for (let i = 0; i < 46; i++) { if (i % 2) continue; const px = cx + (RR2() - .5) * 3.4, pz = cz + .9 + (RR2() - .5) * 2.4; // loop22 pneumatophora 46->23 crowding tepi
        const spike = cyl(.012, .022, .3 + RR2() * .22, M.timber('#5a4a36', { tile: .3 }), 6);
        put(spike, px, .12, pz, (RR2() - .5) * .16, 0, (RR2() - .5) * .16); g.add(spike); } }
    named.push('bakau dekat berakar tunjang ×2 rumpun', 'pneumatophora ±92 pasak');
    // fix4 tepi bawah: keramba bibit (Kal9), jala rendah+platform+pancang sela (Kal11), pancang Kal14
    { const ker2 = new THREE.Group(); ker2.position.set(-2.55, 0, .72); ker2.rotation.y = .42; g.add(ker2);
      const bam = M.timber('#a88a58', { tile: .5 });
      for (const dz of [-.62, .62]) { const fl = cyl(.065, .065, 1.75, bam, 9); put(fl, 0, .02, dz, 0, 0, Math.PI / 2); ker2.add(fl); }
      for (const dx of [-.85, .85]) { const fl = cyl(.065, .065, 1.3, bam, 9); put(fl, dx, .02, 0, Math.PI / 2, 0, 0); ker2.add(fl); }
      for (const dx of [-.85, .85]) for (const dz of [-.62, .62]) ker2.add(put(cyl(.04, .045, .44, bam, 8), dx, .22, dz));
      for (const dz of [-.62, .62]) { const rail = cyl(.03, .03, 1.75, bam, 8); put(rail, 0, .42, dz, 0, 0, Math.PI / 2); ker2.add(rail); }
      const netTex4 = netTex3.clone(); netTex4.needsUpdate = true; netTex4.repeat.set(3, .85); // loop23 crowding jala4 kampung skala besar
      const netM4 = new THREE.MeshStandardMaterial({ map: netTex4, transparent: true, alphaTest: .12, side: THREE.DoubleSide, roughness: .9 });
      for (const dz of [-.62, .62]) { const side = mesh(new THREE.PlaneGeometry(1.7, .72), netM4, false); put(side, 0, .06, dz); ker2.add(side); }
      for (const dx of [-.85, .85]) { const side = mesh(new THREE.PlaneGeometry(1.24, .72), netM4, false); put(side, dx, .06, 0, 0, Math.PI / 2, 0); ker2.add(side); }
      for (const dx of [-.85, .85]) { const bui = mesh(new THREE.SphereGeometry(.08, 11, 8), M.matte('#c86a4a', .8)); put(bui, dx, .44, -.62); ker2.add(bui); }
      foamRing(-2.55, .72, 2.6, .4); named.push('keramba bibit apung'); }
    { // jala rendah timur depan jetty
      const grp = new THREE.Group(); g.add(grp);
      for (const px of [.30, .75, 1.20, 1.70]) grp.add(put(cyl(.035, .04, 1.0, M.timber('#a88a58', { tile: .5 }), 8), px, .35, -1.98));
      grp.add(tube([[.30, .84, -1.98], [1.0, .86, -1.98], [1.70, .84, -1.98]], .025, M.timber('#a88a58', { tile: .5 })));
      const netTex5 = netTex3.clone(); netTex5.needsUpdate = true; netTex5.repeat.set(3.4, 1.1); // loop23 crowding jala5 kampung skala besar
      const net = mesh(new THREE.PlaneGeometry(1.40, .95, 10, 6),
        new THREE.MeshStandardMaterial({ map: netTex5, transparent: true, alphaTest: .12, side: THREE.DoubleSide, roughness: .9 }), false);
      put(net, 1.0, .38, -1.98); grp.add(net); anim.nets.push({ g: net, ph: 5.1 });
      for (let i = 0; i < 6; i++) { const cork = mesh(new THREE.SphereGeometry(.04, 9, 7), M.matte(i % 2 ? '#c86a4a' : '#b39a72' /* loop28 gabus gelap caption */, .85));
        put(cork, .42 + i * .23, .85, -1.98); grp.add(cork); }
      named.push('jala rendah timur depan jetty'); }
    { // platform bilah barat tempat turun ke air
      for (let i = 0; i < 6; i++) g.add(put(bx(.16, .05, .5, deckM[i % 3]), -1.47 + i * .185, .60, -1.83));
      for (const dx of [-1.5, -.5]) for (const dz of [-2.02, -1.64]) g.add(put(cyl(.05, .06, 1.0, postM, 8), dx, .1, dz));
      g.add(put(bx(.7, .05, .24, deckM[0]), -1.0, .38, -1.48));
      g.add(put(bx(.7, .05, .24, deckM[1]), -1.0, .16, -1.28));
      const kb = keranjang(ctx, .22); kb.position.set(-1.35, .63, -1.90); g.add(kb);
      foamRing(-1.0, -1.8, 1.6, .5); named.push('platform bilah turun ke air'); }
    for (const [px, pz, ph2] of [[-.92, -1.35, 1.02], [.92, -1.35, 1.02], [4.62, .15, 1.05]]) {
      const post = cyl(.07, .09, ph2 + .6, postM, 9); put(post, px, (ph2 - .6) / 2, pz); g.add(post);
      const wet = cyl(.088, .095, .26, M.matte('#3d3226', .55), 9); put(wet, px, .08, pz); g.add(wet);
      const wrap = mesh(new THREE.TorusGeometry(.09, .028, 7, 16), M.rope()); put(wrap, px, ph2 - .16, pz, Math.PI / 2); g.add(wrap);
      foamRing(px, pz, .95, .75);
      const bx2 = px < 0 ? -3.1 : px < 2 ? .9 : 3.9;
      g.add(tube([[px, ph2 - .18, pz], [(px + bx2) / 2, .66, (pz - 2.42) / 2], [bx2, px > 2 ? .5 : DECK + .42, px > 2 ? -.75 : -2.42]], .015, M.rope())); }
    named.push('pancang sela + pancang foreground Kal14');
    { // jala gantung kiri antar-pancang (Kal9) + kolong warung (Kal11)
      const net = mesh(new THREE.PlaneGeometry(1.75, .82, 10, 5), netM3, false);
      put(net, -4.62, .48, -1.0, 0, .06, 0); g.add(net); anim.nets.push({ g: net, ph: 2.2 });
      g.add(tube([[-5.55, .92, -1.11], [-4.62, .72, -1.0], [-3.7, .92, -.81]], .009, M.rope()));
      for (let i = 0; i < 6; i++) { const cork = mesh(new THREE.SphereGeometry(.04, 9, 7), M.matte(i % 2 ? '#b39a72' /* loop28 gabus gelap caption */ : '#c86a4a', .85));
        put(cork, -5.35 + i * .3, .88 - Math.sin(i / 5 * Math.PI) * .16, -1.05); g.add(cork); }
      const up2 = kano(ctx, { col: '#5e7a72', len: 2.6 }); up2.group.rotation.z = Math.PI;
      up2.group.position.set(2.4, .42, -5.6); up2.group.scale.setScalar(.8); g.add(up2.group);
      for (const dx of [1.95, 2.85]) { const kr = karung(ctx); kr.position.set(dx, .02, -5.25); g.add(kr); }
      named.push('jala gantung kiri antar-pancang', 'perahu kecil terbalik kolong warung'); }
    // camar hinggap pancang
    for (const [gx, gz, gy] of [[-5.55, -1.11, 1.32], [5.55, -.79, 1.23]]) {
      const bird = new THREE.Group(); const bm = M.matte('#eef0ea', .85);
      const body = mesh(new THREE.SphereGeometry(.11, 13, 10), bm); body.scale.set(1.35, .9, .8); body.position.y = .1; bird.add(body);
      const head = mesh(new THREE.SphereGeometry(.062, 11, 9), bm); head.position.set(.15, .2, 0); bird.add(head);
      const beak = mesh(new THREE.ConeGeometry(.02, .09, 8), M.matte('#c9a13b', .7)); beak.rotation.z = -Math.PI / 2; beak.position.set(.24, .19, 0); bird.add(beak);
      const tail = mesh(G.rbox(.16, .025, .07, .01), M.matte('#b9c4c2', .85)); put(tail, -.18, .13, 0, 0, 0, .3); bird.add(tail);
      bird.position.set(gx, gy, gz); bird.rotation.y = gx < 0 ? .5 : 2.4; g.add(bird); }
    named.push('camar hinggap pancang ×2');
  }

  // ── PENUTUP HORIZON: mangrove ujung + bukit haze + perahu layar jauh ──
  for (const [cx, cz] of [[-13.5, -13], [13, -12], [-16, -6], [15.5, -5]]) {
    for (let i = 0; i < 9; i++) { const treeM = M.matte(['#3e5c44', '#46684c', '#39543e'][i % 3], .98); treeM.flatShading = true; const tree = mesh(new THREE.IcosahedronGeometry(1.1 + R() * 1.1, 1), treeM, false);
      tree.scale.y = .78; put(tree, cx + (R() - .5) * 5, 1.5 + R() * 1.3, cz + (R() - .5) * 3.4); g.add(tree);
      const trunk = cyl(.09, .13, 1.8, postM, 7); put(trunk, tree.position.x, .6, tree.position.z); g.add(trunk); } }
  named.push('mangrove kedua ujung kampung');
  for (const [x, z, r, col] of [[-34, -72, 26, '#8aa8a8'], [10, -82, 30, '#93b0ac'], [42, -66, 20, '#84a29e']]) { // loop18 bukit jauh rendah, kubah abu hilang
    const hillM = M.matte(col, 1); hillM.flatShading = true; const hill = mesh(new THREE.SphereGeometry(r, 24, 14), hillM, false);
    hill.scale.y = .085; put(hill, x, -2.6, z); g.add(hill); }
  named.push('bukit berhaze penutup horizon');
  { const far = new THREE.Group(); const hull = bx(2.6, .4, .5, M.matte('#4a3e32', .9)); hull.position.y = .25; far.add(hull);
    far.add(put(cyl(.03, .04, 2.6, darkWood, 7), 0, 1.6, 0));
    const sailShape = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(0, 2.2), new THREE.Vector2(1.5, .25)]);
    const sail = mesh(new THREE.ShapeGeometry(sailShape), new THREE.MeshStandardMaterial({ color: '#e8e0cc', roughness: .9, side: THREE.DoubleSide }), false);
    sail.position.set(.05, .55, 0); far.add(sail); far.position.set(17, 0, -21); g.add(far); anim.farBoat = far;
    named.push('perahu layar jauh melintas'); }

  ctx.scene.add(g);
  return { group: g, named, anim, DECK, kal13Blockers,
    update(t) { for (const f of anim.fish) f.g.rotation.x = Math.sin(t * 1.7 + f.ph) * .09;
      for (const sb of anim.signs) sb.g.rotation.x = Math.sin(t * 1.15 + sb.ph) * .07;
      for (const fo of anim.foam) { const sc = 1 + Math.sin(t * 1.3 + fo.ph) * .08; fo.g.scale.set(sc, sc, 1);
        fo.g.material.opacity = fo.op * (.78 + .22 * Math.sin(t * .9 + fo.ph)); }
      for (const rp of anim.ripples) { const u = ((t * .28 + rp.ph) % 1 + 1) % 1;
        rp.g.scale.setScalar(.6 + u * 2.6); rp.g.material.opacity = .5 * (1 - u);
        rp.g.position.x = rp.cx + Math.sin(rp.ph * 3) * .3; rp.g.position.z = rp.cz + Math.cos(rp.ph * 2) * .22; }
      for (const sf of anim.surfFish) { const a = t * sf.sp + sf.ph;
        sf.g.position.set(sf.cx + Math.cos(a) * sf.r, -.03 + Math.max(0, Math.sin(t * .7 + sf.ph * 2)) ** 8 * .22, sf.cz + Math.sin(a) * sf.r * .62);
        sf.g.rotation.z = -a + Math.PI / 2; }
      for (const bu of anim.buoys) { bu.g.position.y = .03 + Math.sin(t * 1.5 + bu.ph) * .035;
        bu.g.rotation.z = Math.sin(t * 1.1 + bu.ph) * .08; }
      for (const nt of anim.nets) nt.g.rotation.x = Math.sin(t * .9 + nt.ph) * .045 * (1 + 2.0 * ((t >= 29.8 && t < 32.7) || (t >= 46.5 && t < 47.8) ? Math.max(0, Math.sin(t * 2.2 + nt.ph)) : 0));
      for (const rf of anim.refl) rf.g.position.x = rf.x0 + Math.sin(t * .7 + rf.ph) * .05;
      for (const l of anim.laundry) { const gust = 1 + 2.2 * Math.max(0, Math.sin(t * 2.6 + l.ph)) * ((t >= 29.8 && t < 32.7) || (t >= 46.5 && t < 47.8) || (t >= .4 && t < 3.6) ? 1 : 0); l.g.rotation.x = Math.sin(t * 1.7 + l.ph) * .14 * gust; l.g.rotation.z = Math.sin(t * 1.3 + l.ph) * .05 * gust; }
      if (anim.net) anim.net.rotation.x = Math.sin(t * .9) * .03;
      if (anim.chicken) { const c = anim.chicken, u = (t * .07) % 1, x = c.x0 + Math.sin(u * Math.PI * 2) * .85;
        c.g.position.set(x, c.y, c.z + Math.cos(u * Math.PI * 2) * .18);
        c.g.rotation.y = Math.cos(u * Math.PI * 2) > 0 ? .4 : Math.PI - .4;
        c.head.rotation.z = Math.max(0, Math.sin(t * 3.1)) ** 3 * -.85; c.g.position.y = c.y + Math.abs(Math.sin(t * 4.2)) * .05 * ((t >= 29.8 && t < 32.7) ? 1 : 0); }
      if (anim.farBoat) { anim.farBoat.position.x = 17 - ((t * .22) % 9); anim.farBoat.position.y = Math.sin(t * .8) * .07; anim.farBoat.rotation.z = Math.sin(t * .7) * .03; } } };
}
