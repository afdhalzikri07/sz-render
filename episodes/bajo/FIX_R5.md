# FIX R5 — Bajo builder ronde 5 (19 Des 2026)

Basis: R4 Colab QA sat mean 0,364 PASS, bright 0,441, 14/19 bersih; camcheck
FAIL hard cut tak terdaftar 48,13 + turn 124°/dtk di 45,03; kontras kal1/2
FAIL di Colab s=1 (0,295/0,292) meski VM lolos. VO terkunci. Tidak ada klaim
setara; Omar yang menilai.

## Diubah per cacat

1. **Hard cut 48,13 + turn 45,03 (akar ketemu di kode).** Cut 48,13 = dua key
   kamera di detik sama: `M(W_(140))` dan `K(17)` sama-sama t=48,10, posisi
   lompat y -1,2 → 1,95 seketika. Key duplikat dibuang; naik ke permukaan
   sekarang 4 key menyebar W140→W142→W144→W145 mengikuti ayah naik, kamera
   lebih jauh (z 4,35) supaya kepala anak tidak kepotong (framecheck sempat
   FAIL di 48,32, diperbaiki). Turn 124°/dtk: travel kampung→karang yang
   tadinya 1 key W131→W133 (0,8 dtk) disebar 5 key W128→W131→W133→W135→W136,
   target digeser bertahap; ayah tetap di frame selama kal.15 (framecheck
   sempat FAIL x104% di 44,42, key W128/W131 ditarik balik ke subjek).
   Cut terdaftar TL16 tetap satu-satunya.
2. **Kontras hook kal1/2.** `bajo_boat`: contrast 0,62 → 0,50, expo 1,05 →
   0,97, env 0,62 → 0,70, sun I 8,0 → 7,6. Still VM s=.35: t2.83 kt
   **0,277** bright 0,506, t7.19 kt **0,277** bright 0,495 (R4 VM 0,286/0,287,
   Colab 0,295/0,292; selisih VM→Colab R4 +0,009, jadi estimasi Colab ≈0,286
   ≤ 0,29). Bright turun, tidak naik. `bajo_dawn` expo 1,06 → 0,99,
   contrast 0,92 → 0,84: t49.58 bright 0,453 (R4 Colab 0,552), kt 0,251.
3. **Sisa visual R4.**
   - Dinding bayangan abu gelap + atap krem dominan: `bajo_village` env
     0,55 → 0,72, expo 1,24 → 1,10, sun 8,4 → 7,8; warna dinding dipucatkan
     hangat; atap kerucut 0,95 m `#a39474` → 0,78 m `#87765a` (lebih kecil,
     lebih cokelat, tidak lagi bidang krem terbesar). Pintu dicerahkan.
   - Crowd menumpuk kal9 + figur membelakangi kamera tengah twist kal12:
     crowd 7 → 6, gap 1,5/1,6 → 1,9/1,8, spread 2,0 → 2,7, origin digeser
     belakang-kanan (16,6, -7,4), yaw 1,5 → 2,25 (menghadap subjek/kamera,
     bukan membelakangi).
   - Rusuk ghost sangkar: 5 lengkung → 4, tube 0,011 → 0,0075, opacity
     tulang 0,20 → 0,12, organ 0,13 → 0,09. Limpa + halo tetap terbaca.
   - Sat bawah air 0,423: `bajo_under` sat 0,92 → 0,83. t13.04 sat
     **0,390**, t46.58 sat 0,365. Di bawah batas SZ 0,419.
   - Bright perahu tinggi: lihat poin 2, 0,51–0,56 → 0,495–0,54 VM.
4. **Caption kal8/10/17 dicek visual** (crop still Colab R4 t23.51/t29.03/
   t49.58): ketiganya terpusat y≈70%, ukuran normal, terbaca bersih. FAIL
   angka = kontaminasi putih dunia (awan/wajah/baju), bukan cacat nyata.
   Tidak diubah. Still R5 terukur caption y 69,3–70,4%, tinggi 2,7–4,0%.

## Verifikasi

- `node --check` film.js + bajo_kit.js: OK.
- framecheck VM s=.25: **PASS** 162 samples, 239 key-subject checks (sesudah
  2 iterasi perbaikan key kamera di atas); kontak tombak 100 mm, probe 0 mm,
  kacamata 15 mm.
- Still VM s=.35, 9 beat (bright/sat/kt): t2.83 .506/.288/.277,
  t7.19 .495/.299/.277, t13.04 .439/.390/.144, t23.51 .540/.280/.265,
  t26.07 .386/.368/.208, t35.72 .428/.345/.260, t43.69 .426/.358/.251,
  t46.58 .455/.365/.137, t49.58 .453/.326/.251.
- Sheet side-by-side lawan still SZ asli: `qc/bajo/r5-vm/sheet_r5_vs_sz.jpg`
  (9 pasangan). Still mentah di `qc/bajo/r5-vm/`.
- `gate.mjs bajo`: **closed, 2 baris** Omar (style anchor + character check).
  Tidak dipalsukan.

## Sisa cacat jujur / belum terbukti

- Camcheck R5 belum terbukti: jalan VM s=.25 terputus timeout/runtime,
  hasilnya tidak terkonfirmasi. Perbaikan kamera berdasar akar kode (key
  duplikat dibuang, travel disebar) + framecheck PASS, tapi vonis camcheck
  resmi menunggu Colab parent (s=.5) sekalian still s=1 19 beat.
- Kampung kal9 di sheet VM masih terbaca ramai di jetty atas dan figur twist
  kal12 masih kecil dibanding staging SZ; membaik, belum sebersih SZ.
- Bright hook 0,495–0,506 masih di tepi atas rentang SZ 0,351–0,499.
- Sound mix, look targets gambar, watermark/end card: belum, menunggu
  kategori/putusan Omar seperti R3/R4.
