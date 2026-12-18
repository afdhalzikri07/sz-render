# PIPELINE RENDER COLAB & GATE — Bajo (19 Des 2026)

Patokan: skill zip `sz-visual` + `sz-sound` + `sz-publish` tanpa skip.
Acuan visual sah saat ini: **look_pack zip** (still Segment Zero asli).
Banjir/Ramen = hasil Omar sendiri, BUKAN patokan Segment Zero (koreksi Omar
01:00) — jangan pakai sheet/angka lama sebagai bukti setara.
Perintah Omar 00:54: loop fix → still Colab → QA side-by-side frame-by-frame
→ fix lagi, jangan berhenti sebelum setara Segment Zero di mata Omar.

## Angka terukur (Colab Tesla T4, 18 Des) — dasar semua estimasi

| Setting | Terukur | Catatan |
|---|---|---|
| Preview `s=1` | 0,450 dtk/frame | renderer ANGLE NVIDIA T4 asli |
| Final `s=2&mb=6&mbmax=32&sh=.7` | 1,653 dtk/frame | tes 6 frame |
| Still 22 beat `s=1` | ±88–93 dtk total | 1 perintah, termasuk startup |
| Camcheck `s=.5` | ±124 dtk | 1 perintah |
| Startup tiap perintah render | ±60 dtk | Chrome+browser+page load |

Durasi film: `timeline.json` dur/film_dur **57,17 dtk** (VO turbo pangkas,
162 kata) → 30 fps = **1.715 frame**. Estimasi lama "55 dtk" sudah lewat.

| Render | Frame | Hitungan | Total + startup |
|---|---|---|---|
| Animatic hook 5 dtk `s=1` | 150 | 150×0,45 = 68 dtk | **±2,1 mnt** |
| Animatic full `s=1` | 1.715 | 772 dtk | **±13,9 mnt** |
| Hook final 5 dtk `s=2&mb=6` | 150 | 248 dtk | **±5,1 mnt** |
| Final full `s=2&mb=6` | 1.715 | 2.835 dtk | **±48,2 mnt** |
| Final per chunk ⅓ (±19 dtk) | ±572 | 946 dtk | ±16,8 mnt/chunk |

Belum terukur: `sm=4096` (wajib di perintah final sz-publish) bisa
memperlambat dari 1,653 — ukur ulang 6 frame sebelum final full (Tahap 8),
jangan kunci janji waktu sebelum angka itu ada. Setup runtime baru
(apt+npm+unzip) juga belum terukur rapi: anggarkan ±3–6 mnt/sesi (estimasi).

## Keadaan sekarang (jujur, dari file)

- Gate A naskah: **disetujui Omar 21:25**. VO final terkunci 57,17 dtk.
- Episode sudah dibangun 19 shot-beat, framecheck PASS (162 sampel),
  FIX_R2 bereskan kal8 kosong / bawah air kecil / diagram gelap / spline
  kamera — tapi **camcheck ulang belum terbukti** (wajib Colab) dan
  lookcheck median belum sebanding vs film_06.
- `gate.mjs bajo` **MASIH TERTUTUP 2 baris**: (1) style anchor
  `refs/film_06_ship_deck.jpg` masih provisional, belum approved Omar;
  (2) `refs/REVIEW.md` belum ada baris persis `Character check: pass`.
  Bangunan yang sudah jalan mendahului gate = utang proses; gate tidak
  dipalsukan, dibereskan di Tahap 1 sebelum animatic apa pun.

## Urutan gate tanpa skip (STOP = tunggu kata Omar, runtime Colab dimatikan)

### Tahap 0 — Bundle efisien (VM, sebelum Colab)
Bundle lama `sz_bajo_bundle_r2.zip` 3,8 MB / 329 file / 9,8 MB mentah:
isinya seluruh `engine/` + salinan episode, termasuk props/sets demo yang
tidak diimpor Bajo. Bundle baru hanya yang dipakai: `package.json`,
`tools/{render,gate,framecheck,lookcheck,grid,sheet,diff}.mjs`,
`episodes/bajo/**` (film.js hanya impor dari foldernya sendiri + `three`),
tanpa `node_modules`, tanpa `qc/`, tanpa audio mp3 (mix di VM), refs tetap
ikut (gate memeriksanya). Patch render untuk GPU dilakukan saat build
bundle, bukan manual di Colab:

```bash
cd ~/workspace/shorts/segment-zero-test/channel
rm -rf /tmp/sz-bundle && mkdir -p /tmp/sz-bundle/channel/{tools,episodes}
cp package.json /tmp/sz-bundle/channel/
cp tools/{render,gate,framecheck,lookcheck,grid,sheet,diff}.mjs /tmp/sz-bundle/channel/tools/
cp -r episodes/bajo /tmp/sz-bundle/channel/episodes/
# patch GPU: buang swiftshader, pakai angle-egl (terbukti di COLAB_RENDER_TEST)
sed -i "s/'--use-angle=swiftshader', '--enable-unsafe-swiftshader'/'--use-angle=gl-egl'/" \
  /tmp/sz-bundle/channel/tools/render.mjs
grep -n "use-angle" /tmp/sz-bundle/channel/tools/render.mjs   # harus gl-egl, TIDAK ada swiftshader
cd /tmp/sz-bundle && zip -qr ~/workspace/shorts/segment-zero-test/colab/sz_bajo_bundle_r3.zip channel \
  -x "*/node_modules/*" "*/qc/*" "*/out/*" "*.mp3"
ls -lh ~/workspace/shorts/segment-zero-test/colab/sz_bajo_bundle_r3.zip
```
QA: `unzip -l` cek `episodes/bajo/{film.js,timeline.json,STATUS.md,refs/REVIEW.md}`
ada; ukuran target < r2. Setiap ronde fix = bundle baru bernomor (r4, r5…),
tidak menimpa yang sudah diuji.

### Tahap 1 — Style anchor + character check → gate.mjs OPEN (STOP Omar)
Sesuai sz-visual Step 1. Route sekarang `none (pack only, paint-overs
skipped)` — dinyatakan apa adanya ke Omar (paint-over dilewati, hook butuh
ronde catatan lebih banyak). Sajikan ke Omar: sheet look_pack pilihan
(char_01_hero, film_06_ship_deck, world_04_steppe, light_02_skies) +
still karakter Bajo berdampingan char_01. Omar memilih/menyetujui anchor;
hanya sesudah kata Omar, tulis persis:
- `STATUS.md`: `Style anchor: refs/film_06_ship_deck.jpg (approved <tgl>)`
- `refs/REVIEW.md`: baris `Character check: pass` (hanya bila karakter di
  still memang flat puppet: kepala putih bulat, outline tinta, stick limbs;
  kalau tidak, perbaiki dulu, jangan tulis pass)
```bash
cd ~/workspace/shorts/segment-zero-test/channel && node tools/gate.mjs bajo
# wajib: GATE: open. Exit 1 = berhenti, bereskan baris yang disebut.
```
Waktu mesin: detik. Waktu manusia: menunggu Omar. **Tidak ada animatic
sebelum gate open** (aturan zip), walau episode sudah terlanjur dibangun.

### Tahap 2 — Sesi Colab A: still ronde + camcheck + framecheck (1 runtime)
Semua perintah mesin dalam SATU sesi runtime supaya apt/npm/startup tidak
dibayar berulang. Setup sekali:
```bash
nvidia-smi   # harus Tesla T4; A100/L4/G4/H100 nonaktif, tanpa bayar/upgrade
apt-get update -qq && apt-get install -y -qq libnvidia-gl-550 google-chrome-stable unzip ffmpeg
unzip -q sz_bajo_bundle_r3.zip && cd channel && npm install --no-audit --no-fund
export CHROME_PATH=/usr/bin/google-chrome
node tools/gate.mjs bajo   # verifikasi ulang di Colab, harus open
```
Lalu berurutan (jangan paralel — render kedua di GPU sama bisa stall di READY):
```bash
# 22 still beat FIX_R2 (±93 dtk)
node tools/render.mjs episodes/bajo/index.html --q "s=1" \
  --stills "0,0.5,1,2.83,7.19,10.17,13.04,15.55,18.07,20.85,23.51,26.07,29.03,32.5,35.72,38.38,40.93,43.69,46.58,49.58,52.2,55.15" \
  --dir qc/bajo/r3-colab
# camcheck (±124 dtk): kamera diam >0,5 dtk / cut tak terdaftar / DOF mati = FAIL
node tools/render.mjs episodes/bajo/index.html --q "s=.5" --camcheck
# framecheck (detik–menit): subjek kunci, kepala ≤18%, band caption 62–76%, kontak, foot-slide
node tools/framecheck.mjs episodes/bajo/index.html --q "s=.5"
# holes di still look frame
node tools/render.mjs episodes/bajo/index.html --q "s=1" --holes "0.5,13.04,35.72" --dir qc/bajo/r3-holes
```
QA sebelum ditunjukkan (sz-visual look check + owner's eye, maks 3 ronde
fix internal, sisanya dilaporkan terbuka):
```bash
node tools/lookcheck.mjs qc/bajo/r3-colab/t0.50.jpg qc/bajo/r3-colab/t13.04.jpg \
  qc/bajo/r3-colab/t35.72.jpg qc/bajo/r3-colab/t55.15.jpg --ref episodes/bajo/refs/film_06_ship_deck.jpg
node tools/grid.mjs qc/bajo/r3-colab/t0.50.jpg qc/bajo/r3-colab/t55.15.jpg --out qc/bajo/r3-grid
node tools/sheet.mjs qc/bajo/r3-colab/sheet_vs_lookpack.jpg \
  episodes/bajo/refs/film_06_ship_deck.jpg qc/bajo/r3-colab/t0.50.jpg \
  episodes/bajo/refs/char_01_hero.jpg qc/bajo/r3-colab/t13.04.jpg --h 640
zip -qr /content/bajo_r3_qc.zip qc/bajo   # unduh SEKARANG, sebelum runtime mati
```
Catatan lookcheck: median vs film_06 tidak sebanding (separuh frame kapal
gelap) — laporkan angkanya apa adanya, jangan klaim lolos; yang dinilai
sat/local/p95 + mata side-by-side look_pack.
Total sesi A: setup ±3–6 mnt + still 1,6 + camcheck 2,1 + framecheck/holes/
lookcheck/grid/sheet ±2–3 → **±9–13 mnt runtime**. Lalu **disconnect**
selama menunggu Omar (kuota tidak terbakar saat idle menunggu gate).

### Tahap 3 — Camera stop + look frame (STOP Omar)
Sajikan satu paket: CAMERA_PLAN (satu kamera kontinu, daftar cut = 1 cut
terdeklarasi kal.16, kolom fokus/DOF) + **3 still fokus** di kamera rencana
(hook t0.50, bawah air t13.04, diagram t35.72) + **look frame** hook
berdampingan style anchor + still payoff t55.15 + hasil camcheck/framecheck/
lookcheck/grid apa adanya + cacat terbuka FIX_R2 (permukaan split abu bawah
air, tokoh di tepi frame diagram). Tunggu OK/catatan Omar. Catatan →
fix di VM → ulangi Tahap 2 (bundle r+1) sampai lolos; ini loop 00:54,
tidak ada jalan pintas ke animatic.

### Tahap 4 — Animatic hook lalu full `s=1` (STOP Omar)
Sesudah camera stop OK. Animatic di VO asli, light state asli, focus track
nyala; paint-over dilewati (route none, dinyatakan).
```bash
# sesi Colab B (setup ulang ±3–6 mnt), lalu:
node tools/render.mjs episodes/bajo/index.html --q "s=1" \
  --out episodes/bajo/out/animatic_hook.mp4 --t0 0 --t1 5        # ±2,1 mnt
node tools/render.mjs episodes/bajo/index.html --q "s=1" \
  --out episodes/bajo/out/animatic_full.mp4                       # ±13,9 mnt
node tools/sheet.mjs qc/bajo/animatic_strip.jpg --video episodes/bajo/out/animatic_full.mp4 --fps 6 --cols 10 --h 360
zip -qr /content/bajo_animatic.zip episodes/bajo/out qc/bajo     # unduh, disconnect
```
QA: camcheck ulang harus bersih (WARN "frame barely changes" boleh tinggal
di animatic sebagai poin terbuka + rencana fix; di final tidak boleh),
strip 6 fps ditonton sebagai penonton, caption 1–2 kata sinkron VO,
acting/ekspresi berubah per beat, tidak ada pop-in/freeze. Mix animatic di
VM: tempel VO `vo_bajo_turbo_trim.mp3` (57,17 dtk) ke animatic_full untuk
ditonton Omar. **STOP: catatan Omar** sebelum build detail.

### Tahap 5 — Build hero + light/grade (sz-visual step 7–8, VM + still Colab)
Perbaiki semua catatan animatic + cacat terbuka; hero asset (kacamata kayu,
tombak, perahu cadik, karang, diagram limpa) dinilai di kamera film
berdampingan target; light/grade diukur lawan anchor (lookcheck). Tiap
ronde = Tahap 2 singkat (still beat yang berubah saja, bukan 22 ulang:
mis. 6 still ±30–40 dtk + startup) sampai QA bersih. Estimasi per ronde
kecil: **±5–8 mnt runtime** termasuk setup sesi.

### Tahap 6 — Hook final + sound hook → Gate B (STOP Omar)
Hook = 5 dtk pertama, kualitas final penuh, dengan musik+sound hook
(sz-sound: `tools/mix.py <slug> --hook` bila tersedia di workspace sound;
4 lapis: musik, ambience per tempat, suara karakter, hit tiap event;
5 dtk pertama SFX harus jelas terdengar).
```bash
# sesi Colab C:
node tools/render.mjs episodes/bajo/index.html --q "s=2&mb=6&mbmax=32&sh=.7" \
  --out episodes/bajo/out/hook.mp4 --t0 0 --t1 5                  # ±5,1 mnt
node tools/sheet.mjs qc/bajo/hook_strip.jpg --video episodes/bajo/out/hook.mp4 --fps 6 --t0 0 --t1 5 --cols 10 --h 360
```
QA Gate B: hook growth still 0 vs 1 dtk (skala subjek 1 dtk ≥1,15× frame 0;
framecheck ronde 2: kepala ayah 12,5%→15,7% = arah benar, buktikan di
still final), strip 6 fps, sheet aset vs target, laporan checks.
Sajikan ke Omar; ronde catatan normal di sini. OK jelas → tulis
`Gate B: approved` di STATUS.md, simpan `out/hook_lock.mp4` + lock stills,
hook pixel-identical sesudahnya kecuali Omar minta ubah.

### Tahap 7 — Sisa film + sound full (VM, still Colab per bagian)
Bagian sesudah hook dibangun per take, tiap tempat baru key frame dulu,
kontinuitas antar shot per dunia, mute test. Sound full (sz-sound):
events.json ±1 cue/dtk (57 dtk → 60–75 cue), mix −14 LUFS / TP ≤−2 dBTP,
`audio/mix.wav` + laporan mix; dengar sebagai penonton, baca cue sheet.
Unduhan musik/SFX: satu pertanyaan izin ke Omar sebelum download
(±8 track, 40–70 SFX) — belum ditanyakan, jangan download diam-diam.

### Tahap 8 — Final render `s=2&mb=6` + final checks (sz-publish)
Ukur dulu `sm=4096` 6 frame; bila jauh di atas 1,653 dtk/frame, hitung
ulang dan laporkan sebelum jalan. Render **3 chunk** supaya runtime mati/
kuota habis hanya membuang ≤⅓ (±17 mnt), bukan 48 mnt; biaya ekstra
2× startup = +2 mnt. Satu job GPU saja, tidak paralel.
```bash
# sesi Colab D (setup ±3–6 mnt). Ukur sm=4096:
node tools/render.mjs episodes/bajo/index.html --q "s=2&mb=6&mbmax=32&sh=.7&sm=4096" \
  --out /tmp/probe6.mp4 --t0 0 --t1 0.2
# 3 chunk frame-exact (batas di kelipatan frame: 19,07 / 38,13 dtk):
node tools/render.mjs episodes/bajo/index.html --q "s=2&mb=6&mbmax=32&sh=.7&sm=4096" --crf 14 \
  --out episodes/bajo/out/picture_p1.mp4 --t0 0 --t1 19.0667
node tools/render.mjs episodes/bajo/index.html --q "s=2&mb=6&mbmax=32&sh=.7&sm=4096" --crf 14 \
  --out episodes/bajo/out/picture_p2.mp4 --t0 19.0667 --t1 38.1333
node tools/render.mjs episodes/bajo/index.html --q "s=2&mb=6&mbmax=32&sh=.7&sm=4096" --crf 14 \
  --out episodes/bajo/out/picture_p3.mp4 --t0 38.1333 --t1 57.17
# unduh tiap chunk SEGERA sesudah selesai (jangan tunggu ketiganya)
```
Sambung + mix di VM (frame-exact, cek frame sebelum/sesudah 2 seam):
```bash
cd ~/workspace/shorts/segment-zero-test/channel/episodes/bajo
printf "file 'out/picture_p1.mp4'\nfile 'out/picture_p2.mp4'\nfile 'out/picture_p3.mp4'\n" > /tmp/concat.txt
ffmpeg -y -f concat -safe 0 -i /tmp/concat.txt -c copy out/picture.mp4
ffmpeg -y -i out/picture.mp4 -i audio/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest out/base.mp4
ffmpeg -y -i out/final.mp4 -vf scale=720:-2 -c:v libx264 -crf 27 -c:a aac -b:a 128k out/preview_720p.mp4
```
(out/final.mp4 = base + post layer watermark/end card sz-publish, sesudah
Gate C bila Omar minta; urutan zip: final checks → Gate C → post layer.)
Final checks wajib lolos semua (sz-publish/references/final-checks.md):
```bash
ffmpeg -i out/final.mp4 -af ebur128=peak=true -f null -          # −14 LUFS ±0,5, TP ≤−2
ffmpeg -i out/final.mp4 -vf blackdetect=d=0.5:pix_th=0.12 -an -f null -   # tidak ada
ffprobe -v error -show_entries format=duration -of csv=p=0 out/final.mp4  # kata terakhir +±1,35 dtk
node tools/sheet.mjs qc/bajo/final_strip2fps.jpg --video out/final.mp4 --fps 2 --cols 10 --h 360
```
Plus: glitch scan frame-diff, hook growth, camcheck bersih tanpa WARN
diam, sheet still tiap kata kunci (wajah tidak di band caption/terpotong),
phone crop ±11% sisi, strip 2 fps ditonton sebagai penonton asing,
still 1 / 3,5 / sesudah kata terakhir. Cacat di rentang kecil = render
ulang rentang itu saja (`--t0/--t1`, sambung per frame), bukan full.

### Tahap 9 — Gate C (STOP Omar) → paket, TANPA upload
Sajikan: preview_720p/final + strip caption-free dari twist sampai akhir +
pertanyaan "paham triknya tanpa suara?" + daftar titik lemah yang sudah
diperbaiki. OK jelas → `Gate C: approved` di STATUS.md. Sesudah itu post
layer + thumbnail + UPLOAD.md (sz-publish) disiapkan; **upload hanya atas
kata eksplisit Omar untuk video ini** — pipeline ini berhenti di paket siap.

## Risiko kuota T4 & mitigasi

- Hanya T4 yang bisa connect (A100/L4/G4/H100 nonaktif); tanpa bayar/
  upgrade. Kuota GPU Colab tidak transparan dan runtime bisa di-recycle
  sewaktu-waktu (pernah terjadi 15 Des di notebook lain).
- **Jangan idle**: disconnect di setiap STOP menunggu Omar; sesi hanya
  untuk batch perintah yang sudah siap jalan. Setup ulang ±3–6 mnt jauh
  lebih murah daripada membakar kuota menunggu.
- **Checkpoint agresif**: zip + unduh hasil tiap tahap/chunk segera;
  tidak ada hasil satu-satunya yang tinggal di /content.
- Final dipecah 3 chunk (kerugian maksimum ±17 mnt render); animatic dan
  hook cukup pendek untuk 1 perintah. Bila kuota habis di tengah final,
  chunk selesai tetap sah, lanjutkan chunk sisa di sesi berikutnya —
  sambungan frame-exact, seam dicek.
- Renderer harus ANGLE NVIDIA; bila still pertama menunjukkan
  SwiftShader/llvmpipe, berhenti — angka waktu tidak berlaku dan kualitas
  beda; perbaiki apt/patch dulu, jangan lanjut render.
- Satu render per GPU; paralel = stall di READY (peringatan final-checks).

## Ringkasan waktu runtime Colab (di luar menunggu Omar & kerja VM)

| Tahap | Runtime |
|---|---|
| 2 still+camcheck+QA | ±9–13 mnt |
| 4 animatic hook+full | setup 3–6 + 2,1 + 13,9 ≈ ±19–22 mnt |
| 5 per ronde fix kecil | ±5–8 mnt/ronde (jumlah ronde = sampai setara) |
| 6 hook final Gate B | setup 3–6 + 5,1 ≈ ±8–11 mnt |
| 8 final full 3 chunk | setup 3–6 + 48,2 + 2 startup ≈ **±53–56 mnt** |
| **Total jalur lurus tanpa ronde ulang** | **±95–110 mnt runtime T4** |

Angka final bisa naik bila `sm=4096` lebih lambat dari probe 1,653 —
probe Tahap 8 yang menentukan, dilaporkan sebelum render full jalan.
