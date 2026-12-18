# QA METRIK SIDE-BY-SIDE — Bajo vs Segment Zero ASLI (agen analisis terpisah)

19 Des 2026. Koreksi Omar 01:00 WIB: Banjir/Ramen = hasil Omar sendiri,
BUKAN Segment Zero. `reference/REFERENCE_BIBLE.md` hanya sah sebagai
**metode ukur** (skala 270×480, MAD/bright/sat/caption band), angkanya
TIDAK lagi jadi ambang PASS. Dokumen ini menggantikan kriteria di
`qa-sidebyside/QA_SIDEBYSIDE_PLAN.md`; pasangan baru:
`qa-sidebyside/bajo_pairs_sz.json`. Harness `qa_sidebyside.py` belum
diubah (tugas ini hanya menulis dokumen + pasangan) — perubahan harness
yang wajib ada di §6, lengkap dengan cuplikan patch-nya.

## 1. Acuan asli yang diukur sendiri (19 Des, metode harness yang sama)

Video Segment Zero asli di `reference-sz/` (1080×1920@30, decode penuh):

| video | durasi/frame | MAD median | MAD p90 | MAD<2 | MAD<5 | bright mean | sat mean | audio |
|---|---|---|---|---|---|---|---|---|
| viral_NzyQaEz083Q | 68,27 dtk / 2048 | **13,01** | 25,42 | 9,0% | 21,3% | 0,493 | **0,303** | −14,14 LUFS, TP −2,06, LRA 2,1 |
| viral_t62JpTmUGNs | 61,70 dtk / 1851 | **8,16** | 18,08 | 4,6% | 21,9% | 0,400 | **0,338** | −14,08 LUFS, TP −1,44, LRA 1,3 |
| viral_xsw_2Xz0bIQ | 59,43 dtk / 1783 | **13,34** | 22,31 | 2,5% | 13,6% | 0,499 | **0,419** | −14,18 LUFS, TP −2,04, LRA 2,5 |

Catatan jujur: file t62JpTmUGNs membesar 7,6→40,9 MB saat diukur
(unduhan ulang agen lain); angka di atas dari salinan 7,6 MB, jumlah
frame sama (1851). Korpus `reference-sz/` masih bertambah saat dokumen
ini ditulis (muncul `01_6RbU4rweXLM.mp4` + `analyze_sz.py`/`data/` dari
agen lain) — ambang di bawah dari 3 video terukur + look_pack; ukur
ulang tiap video baru masuk, jangan bekukan angka ini.

Look pack asli `channel/look_pack/` (31 still, diukur `measure_image`):
- `film_01..06` (still film jadi): bright 0,32–0,67, **sat 0,33–0,42**,
  kontras 0,14–0,24.
- `key_01..05`: bright 0,32–0,44, sat 0,30–0,50, kontras 0,14–0,26.
- `world_01..07`: bright 0,35–0,65, sat 0,25–0,59 (malam/salju ekstrem).
- `char_*`/`model_*`/`light_*` = sheet target, BUKAN acuan warna film
  (bright sampai 0,73, sat serendah 0,05) — hanya acuan konstruksi.

Yang terlihat mata di still SZ asli (22 still t0–60 dua video):
dunia sangat padat bertekstur (tanah berbatu, rel, pagar, pohon,
bangunan berdetail), foreground/background blur (DOF), motion blur saat
kamera menyapu, figur sering **kecil** di shot lebar (±5–20% tinggi
frame), diagram = overlay grafis terang di atas dunia (HUD kecil di
atas, tanda ✕/✓ besar), bukan papan gelap terpisah. Hook tidak selalu
hero raksasa: NzyQ t0 hero ±55% frame, t62J t0 hero kecil di atas
lokomotif — yang wajib: benda/aksi kalimat pertama terbaca seketika.

## 2. Kriteria lama yang SALAH dan harus dibuang

| kriteria lama (dari Banjir/Ramen) | kenyataan SZ asli | akibat untuk Bajo |
|---|---|---|
| sat 0,38–0,55 | sat mean SZ 0,30–0,42; film look_pack 0,33–0,42 | Bajo kal.9–15 sat **0,65–0,70** (`sheet_bajo_metrics.json`) = jauh terlalu jenuh/neon, bukan "mendekati referensi". Ini cacat warna nomor satu. |
| 0 frame diam (MAD<0,5) | NzyQ 103 frame (5,0%), t62J 9 (0,5%), xsw 0; run terpanjang 0,30 dtk | Ambang "0 diam" mustahil & salah; yang dijaga: run diam pendek + freeze ≥5 frame = 0 (ketiganya 0). |
| MAD median 7–16, p90 <30 | median 8,2–13,3; p90 18–25 | Rentang dipersempit (§3); p90 <30 terlalu longgar. |
| hero frame 0 ±51%, kepala ≤18% | hook SZ bervariasi kecil–55%; kepala hook NzyQ ±20% | Jangan paksa 51%; nilai keterbacaan benda + aksi. Kepala shot normal tetap ≤18% sebagai panduan, bukan gerbang hook. |
| caption y 66–73% (detektor band 55–85%) | terukur robust (§4): y_mid **69,6–70,1%**, h 2,5–3,8% | Detektor lama menghasilkan h 15–29% palsu (awan/salju/diagram ikut) di SZ maupun Bajo — semua FAIL caption lama tidak bisa dipercaya. |
| LRA 2–5, TP ≤−2 | LRA 1,3–2,5; TP −1,44 s.d. −2,06 | Audio SZ lebih rapat; ambang baru §3. |
| beat median 3,5–5,5 dtk, cut hampir tidak ada | spike MAD>35: 12–14 titik/video (whip/cut keras berulang), jendela 5 dtk MAD median 3,6–22,1 | Transisi keras terdeklarasi itu normal di SZ; yang dilarang kamera diam lama, bukan cut. |

## 3. Ambang PASS baru (per tahap)

### Still (camera stop / look frame, mode `pairs`)
- Bright per still 0,28–0,67; rata-rata 19 still **0,38–0,52**.
- **Sat per still ≤0,52, target 0,28–0,45**; rata-rata **0,28–0,44**.
  Bawah air boleh teal tapi tidak neon: kal.10–15 sekarang 0,65–0,70
  wajib turun ±0,25. Eksterior siang jangan mengejar sat Banjir 0,51.
- Kontras (std gray/255) per still 0,13–0,29.
- Caption (metode robust §4): **y_mid 69–71%**, tinggi huruf
  **2,3–4,0%**, x_mid 45–55% (tengah), 1–2 kata, putih bold outline
  hitam, tidak menutup wajah/kacamata/diagram. Bajo sekarang sudah
  lolos di hampir semua still (y 69,6–70,5, h 2,5–3,8) — caption bukan
  masalah Bajo; pengecualian terdeteksi kotor kal.9/17/19 (h 6–8% =
  putih lain ikut terukur, cek mata).
- Framing: benda kalimat pertama terbaca di frame 0 (kacamata kayu),
  figur boleh kecil asal dunia padat; payoff kal.18 hero + kacamata
  sama terbaca; semua yang penting di luar band caption 66–74%.
- Dunia: 3 lapis + tekstur tanah/air + prop dressing di tiap sel grid
  3×3; foreground blur/DOF terasa; diagram limpa = overlay terang di
  atas dunia/aksi (acuan HUD t62J t30–60, ✕/✓ NzyQ t50–60), siluet
  limpa besar terbaca ≥1 dtk, bukan papan gelap berulang.
- Karakter keluarga `char_01_hero`: kepala putih bulat outline tinta,
  badan kostum datar, stick limbs, ekspresi terbaca ukuran ponsel,
  kaki menapak/tangan menyentuh prop. Tiap kalimat ada karakter
  beraksi/ bereaksi — still kosong tanpa karakter = FAIL (kal.8 lama).

### Animatic (mode `sequence`, MAD per frame)
- MAD median **8–14**, p90 **16–27**, p10 ≥2,0.
- MAD<2 ≤10% frame, MAD<5 ≤22% frame.
- Run MAD<0,5 terpanjang ≤0,35 dtk (≤10 frame); freeze run ≥5 frame
  (MAD<0,15) = 0; frame hitam = 0; decode 0 error.
- **Per kalimat** (potong CSV MAD menurut waktu kalimat timeline):
  MAD median tiap kalimat ≥3,0; hook kal.1–4 ≥8; tidak ada kalimat
  dengan >40% frame MAD<2. Ini menangkap "kamera diam 42,3–45,07 dtk"
  lama yang lolos dari median global.
- Spike MAD>35 hanya di transisi terdeklarasi (whip/cut); catat
  waktunya, cocokkan daftar cut film.js. Di SZ ada 12–14 spike/video,
  jadi spike sendiri bukan FAIL.

### Final (Gate C)
- Semua ambang animatic pada render penuh 57,17 dtk/1715 frame,
  1080×1920@30.
- Bright mean 0,38–0,52, sat mean 0,28–0,44 (metode harness).
- Audio: **−14,1 ±0,4 LUFS**, TP ≤−1,2 dBTP, **LRA 1,0–3,0**, senyap
  <2% waktu, VO 170–190 kata/menit (Bajo 170, batas bawah — jangan
  lebih lambat), SFX hit jelas di 5 dtk pertama.
- Tiap kalimat bukti gambar muncul pada kata kuncinya ±0,1 dtk; twist
  limpa 1,5× terbaca ≥1 dtk; ≤5 dtk sesudah payoff; mute test lolos.
- Sheet 19 pasangan `bajo_pairs_sz.json` dinilai mata QA + Omar;
  angka lolos tanpa mata setara = belum setara. Loop fix→still→QA
  tidak berhenti sebelum mata Omar menilai setara SZ asli.

## 4. Cara ukur caption yang benar (teruji 19 Des)

Detektor lama `measure_image` (semua piksel putih band 55–85%) salah:
awan, salju, layar diagram ikut, h terukur 15–29%. Metode robust yang
teruji di 22 still SZ + 22 still Bajo: band 58–82%, baris putih
(min RGB>225) dengan densitas baris 0,5–35% saja (baris langit/salju
>35% dibuang), klaster baris berurutan (gap ≤3) dengan total piksel
putih terbesar = caption. Hasil SZ: y_mid 69,6–70,1, h 1,7–4,2
(median ±2,9), x_mid 50. Hasil Bajo: y_mid 69,6–70,5, h 2,5–3,8.
Cuplikan patch untuk `measure_image` ada di §6.

## 5. Pasangan baru `bajo_pairs_sz.json`

19 beat Bajo dipasangkan menurut **fungsi shot** ke look_pack asli
(`ref`, langsung bisa jalan) + still SZ asli (`ref_sz`, sesudah
ekstraksi di bawah). Aspek look_pack tidak 9:16 semua (film 1080×1152,
key/world 714×1280) — harness men-stretch ke thumb 300×533, jadi nilai
warna/kepadatan/konstruksi dari sheet, framing persis dari `ref_sz`.

Ekstrak still SZ asli dulu (sekali, di luar tugas dokumen ini):
```bash
cd ~/workspace/shorts/segment-zero-test
mkdir -p reference-sz/stills
for v in NzyQaEz083Q t62JpTmUGNs xsw_2Xz0bIQ; do
  for t in 0 0.5 1 2.5 5 10 20 30 40 50 60; do
    ffmpeg -v error -ss $t -i reference-sz/viral_$v.mp4 -frames:v 1 \
      -vf scale=540:960 -q:v 3 reference-sz/stills/${v}_t$t.jpg -y
  done
done
```
Sesudah itu ganti `ref` dengan `ref_sz` per pasangan (atau jalankan
dua sheet: look_pack untuk warna/konstruksi, ref_sz untuk framing/
caption/gerak) — jangan campur ambang Banjir/Ramen lagi.

## 6. Perubahan harness yang wajib (belum diterapkan — di luar izin tulis tugas ini)

1. `verdict()`: ganti rentang jadi bright 0,28–0,67, **sat 0,28–0,52**,
   caption y 69–71%, h 2,3–4,0%. Tambah cek kontras 0,13–0,29.
2. `measure_image()`: ganti deteksi caption dengan metode robust §4.
3. `sequence()`: ganti `pass_mad_median_7_16` → median 8–14 + p90
   16–27; `pass_no_still_freeze_black` → freeze=0, hitam=0, run
   MAD<0,5 ≤10 frame, MAD<2 ≤10%. Tambah output per-kalimat: terima
   `--timeline channel/episodes/bajo/timeline.json`, potong MAD per
   kalimat, laporkan median + %MAD<2 tiap kalimat + daftar spike >35.
4. `sheet()`: tampilkan juga kontras + x_mid caption; label kolom
   kanan "SEGMENT ZERO ASLI", bukan "REFERENSI" generik.

## 7. Cara menjalankan (parent/produksi)

```bash
cd ~/workspace/shorts/segment-zero-test/qa-sidebyside
# still camera stop (folder berisi t2.83.jpg ... t55.15.jpg)
python3 qa_sidebyside.py pairs --pairs bajo_pairs_sz.json \
  --ours-dir <folder_still> --out sheet_bajo_sz.jpg \
  --json-out sheet_bajo_sz_metrics.json
# animatic / final: MAD frame-by-frame, lalu potong per kalimat dari CSV
python3 qa_sidebyside.py sequence --video <animatic_atau_final.mp4> \
  --csv mad_bajo.csv
# audio final
ffmpeg -i <final.mp4> -vn -af loudnorm=print_format=json -f null -
```

Urutan tiap ronde: still → sheet SZ → perbaiki yang FAIL (sat diagram,
kepadatan dunia, karakter kecil/kosong) → animatic → MAD per kalimat →
final. Jangan render penuh sebelum still + animatic lolos ambang §3
dan mata Omar menilai setara.
