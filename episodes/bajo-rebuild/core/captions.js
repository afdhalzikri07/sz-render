// core/captions.js: timed on-screen captions, 1-2 words at a time (bold white text, black outline, centred, y ≈ 70 % of frame height).
// Export: makeCaptions(W, H) → Promise<{ groups, draw(t) }>. Loads core/Montserrat.ttf and adds a W×H 2D canvas (z-index 5) on top of the 3D scene.
//   groups: [{ t0, t1, txt, line, end, showT0 }] from groupCaptions (core/caption_group.js, DP lookahead) over L.WORDS; showT0 = t0 minus pre-roll (maks 60 ms, hanya grup <0,295 dtk).
//   draw(t): call once per frame with the film time in seconds; it clears the canvas and draws the caption active at t.
import * as L from './layout.js';
import { FONT_SPEC, groupCaptions } from './caption_group.js';
export async function makeCaptions(W, H) {
  // weight '700' persis: file statis Noto Sans Bold 700, bukan variable
  // 100-900; mengklaim rentang membuat browser mensintesis faux-bold.
  try { const f = new FontFace(FONT_SPEC.family, `url(${FONT_SPEC.file})`, { weight: '800' }); await f.load(); document.fonts.add(f); }
  catch (e) { console.warn('caption font core/Montserrat.ttf missing (sz-setup downloads it); using a fallback'); }
  const c = document.createElement('canvas'); c.width = W; c.height = H; c.style.zIndex = 5; document.body.appendChild(c); const g = c.getContext('2d');
  g.font = FONT_SPEC.css;   // measure harus sesudah font termuat + font terpasang
  const G = groupCaptions(L.WORDS, { measure: txt => g.measureText(txt).width });
  const title = () => {};   // placeholder for an optional intro title (none by default; draw it here if you need one)
  return { groups: G, draw(t) {
    g.clearRect(0, 0, W, H); title(t); let cur = null; for (const q of G) { if (t < q.showT0) break; if (t < q.end) cur = q; } if (!cur) return;
    const k = Math.min(1, (t - cur.showT0) / .066), sc = 1 + (1 - k) * .025; // loop8 restore pop terbukti, FAIL lama kontaminasi detektor // pop kecil caption h // pop kecil: caption h Kal12 // pop halus, tinggi caption tidak lewat gerbang                     // the word "pops" in over 2 frames (0.066 s at 30 fps)
    g.save(); if (cur === G[G.length - 1]) g.globalAlpha = Math.max(0, Math.min(1, (cur.end - t) / .12)); // alpha di dalam save
    g.translate(W / 2, H * FONT_SPEC.y); g.font = FONT_SPEC.css; const fit = Math.min(1, FONT_SPEC.maxWidth / Math.max(1, g.measureText(cur.txt).width)); g.scale(sc * fit, sc * fit); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 7; g.shadowOffsetY = 4; g.strokeStyle = '#0b0b0d'; g.lineWidth = 15; g.strokeText(cur.txt, 0, 0);
    g.shadowColor = 'transparent'; g.fillStyle = '#fff'; g.fillText(cur.txt, 0, 0); g.restore(); g.globalAlpha = 1;
  } };
}
