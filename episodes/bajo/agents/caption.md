# CAPTION & TIPOGRAFI — Bajo vs Segment Zero asli (19 Des 2026)

Sumber ukur: `reference-sz/viral_NzyQaEz083Q.mp4` (68,27 dtk) + `viral_t62JpTmUGNs.mp4`
(61,70 dtk), keduanya 1080×1920 dan ber-watermark "Ø SEGMENT ZERO" → ini Segment Zero
asli (STATUS.md 01:00 bilang belum ketemu; dua file ini sudah ada, pakai ini).
`look_pack/film_*.jpg` = 1080×1152, terpotong di atas band caption → TIDAK bisa dipakai
mengukur caption. Ours: `channel/episodes/bajo/core/captions.js` (identik engine/,
md5 sama), timeline 162 kata/57,17 dtk, sheet `qa-sidebyside/sheet_bajo_r2_ours.jpg`.
Grouping ours disimulasikan persis dari kode captions.js atas timeline.json.

## Yang SUDAH setara (jangan diutak-atik)

| Ukuran | Segment Zero asli (terukur piksel) | Bajo sekarang | Selisih |
|---|---|---|---|
| Inti putih caption y | 68,1–71,0 %H ("hand-fitting", "leans out", "a brand-new" semua sama) | center 70,0 %H, font 74 px → inti ≈68–71,5 %H | ≤0,5 %H (±10 px) |
| Tinggi huruf (ascender→baseline) | 56 px @1920 = 2,9 %H | 56 px (bbox Noto 74 px) | 0 |
| x-height | ≈38 px | ≈40 px | +2 px |
| Lebar string sama | "hand-fitting" 466 px, "leans out" 352 px, "a brand-new" 492 px (45,6 %W) | Noto 74 px: 446 / 342 px | −3 s.d. −4 % (font, lihat Gap 2) |
| Outline | halo hitam ≈3–4 px/sisi @540 lebar | lineWidth 15 = 7,5 px/sisi @1080 | setara |
| Warna/isi | putih, tanpa warna/emoji, 1–2 kata, tengah | sama | — |
| Pop-in | tidak terverifikasi frame-per-frame | scale 1,16→1 dalam 0,066 dtk tiap grup | pertahankan (engine asli) |

Kesimpulan: geometri caption engine memang engine Segment Zero. Gap bukan di y/ukuran,
tapi di tiga hal di bawah.

## GAP 1 (terbesar) — Grouping Inggris dipakai untuk bahasa Indonesia: kata fungsi menggantung + flicker

`SMALL` di captions.js hanya kata Inggris (a/the/in/of…). Akibat terukur atas 162 kata:
115 grup (68 satu kata, 47 dua kata), median tampil 0,48 dtk, **9 grup <0,25 dtk**
(flicker, di bawah ambang baca), dan **14 grup berakhir kata fungsi menggantung**:

- Menggantung: `masih di` 19,82 · `ikan untuk` 20,98 · `sesuatu yang` 28,86 ·
  `Bajo di` 31,12 · `satu per` 33,46 · `persen lebih` 36,08 · `darat yang` 38,32 ·
  `merah yang` 43,74 · `bukan di` 54,08 (ini punchline! "Rahasianya / bukan di /
  kacamata." — preposisi menggantung tepat di twist).
- Flicker <0,25 dtk: `hanya` 1,02 (0,24) · `air.` 5,42 (0,24) · `Tanpa` 11,70 (0,22) ·
  `dari` 37,76 (0,20) · `tidak` 38,78 (0,24) · `seperti` 47,00 (0,20) ·
  `untuk` 50,22 (0,18, terpendek) · `Ia` 51,06 (0,24) · `dari` 52,62 (0,20).
- Kata kunci terpotong dari angkanya: klaim inti "lima puluh persen lebih besar"
  tampil `lima puluh` 35,68 → `persen lebih` 36,08 → `besar.` 36,78; angka tidak
  pernah utuh di layar. Sama: `satu per` → `satu.` 34,07; `tidak bisa` → `dilatih.`
  (yang ini masih terbaca).
- Tanda baca ikut tampil: `kayu,` `tabung,` `air.` `kacamata.` — di frame referensi
  yang dicek tidak ada koma/titik tampil.

Perbaikan persis (di `groups()` captions.js, salinan episode saja dulu untuk tes):
1. `SMALL` ganti/tambah Indonesia: `di ke dari yang dan atau tapi untuk dengan pun per
   ia itu ini hanya cuma saat sebelum sesudah lebih satu` — kata ini WAJIB menempel ke
   kata SESUDAHNYA, tidak boleh jadi kata terakhir grup (kecuali `itu/ini` sesudah
   nomina: `Pagi itu`, `Anak itu` sudah benar, pertahankan).
2. Aturan keras: grup tidak boleh berakhir `di|ke|dari|yang|untuk|per|dengan|dan`.
   Kalau tabrakan batas 11 karakter, pecah SEBELUMNYA (satu kata), bukan sesudahnya.
   Hasil wajib: `bukan` + `di kacamata.`; `satu` + `per satu.`; `masih` + `di bawah,`;
   `ikan` + `untuk makan` tidak muat → `ikan` + `untuk` dilarang → `ikan untuk` ganti
   jadi `membidik ikan` + `untuk makan` + `malam.` (geser batas satu kata ke belakang).
3. Angka utuh: `lima puluh` + `persen` tidak muat 11 char (12) → naikkan batas ke
   13 char KHUSUS bila grup mengandung kata angka (`satu dua tiga empat lima enam
   tujuh delapan sembilan sepuluh puluh ratus persen jam`), target tampil
   `lima puluh` → `persen lebih` tetap, tapi `persen` tidak boleh pisah dari angka
   dengan jeda grup lain di antaranya — atau tampilkan `50%`? JANGAN: VO bilang
   "lima puluh persen", caption harus sama dengan VO. Cukup aturan 2 + batas 13.
4. Minimum tampil 0,30 dtk: grup <0,30 dtk digabung ke grup berikutnya bila total
   ≤13 char, kalau tidak, curi waktu dari grup sesudahnya (end = t0+0,30, grup
   berikutnya mulai tetap di t0-nya; tumpang-tindih dilarang, jadi geser t0 grup
   pendek maju maks 0,06 dtk mendekati kata berikutnya — masih sinkron di mata).
   Target: 0 grup <0,30 dtk, median tetap ≈0,48 dtk.
5. Buang tanda baca tampil: `clean()` juga strip `[.,!?…:;]$`. Batas kalimat tetap
   pakai tanda baca asli untuk aturan tidak-menyeberang.
6. Verifikasi: jalankan simulasi grouping atas timeline.json, cetak semua grup;
   PASS = 0 grup berakhir kata fungsi, 0 grup <0,30 dtk, `di kacamata.` utuh,
   tidak ada koma/titik tampil. Baru render still di t=1,1 / 20,2 / 36,2 / 50,3 / 54,3.

## GAP 2 — Font-nya bukan Montserrat: file `Montserrat.ttf` isinya Noto Sans Bold

Terbukti dari metadata font (kedua salinan, engine + episode, md5 sama):
`Montserrat.ttf` = **Noto Sans Bold, weight 700 statis**, 515.752 byte. Kode meminta
`800 74px` dan mendaftarkan FontFace `weight:'100 900'` (seolah variable) → Chrome
menebalkan paksa (faux-bold) font 700 jadi 800: stem melebar tidak rata, counter
a/e menyempit — di sheet r2 caption terlihat lebih "blobby" dari referensi pada
ukuran sama. Bentuk huruf juga beda kelas: Noto humanis (a dua tingkat sempit,
g satu tingkat) vs Montserrat geometris ExtraBold yang dipakai Segment Zero/zip
(brand-kit §4: "Montserrat ExtraBold"). Lebar terukur −3 s.d. −4 % dari referensi
untuk string yang sama (tabel di atas) konsisten dengan font pengganti ini.

Perbaikan persis:
1. Ganti file dengan Montserrat ExtraBold asli (OFL, dari Google Fonts sesuai
   sz-setup §5b — butuh izin unduh Omar; JANGAN unduh diam-diam). Ganti di
   `channel/engine/core/` DAN `channel/episodes/bajo/core/`, samakan md5, simpan
   lisensi OFL di sebelahnya.
2. FontFace weight jujur: `weight:'800'` (bukan '100 900'); font string tetap
   `'800 74px CapFont'`.
3. Montserrat lebih lebar: ukur ulang `menghabiskan` (grup terlebar sekarang,
   551 px = 51,0 %W di Noto; referensi maks terukur 45,6 %W). Tambah scale-to-fit:
   bila lebar teks >520 px (48 %W), kecilkan font per grup sampai 520 px
   (`g.font = 800 ${Math.min(74, 74*520/w)}px`), y tetap. Ini juga menahan grup
   13 char dari Gap 1.3. Kata tunggal panjang tidak boleh menyentuh tepi aman
   Shorts (±60 px crop sisi + tombol kanan).
4. y geser tipis 0,70 → 0,695 H (center inti putih referensi ≈69,6 %H; brand-kit
   bilang 69 %). Selisih cuma 10 px, tapi gratis.
5. Outline pertahankan lineWidth 15; shadow turunkan sedikit: blur 10→7,
   offsetY 5→4, alpha 0,55→0,45 (halo bawah ours lebih tebal dari referensi,
   terlihat di sheet pada latar pasir terang t=13–18).
6. Verifikasi: still s=2 t=3,3 (`menghabiskan`) + t=13,0 (`tanpa sirip`) +
   t=55,5 (`Rahasianya`); ukur lebar inti putih ≤520 px, y inti 68–71 %H,
   counter a/e terbuka di downscale 270×480.

## GAP 3 — Watermark + end card tidak ada sama sekali; film berakhir 0,06 dtk sesudah kata terakhir

Referensi asli: watermark "Ø SEGMENT ZERO" kecil letterspaced putih ±55 % opacity,
muncul sesudah 3 dtk pertama (frame t=1,5 bersih, hanya caption — sesuai zip
post-layer), posisi atas (y≈12–13 %H, x kanan-tengah; zip: ≥110 px dari sisi,
y≥260 px, pindah sudut tiap ±6 dtk: kiri-atas → kanan-atas → kiri di atas band
caption). End card: pil merah "🔔 Subscribe for more" terukur x 24–76 %W,
y 15,1–19,7 %H, muncul sesudah kata terakhir, gambar jalan terus di bawahnya,
tanpa caption. Zip brand-kit §6: end card tampil frame sesudah kata terakhir,
gambar lanjut ±1,35 dtk, + signature sound 0,5–1,5 dtk.

Bajo sekarang: tidak ada `brand/`, tidak ada watermark, tidak ada end card,
`film_dur` = 57,17 = persis durasi VO; caption terakhir `bersamanya.` berakhir
57,11 → ekor film cuma **0,06 dtk**. Punchline langsung putus, tidak ada ruang
end card/signature sound, penonton tidak diarahkan follow.

Perbaikan persis:
1. `timeline.json`: `film_dur` 57,17 → **58,35** (kata terakhir berakhir 56,96 +
   1,39 dtk ekor). Caption terakhir tetap berakhir 57,11; sesudah itu layar bersih
   dari caption.
2. Watermark Kronik (BUKAN teks Segment Zero): mark + "KRONIK 1 MENIT" kecil
   letterspaced, putih 55 % opacity, fade-in 10 frame mulai t=3,0, pindah sudut
   tiap 6 dtk (kiri-atas x≥110,y≥260 → kanan-atas → kiri y≈55 %H di atas band
   caption), tinggi huruf ±26 px (1,35 %H, sama skala referensi). Gambar di
   overlay canvas yang sama dengan caption (fallback zip: `layers(t)`), z di bawah
   caption. 3 dtk pertama WAJIB bersih.
3. End card mulai frame pertama sesudah 56,96 (t≈57,0): pil subscribe gaya channel
   sendiri (teks Omar putuskan, mis. "Subscribe buat yang berikutnya"), posisi
   meniru referensi x 24–76 %W, y 15–20 %H, pop/slide kecil 6–8 frame, tahan
   sampai 58,35. Gambar di bawahnya tetap hidup (ayah+anak di perahu, jangan freeze).
4. Signature sound di t=57,0 (milik sendiri/berlisensi, zip §6) — serahkan ke agen
   sound, caption agent hanya menandai titiknya.
5. Verifikasi: still t=1,5 (tanpa watermark), t=3,2 (watermark fade), t=9,5
   (sudut pindah), t=57,6 (end card, tanpa caption, gambar hidup), t=58,3 (frame
   terakhir bukan hitam/freeze).

## Gap kecil lain (terukur, urutan dampak)

- **Caption menimpa subjek/dek** (sheet r2): t=2,83 `dan bisa` di atas kaki+dek
  perahu; t=23,51 `rahasianya` memotong lambung di kaki anak; t=26,07 `belajar`
  menimpa kepala kecil di air; t=29,03 `sesuatu yang` di atas ring alat pindai;
  t=32,50 `limpa mereka` di atas dek+kaki; t=49,58–55,15 semua di atas dek perahu.
  Di referensi caption juga menimpa meja/loko, TAPI wajah+aksi selalu di atas band
  62–76 %H dan garis dek/meja tidak tepat di y caption. Di Bajo garis dek duduk
  persis di y≈70 %H di ≥6 shot → caption seperti menempel di dek. Perbaikan bukan
  di caption (y sudah benar) tapi staging/kamera: geser dek keluar band — dek
  selesai di ≤62 %H atau mulai di ≥76 %H (serahkan ke agen kamera/komposisi,
  sebut t di atas). Aturan zip: tidak ada yang penting di band 62–76 %H.
- **Satu-satunya jeda kosong**: 32,11–32,30 (0,19 dtk tanpa caption sesudah
  `Sulawesi,`) — dari aturan pause >0,3 dtk. Referensi tidak terverifikasi untuk
  ini; jeda 0,19 dtk terasa kedip. Perbaikan: end = t1+0,15 → tahan sampai grup
  berikutnya bila jeda ≤0,45 dtk (bukan 0,3).
- **Kata pertama t=0,00 persis** + pop 1,16: hook langsung tampil, ini benar
  (referensi t=1,5 caption sudah jalan, watermark belum). Pertahankan.
- Grup terpanjang tampil `Sore itu` 0,88 dtk dan `Di karang,`/`Bahkan Bajo`
  0,80 dtk — masih wajar, tidak perlu dipotong.

## Urutan kerjakan

1. Gap 1 (grouping Indonesia + min 0,30 dtk + strip tanda baca) — murni kode
   captions.js episode + simulasi verifikasi, tanpa aset baru.
2. Gap 3.1 (film_dur 58,35) + watermark/end card overlay — butuh teks end card
   putusan Omar.
3. Gap 2 (Montserrat ExtraBold asli) — butuh izin unduh Omar (sz-setup §5b);
   sampai itu, Noto Bold 700 dengan weight jujur '700' lebih bersih daripada
   faux-bold 800: ubah font string ke `700 74px` sebagai langkah sementara,
   lebar menyusut ±2 % lagi tapi counter terbuka.
