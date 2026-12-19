// core/captions.js: timed on-screen captions, 1-2 words at a time (bold white text, black outline, centred, y ≈ 70 % of frame height).
// Export: makeCaptions(W, H) → Promise<{ groups, draw(t) }>. Loads core/Montserrat.ttf and adds a W×H 2D canvas (z-index 5) on top of the 3D scene.
//   groups: [{ t0, t1, txt, end }]: caption groups built from the voice-over word timings L.WORDS (from ./layout.js; each word has w, t0, t1, line).
//   draw(t): call once per frame with the film time in seconds; it clears the canvas and draws the caption active at t.
import * as L from './layout.js';
// Grouping Indonesia (caption_hud.md §2, salinan episode bajo-rebuild):
// maks 2 kata, batas 13 char (2 grup 14 char diizinkan), tidak menyeberang
// kalimat/koma, grup tidak berakhir kata fungsi (di ke dari yang dan untuk
// per dengan pun — menempel ke kata sesudahnya), tanda baca tidak tampil,
// jeda <=0,45 dtk ditahan sampai grup berikutnya, pre-roll maks 60 ms untuk
// grup <0,30 dtk. Font interim 700 apa adanya (file = Noto, bukan Montserrat
// ExtraBold asli — unduh font asli butuh izin Omar, jangan faux-800).
const FUNC = new Set('di ke dari yang dan untuk per dengan pun'.split(' '));
function groups() {
  const W = L.WORDS, out = [], clean = s => s.replace(/["“”]/g, '').replace(/[.,!?…:;]$/, '');
  const isFunc = x => FUNC.has(clean(x).toLowerCase());
  for (let i = 0; i < W.length; i++) {
    const a = W[i], b = W[i + 1]; let txt = clean(a.w), t1 = a.t1;
    const pair = b && b.line === a.line && !/[.,!?…:;]$/.test(a.w) && (txt + ' ' + clean(b.w)).length <= 14;
    if (pair && (isFunc(a.w) || !isFunc(b.w)) && (txt + clean(b.w)).length <= 13 || pair && isFunc(a.w)) { txt += ' ' + clean(b.w); t1 = b.t1; i++; }
    out.push({ t0: a.t0, t1, txt });
  }
  for (let k = 0; k < out.length; k++) { const n = out[k + 1];
    out[k].end = n && n.t0 - out[k].t1 <= .45 ? n.t0 : out[k].t1 + .15;
    if (out[k].end - out[k].t0 < .30) out[k].t0 = Math.max(0, out[k].t0 - .06); }
  return out;
}
export async function makeCaptions(W, H) {
  try { const f = new FontFace('CapFont', 'url(core/Montserrat.ttf)', { weight: '100 900' }); await f.load(); document.fonts.add(f); }
  catch (e) { console.warn('caption font core/Montserrat.ttf missing (sz-setup downloads it); using a fallback'); }
  const c = document.createElement('canvas'); c.width = W; c.height = H; c.style.zIndex = 5; document.body.appendChild(c); const g = c.getContext('2d'), G = groups();
  const title = () => {};   // placeholder for an optional intro title (none by default; draw it here if you need one)
  return { groups: G, draw(t) {
    g.clearRect(0, 0, W, H); title(t); let cur = null; for (const q of G) { if (t < q.t0) break; if (t < q.end) cur = q; } if (!cur) return;
    const k = Math.min(1, (t - cur.t0) / .066), sc = 1 + (1 - k) * .16;                     // the word "pops" in over 2 frames (0.066 s at 30 fps)
    g.save(); g.translate(W / 2, H * .695); g.font = '700 74px CapFont'; const fit = Math.min(1, 520 / Math.max(1, g.measureText(cur.txt).width)); g.scale(sc * fit, sc * fit); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 7; g.shadowOffsetY = 4; g.strokeStyle = '#0b0b0d'; g.lineWidth = 15; g.strokeText(cur.txt, 0, 0);
    g.shadowColor = 'transparent'; g.fillStyle = '#fff'; g.fillText(cur.txt, 0, 0); g.restore();
  } };
}
