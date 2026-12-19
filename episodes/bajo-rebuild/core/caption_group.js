// core/caption_group.js: grouping caption Indonesia murni (tanpa DOM/three),
// bisa diuji node langsung lawan timeline.json. Dipakai core/captions.js.
// Aturan (caption_hud.md §2 + audit loop1/caption.md + caption_exec.md):
// maks 2 kata, tidak menyeberang kalimat/koma, tanda baca tidak tampil,
// grup tidak berakhir kata fungsi, jeda <=0,45 dtk ditahan, pre-roll maks
// 60 ms hanya untuk grup <0,295 dtk (epsilon: tepat 0,30 tidak dicuri).
// Font interim 700 apa adanya: file core/Montserrat.ttf = Noto Sans Bold
// 700 (metadata), bukan Montserrat ExtraBold asli; jangan faux-800,
// unduh font asli butuh izin Omar.
export const FONT_SPEC = { file: 'core/Montserrat.ttf', family: 'CapFont',
  actualFamily: 'Noto Sans', actualWeight: 700, css: '700 74px CapFont',
  maxWidth: 520, y: .695 };
const FUNC = new Set('di ke dari yang dan untuk per dengan pun'.split(' '));
const BACK = new Set(['itu', 'ini', 'pun', 'saja']);       // penempel-belakang
const PREMOD = new Set(['hanya', 'cuma', 'sekitar', 'lebih', 'masih', 'sangat', 'paling', 'hampir', 'nyaris']);
const NUM = new Set('satu dua tiga empat lima enam tujuh delapan sembilan sepuluh'.split(' '));
const SCALE = new Set(['puluh', 'ratus', 'ribu', 'belas']);
const clean = s => s.replace(/["“”]/g, '').replace(/[.,!?…:;]$/, '');
const low = s => clean(s).toLowerCase();

// DP lookahead per segmen (putus di ganti baris VO / tanda baca frasa).
// Murni: input tidak diubah. measure(txt)->lebar px pada 74px (canvas di
// browser, PIL di harness uji); tanpa measure dipakai taksiran kasar.
export function groupCaptions(words, { measure } = {}) {
  const W = words, n = W.length;
  const width = measure || (txt => txt.length * 37);
  const segEnd = i => i === n - 1 || W[i + 1].line !== W[i].line || /[.,!?…:;]$/.test(W[i].w);
  // biaya grup W[i..j] (j-i <= 1)
  const cost = (i, j) => {
    const a = low(W[i].w), b = j > i ? low(W[j].w) : null;
    const txt = W.slice(i, j + 1).map(w => clean(w.w)).join(' ');
    let c = 12;                                            // biaya dasar per grup
    const last = b || a;
    if (FUNC.has(last)) c += 100;                         // berakhir kata fungsi
    if (b && FUNC.has(b)) c += 80;                        // kata fungsi posisi kedua
    if (BACK.has(a) && i > 0 && !segEnd(i - 1)) c += 30;  // membuka dgn itu/ini/pun/saja
    if (b && PREMOD.has(b)) c += 25;                      // pre-modifier jadi kata kedua
    if (NUM.has(last) && W[j + 1] && SCALE.has(low(W[j + 1].w)) && !segEnd(j)) c += 60;
    if (b && W[j].t0 - W[i].t1 > .12) c += (W[j].t0 - W[i].t1 - .12) * 120; // jeda napas di dalam pasangan
    const wpx = width(txt);
    if (wpx > FONT_SPEC.maxWidth) c += (wpx - FONT_SPEC.maxWidth) / 10;    // shrink scale-to-fit
    const nxt = W[j + 1];
    const end = nxt && nxt.t0 - W[j].t1 <= .45 ? nxt.t0 : W[j].t1 + .15;
    let dur = end - W[i].t0;
    if (dur < .295) dur += .06;                           // pre-roll maks 60 ms (epsilon .295)
    if (dur < .30) c += (.30 - dur) * 400;                // flicker <9 frame @30fps
    if (dur > 1.0) c += (dur - 1.0) * 150;                // caption diam terlalu lama
    return c;
  };
  const out = [];
  for (let s = 0; s < n;) {                               // per segmen
    let e = s; while (!segEnd(e)) e++;
    const m = e - s + 1, dp = new Array(m + 1).fill(Infinity), pick = new Array(m + 1).fill(1);
    dp[m] = 0;
    for (let i = m - 1; i >= 0; i--) {
      const c1 = cost(s + i, s + i) + dp[i + 1];
      const c2 = i + 1 < m ? cost(s + i, s + i + 1) + dp[i + 2] : Infinity;
      if (c2 < c1) { dp[i] = c2; pick[i] = 2; } else { dp[i] = c1; pick[i] = 1; }
    }
    for (let i = 0; i < m;) {
      const k = pick[i], g = W.slice(s + i, s + i + k);
      out.push({ t0: g[0].t0, t1: g[k - 1].t1, txt: g.map(w => clean(w.w)).join(' '), line: g[0].line });
      i += k;
    }
    s = e + 1;
  }
  for (let k = 0; k < out.length; k++) { const nx = out[k + 1];
    out[k].end = nx && nx.t0 - out[k].t1 <= .45 ? nx.t0 : out[k].t1 + .15;
    out[k].showT0 = out[k].end - out[k].t0 < .295 ? Math.max(0, out[k].t0 - .06) : out[k].t0; }
  return out;
}
