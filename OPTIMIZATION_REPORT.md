# OPTIMIZATION REPORT — render Segment Zero di VM Muse

Tanggal uji: 18 Des 2026. VM: 4 core terlihat (kuota CPU efektif ±1,5 core), RAM 7,8 GB, tanpa GPU.
Renderer terukur di semua uji: `ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero)), SwiftShader driver)`.
Scene uji utama: demo portal engine zip, frame t=2,5 dtk, kecuali disebut lain.
Bukti mentah: `qc/opt/*.json` + still `qc/opt/*.jpg`, script `qc/opt/opt_profile.mjs`.

**Update keputusan Omar 18:50 WIB: GPU Colab boleh dipakai.** Laporan ini ditutup dengan
temuan yang sudah ada; angka VM di bawah jadi pembanding dan dasar memilih setting di Colab.

## Kesimpulan singkat

1. **Bottleneck bukan capture/ffmpeg/JS, tapi eksekusi SwiftShader itu sendiri.**
   Profil fence-sync (stack s=0.5): enqueue `window.render(t)` 95 ms, eksekusi GPU-software
   17.307 ms, `grab()` sesudahnya 147 ms. JS update scene saja: 6,8 ms.
   Capture murni: toBlob JPEG q94 123 ms, screenshot JPEG 217 ms, dataURL PNG 245 ms,
   WebP 657 ms, screenshot PNG 902 ms. Semua <1% waktu frame. Ganti jalur tangkap tidak menolong.
2. **Optimasi sah terbesar: matikan MSAA scene RT (`samples 4 → 0`) + shadow map 8192 → 4096
   (via `&sm=4096`).** Di s=1: 86,4 → 62,9 dtk/frame (−27%). Di s=0.5: 35,5 → 22,6 (−36%).
   Beda gambar kecil: sm4096 vs sm8192 PSNR 50,0 dB (MAE 0,16); samples0 di s=1 PSNR 37,0 dB
   (MAE 1,12, aliasing tepi). Di s=2 supersampling 2× sudah menggantikan MSAA secara spasial,
   jadi samples0 di kualitas final nyaris tanpa rugi visual (belum terukur diff-nya di s=2,
   uji dihentikan sesuai instruksi penutupan).
3. **Shadow-cache (`shadowMap.autoUpdate=false`) hemat lagi ±7%** (s=1: 62,9 → 58,2 dtk/frame)
   dan gambar frame yang sama identik piksel (PSNR 99). **Syarat keras:** hanya sah selama
   tidak ada yang bergerak relatif ke matahari; untuk animasi bergerak bayangan jadi basi.
   Pakai hanya per-shot statis atau update berkala dengan sadar trade-off-nya.
4. **Paralel tidak menolong di VM ini.** 2 Chrome bersamaan (s=0.5, sm2048): READY 113 dtk
   (solo 72), frame samples0 46,3 + 59,4 dtk (solo 23,4) — throughput total sama/lebih buruk,
   RAM available sempat 83 MB, swap terpakai ±520 MB. 4 proses tidak diuji: bukti RAM di atas
   sudah menunjukkan tidak aman, dan CPU efektif ±1,5 core memang sudah jenuh oleh 1 proses
   (SwiftShader multithread, 136–145 thread per Chrome tree, RSS 1,7–2,7 GB).
5. **Flag lain tidak menolong:** `--use-angle=swiftshader-webgl` diabaikan (renderer tetap
   Vulkan SwiftShader, 37,3 vs 35,5 dtk/frame); headless-shell 2× lebih lambat (68,4 dtk/frame);
   `pcss=0` tidak lebih cepat (23,9 vs 22,6 stack sebanding) dan mengubah look (PSNR 30,1 dB) — ditolak.
   Pipeline enqueue 3 frame sekaligus: 49,8 dtk/3 frame, tidak ada overlap gain.
6. **Scene laut (Bajo) jauh lebih ringan dari demo portal, tapi tetap berat di VM.**
   Census runtime — portal: 703 mesh, 13.624 instance, 4,67 jt triangle, 16 lampu (14 point/spot),
   691 draw call, 6,79 jt triangle dirender/frame. Sea demo: 50 mesh, 2,46 jt triangle
   (grid laut saja ±1,1 jt), 1 lampu, 143 call. Harbour demo: 264 mesh, 5,12 jt triangle,
   1 lampu, 146 call. Frame s=0.5 samples0: sea 13,2 dtk, harbour 18,2 dtk, portal 22,6–25,7 dtk.
   Pelajaran desain: jumlah lampu point mahal (mematikan 14 point/spot portal hemat ±5,5 dtk/frame
   di s=0.5, −27%, tapi look berubah PSNR 29,5 dB — bukan rekomendasi, hanya bukti biaya lampu).
   Scene Bajo siang hari dengan 1 lampu matahari adalah arah yang benar.

## Tabel uji utama (demo portal, t=2,5)

Estimasi 55 dtk = 1.650 frame, mb=1 kecuali disebut. RAM = RSS Chrome tree.

| Setting | dtk/frame | Estimasi 1.650 frame | Beda gambar vs base sebanding | RAM |
|---|---:|---:|---|---:|
| s=0.5 base (sm8192, samples4) | 35,5 | ±16,3 jam | — (acuan; vs still s=1 `qc/smoke/t2.50.jpg` PSNR 30,7 dB) | 2.664 MB |
| s=0.5 samples0 | 25,7 | ±11,8 jam | PSNR 38,4 dB, MAE 1,05 | 2.655 MB |
| s=0.5 sm4096 + samples0 | 22,6 | ±10,3 jam | sm4096 saja PSNR 50,0 dB; gabungan PSNR 38,2 dB | 1.897 MB |
| s=0.5 sm2048 + samples0 | 23,4 | ±10,7 jam | sm2048 saja PSNR 45,9 dB | 1.774 MB |
| s=0.5 sm4096 + samples0 + shadowcache | 20,5–20,8 | ±9,5 jam | identik piksel di frame sama | ±2.420 MB |
| s=0.5 + AO off (kumulatif, kontribusi saja) | 20,2 | ±9,2 jam | AO off saja PSNR 35,8 dB — look berubah | 2.180 MB |
| s=0.5 tanpa bayangan (kontribusi saja) | grab/sync 9,3 | — | PSNR 15,5 dB — look rusak, bukan opsi | 2.216 MB |
| s=1 base sm4096 (preview zip) | 86,4 | ±39,6 jam | vs `qc/smoke/t2.50.jpg` PSNR 48,0 dB | 2.648 MB |
| s=1 sm4096 + samples0 | 62,9 | ±28,8 jam | PSNR 37,0 dB, MAE 1,12 | 2.562 MB |
| s=1 + shadowcache | 57,8–58,6 | ±26,7 jam | identik piksel di frame sama | 2.554 MB |
| s=2 base sm4096, mb=1 | 245,7 | ±112,6 jam (4,7 hari) | — | 2.464 MB |
| s=2 final zip `mb=6` (ekstrapolasi linear sub-frame dari baris di atas) | ±1.474 | ±28 hari | — | — |
| s=2 final zip, stack optimasi (ekstrapolasi faktor s=1: ×0,67) | ±990 | ±19 hari | samples0 di s=2 diperkirakan nyaris identik, belum terukur | — |
| sea demo s=0.5 samples0 | 13,2 | ±6,1 jam | PSNR 38,1 dB vs base-nya | 2.194 MB |
| harbour demo s=0.5 samples0 | 18,2 | ±8,4 jam | PSNR 33,8 dB vs base-nya | 2.112 MB |
| paralel 2× (s=0.5 sm2048 samples0) | 46,3 + 59,4 | tidak lebih cepat dari solo | identik | avail min 83 MB |

Catatan angka: variasi antar-run ±10–20% tergantung beban VM/agen lain. Frame pertama sesudah
READY terkontaminasi sisa eksekusi frame t=0; angka steady-state yang dipakai di tabel.
`gl.finish()` tidak menyinkronkan SwiftShader di harness ini; `grab()`/fence yang jadi titik sinkron.
DOF-off tidak terukur bersih (parameter ditimpa `focus()` tiap update); bloom=0 tidak menghemat
(pass blur tetap jalan). Keduanya tidak direkomendasikan dimatikan.

## Rekomendasi

**Jalur utama sekarang: GPU Colab (keputusan Omar 18:50 WIB).** Di GPU sungguhan, pakai setting
final zip apa adanya (`s=2&mb=6&mbmax=32&sh=.7`) — optimasi VM di bawah hanya cadangan dan
pembanding. Dua hal dari laporan ini tetap berguna di Colab:

- `&sm=4096` nyaris identik (PSNR 50 dB) dan menghemat memori shadow map 4×; aman dipakai
  kalau VRAM Colab sempit. `sm=2048` PSNR 45,9 dB, juga masih sangat dekat.
- Desain scene Bajo hemat lampu: 1 lampu matahari, hindari banyak point light.
  Grid laut 1,1 jt triangle adalah biaya tetap terbesar scene laut.

**Kalau terpaksa VM (cadangan):** `s=1&sm=4096` + samples0 (patch kecil di post.js/stage.js
episode copy, bukan engine zip) untuk preview ±29 jam/55 dtk scene portal, scene laut
diperkirakan ±17 jam (ekstrapolasi faktor s dari portal). Kualitas final zip di VM tetap
**tidak realistis**: ±19–28 hari per episode walau sudah dioptimasi. Jangan paralel, jangan
headless-shell, capture tetap `grab()` JPEG bawaan (123–217 ms, bukan bottleneck).

## Yang belum terukur (dihentikan sesuai instruksi penutupan)

- Diff samples0 di s=2 dan frame s=2 stack optimasi (run dihentikan di tengah).
- Biaya ffmpeg x264 terpisah (capture+transfer terukur <0,25 dtk/frame; encode belum diisolasi).
- Scene Bajo sebenarnya (baru demo sea/harbour; kacamata kayu/tombak/animasi menyelam belum ada).
