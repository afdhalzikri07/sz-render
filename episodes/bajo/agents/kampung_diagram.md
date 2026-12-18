# KAMPUNG & DIAGRAM LIMPA — gap kal.8–15 vs Segment Zero asli (19 Des 2026)

Agen kategori kampung/diagram. **Tidak mengubah kode episode** — dokumen ini
spesifikasi perbaikan siap eksekusi untuk agen produksi.
Patokan: `reference-sz/viral_*.mp4` (Segment Zero asli, 1080×1920) +
`channel/look_pack/` (still asli) + aturan katalog zip
(`engine/sets/explain_loops.js`, `explain_wedges.js`, `kit/xray.js`:
*"EXPLAINER SCENE in the world (no board)"*, *"explain what a vehicle carries
with an x-ray sweep instead of a chart"*). **Banjir/Ramen bukan patokan**
(koreksi Omar 01:00, `FIX_R2.md`).
Bukti kita: `qa-sidebyside/sheet_bajo_r2_ours.jpg` (t23.51–t43.69),
`channel/qc/bajo/r2/sheet_r2_lookpack.jpg`, kode `film.js` + `props/bajo_kit.js`.

## Vonis singkat

Kal.8–15 sekarang = **satu papan presentasi di dermaga kosong**, bukan kampung
hidup dan bukan penjelasan di dalam dunia. Segment Zero asli menjelaskan
mekanisme lewat **aksi di dunia** (roda kereta memercik api di rel, t35
`viral_t62JpTmUGNs`; dunia padat berlapis: hujan, lumpur bertekstur, pohon,
kabel, bangunan — `viral_NzyQaEz083Q` t20/t35) dan papan hanya muncul sebagai
tanda kecil di samping aksi (`explain_loops`: grade board di samping rel),
tidak pernah menelan frame. Kita kebalikannya: papan 4,1×3,15 m
(`bajo_kit.js:diagram()`) skala 0,98 di z=-4,75, kamera kal.12 di z=3,1
→ papan ≈93% lebar frame; tokoh nyata terdesak ke tepi/kepotong
(t35.72 peneliti kepotong kiri, t38.38/t40.93 warga menutupi limpa yang
sedang dibandingkan, t43.69 limpa kiri kepotong tepi). Perbandingan
"50% lebih besar" — twist film — **tidak pernah terbaca bersih dalam satu
frame pun** di kal.12–15.

---

## 3 gap terbesar

### G1. Diagram masih papan, tokoh di tepi — twist tidak terbaca (kal.10–15)
- Papan terlihat penuh kal.10–16 (`film.js:221` `visible=between(tc,10,16)`),
  jadi **twist bocor 2 kalimat lebih awal**: kedua limpa + ukurannya sudah
  tampil di kal.10–11 sebelum kata "lima puluh persen" (t29.03/t32.50).
- Siluet = telur pucat + bola kepala + cincin, bukan tubuh manusia: tanpa
  lengan/kaki/leher, limpa = oval merah menempel di luar torso. Di t35.72–
  t43.69 terbaca sebagai "telur + tomat", bukan organ di dalam tubuh.
  `design_bajo.md` §5 sebenarnya sudah benar: *"siluet tubuh tembus pandang
  di samping tokoh saat pemindaian"* — implementasi menyimpang jadi papan.
- Penggaris di tengah terbaca jahitan/stitch, bukan alat ukur; halo kuning
  + titik merah berputar = dekorasi, bukan mekanisme.
- Tokoh nyata tidak berakting terhadap diagram: peneliti & warga posisi
  tetap `[11.9,1.28,-3.7]` / `[14.55,1.28,-3.8]` selama kal.8–17
  (`film.js:239-245`), hanya ekspresi + tangan kal.13–15 yang berubah.
  Bandingkan `look_pack/key_01_lab.jpg`: dua tokoh di tengah set padat,
  tangan menunjuk benda yang dijelaskan, ekspresi berlawanan.

### G2. Kampung bukan kampung: 3 klon rumah + dermaga kosong, tanpa kehidupan
- Hanya 3 `stiltHouse` identik (1 pintu + 1 jendela menyala + atap kerucut
  4 sisi yang sama, `bajo_kit.js:stiltHouse`) di satu baris z≈-8, dan
  **tertutup papan** di hampir semua shot kal.10–15. Jetty = satu box
  11×0,14×2,2 m + 8 tiang satu baris (`film.js:44-47`) — tanpa papan
  lantai per bilah, bracing, tali, bollard, tangga air. Katalog
  `sets/harbour.js` (jetty per-bilah, shed, pennant berkibar) tidak dipakai;
  dari `harbour_life` hanya camar.
- Kehidupan = rak ikan + 1 kano diam. Anak **membeku** di jetty
  `[10.1,1.28,-3.5]` sepanjang kal.9–17 (`film.js:187`); balita di
  y=-1,05 (`film.js:246`) tenggelam di bawah permukaan — di t26.07 hanya
  kepala kecil terbalik di air dekat kano, kalimat "belajar berenang sebelum
  bisa berjalan" **tidak terbukti gambar**. Peneliti/warga membeku (G1).
  Tidak ada orang berjalan, menjemur, memperbaiki jala, anak lain, perahu
  bergerak, asap dapur, ayam, cucian — padahal inilah yang membuat frame
  Segment Zero asli hidup di setiap detik (hujan/percik/daun/tekstur tanah).
- Geografi salah baca: rumah di belakang papan, air cyan datar di bawah
  jetty tanpa bayangan tiang/refleksi rumah/karang dangkal; tidak ada
  lapisan jauh (bukit/mangrove/rumah baris kedua) → kampung terbaca set
  panggung 1 lapis, lawan `film_01_town_soldiers.jpg` (barisan rumah
  pastel receding + lampu receding = kedalaman) dan `world_01` (haze
  memisah bidang jauh).

### G3. Saturasi/grade: cyan jenuh + gelap, bukan pastel terang Segment Zero
Ukur PIL HSV 270×480 (metode sama seperti FIX_R2):
| frame | S mean | % piksel S>0,5 | V mean |
|---|---|---|---|
| kita t35.72 (twist) | 0,434 | **40,3%** | **0,509** |
| kita t43.69 (kal.15) | 0,380 | 34,1% | 0,498 |
| kita t23.51 (kal.8) | 0,462 | 42,1% | 0,638 |
| look_pack film_01 | 0,324 | **13,4%** | **0,794** |
| look_pack film_04 | 0,382 | 33,5% | 0,627 |
| look_pack film_06 | 0,418 | 36,3% | 0,421 (lambung kapal gelap, bukan siang) |

Masalahnya bukan "kurang jenuh" tapi **distribusi**: bidang raksasa cyan
jenuh (langit+air `sea_day`) + jetty/papan gelap, V rata-rata 0,50 untuk
adegan siang bolong. Segment Zero siang = pastel terang berhaze hangat,
warna jenuh hanya aksen kecil (rumah film_01, daun musim gugur di video
asli). Rumah kita `#5d8b96/#a87a58/#6d8a72` di t26.07 terbaca navy/cokelat
gelap di bawah atap kuning jenuh — kebalikan pastel.

---

## Perbaikan utama (siap eksekusi, urut prioritas)

### P1. Bunuh papan — limpa di dalam tubuh tokoh nyata (x-ray in-world)
Ikuti `kit/xray.js` + `design_bajo.md` §5, bukan chart:
1. Hapus `BK.diagram()` dari film (papan, siluet telur, penggaris, halo).
   Ganti: **overlay torso tembus pandang pada tubuh warga/ayah sendiri** —
   elipsoid pucat opacity 0,35 mengikuti torso tokoh (parent ke posisi
   tokoh, bukan grup statis), limpa merah solid di dalamnya sisi kiri
   perut. Ukuran: limpa Bajo Ø≈0,34 m, tetangga darat Ø≈0,23 m
   (rasio volume terbaca 1,5×; jangan skala linear 1,5× = terlihat 3,4×).
2. Sweep pemindaian = band `kit/xray.js` melintasi torso warga kal.11
   (kiri→kanan mengikuti probe), limpa menyala saat band lewat. Ini
   menggantikan sweep cyan di papan.
3. Perbandingan kal.12–13: **dua tokoh nyata berdampingan** di jetty
   (warga Bajo + tetangga darat), kamera medium 2-shot, kedua overlay
   limpa tampil bersamaan, garis ukur tipis hanya di bawah kedua limpa
   (bukan penggaris vertikal). Peneliti di samping menunjuk limpa besar
   (tangan ke benda, seperti key_01_lab) — tokoh tidak lagi di tepi.
4. Kal.15–16 mekanisme: titik merah mengalir **dari limpa ke dada**
   (jalur melengkung di dalam torso), bukan berputar mengelilingi oval;
   limpa memeras (skala 1→0,72) sinkron denyut. Kal.16 overlay yang sama
   pindah ke tubuh ayah bawah air (sudah ada dots — arahkan alirannya).
5. Twist tidak bocor: overlay limpa **baru muncul** saat probe menyentuh
   perut kal.11; kal.10 hanya peneliti + alat + wajah warga penasaran.

### P2. Peneliti + alat pindai harus kontak fisik (kal.10–11)
Sekarang scanner melayang di `[12.35,2.2,-3.55]` skala 1,45, probe
menggantung, warga 2,2 m jauhnya di x=14,55 (`film.js:228-229`) — tidak
ada yang dipindai. Perbaiki:
- Warga duduk/berdiri di bangku jetty, baju terangkat sedikit; peneliti
  berlutut di sampingnya, satu tangan memegang probe **menempel perut
  warga** (probe mengikuti permukaan perut, gerakan menyapu pelan
  0,15 m kiri-kanan), tangan lain memegang unit; kabel probe melengkung
  nyata (tube yang sudah ada, arahkan ke perut).
- Layar scanner menghadap kamera miring 30°, gambar limpa di layar
  **muncul bertahap** mengikuti sweep (skala blob 0→1), bukan blob statis.
- Antrean "satu per satu" kal.11: 3 warga antre di belakang bangku,
  yang selesai berdiri dan berikutnya maju selangkah pada kata
  "satu per satu" — gerakan antre = bukti kalimat + kehidupan kampung.
- Kostum peneliti: `reporter` (blazer teal + kepang) terbaca wartawan;
  ganti varian lapangan: kemeja terang + rompi + topi + tas alat di kaki
  (salin def terdekat di `costumes_civil.js`, konstruksi rig tidak berubah).

### P3. Kampung dibangun sebagai tempat, bukan latar (kal.9–15)
1. **7–9 rumah, 2 baris kedalaman**, variasi nyata per rumah: lebar
   2,6–4,2 m, tinggi lantai 1,2–1,9 m, atap pelana (bukan kerucut sama)
   kemiringan beda, warna pastel film_01 yang didesaturasi hangat
   (mis. `#a8c8c4 #e3c298 #c9d6b8 #dfb49a #b7c9dd`, atap rumbia
   `#b59a5e`→variasi `#a98a52/#c2a468`), jendela 2–3 sebagian terbuka
   berdaun, pintu sebagian terbuka, teras + tangga ke air, tiang
   bracing silang, bayangan tiang di air.
2. Jetty per-bilah (pinjam konstruksi `sets/harbour.js` skala kampung):
   bilah dengan celah, tiang dua baris + bracing, tali tambat, bollard,
   tangga air, keranjang/peti/jala terlipat di lantai.
3. Lapisan: foreground tiang+tali+keranjang di tepi frame (blur DOF),
   mid jetty+tokoh, far baris rumah kedua + mangrove/bukit berhaze.
   Air dangkal di bawah rumah: karang/pasir terlihat + refleksi gelap
   rumah, bukan cyan datar.
4. **Kehidupan loop (tiap shot ≥3 gerak latar)**: perempuan membawa
   keranjang berjalan di jetty (lintas frame ±6 dtk), lelaki duduk
   memperbaiki jala (tangan berulang), anak berlari menyeberang,
   cucian berkibar di tali antar rumah, 2–3 kano bobbing + 1 kano
   melintas jauh, asap dapur tipis dari 1 rumah, camar tetap.
   Tokoh latar = varian `cast_civil` warna beda, skala/tinggi beda.
5. Anak tidak membeku: kal.9 ia di tepi jetty menunjuk balita; kal.10–11
   mengintip dari belakang peneliti; kal.12–13 reaksi surprise bersama
   warga; kal.14–15 duduk di rak ikan menendang kaki. Posisi per kalimat,
   bukan satu titik kal.9–17.

### P4. Variasi shot diagram/kampung — satu kalimat satu gambar beda
Sekarang kal.10–15 = 6 kalimat, 1 komposisi papan (kamera hanya geser
kiri-kanan). Ganti (kamera kontinu tetap, tanpa cut baru):
| Kal | Shot baru | Event pada kata kunci |
|---|---|---|
| 8 | Medium anak di perahu, pull-back pelan mengungkap kampung jauh di belakang + gelembung ayah di permukaan air dekat perahu | anak geleng→menatap kampung pada "latihan" (motivasi pindah tempat) |
| 9 | Lebar kampung dari air: rumah 2 baris + jetty hidup, balita mengapung di pelampung kayu di foreground, ibu memegangnya, anak menunjuk dari jetty | balita menendang air pada "sebelum bisa berjalan" |
| 10 | Medium peneliti tiba: turun dari kano bawa tas alat, warga menoleh | tas dibuka, scanner menyala pada "menemukan" |
| 11 | Dekat: probe di perut warga + layar scanner + antrean 3 warga di belakang (DOF) | sweep x-ray + limpa menyala pada "dipindai"; antrean maju pada "satu per satu" |
| 12 | Medium 2-shot warga Bajo vs tetangga darat berdampingan, overlay limpa keduanya | limpa Bajo membesar ke ukuran akhir pada "lima puluh persen", peneliti menunjuk |
| 13 | Geser ke tetangga darat: latar kebun/tanah kering di ujung jetty (kontras laut vs darat), limpa kecilnya | garis ukur berhenti di limpa kecil pada "lebih besar" |
| 14 | Warga Bajo non-penyelam di rak ikan (kerja darat kampung), overlay limpanya tetap besar, ia mengangkat bahu | bahu terangkat + limpa berdenyut pada "tetap besar" |
| 15 | Dekat torso warga: limpa + titik merah mengalir ke dada | aliran mulai pada "kaya oksigen" |

Balita kal.9: posisi permukaan y≈-0,15 (dada di air, kepala di atas),
pelampung/pegangan ibu, tendangan kaki + cipratan kecil — bukan
`swimPose` tenggelam y=-1,05.

### P5. Grade pastel terang
- Target ukur still siang kampung: **%S>0,5 ≤35%, V mean 0,60–0,70**
  (film_04 sebagai acuan siang; film_01 13,4%/0,794 untuk langit haze).
- Air/sky: turunkan saturasi cyan `sea_day` di area kampung (shallow
  lebih pucat kehijauan, horizon berhaze hangat), rumah pastel P3.1,
  jetty kayu lebih terang `#b08a58`, hapus emissive papan (papan hilang).
- Satu aksen jenuh per frame saja: limpa merah (kal.11–15) / kacamata
  kayu / ikan oranye — seperti aksen merah film_01.

## Gap per kalimat (ringkas, bukti → perbaikan)
- **Kal.8 (22,28–24,74)** t23.51: anak besar terbaca (R2 beres), tapi
  "orang mengira" tanpa orang; latar laut kosong, tidak ada jembatan ke
  kampung. → P4 kal.8.
- **Kal.9 (24,74–27,40)** t26.07: balita tenggelam tak terbaca, anak
  membeku di jetty, 2 rumah gelap + atap kuning jenuh, air cyan datar.
  → P3+P4 kal.9, balita di permukaan.
- **Kal.10 (27,40–30,66)** t29.03: papan+kedua limpa sudah tampil
  (twist bocor), scanner melayang, peneliti di tepi kepotong. → P1.5+P2+P4.
- **Kal.11 (30,66–34,34)** t32.50: tidak ada kontak probe-perut, tidak
  ada antrean "satu per satu", warga kepotong kanan. → P2.
- **Kal.12 (34,34–37,10)** t35.72: limpa kiri kepotong + peneliti
  menutupinya; perbandingan tidak bersih. → P1.3 (2-shot tokoh nyata).
- **Kal.13 (37,22–39,54)** t38.38: warga menutupi limpa besar, tetangga
  darat hanya siluet telur, tanpa konteks darat. → P4 kal.13.
- **Kal.14 (39,54–42,32)** t40.93: shot sama persis, "tidak menyelam"
  tidak dibuktikan aktivitas darat. → P4 kal.14 (rak ikan).
- **Kal.15 (42,32–45,06)** t43.69: titik merah mengelilingi oval,
  bukan menyimpan/mengalir; papan sama. → P1.4 (aliran ke dada).

## Verifikasi sesudah perbaikan (wajib sebelum klaim setara)
1. Still s=1 t23.51/26.07/29.03/32.50/35.72/38.38/40.93/43.69 disandingkan
   look_pack film_01/film_04/key_01 + frame `reference-sz` — bukan Banjir/Ramen.
2. Mute test: tanpa caption, penonton bisa menunjuk limpa mana yang lebih
   besar di t35.72 dan balita berenang di t26.07.
3. Ukur HSV still kampung siang: %S>0,5 ≤35%, V mean 0,60–0,70.
4. Framecheck: subjek kunci kal.11 = probe+perut, kal.12 = kedua limpa
   utuh dalam frame (tambah subjek `limpa-bajo`+`limpa-darat`), kal.9 =
   balita. Camcheck ulang di Colab (masih terbuka dari FIX_R2).
5. Tidak diklaim setara sebelum mata Omar + QA independen lolos.
