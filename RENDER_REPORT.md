# RENDER REPORT — Segment Zero engine di VM Muse (18 Des 2026)

Kategori: VISUAL/ENGINE. Semua di VM Linux ini (4 core, RAM 7,8 GB, tanpa GPU,
CPU bersama efektif ~1,5 core). Laptop Omar tidak disentuh. Tidak ada API key
dipakai; `tools/nb.mjs` (Gemini) tidak dijalankan.

## 1. Audit script sebelum jalan

- `sz-setup/scripts/install-engine.mjs`: hanya menyalin `engine/`, `tools/`,
  `look_pack/` dari `sz-visual` ke workspace + membuat `episodes/ packs/ qc/`.
  Satu-satunya unduhan: font Montserrat dari repo google/fonts, dan hanya
  kalau flag `--font`. Saya jalan TANPA `--font`. Tidak ada eksekusi lain.
- `sz-visual/tools/render.mjs`: server HTTP lokal 127.0.0.1 (file workspace
  saja, path di luar root ditolak), Chrome headless via puppeteer-core,
  frame diambil dari canvas, MP4 lewat ffmpeg lokal
  (libx264 preset medium, crf 16). Tidak ada unduhan, tidak ada kirim data.

## 2. Yang dipasang di `channel/`

- `package.json` dari `sz-setup/scripts/test-render/` (nama diganti
  `segment-zero-test`): three 0.170.0 (pinned) + puppeteer-core ^24.
  `npm install` di `channel/` saja: 82 paket, ~18 dtk, node_modules 84 MB.
- `node ../skill-src/.../install-engine.mjs` (tanpa `--font`):
  engine/ 7,1 MB (VERSION 1.2.0), tools/ 9 file, look_pack/ 4,1 MB,
  episodes/ packs/ qc/ dibuat.
- Font: `engine/core/Montserrat.ttf` TIDAK ada di zip. Pengganti lokal:
  Noto Sans Bold sistem (`/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf`,
  515.752 byte) disalin sebagai `engine/core/Montserrat.ttf`. Caption tampil
  benar (lihat still). Ini bukan Montserrat asli — beda bentuk huruf sedikit;
  kalau Omar mau persis, font resmi perlu diunduh (keputusan Omar).
- Doctor (`sz-setup/scripts/doctor.mjs`, laporan `qc/doctor_report.md`):
  **0 missing, 8 warning** — Linux tidak resmi didukung, venv Python belum
  dibuat, Remotion belum dipasang (opsional, engine menggambar post layer
  sendiri), RAM 7,8 GB (<16 GB anjuran), disk sistem sisa 7,4 GB,
  demo shot `qc/demo/demo.mp4` belum dirender penuh (alasan di §5),
  guide Claude tidak ada, Claude Code CLI tidak di PATH.

## 3. Patch lokal yang terpaksa dibuat (hanya salinan `channel/tools/render.mjs`)

Engine zip tidak diubah. Render bawaan gagal di VM ini, jadi salinan lokal
di-patch 3 hal, semuanya soal lingkungan VM, bukan kualitas gambar:

1. `--no-sandbox --disable-dev-shm-usage` — Chrome jalan sebagai root di VM.
2. `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader` —
   tanpa ini WebGL mati total ("GL_RENDERER = Disabled", READY timeout).
   Renderer terukur: ANGLE Vulkan SwiftShader (software, bukan GPU).
   Zip sendiri memperingatkan ini: troubleshooting.md — SwiftShader =
   "renders would be very slow", VM sering tanpa GPU.
3. Timeout READY 120 dtk → 900 dtk + `protocolTimeout: 0` — scene demo
   butuh ~217 dtk sampai READY di CPU VM (build + frame pertama).

## 4. Hasil still demo (sz-setup §5c, s=1)

Perintah (CHROME_PATH ke Chrome for Testing 157 yang sudah ada):

```
node tools/render.mjs engine/index.html --q "s=1" --stills "1,2.5,4" --dir qc/smoke
```

Hasil: `render ok`, total 8 mnt 52 dtk. Still dilihat sendiri:
dinding batu kapur malam + portal terowongan batu menyala, kereta ekspres
merah-emas masuk terowongan dengan uap, salju + es menggantung, dua karakter
(builder topi garis merah, stoker tangan ke atas), caption tampil
("climbed down" / "Behind him," / "was already"). Persis deskripsi lulus
sz-setup §5c. Tidak hitam, tidak rusak.

`node tools/lookcheck.mjs qc/smoke/*.jpg` → **LOOK CHECK: pass**
(mean median 0,389 · p95 0,816 · clipped 0,4% · sat 0,381 · local 0,060).

Still terbaik: `qc/smoke/t2.50.jpg` (juga t1.00.jpg, t4.00.jpg).

## 5. Kecepatan render terukur (angka nyata, bukan karangan)

| Setting | Terukur | 60 dtk film (1800 frame) |
|---|---|---|
| s=0.5, mb=1 (animatic/preview kasar) | 40,9 dtk/frame (6 frame, `qc/demo_s05.mp4`) | ±20,5 jam |
| s=1, mb=1 (preview zip) | ±85 dtk/frame (interval antar-still); 90,4 dtk/frame pada s=1&sm=2048 (6 frame) | ±42–45 jam |
| s=2, mb=1 | 361,0 dtk/frame (2 frame, `qc/demo_s2.mp4`) | ±180 jam (7,5 hari) |
| **Final zip: s=2&mb=6&mbmax=32&sh=.7** | ≥6 sub-frame/frame × 361 dtk = **≥2.166 dtk/frame** (batas bawah; sub-frame adaptif sampai 32) | **≥45 hari** |

Catatan ukur:
- Startup tiap proses render: ~3,5 menit sampai READY (belum termasuk frame).
- Demo shot penuh 4,633 dtk (139 frame) di s=1 ≈ 3,3 jam; di kualitas final
  zip ≥ 84 jam. Karena itu demo MP4 penuh TIDAK dirender — yang dirender
  potongan bukti pipeline: `qc/demo_s05.mp4` (6 frame, 1080×1920 30fps,
  ffprobe terverifikasi), `qc/demo_s1_sm2048.mp4`, `qc/demo_s2.mp4`.
  Semuanya `render ok`, tanpa page error.
- `sm=2048` (shadow map 8192→2048) tidak mempercepat secara berarti
  (90,4 vs ±85 dtk/frame, dalam variasi beban CPU bersama); still-nya
  lolos lookcheck dengan angka identik. Bottleneck-nya SwiftShader
  software rendering secara umum, bukan satu setting.
- Angka bisa bergeser ±20% tergantung beban VM (agen lain jalan bersamaan).

Kesimpulan jujur: **kualitas final zip (s=2 + motion blur 6–32) tidak
sanggup di VM ini** — puluhan hari per video. Bahkan preview s=1 butuh
±2 hari render nonstop untuk 60 detik. Ini keputusan gate Omar, bukan
saya turunkan diam-diam. Opsi realistis:

1. Render final di VM dengan setting turun yang disetujui Omar terang-terangan
   (mis. s=1 mb=1: ±42 jam/video; s=0.5: ±20 jam, gambar lebih lunak).
2. Render jalan latar berhari-hari sambil produksi lain jalan (satu render
   saja dalam satu waktu — zip memperingatkan dua render bisa macet;
   paralel di CPU bersama 1,5 core + RAM 7,8 GB tidak menolong banyak).
3. GPU di luar VM — bertentangan dengan perintah Omar "semua di device
   Muse, bukan laptop", jadi hanya kalau Omar sendiri yang mengubahnya.

## 6. Kesiapan modul laut untuk topik Bajo (terkunci Omar 17:16)

Ada di engine terpasang: `engine/sets/sea.js` (laut terbuka + wake kapal),
`engine/sets/harbour.js` (dermaga, gudang, slipway, crane),
`engine/props/harbour_life.js`, `engine/props/sail_kit.js`,
`engine/cast/costumes_civil.js` (cast sipil), langit `sea_day` dan
`sea_under` di `engine/world/skies.js` (sea_under = kubah dilihat dari
bawah permukaan, untuk adegan menyelam). Katalog (`CATALOG.md` baris
15–16, 270–278) memberi preview `catalog/sea.jpg`, `catalog/harbour.jpg`.
Belum ada (bangun baru nanti sesuai rencana): kacamata kayu Bajo, tombak
ikan, diagram limpa, animasi menyelam.

## 7. Langkah zip: sudah jalan vs menunggu gate

Sudah jalan (kategori visual/engine):
- Doctor/setup terverifikasi (0 missing) ✓
- Engine + tools + look_pack terpasang, font pengganti lokal ✓
- Demo shot still s=1 (1 / 2,5 / 4 dtk) + lookcheck pass ✓
- Bukti pipeline MP4 + ukur kecepatan s=0.5 / s=1 / s=2 ✓

Menunggu (tidak dilewati diam-diam):
- Demo MP4 penuh 4,6 dtk kualitas final — tertahan angka §5, butuh
  keputusan Omar soal setting render di VM.
- Look targets Step 1 (route + style anchor dari look_pack) — menunggu
  naskah Bajo + keputusan route gambar Omar.
- gate.mjs, episode copy engine, cast, camera plan + 3 still fokus
  (camera stop), look frame, animatic, hook final, Gate B — semua sesudah
  naskah/VO dan gate Omar per tahap. Side-by-side still vs referensi
  Banjir/Ramen + look_pack dilakukan pada tahap look frame, bukan sekarang.
- venv Python + Remotion: belum dipasang (doctor warning); Remotion
  opsional menurut zip, venv dibutuhkan tahap suara/QC nanti.
