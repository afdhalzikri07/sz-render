# Kemasan Episode Bajo — Thumbnail & Upload (tanpa upload)

Status: **usulan kemasan saja. Tidak ada upload, jadwal, atau ubah visibility.**
Keputusan akhir thumbnail + judul + tayang: **Omar, sesudah Gate C.**

Patokan thumbnail: **Thumb_01 Kronik** (bukan RicksClips) — latar navy vignette
`#080E26`→`#02040E`, subjek raksasa tengah + sunburst emas 24 sinar, badge pil
emas di atas, judul italic 2 baris (putih→biru pucat / kuning `#FFE23C`→oranye
`#FF7A00`, outline hitam tebal), stiker merah `#DC1E28` miring −9° + panah merah,
stickman besar kanan-bawah ber-glow emas. Ukuran 1080×1920 JPG < 2 MB.
Komposisi/koordinat persis: `publish/THUMBNAIL_PLAN.md`; alat:
`publish/make_thumbnail.py`.

## Peringatan teknis sebelum membuat thumbnail (dari stills r2-colab)

1. **Stills `qa-sidebyside/bajo_r2/r2-colab/*.jpg` semuanya bercaption**
   ("menyelam", "ayahnya diam", "membidik", dst). Jangan dipakai langsung.
   Render ulang still yang sama dengan `nocap=1` (skill sz-publish), atau ambil
   frame bersih dari final sebelum caption dibakar.
2. **`make_thumbnail.py` memotong subjek dari bagian bawah frame**
   (`subject()`: `top = (h-th)*0.85`). Kalau diberi frame 1080×1920 utuh,
   kepala tokoh terpotong dan caption ikut masuk. **Pre-crop dulu** frame bersih
   ke kotak subjek tiap konsep di bawah (rasio ±980:1080), baru masukkan ke script.
3. **Badge tidak pakai tahun.** Template Thumb_01 menulis `KISAH NYATA <tahun>`,
   tapi episode ini bukan satu kejadian bertahun: studi limpanya 2018, hidup
   Bajo di laut >1.000 tahun. Badge `KISAH NYATA 2018` akan terbaca seolah
   kejadiannya 2018. Pengganti yang tetap seformat: **`KISAH NYATA • SULAWESI`**
   (muat di pil, `fit_font` maks 820 px). Kalau Omar tetap mau tahun, tahunnya
   harus dijelaskan di deskripsi sebagai tahun studi, bukan tahun kejadian.

## Tiga konsep thumbnail (satu per sudut: objek / orang / paradoks)

### Konsep 1 — OBJEK: kacamata kayu ⭐ TERKUAT

- **Frame:** `t1.00.jpg` versi nocap — ayah besar di tengah perahu, kacamata
  kayu raksasa di dahi, anak di kanan, laut turkuis + langit biru. Wajah dan
  kacamata paling besar dan paling terbaca dari semua still; ini juga benda
  plant kalimat 1, jadi thumbnail menjanjikan persis hook video.
- **Pre-crop subjek:** `x 60–1040, y 260–1340` (kacamata + wajah ayah utuh,
  anak tetap terlihat sebagian di kanan, caption di y±1330 tidak masuk;
  verifikasi di still nocap final).
- **Badge:** `KISAH NYATA • SULAWESI`
- **Baris 1 (putih):** `KACAMATA`
- **Baris 2 (kuning-oranye):** `KAYU AJA?`
- **Stiker merah:** `5 JAM/HARI?` — panah merah menunjuk kacamata kayu di dahi
  ayah (geser ujung panah dari bawaan script (640,1080) ke arah kacamata;
  jangan menutup wajah).
- **Kenapa kuat:** satu benda aneh + satu angka. Kata thumbnail tidak mengulang
  judul; judul memberi konteks (Bajo, sampai 5 jam sehari), thumbnail memberi
  pertanyaan (cuma kacamata kayu?). Tidak membocorkan twist limpa.
- **Judul pasangan:** **Nelayan Bajo Menyelam Sampai 5 Jam Sehari** (41 karakter)

```bash
cd ~/workspace/shorts/segment-zero-test/publish
python3 make_thumbnail.py --image frame_bajo_t1_nocap_crop.jpg \
  --badge "KISAH NYATA • SULAWESI" \
  --line1 "KACAMATA" --line2 "KAYU AJA?" \
  --sticker "5 JAM/HARI?" --out thumb_bajo_1_objek.jpg
```

### Konsep 2 — ORANG: ayah–anak di bawah air

- **Frame:** `t15.55.jpg` versi nocap — ayah + anak berdampingan berkacamata,
  tombak diagonal, ikan dan karang di bawah. Emosi ayah–anak paling terasa,
  tapi tokoh lebih kecil dari Konsep 1 dan separuh bawah frame adalah dasar
  laut kosong, jadi wajib crop ketat.
- **Pre-crop subjek:** `x 120–1080, y 120–1180` (dua wajah + tombak utuh,
  sedikit karang/ikan di bawah; caption y±1330 tidak masuk).
- **Badge:** `KISAH NYATA • SULAWESI`
- **Baris 1:** `AYAH MASIH`
- **Baris 2:** `DI BAWAH!`
- **Stiker merah:** `ANAK NAIK!` — panah ke ayah.
- **Catatan jujur:** frame ini menampilkan ayah dan anak **bersama**, sedangkan
  teksnya soal anak naik duluan (kalimat 6–7). Itu janji adegan berikutnya,
  bukan yang terlihat di frame — masih dibayar video, tapi lebih lemah dan
  sedikit tidak sinkron dibanding Konsep 1. Simpan sebagai varian CTR.
- **Judul pasangan:** Anaknya Naik Duluan, Ayahnya Masih di Bawah (43 karakter)

```bash
python3 make_thumbnail.py --image frame_bajo_t1555_nocap_crop.jpg \
  --badge "KISAH NYATA • SULAWESI" \
  --line1 "AYAH MASIH" --line2 "DI BAWAH!" \
  --sticker "ANAK NAIK!" --out thumb_bajo_2_orang.jpg
```

### Konsep 3 — PARADOKS: tanpa alat selam

- **Frame:** `t20.85.jpg` versi nocap — ayah sendirian membidik tombak ke ikan,
  ekspresi tegang. Cerita "tanpa tabung" langsung terlihat, tapi tokoh di kiri
  dan lebih kecil; crop harus menggeser dia ke tengah.
- **Pre-crop subjek:** `x 40–1080, y 300–1450` (ayah + tombak + ikan cokelat
  kanan-bawah; caption y±1330 **masuk** di crop ini, jadi still nocap wajib,
  bukan opsional).
- **Badge:** `KISAH NYATA • SULAWESI`
- **Baris 1:** `TANPA TABUNG`
- **Baris 2:** `TANPA SIRIP!`
- **Stiker merah:** `CUMA TOMBAK?` — panah ke tombak/ayah.
- **Catatan jujur:** dua barisnya panjang; font otomatis mengecil (cek jangan
  di bawah ±120 px, kalau iya pendekkan). Klaim "tanpa sirip" aman hanya
  sebagai peralatan tradisional pada umumnya (sumber naskah), bukan klaim
  semua penyelam Bajo selalu begitu.
- **Judul pasangan:** Tanpa Tabung, Kok Bisa Selama Itu di Laut? (42 karakter)
  — judul ini mengulang kata thumbnail "tanpa tabung", melanggar lint
  packaging; kalau konsep 3 yang dipilih Omar, judul diganti:
  **Rahasia Nelayan Bajo Bukan di Alatnya** (37 karakter).

```bash
python3 make_thumbnail.py --image frame_bajo_t2085_nocap_crop.jpg \
  --badge "KISAH NYATA • SULAWESI" \
  --line1 "TANPA TABUNG" --line2 "TANPA SIRIP!" \
  --sticker "CUMA TOMBAK?" --out thumb_bajo_3_paradoks.jpg
```

### Frame yang sengaja TIDAK dipakai

- `t29.03–t43.69` (papan diagram limpa): membocorkan twist, diagram gelap dan
  berulang, tokoh kecil — gagal syarat "mengejutkan tapi tidak membocorkan".
- `t52.20/t55.15` (kacamata diangkat): payoff kalimat 18–19, membocorkan akhir.
- `t49.58` (bawa ikan oranye): lucu dan jelas, tapi menjanjikan hasil, bukan
  pertanyaan; cocok cadangan bila tiga konsep di atas ditolak Omar.

### Cek terima tiap varian (wajib, dari THUMBNAIL_PLAN.md)

```bash
ffmpeg -y -v error -i thumb_bajo_1_objek.jpg -vf scale=270:480 thumb_270.jpg
ffmpeg -y -v error -i thumb_bajo_1_objek.jpg -vf scale=120:-2  thumb_120.jpg
ls -lh thumb_bajo_*.jpg   # tiap file < 2 MB
```

- [ ] Badge + 2 baris judul terbaca di lebar 120 px tanpa zoom
- [ ] Subjek langsung dikenali, tidak tertutup judul/stiker/panah
- [ ] Panah menunjuk objek kunci (kacamata / ayah / tombak), tidak menutup wajah
- [ ] Stickman kanan-bawah utuh, glow tidak menelan judul
- [ ] Kata thumbnail tidak mengulang judul video persis
- [ ] Tidak ada caption/teks video ikut di frame subjek

## Kemasan terpilih (usulan, menunggu Omar)

### Judul

**Nelayan Bajo Menyelam Sampai 5 Jam Sehari**

- 41 karakter, kata kunci "Nelayan Bajo" di depan, angka konkret di judul.
- Kata **"Sampai" wajib ada**: sumbernya "hingga lima jam sehari terendam"
  (total waktu kerja di bawah permukaan), bukan lima jam sekali napas dan
  bukan tepat lima jam tiap orang. Judul tanpa "sampai" = klaim berlebih.
- Alternatif tersimpan: dua judul pasangan Konsep 2 dan 3 di atas.

### Deskripsi (siap tempel, sesudah Gate C)

```text
Nelayan Bajo menyelam hanya bermodal kacamata kayu dan tombak, tanpa tabung.
Sebagian dari mereka bisa menghabiskan sampai lima jam sehari di bawah air.

Di Jaya Bakti, Sulawesi Tengah, peneliti memindai limpa 59 orang Bajo dan
membandingkannya dengan 34 tetangga darat Saluan di Koyoan. Median limpa
orang Bajo sekitar 50% lebih besar — termasuk yang tidak menyelam. Limpa
menyimpan sel darah merah kaya oksigen dan memerasnya saat menyelam,
seperti tangki cadangan. Orang Bajo sudah hidup dari laut lebih dari
seribu tahun.

Sumber:
- Limpa ±50% lebih besar, Jaya Bakti vs Saluan — Ilardo et al., Cell 2018:
  https://www.cell.com/cell/fulltext/S0092-86741830386-6
- Ringkasan studi yang sama — UC Berkeley:
  https://vcresearch.berkeley.edu/news/enlarged-spleen-key-diving-endurance-sea-nomads
- Sampai lima jam sehari terendam — Schagatay et al. 2011, ringkasan:
  https://alertdiver.eu/en_US/articles/underwater-working-times-of-traditional-apnea-divers-in-asia/
- Kacamata kayu, tombak, anak dikenalkan ke air sejak dini — Abrahamsson et al. 2014:
  https://theaquaticape.org/wp-content/uploads/2010/04/a-living-based-on-breath-hold-diving-in-the-bajau-laut-diving.pdf

Didramatisasi: tokoh ayah–anak adalah tokoh gabungan representatif, bukan
satu keluarga tertentu; adegan mengikat kacamata, anak naik lebih dulu, dan
ikan untuk makan malam adalah dramatisasi keseharian. Diagram limpa adalah
visualisasi mekanisme, bukan rekaman organ tokoh.

Kronik 1 Menit — kisah nyata 60 detik, tiap hari jam 18.00 WIB.

#SukuBajo #KisahNyata #shorts
```

Catatan: dua kalimat pertama tidak membocorkan twist; fakta limpa ada di
paragraf sumber di bawahnya (sesuai template), jadi pembaca yang membuka
deskripsi penuh tetap dapat sumbernya.

### Hashtag (3 saja)

`#SukuBajo` (tampil di atas judul) `#KisahNyata` `#shorts`

### Tags (9)

`nelayan bajo, suku bajo, orang bajo menyelam, kacamata kayu bajo, limpa bajo,
bajau laut, sulawesi tengah, kisah nyata indonesia, kronik 1 menit`

### Komentar channel (posting sesudah tayang, pin manual di Studio)

> Kalau rahasianya lahir bersamanya, latihan sejak kecil masih menentukan
> nggak? Atau kamu sendiri berani turun cuma pakai kacamata kayu dan tombak?

Pin tidak bisa lewat API — manual di YouTube Studio, jangan dijanjikan otomatis.

### Pengaturan Studio (usulan)

- Kategori: Education (fakta + sumber) — Entertainment juga sah, Omar pilih.
- Bahasa: Indonesia. Penonton: bukan dibuat untuk anak-anak.
- Konten diubah/sintetis: jawab jujur sesuai kebijakan saat upload — animasi
  stilasi + VO AI ElevenLabs; plan harus mencakup pemakaian komersial.
- Visibility/jadwal: **keputusan Omar** (usulan slot reguler 18.00 WIB).
- Reels/TikTok bila cross-post: `Nelayan Bajo, kacamata kayu, sampai 5 jam
  sehari di bawah air. #SukuBajo #KisahNyata #Indonesia`

## Klaim fakta: yang aman dan yang dilarang

| Klaim di kemasan | Status | Dasar |
|---|---|---|
| Sampai 5 jam sehari di bawah air | ✅ aman, kata "sampai/sehari" wajib | Schagatay et al. 2011; Abrahamsson et al. 2014 (total terendam, bukan sekali napas) |
| Kacamata kayu + tombak, tanpa tabung | ✅ aman | Abrahamsson et al. 2014; Science News 2018 |
| Tanpa sirip | ⚠️ aman hanya "pada umumnya" | peralatan tradisional pada umumnya, bukan semua orang/selalu |
| Limpa ±50% lebih besar, termasuk yang tidak menyelam | ✅ aman, kata "sekitar/median" di deskripsi | Ilardo et al., Cell 2018 (59 Bajo Jaya Bakti vs 34 Saluan Koyoan) |
| Sebagian anak berenang sebelum berjalan | ✅ aman, kata "sebagian" wajib | Abrahamsson et al. 2014 |
| Hidup dari laut >1.000 tahun | ✅ aman di deskripsi | Cell 2018 |
| Sengaja memecahkan gendang telinga | 🚫 **DILARANG** di judul/thumbnail/deskripsi/komentar | tidak terverifikasi kuat; sudah dibuang dari naskah |
| 13 menit satu napas | 🚫 **DILARANG** di semua kemasan | cerita pers, bukan pengukuran; Cell mengukur limpa + DNA, bukan tahan napas |
| "5 jam sekali menyelam/tanpa naik" | 🚫 dilarang, termasuk tersirat | sumbernya total sehari; stiker wajib `5 JAM/HARI?`, judul wajib "Sampai … Sehari" |

## Gate C checklist (kemasan — belum lolos, menunggu Omar)

Dari `publish/QA_CHECKLIST.md` bagian B/D/E + skill sz-publish. Tidak satu pun
boleh dicentang dari dokumen ini; semua dicek dari file final + mata Omar.

- [ ] Preview 720p final ditunjukkan ke Omar
      (`ffmpeg -vf scale=720:-2 -c:v libx264 -crf 27 -c:a aac -b:a 128k`)
- [ ] Strip tanpa caption dari twist sampai akhir + pertanyaan ke Omar:
      "triknya paham tanpa suara?"
- [ ] Daftar titik lemah yang sudah diperbaiki dilampirkan (bukan disembunyikan)
- [ ] Side-by-side vs Banjir + Ramen dibaca per baris (shot, caption, gerak,
      cahaya, audio −14 LUFS ±0,5, true peak ≤ −2 dBTP)
- [ ] `qa_check.py` PASS semua; WARN dijelaskan tertulis; nol FAIL
- [ ] Tiga varian thumbnail dibuat dari still **nocap** + pre-crop, lolos cek
      270×480 dan 120 px, masing-masing < 2 MB; pemenang dipilih Omar
- [ ] Judul/deskripsi/hashtag/komentar di atas dicek ulang terhadap naskah
      final: tidak ada klaim gendang telinga / 13 menit / 5 jam sekali napas
- [ ] Policies: cerita/dunia/cast baru, tanpa klip/musik channel lain,
      disclosure sintetis jujur, lisensi musik + font OFL tersimpan,
      sumber fakta lengkap di deskripsi
- [ ] **OK jelas Omar untuk video ini.** Tanpa OK: tidak upload, tidak
      jadwalkan, tidak ubah visibility, tidak terima syarat Google/YouTube
      atas nama Omar
- [ ] Sesudah tayang (hanya sesudah OK): komentar channel diposting + pin
      manual Studio; catat 24 jam & 48 jam apa adanya; judul/thumbnail tidak
      diubah di 24 jam pertama

## Rekomendasi akhir

**Konsep 1 (objek) + judul "Nelayan Bajo Menyelam Sampai 5 Jam Sehari".**
Kacamata kayu raksasa di `t1.00` adalah subjek terbesar dan paling terbaca di
ukuran feed, teks `KACAMATA KAYU AJA?` + stiker `5 JAM/HARI?` memberi
pertanyaan dan angka tanpa membocorkan limpa, dan judul menanggung konteks
Indonesia + kata pengaman "Sampai … Sehari". Konsep 2 dan 3 tetap dibuat
sebagai varian pembanding untuk Omar, bukan dibuang.
