// cast/costumes_bajo.js — cast Bajo rebuild dari nol (gelombang 2, dunia kampung).
// Basis def katalog terdekat (characters_acting.md §1), kostum diganti spesifik
// Bajo, konstruksi rig tidak berubah: kepala bulat putih outline tebal,
// anggota noodle, badan bell. Warna jenuh-rendah kelas SZ asli (sat 0,30–0,42).
import { CAST_CIVIL as CV } from './costumes_civil.js';

const OUT = '#1d1722', TAU = Math.PI * 2;
const ribs = (B, v0, v1, step, col) => { for (let v = v0; v < v1; v += step) B.hline(v, .004, col); };
const buttons = (B, ph, vs, col = '#e8e0cc') => { for (const v of vs) B.spot(ph, v, c => { c.beginPath(); c.arc(0, 0, .016, 0, TAU); c.fillStyle = col; c.fill(); c.lineWidth = .005; c.strokeStyle = OUT; c.stroke(); }); };
const pocket = (B, ph, v, w, h, col, dark) => { B.poly([[ph - w, v + h], [ph + w, v + h], [ph + w * .92, v - h], [ph - w * .92, v - h]], col, dark, .006); B.hline(v + h, .008, dark, ph - w, ph + w); };
const cheeks = (B, a = .32) => { for (const sg of [-1, 1]) { B.beginPath(); B.ellipse(sg * .52, -.34, .14, .09, 0, 0, TAU); B.fillStyle = `rgba(232,130,110,${a})`; B.fill(); } };
// ikat kepala / selendang: band melengkung di dahi + simpul samping (hairTop)
const headBand = (col, colD, knotSide = 1, knotK = 1) => Hd => { if (Hd.back > .65) return; Hd.frame(c => { // loop38 knotK segitiga ikat terkendali
  c.beginPath(); c.moveTo(-1.0, .30); c.quadraticCurveTo(0, 1.18, 1.0, .30); c.quadraticCurveTo(0, .58, -1.0, .30); c.closePath();
  c.fillStyle = col; c.fill(); c.lineWidth = Hd.wOut * .8; c.strokeStyle = OUT; c.lineJoin = 'round'; c.stroke();
  c.beginPath(); c.moveTo(-.95, .44); c.quadraticCurveTo(0, .92, .95, .44); c.lineWidth = .05; c.strokeStyle = colD; c.stroke();
  const kx = knotSide * .98; c.beginPath(); c.moveTo(kx, .42); c.lineTo(kx + knotSide * .34 * knotK, .42 - .24 * knotK); c.lineTo(kx + knotSide * .10 * knotK, .42 + .20 * knotK); c.closePath(); // loop38 segitiga ikat menyusut/hilang
  c.fillStyle = col; c.fill(); c.lineWidth = Hd.wOut * .7; c.stroke(); }); };
const hairSides = (col, y0 = -.25, y1 = .42, k = .17) => Hd => { Hd.side(-1, y0, y1, k, col); Hd.side(1, y0, y1, k, col); };
// G2: sisi rambut runcing bergerigi + helai, bukan patch persegi (clip rect Hd.side)
const hairSidesSoft = (col, colL, y0 = -.25, y1 = .42, k = .17) => Hd => { for (const sg of [-1, 1]) Hd.frame(c => {
  const ke = Math.max(.03, Math.min(1.2, k - sg * Hd.fx * .55));
  c.beginPath(); c.moveTo(-1.3, y1); c.lineTo(1.3, y1);
  for (let i = 0; i <= 12; i++) { const x = 1.3 - i * (2.6 / 12);
    c.lineTo(x, y0 + (i % 2 ? .21 : 0) + Math.abs(x) * .12); }   // ujung runcing zigzag, naik ke sisi
  c.closePath(); c.clip();
  c.beginPath(); c.rect(-2, -2, 4, 4); c.arc(-sg * ke, 0, 1, 0, TAU, true); c.fillStyle = col; c.fill('evenodd');
  c.strokeStyle = colL; c.lineWidth = .035; c.globalAlpha = .75;
  for (let i = 0; i < 4; i++) { const x = sg * (.78 + i * .07 - ke * .35);
    c.beginPath(); c.moveTo(x, y1 - .04); c.quadraticCurveTo(x + sg * .05, (y0 + y1) / 2, x - sg * .02, y0 + .10 + i * .035); c.stroke(); }
  c.globalAlpha = 1; }); };
const hairCap = (col, colL) => Hd => { if (Hd.back > .6) return; Hd.frame(c => {
  c.beginPath(); c.moveTo(-.98, .34); c.quadraticCurveTo(-.7, 1.12, 0, 1.08); c.quadraticCurveTo(.75, 1.12, .98, .34); c.quadraticCurveTo(.45, .66, 0, .62); c.quadraticCurveTo(-.5, .66, -.98, .34); c.closePath();
  c.fillStyle = col; c.fill(); c.lineWidth = Hd.wOut * .7; c.strokeStyle = OUT; c.lineJoin = 'round'; c.stroke();
  c.beginPath(); c.moveTo(-.55, .88); c.quadraticCurveTo(0, 1.02, .55, .86); c.lineWidth = .045; c.strokeStyle = colL; c.globalAlpha = .7; c.stroke(); c.globalAlpha = 1; }); };

// ── AYAH: kaos teal pudar + ikat kepala merah bata (basis worker_big) ──
export const AYAH = { ...CV.worker_big, name: 'ayah_bajo', eyeX: .28, eyeY: -.13, eyeS: .94, mouthY: -.55, faceS: .97, browW: 1.25, browLen: 1.05, browMin: 1, sweatSide: -1, base: '#2e5f5a', sleeveCol: '#1f4541', hairCol: '#241a14', brow: '#241a14', hat: undefined, wp: undefined, bodyW: 1.27, top: .86, flare: 1.02,
  hair: hairSidesSoft('#241a14', '#54402c', -.24, .4, .115), hairTop: headBand('#6e3428', '#4e241c', 1, .45), // loop55 ikat ayah marun cokelat mask strap merah nol identitas tetap
  face(c) { c.fillStyle = 'rgba(60,54,70,.22)'; for (let i = 0; i < 9; i++) { const a = Math.PI * (1.2 + i / 8 * .6); c.beginPath(); c.arc(Math.cos(a) * .58, Math.sin(a) * .58 - .1, .016, 0, TAU); c.fill(); } c.beginPath(); c.moveTo(-.34, .30); c.quadraticCurveTo(0, .36, .34, .30); c.lineWidth = .028; c.strokeStyle = 'rgba(90,70,60,.32)'; c.stroke(); },
  costume(B) { B.band(0, .30, '#6b5636'); B.vline(0, 0, .28, .01, 'rgba(0,0,0,.35)');            // celana pendek khaki
    B.band(.28, 1, '#2e5f5a'); B.panel(-.62, .62, .55, .92, '#7fa8a0', 8);                    // panel dada basah lebih terang
    ribs(B, .32, .95, .07, 'rgba(255,255,255,.07)'); B.band(.28, .34, '#4a3a26');              // ikat pinggang tali
    B.spot(0, .31, c => { c.fillStyle = '#c9a13b'; c.fillRect(-.03, -.022, .06, .044); c.lineWidth = .006; c.strokeStyle = OUT; c.strokeRect(-.03, -.022, .06, .044); });
    B.hline(.9, .012, '#22463f'); pocket(B, -.48, .62, .11, .09, '#35665e', '#22463f'); },
  hand: ['#f6f3ec'], glove: { col: '#f6f3ec', cuff: '#8c3a2a', flare: .36 }, G: { ...CV.worker_big.G, handW: .116, cuffL: .080 }, boot: { col: '#5a4630', sole: '#2a1e12', lace: null },
  EX: { calm: { open:.55, browA:1, browY:.02, smile:.45, mw:.17, mouthX:.35, wide:0, sweat:0, teeth:0 },
    proud: { open:.50, browA:1, browY:.06, smile:.55, mw:.16, mouthX:.45, wide:0, sweat:0, teeth:0 },
    smile: { open:.48, browA:1, smile:.65, mw:.17, mouthX:.45, wide:0, sweat:0, teeth:0 },
    grin: { open:.50, browA:1, smile:.92, mopen:.42, mw:.26, mouthX:.20, teeth:1, squint:0, tongue:0, sweat:0 }, // loop17 grin ayah t51.06 bergigi terbaca
    effort: { open:.40, lidTilt:.55, squint:.30, browA:1, browTilt:.70, browY:-.05, smile:-.20, mopen:.42, teeth:2, mw:.21, sweat:.6 } } };

// ── ANAK: kaos garis mustard, tanpa ransel (basis kid) ──
export const ANAK = { ...CV.kid, name: 'anak_bajo', eyeX: .31, eyeY: -.06, eyeS: 1.14, mouthY: -.47, faceS: 1.04, browW: .8, browLen: .95, cheek: { x: .48, y: -.28, rx: .10, ry: .06, a: .30 }, sweatSide: 1, base: '#e8dcc0', sleeveCol: '#c9ae7e', hairCol: '#241a14', brow: '#241a14',
  hair: hairSidesSoft('#241a14', '#54402c', -.28, .42, .105), hairTop: Hd => { hairCap('#241a14', '#4a3626')(Hd); if (Hd.back > .6) return; Hd.frame(c => { c.beginPath(); c.moveTo(-.1, 1.0); c.quadraticCurveTo(.02, 1.38, .34, 1.3); c.quadraticCurveTo(.14, 1.14, .16, .98); c.closePath(); c.fillStyle = '#241a14'; c.fill(); c.lineWidth = Hd.wOut * .7; c.strokeStyle = OUT; c.stroke(); }); },
  face(c) { for (const [x, y] of [[-.42, -.30], [.40, -.28]]) { c.beginPath(); c.arc(x, y, .015, 0, TAU); c.fillStyle = 'rgba(120,80,50,.4)'; c.fill(); } },
  costume(B) { B.band(0, .24, '#33506e'); B.vline(0, 0, .22, .008, '#22364e'); B.hline(.23, .008, '#22364e');
    B.band(.23, 1, '#e8dcc0'); for (let v = .3; v < .92; v += .13) B.band(v, v + .065, '#c9a13b');
    B.band(.92, 1, '#e8dcc0'); B.hline(.92, .007, 'rgba(120,100,80,.45)'); },
  hand: ['#e6dcc4'], glove: { col: '#e6dcc4', cuff: '#a86a1e', flare: .34 }, G: { ...CV.kid.G, handW: .110, cuffL: .070 }, boot: { col: '#7a5a38', sole: '#3a2a18', lace: null },
  EX: { calm: { open:.85, browA:1, smile:.60, mw:.18, mouthX:0, wide:0, sweat:0, teeth:0 },
    smile: { open:.80, browA:1, smile:.80, mw:.20, wide:0, sweat:0, teeth:0 },
    grin: { open:.78, browA:1, smile:1, mopen:.50, teeth:1, mw:.27, squint:0, tongue:0, sweat:0 },
    laugh: { squint:1, browA:1, browY:.08, smile:1, mopen:1, teeth:1, tongue:1, mw:.32, sweat:0 },
    surprise: { wide:1, browA:1, browY:.16, smile:0, mopen:.65, mw:.09, sweat:0, teeth:0 },
    worry: { wide:.75, cross:.2, browA:1, browTilt:-.6, smile:-.5, mw:.11, sweat:0, teeth:0 },
    think: { open:.75, lookX:.9, lookY:.6, browA:1, browAsym:.7, smile:-.05, mw:.09, mouthX:-.5, sweat:0 },
    effort: { open:.55, browA:1, browTilt:-.3, browY:.06, smile:0, mopen:.34, mw:.075, puff:1, teeth:0, sweat:0 } } };

// ── BALITA: kid diskala turun, kaos krem + celana merah bata ──
export const BALITA = { ...ANAK, name: 'balita_bajo', eyeX: .33, eyeY: -.03, eyeS: 1.22, mouthY: -.42, faceS: 1.08, browW: .6, browLen: .8, cheek: { x: .50, y: -.30, rx: .13, ry: .10, a: .38 }, sweatSide: 1, browMin: 1, base: '#f0e6d2', hair: hairSidesSoft('#241a14', '#54402c', -.25, .42, .12),
  G: { ...CV.kid.G, R: .27, TL: .34, BW: .16, th: .19, sh: .19, ua: .2, fa: .19, shW: .11, hipW: .06, handW: .092, cuffL: .055 },
  hairTop: Hd => { hairCap('#241a14', '#4a3626')(Hd); if (Hd.back > .6) return; Hd.frame(c => { c.beginPath(); c.moveTo(-.08, 1.02); c.quadraticCurveTo(.05, 1.42, .3, 1.34); c.quadraticCurveTo(.12, 1.16, .14, 1.0); c.closePath(); c.fillStyle = '#241a14'; c.fill(); c.lineWidth = Hd.wOut * .7; c.strokeStyle = OUT; c.stroke(); }); },
  face(c) { c.beginPath(); c.arc(-.44, -.34, .022, 0, TAU); c.fillStyle = 'rgba(90,55,35,.7)'; c.fill(); },
  costume(B) { B.band(0, .26, '#a04a38'); B.band(.25, 1, '#f0e6d2'); B.band(.52, .6, '#c9a13b'); B.hline(.88, .01, 'rgba(120,100,80,.4)'); },
  EX: { smile: { open:.85, browA:1, smile:.85, mw:.20, wide:0, sweat:0, teeth:0 },
    grin: { open:.75, browA:1, smile:1, mopen:.55, teeth:1, mw:.27, squint:0, tongue:0, sweat:0 },
    laugh: { squint:1, browA:1, browY:.08, smile:1, mopen:1, teeth:1, tongue:1, mw:.33, sweat:0 } } };


const braidBajo = (col, colL, tie) => Hd => { if (Hd.back > .7) return; const sg = Hd.fx > .4 ? 1 : -1, x = sg * (1.02 - .1 * Math.abs(Hd.fx)), P = [[x, .15, .22], [x + sg * .08, -.3, .24], [x + sg * .1, -.8, .24], [x + sg * .05, -1.3, .22], [x, -1.75, .2]];
  Hd.frame(c => { c.lineCap = 'round'; for (let i = 0; i < P.length - 1; i++) { const [x0, y0, r0] = P[i], [x1, y1, r1] = P[i + 1];
    for (let k = 0; k < 3; k++) { const u = k / 3, xx = x0 + (x1 - x0) * u + sg * .035 * (k % 2 ? 1 : -1), yy = y0 + (y1 - y0) * u, rr = r0 + (r1 - r0) * u;
      c.beginPath(); c.ellipse(xx, yy, rr, rr * 1.25, sg * .5, 0, TAU); c.fillStyle = k % 2 ? colL : col; c.fill();
      c.lineWidth = Hd.wOut * .55; c.strokeStyle = OUT; c.stroke(); } }
    c.fillStyle = tie; c.beginPath(); c.ellipse(x, -1.82, .13, .09, 0, 0, TAU); c.fill(); }); };

// ── PENELITI: rompi olive 4 kantong + topi lapangan (basis photographer/reporter) ──
export const PENELITI = { ...CV.photographer, name: 'peneliti', eyeX: .27, eyeY: -.11, eyeS: .98, mouthY: -.53, faceS: .98, browW: .75, browLen: 1.10, cheek: { x: .52, y: -.34, rx: .11, ry: .06, a: .16 }, sweatSide: 1, sweatY: .40, base: '#6a7048', sleeveCol: '#4c5432', hairCol: '#1e1a16', brow: '#1e1a16', // loop31 sleeve peneliti + hairCol/brow hidup
  hat: { e0: .62, h: .24, r0: .94, r1: .82, dome: .35, brim: 1.18, k: .2, col: '#6a7048', colD: '#474c2e', colL: '#8a9068', tilt: -.03 },
  hair: Hd => { hairSidesSoft('#1e1a16', '#3a3026', -.55, .45, .14)(Hd); braidBajo('#1e1a16', '#3a3026', '#6a7048')(Hd); },
  face(c, E) { c.beginPath(); c.moveTo(-.30, -.44); c.quadraticCurveTo(-.36, -.52, -.30, -.60); c.lineWidth = .026; c.strokeStyle = 'rgba(90,70,60,.38)'; c.stroke(); },
  costume(B) { B.band(0, .27, '#5c5a4c'); B.vline(0, 0, .25, .009, '#3e3c30');                 // celana panjang abu-olive
    B.band(.26, 1, '#e6ddc8');                                                                // kemeja krem
    B.panel(-1.45, -.16, .3, .98, '#6a7048', 7); B.panel(.16, 1.45, .3, .98, '#6a7048', 7);   // rompi olive terbuka
    B.panel(Math.PI - 1.3, Math.PI + 1.3, .3, .98, '#5d6340', 7);
    pocket(B, -.58, .72, .13, .11, '#757c50', '#474c2e'); pocket(B, .58, .72, .13, .11, '#757c50', '#474c2e');
    pocket(B, -.64, .44, .14, .12, '#757c50', '#474c2e'); pocket(B, .64, .44, .14, .12, '#757c50', '#474c2e');
    buttons(B, 0, [.82, .68, .54, .4]); B.band(.26, .31, '#4a4636');
    B.spot(.3, .86, c => { c.fillStyle = '#eef2f4'; c.fillRect(-.035, -.05, .07, .1); c.lineWidth = .006; c.strokeStyle = OUT; c.strokeRect(-.035, -.05, .07, .1); c.fillStyle = '#3a6a8a'; c.fillRect(-.035, -.05, .07, .03); }); }, // badge ID kecil
  hand: ['#f6f3ec'], glove: { col: '#f6f3ec', cuff: '#4c5432', flare: .34 }, G: { ...CV.photographer.G, handW: .110, cuffL: .072 }, boot: { col: '#4d4034', sole: '#1b140e', lace: '#d9c09a' },
  EX: { calm: { open:.70, browA:1, browAsym:.35, smile:.40, mw:.16, mouthX:-.35, wide:0, sweat:0, teeth:0 },
    smile: { open:.65, browA:1, browAsym:.35, smile:.55, mw:.15, mouthX:-.35, wide:0, sweat:0, teeth:0 },
    grin: { open:.68, browA:1, browAsym:.35, smile:.85, mopen:.38, teeth:1, mw:.22, mouthX:-.18, squint:0, tongue:0, sweat:0 }, // loop16 grin peneliti utuh lepas cup/kabel
    surprise: { wide:.45, open:.75, browA:1, browY:.10, browAsym:.8, smile:-.05, mopen:.30, mw:.10, mouthX:-.5, sweat:0, teeth:0 },
    think: { open:.70, lookX:.9, lookY:.7, browA:1, browAsym:.9, smile:-.10, mw:.09, mouthX:-.7, sweat:0 } } };

// ── WARGA BAJO: blus terracotta + sarung garis indigo + selendang krem (basis shopper) ──
export const WARGA = { ...CV.shopper, name: 'warga_bajo', eyeX: .29, eyeY: -.09, eyeS: 1.02, mouthY: -.51, faceS: 1.01, browW: 1.0, browLen: 1.0, cheek: { x: .55, y: -.35, rx: .12, ry: .07, a: .34 }, sweatSide: -1, base: '#b4654a', sleeveCol: '#8a4a34', hairCol: '#e8dcc0', brow: '#3a2a1e', // loop31 sleeve warga + hairCol/brow hidup
  hair: hairSidesSoft('#e8dcc0', '#c9b896', -.7, .4, .16), hairTop: headBand('#e8dcc0', '#c9b896', -1),
  face(c) { for (const sg of [-1, 1]) { c.beginPath(); c.arc(sg * .97, -.28, .045, 0, TAU); c.fillStyle = '#c9a13b'; c.fill(); c.lineWidth = .02; c.strokeStyle = OUT; c.stroke(); } },
  costume(B) { B.band(0, .42, '#33436a'); for (let i = 0; i < 12; i++) B.vline(i / 12 * TAU + .2, 0, .42, i % 2 ? .024 : .016, i % 2 ? '#e8dcc0' : '#5a6c96'); // sarung 12 garis membungkus
    B.hline(.03, .012, '#e8dcc0'); B.band(.4, .47, '#c9a13b'); B.band(.45, 1, '#b4654a'); ribs(B, .5, .95, .06, 'rgba(255,240,220,.08)');
    B.poly([[-.1, 1], [.1, 1], [0, .8]], '#e8dcc0', null); B.hline(.94, .01, '#8a4a34');
    B.panel(Math.PI - .8, Math.PI + .8, .45, .95, '#a85a40', 6); },
  hand: ['#f6f3ec'], glove: { col: '#f6f3ec', cuff: '#8c4a34', flare: .32 }, G: { ...CV.shopper.G, handW: .106, cuffL: .068 }, boot: { col: '#7a5a38', sole: '#3a2a18', lace: null },
  EX: { calm: { open:.72, browA:1, smile:.55, mw:.17, mouthX:.15, wide:0, sweat:0, teeth:0 },
    smile: { open:.68, browA:1, smile:.80, mw:.20, squint:.4, wide:0, sweat:0, teeth:0 },
    grin: { open:.70, browA:1, smile:.95, mopen:.45, teeth:1, mw:.25, squint:.3, tongue:0, sweat:0 },
    laugh: { squint:1, browA:1, browY:.08, smile:1, mopen:.9, teeth:1, tongue:1, mw:.30, sweat:0 },
    surprise: { wide:.85, browA:1, browY:.15, smile:.05, mopen:.42, mw:.14, sweat:0, teeth:0 },
    worry: { wide:.80, cross:.15, browA:1, browTilt:-.65, smile:-.6, mw:.12, sweat:.4, teeth:0 } } };

// ── TETANGGA DARAT: caping lebar + kemeja kotak hijau (basis worker_small, topi diganti caping) ──
export const TETANGGA = { ...CV.worker_small, name: 'tetangga_darat', base: '#4a5e42', hairCol: '#241a14', brow: '#241a14', eyeX: .26, eyeY: -.14, eyeS: .92, mouthY: -.56, faceS: .96, browW: 1.15, browLen: .90, sweatSide: 1, bodyW: 1.08,
  hat: { e0: .66, h: .22, r0: .92, r1: .78, dome: .4, brim: 1.28, col: '#cbb27a', colD: '#9a844e', colL: '#e6d2a0', tilt: .05, k: .18,
    deco(c, { C, mj, R }) { c.strokeStyle = 'rgba(120,96,48,.35)'; c.lineWidth = R * .025; for (const q of [.62, .92]) { const [x, y] = C(.66); c.beginPath(); c.ellipse(x, y, R * q, R * q * .18, Math.atan2(mj[1], mj[0]), 0, TAU); c.stroke(); } } }, // loop26 anyaman caping horizontal
  hair: hairSidesSoft('#241a14', '#54402c', -.2, .4, .11),
  face(c, E, o) { const dy = ((E?.smile || 0) * .035) - (o || 0) * .05; c.beginPath(); c.moveTo(-.2, -.42 + dy); c.quadraticCurveTo(0, -.31 + dy * 1.6, .2, -.42 + dy); c.lineWidth = .09; c.strokeStyle = '#241a14'; c.stroke(); },
  costume(B) { B.band(0, .3, '#5a4632'); B.vline(0, 0, .28, .01, 'rgba(0,0,0,.35)');
    B.band(.29, 1, '#4a5e42'); for (let i = 0; i < 12; i++) B.vline(i / 12 * TAU, .3, .98, .012, 'rgba(232,220,192,.35)');
    ribs(B, .36, .96, .11, 'rgba(232,220,192,.3)'); buttons(B, 0, [.8, .64, .48]); pocket(B, -.5, .68, .11, .09, '#54684a', '#36452e');
    B.band(.29, .34, '#3a2c1c'); },
  hand: ['#f6f3ec'], glove: { col: '#f6f3ec', cuff: '#36482e', flare: .32 }, G: { ...CV.worker_small.G, handW: .106, cuffL: .068 }, boot: { col: '#22201e', sole: '#0c0b0a', lace: null },
  EX: { calm: { open:.55, browA:1, browY:.05, smile:.55, mw:.16, mouthX:.30, wide:0, sweat:0, teeth:0 },
    proud: { open:.52, browA:1, browY:.05, smile:.60, mw:.17, mouthX:.35, wide:0, sweat:0, teeth:0 },
    surprise: { wide:.55, open:.70, browA:1, browY:.08, browTilt:-.4, smile:-.25, mopen:.25, mw:.11, sweat:0, teeth:0 },
    worry: { wide:.70, cross:.1, browA:1, browY:.08, browTilt:-.6, smile:-.45, mw:.12, sweat:.7, teeth:0 } } };

// DNA wajah crowd: TABEL 15 baris loop2_wajah §6 (bukan rumus periodik —
 // tes kembar loop3: rumus lama hanya 7 tuple unik, antrean seframe kembar).
const CROWD_DNA = {
  warga: [
    [.27,-.12,.96,-.54,.85,.20,'moleL',.55,.35,.14,-.3],[.31,-.07,1.10,-.48,1.10,.34,'earL',.75,.60,.18,.3],
    [.29,-.10,1.02,-.51,.70,0,'freck3',.65,.45,.16,0],[.26,-.14,.92,-.56,1.20,.26,'moleR',.48,.25,.13,-.3],
    [.32,-.06,1.14,-.46,.90,.38,'ear2',.80,.65,.19,.15],[.28,-.11,.99,-.53,1.00,.16,'smileL',.60,.40,.15,-.15],
    [.30,-.08,1.06,-.50,.80,.30,'moleC',.70,.55,.17,.3]],
  nelayan: [
    [.27,-.13,.94,-.55,1.20,0,'stubble',.52,.35,.15,.3],[.30,-.09,1.04,-.50,.85,.18,'moleR',.68,.50,.17,-.3],
    [.26,-.14,.90,-.57,1.30,0,'fore',.45,.20,.12,0],[.31,-.07,1.10,-.47,.95,.28,'freck3',.78,.60,.18,.15],
    [.28,-.11,.98,-.53,1.05,0,'tache',.58,.40,.14,-.15]],
  anak: [
    [.32,-.05,1.16,-.45,.75,.32,'moleL',.82,.62,.18,0],[.29,-.09,1.05,-.50,.90,.22,'freck2',.70,.45,.16,-.3],
    [.34,-.04,1.20,-.43,.65,.40,'moleR2',.88,.70,.19,.3]] };
const crowdFace = mark => (c, E) => { c.fillStyle = 'rgba(60,38,28,.72)'; // loop17 marks terbaca grayscale, tidak jadi noda
  const mole = (x,y) => { c.beginPath(); c.arc(x,y,.023,0,TAU); c.fill(); }; // loop14
  const ear = x => { c.beginPath(); c.arc(x,-.28,.04,0,TAU); c.fillStyle='#c9a13b'; c.fill(); c.lineWidth=.018; c.strokeStyle=OUT; c.stroke(); };
  if (mark==='moleL') mole(-.46,-.38); else if (mark==='moleR') mole(.44,-.36);
  else if (mark==='moleR2') mole(.42,-.40); else if (mark==='moleC') mole(-.20,-.64);
  else if (mark==='earL') ear(-.97); else if (mark==='ear2') { ear(-.97); ear(.97); }
  else if (mark==='freck3') for (const [x,y] of [[-.4,-.3],[.38,-.34],[.48,-.27]]) { c.beginPath(); c.arc(x,y,.015,0,TAU); c.fill(); }
  else if (mark==='freck2') for (const [x,y] of [[.38,-.32],[.48,-.26]]) { c.beginPath(); c.arc(x,y,.015,0,TAU); c.fill(); }
  else if (mark==='stubble') { c.fillStyle='rgba(60,54,70,.22)'; for (let j=0;j<9;j++){ const a=Math.PI*(1.2+j/8*.6); c.beginPath(); c.arc(Math.cos(a)*.56,Math.sin(a)*.56-.12,.016,0,TAU); c.fill(); } }
  else if (mark==='fore') { c.beginPath(); c.moveTo(-.3,.32); c.quadraticCurveTo(0,.38,.3,.32); c.lineWidth=.026; c.strokeStyle='rgba(90,70,60,.35)'; c.stroke(); }
  else if (mark==='smileL') { c.beginPath(); c.moveTo(-.30,-.44); c.quadraticCurveTo(-.36,-.52,-.30,-.60); c.lineWidth=.026; c.strokeStyle='rgba(90,70,60,.38)'; c.stroke(); }
  else if (mark==='tache') { const ky=-.40-((E&&E.mopen)||0)*.05; c.beginPath(); c.moveTo(-.18,ky); c.quadraticCurveTo(0,ky+.08,.18,ky); c.lineWidth=.055; c.strokeStyle='#241a14'; c.stroke(); } };
const dnaVarian = (fam, i) => { const r = CROWD_DNA[fam][i % CROWD_DNA[fam].length];
  const [eyeX,eyeY,eyeS,mouthY,browW,cheekA,mark,open,smile,mw,mouthX] = r;
  return { eyeX, eyeY, eyeS, mouthY, faceS: 1.0, faceY: 0, browW, browLen: .9 + (i % 3) * .1,
    sweatSide: i % 2 ? 1 : -1,
    cheek: cheekA ? { x:.52, y:-.33, rx:.12, ry:.07, a: cheekA * .6 } : undefined,
    face: crowdFace(mark),
    EX: { calm: { open, browA:1, smile, mw, mouthX, wide:0, sweat:0, teeth:0 } } }; };

// varian warga latar: warna blus/sarung/kaos diganti, siluet sama keluarga
const WARGA_COLS = [['#4a7a72', '#6b4a5e'], ['#c9a13b', '#33506e'], ['#8a5a6e', '#3a4a6e'], ['#5e7a4a', '#7a4a34'], ['#b4654a', '#2e5f5a'], ['#7a6a9a', '#6b5636']];
export const wargaVarian = i => { const [blus, sarung] = WARGA_COLS[i % WARGA_COLS.length];
  return { ...WARGA, ...dnaVarian('warga', i), name: 'warga_latar_' + i, base: blus, bodyW: 1.14 + (i % 3) * .07,
    EX: { ...WARGA.EX, ...dnaVarian('warga', i).EX },
    costume(B) { B.band(0, .42, sarung); for (let k = 0; k < 12; k++) B.vline(k / 12 * TAU + .2 + i, 0, .42, k % 2 ? .024 : .016, k % 2 ? '#e8dcc0' : 'rgba(255,255,255,.28)');
      B.hline(.03, .012, '#e8dcc0'); B.band(.4, .47, '#c9a13b'); B.band(.45, 1, blus); ribs(B, .5, .95, .06, 'rgba(255,240,220,.08)');
      B.poly([[-.1, 1], [.1, 1], [0, .8]], '#e8dcc0', null); } }; };
const NELAYAN_COLS = ['#7a6a4a', '#4a6a7a', '#8a5a3a', '#5e6e52'];
export const nelayanVarian = i => { const col = NELAYAN_COLS[i % NELAYAN_COLS.length];
  return { ...AYAH, ...dnaVarian('nelayan', i), name: 'nelayan_latar_' + i, base: col, bodyW: 1.2 + (i % 3) * .08, hair: hairSidesSoft('#241a14', '#54402c', -.2, .4, .12),
    hairTop: headBand(['#5e7a8a', '#c9b896', '#7a4a5e', '#4a6a52'][i % 4], '#3e3a30', i % 2 ? -1 : 1),
    EX: { ...AYAH.EX, ...dnaVarian('nelayan', i).EX, effort: { open:.5, browA:1, browTilt:.5, smile:-.1, mopen:.3, teeth:1, mw:.18, sweat:0 } },
    costume(B) { B.band(0, .3, '#5e4c36'); B.band(.28, 1, col); ribs(B, .34, .95, .07, 'rgba(255,255,255,.07)'); B.band(.28, .34, '#453622'); pocket(B, .48, .6, .1, .08, col, '#3a3020'); } }; };
export const anakVarian = i => ({ ...ANAK, ...dnaVarian('anak', i), name: 'anak_latar_' + i, hair: hairSidesSoft('#241a14', '#54402c', -.25, .42, .12), base: ['#a8c0b8', '#e0b8a0', '#b8c4e0'][i % 3],
  EX: { ...ANAK.EX, ...dnaVarian('anak', i).EX },
  costume(B) { B.band(0, .24, ['#6e4a3a', '#3a5e6e', '#5e4a6e'][i % 3]); B.band(.23, 1, ['#a8c0b8', '#e0b8a0', '#b8c4e0'][i % 3]);
    for (let v = .32; v < .9; v += .15) B.band(v, v + .07, ['#b4654a', '#c9a13b', '#4a7a72'][i % 3]); } });

// IBU (wajah.md §3): DNA sendiri, bukan varian crowd generik
export const IBU = { ...CV.shopper, name: 'ibu_bajo', eyeX: .30, eyeY: -.08, eyeS: 1.05,
  mouthY: -.50, faceS: 1.00, browW: .80, browLen: .82, sweatSide: -1, base: '#4a7a72', sleeveCol: '#35665e', // loop30 brow ibu pendek garis tidak melintasi wajah
  hairCol: '#241a14', brow: '#241a14', bodyW: 1.14, top: .8, flare: 1.10,
  cheek: { x: .54, y: -.32, rx: .12, ry: .07, a: .32 },
  hair: hairSidesSoft('#241a14', '#54402c', -.42, .4, .16), hairTop: headBand('#a8842e', '#7c5f1e', -1, 0), // loop55 ikat ibu emas tua anting yang terbaca bukan ikat
  face(c) { c.beginPath(); c.arc(-.90, -.14, .14, 0, TAU); c.fillStyle = '#c98a62'; c.fill(); c.lineWidth = .03; c.strokeStyle = OUT; c.stroke(); c.beginPath(); c.arc(.90, -.14, .14, 0, TAU); c.fillStyle = '#c98a62'; c.fill(); c.stroke(); c.beginPath(); c.arc(-.92, -.42, .22, 0, TAU); // loop55 anting kiri cuping telinga emas terbaca buta
      c.fillStyle = '#e0b84a'; c.fill(); c.lineWidth = .032; c.strokeStyle = OUT; c.stroke();
    c.beginPath(); c.arc(.34, -.62, .052, 0, TAU); c.fillStyle = 'rgba(70,40,25,.92)'; c.fill(); // loop28 mole ibu terbaca sheet kecil
    c.beginPath(); c.arc(.92, -.42, .22, 0, TAU); c.fillStyle = '#e0b84a'; c.fill(); c.lineWidth = .04; c.strokeStyle = OUT; c.stroke(); c.beginPath(); c.arc(.92, -.42, .07, 0, TAU); c.fillStyle = '#8a5a1a'; c.fill(); c.beginPath(); c.arc(-.92, -.42, .07, 0, TAU); c.fill(); }, // loop55 anting kanan cuping telinga emas terbaca buta
  costume(B) { B.band(0, .42, '#6b4a5e'); for (let i = 0; i < 12; i++) B.vline(i / 12 * TAU + .2, 0, .42, i % 2 ? .024 : .016, i % 2 ? '#e8dcc0' : 'rgba(255,255,255,.28)');
    B.hline(.03, .012, '#e8dcc0'); B.band(.4, .47, '#c9a13b'); B.band(.45, 1, '#4a7a72');
    ribs(B, .5, .95, .06, 'rgba(255,240,220,.08)');
    B.poly([[-.1, 1], [.1, 1], [0, .8]], '#e8dcc0', null); B.hline(.94, .01, '#33554e');
    B.panel(Math.PI - .8, Math.PI + .8, .45, .95, '#3d665e', 6); },
  hand: ['#f6f3ec'], glove: { col: '#f6f3ec', cuff: '#4a7a72', flare: .2 },
  boot: { col: '#7a5a38', sole: '#3a2a18', lace: null },
  EX: { calm: { open:.72, browA:1, smile:.55, mw:.17, mouthX:.15, wide:0, sweat:0, teeth:0 },
    smile: { open:.68, browA:1, smile:.80, mw:.20, squint:.4, wide:0, sweat:0, teeth:0 },
    grin: { open:.70, browA:1, smile:.95, mopen:.45, teeth:1, mw:.25, squint:.3, tongue:0, sweat:0 } } };
