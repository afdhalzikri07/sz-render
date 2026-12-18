# FIX R3 — Bajo builder tunggal (19 Des 2026)

Eksekusi R3_PLAN.md + UPGRADE_PLAN.md + agents/*.md, gerbang angka SZ asli
`reference-sz/REFERENCE_BIBLE_SZ.md`: MAD median 8,16–13,34, sat 0,303–0,419,
bright 0,351–0,499, kontras 0,172–0,210, caption y68,2–71,2% huruf 2,6–3,1%,
audio −14,08 s/d −14,18 LUFS onset 3,8–4,4/dtk. QA R2: sat mean 0,496 FAIL,
7/19 beat bersih. VO/naskah terkunci 57,17 dtk. Tidak ada klaim setara;
Omar yang menilai still side-by-side lawan SZ asli.

## Diubah per gap

1. **Papan diagram dibunuh → x-ray di dalam dunia.** `diagram()` dihapus dari
   bajo_kit.js. `kit/xray.js` sweep mengikuti probe yang menempel perut ayah
   (kal.10–11), ghost torso transparan + rusuk (puppet menulis alpha 0, jadi
   ghost yang membawa shell), limpa `xr.solid` membesar 1,0→1,5× tepat kata
   "lima" 35,68 (W_103→W_106), 2-shot ayah vs tetangga darat kedua limpa utuh,
   HUD chip in-world "1,5×" (kal.12–14) dan "O₂" (kal.15) ala HUD SZ asli,
   titik merah mengalir limpa→dada kal.15, memeras tepat "memerasnya" 46,42.
2. **Acting library dipakai.** `exprTrack` 4 tokoh (ekspresi berubah per kata
   kunci, ≥1×/beat), `A.point/armsUp/hips/hold/take/give` + `A.inHand`
   (kacamata: wajah → tangan ayah kal.18 → handoff pass di "lahir" 55,98 →
   tangan anak; scanner di tangan kiri peneliti, probe tangan kanan menempel
   perut), `A.react` gasp/lean berantai delay 1–3 frame di twist untuk ayah,
   anak, peneliti, tetangga, crowd. `contacts()` terisi: tangan↔tombak,
   probe↔perut, tangan↔kacamata (ayah + anak).
3. **Bawah air bug diperbaiki.** Split waterline hanya |camY|<0,45 saat
   menembus permukaan (R2: menyala sepanjang bawah air). State `bajo_under`
   uwDen .052, caust .85. God rays skala karang (`BK.rays`), gelembung aerator
   dihapus → marine snow + hembusan mulut saja (anak naik kal.6, ayah naik
   kal.17). Kamera di bawah aktor melawan permukaan terang. Ikan hero segaris
   tombak (bidang z sama), dart di kata "makan".
4. **Set katalog.** Kampung: 8 rumah pastel 2 baris kedalaman, jetty per-bilah
   26 papan, crowd mill 9 warga + reaksi twist, asap dapur `kit/steam.js` ×2,
   bakau `kit/foliage.js`, cucian ×2 bergoyang, 3 kano, keranjang, lentera.
   Balita mengapung terlihat di permukaan (R2 tenggelam y=-1,05). Perahu:
   lentera mast bergoyang, `sea.hull` foam, keranjang kedua. Gerak latar
   ≥3/shot kampung: crowd, cucian, asap, camar, balita.
5. **Kamera/fokus per kata.** 12 tarikan kontinu, pasangan key <0,3 dtk
   dihapus (hard cut 37,17 hilang), push hook mendarat tepat "kacamata" 1,74,
   travel kampung satu pull panjang, akhir mirror frame 0 persis (loop).
   focusTrack 18 key per kata kunci (R2: 8 statis).
6. **Grade ke SZ asli.** State khusus bajo_boat/village/under/dawn, post sat
   .96–1,0 (R2 village 1,36 → sat mean 0,496 FAIL; target SZ 0,303–0,419),
   rumah pastel desaturasi, sore expo naik.
7. **Prop hero.** Kacamata: benang merah penanda benda sama + lashing rotan,
   strap ditarik dua tangan ayah ke kepala anak kal.2 (kontak terukur),
   payoff parent tangan. Tombak beruas + mata barb. Ikan satu spesies
   bergaris kuning target→tangkapan→basket. Scanner ±34 cm di tangan +
   probe terpisah menempel perut.
8. **Caption Indonesia.** `core/captions.js` (salinan episode): SMALL
   Indonesia (di/ke/dari/yang/dan/…), grup tidak berakhir kata fungsi,
   tampil minimum 0,30 dtk, font jujur 700 (Montserrat asli butuh izin Omar).

## Verifikasi

- `node --check` film.js + bajo_kit.js + captions.js: OK.
- `gate.mjs bajo`: **closed, 2 baris** — style anchor belum disetujui Omar,
  character check belum pass tertulis. Tidak dipalsukan.
- framecheck VM s=.25: **PASS** 162 samples, 239 key-subject checks (run pertama
  FAIL 16: anak key saat travel kampung + ayah/limpa keluar frame kal.13/15;
  diperbaiki key-window + kamera kal.13, run kedua pass). Kontak terukur:
  tangan↔tombak maks 100 mm, probe↔perut 0 mm, tangan ayah↔kacamata 15 mm,
  tangan anak↔kacamata 15 mm.
- Still VM s=.5 11 beat + sheet side-by-side lawan still SZ asli:
  `qc/bajo/r3-vm/sheet_r3_vs_sz.jpg`. Ukur still (bright/sat): perahu
  .465/.364, bawah air .447-.452/.428-.433, kampung sesudah grade ulang
  t35.9 .382/.426 dan t44.8 .348/.452 (gerbang SZ bright .351-.499,
  sat .303-.419: kampung masih sedikit di atas sat maks), sore .437-.448/.360-.361.

## Sisa cacat jujur / belum terbukti

- Still Colab s=1 + camcheck belum jalan (parent); MAD/sat/bright R3 belum
  terukur lawan gerbang SZ asli sampai render itu.
- Look targets gambar (rute A Nano Banana) menunggu pilihan Omar; builder
  kerja dari deskripsi agents/look_targets.md + still SZ asli.
- Sound mix −14 LUFS + onset ≥3,8/dtk belum dikerjakan ronde ini (kategori
  sound terpisah); film_dur/watermark/end card menunggu putusan Omar.
- Ghost torso di still VM terbaca seperti baju astronaut transparan; opacity
  diturunkan .16→.08 dan limpa diperbesar sesudah sheet pertama, belum
  dinilai ulang mata Omar di Colab s=1.
- Dinding rumah kampung masih gelap di still VM, atap kerucut kuning masih
  dominan; crowd menumpuk di jetty kal.9-10; balita baru kepala yang terlihat.
- Saturasi kampung .426-.452 masih di atas gerbang SZ .419; perlu grade
  lanjutan atau warna dinding/sea lebih pucat.
