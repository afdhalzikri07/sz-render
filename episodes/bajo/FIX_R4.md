# FIX R4 — Bajo builder ronde 4 (19 Des 2026)

Basis: R3 camcheck Colab PASS, QA pairs sat mean 0,409, 14/19 beat bersih.
VO/naskah terkunci. Tidak ada klaim setara; Omar yang menilai.

## Diubah per cacat sisa

1. **Kontras kal1/2/8 > 0,29.** State `bajo_boat`: post contrast 1,02 → 0,62,
   sat 0,92, expo 1,05, vig 0,06, env 0,62, sun I 8,0 (bayangan diangkat).
   Hull perahu dicerahkan `#7c4f2c` → `#9a6c3e`, dek `#c49a68`, trim lebih pucat.
   Ukur still VM: t2.83 kt 0,321 → **0,286**, t7.19 0,315 → **0,287**,
   t23.51 0,303 → **0,290**. Semua ≤ 0,29.
2. **Caption FAIL kal8/10/17 = vonis angka palsu, dicek visual.** Di sheet R3
   caption semua beat terpusat y≈70% ukuran normal. Kal8 tinggi terukur 5,4%
   karena awan putih menyatu di atas caption; kal17 6,0%/y67,9 karena wajah +
   baju putih anak; kal10 2,1% detektor memotong huruf atas. Still R4 terukur
   caption y 69,3–70,0%, tinggi 2,7–4,0%. Tidak ada perubahan caption.
3. **Ghost x-ray baju astronaut → anatomi.** Shell bola `torsoGhost` dibuang.
   Pengganti: 5 lengkung rusuk, sternum, tulang belakang, klavikula, lengkung
   pelvis, siluet paru/jantung/hati samar (opacity tulang 0,2). Halo merah
   muda di belakang limpa ayah membesar mengikuti grow, limpa terbaca organ
   merah di dalam rangka tubuh, bukan di atas baju.
4. **Kampung.** Dinding rumah: kayu gelap → matte pastel pucat + warna rumah
   didesaturasi; atap kerucut kuning 1,25 m → 0,95 m abu-cokelat `#a39474`;
   bingkai jendela + pagar porch ditambah. Crowd 9 → 7, gap/spread diperlebar,
   origin digeser belakang (15,6, -6,3). Balita y -0,32 → -0,02: torso terlihat
   di atas air, bukan kepala saja.
5. **Bawah air bawah kosong.** Reef ditambah: cluster karang foreground sudut
   bawah ×4, padang lamun 46 bilah (ikut sway kelp), karang meja ×4, batu
   dasar 26. Bagian bawah frame t13.04 sekarang terisi dasar karang/lamun.
6. **Saturasi kampung dekat batas atas SZ 0,419.** State `bajo_village` post
   sat 0,8 → 0,7, expo 1,24, env 0,55. Ukur still VM: t26.07 sat **0,387**,
   t35.72 **0,352** (R3 0,485), t43.69 **0,376** (R3 0,465). Di bawah 0,419.

## Verifikasi

- `node --check` film.js + bajo_kit.js: OK.
- framecheck VM s=.25: **PASS** 162 samples, 239 key-subject checks; kontak
  tombak maks 100 mm, probe 0 mm, kacamata ayah/anak 15 mm.
- Still VM s=.3–.35, 7 beat terukur (bright/sat/kt): t2.83 .517/.294/.286,
  t7.19 .506/.307/.287, t13.04 .438/.423/.144, t23.51 .558/.304/.290,
  t26.07 .391/.387/.246, t35.72 .443/.352/.269, t43.69 .414/.376/.276.
- Sheet side-by-side lawan still SZ asli: `qc/bajo/r4-vm3/sheet_r4_vs_sz.jpg`
  (7 pasangan). Still mentah di `qc/bajo/r4-vm{,2,3}/`.
- `gate.mjs bajo`: **closed, 2 baris** Omar (style anchor + character check).
  Tidak dipalsukan.

## Sisa cacat jujur / belum terbukti

- Still Colab s=1 + camcheck R4 belum jalan (parent); angka di atas still VM
  s=.3, arahnya benar tapi gerbang resmi menunggu render Colab 19 beat.
- Dinding rumah di still VM masih terbaca abu-biru gelap di sisi bayangan,
  atap sekarang pucat krem masih cukup dominan di kal9/12.
- Crowd masih menumpuk di jetty kal9 dan satu figur membelakangi kamera di
  tengah frame twist kal12; belum sebersih staging SZ asli.
- Rusuk ghost masih agak terbaca sangkar di still kecil; limpa + halo jelas,
  tapi penilaian akhir mata Omar di s=1.
- Saturasi bawah air t13.04 0,423 sedikit di atas 0,419.
- Bright perahu 0,51–0,56 di atas rentang SZ 0,351–0,499 (harga melunakkan
  kontras); perlu cek apakah Omar terima atau expo diturunkan lagi di Colab.
- Sound mix, look targets gambar, watermark/end card: belum, menunggu
  kategori/putusan Omar seperti R3.
