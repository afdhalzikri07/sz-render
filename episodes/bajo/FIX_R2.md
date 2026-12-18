# FIX RONDE 2 — Bajo (19 Des 2026)

Perintah Omar 00:54 WIB: kualitas masih jauh tertinggal, jangan berhenti sebelum
benar-benar setara Segment Zero. Pengerjaan side-by-side + frame-by-frame.

## ⚠️ Koreksi acuan (Omar 01:00 WIB) — WAJIB dibaca
Video Banjir/Ramen itu **BUKAN Segment Zero**, itu hasil Omar sendiri.
`reference/REFERENCE_BIBLE.md` dari Banjir/Ramen **tidak sah** sebagai patokan
Segment Zero, dan angka-angkanya (hero 51%, MAD 10,16, caption y68–71%, dll)
**tidak diklaim sebagai angka Segment Zero** di dokumen ini. Patokan sah yang
ada saat ini: **look_pack zip** (still film Segment Zero asli) + **aturan zip**
(kamera kontinu, DOF focus pull, caption 1–2 kata, acting) + demo engine.
Parent sedang mencari video Segment Zero asli / minta Omar tunjuk file-nya;
begitu ada, patokan angka dibuat ulang dari video itu. Cacat visual ronde 1 di
bawah tetap cacat nyata (kosong/kecil/gelap/diam) dan tetap dibereskan.

Sheet bukti ronde ini disandingkan dengan look_pack, bukan Banjir/Ramen:
`qc/bajo/r2/sheet_r2_lookpack.jpg` + `qc/bajo/r2/sheet_r2_final.jpg`
(still VM s=0.5: t0.50, t13.04, t20.85, t23.51, t35.72, t43.69; iterasi
t13.04/t35.72/t43.69 di `qc/bajo/r2b/`).

## Cacat -> perbaikan -> bukti

1. **Kal8 kosong cuma laut (t23.51)** -> Kamera kal8 didekatkan ke anak di
   perahu (key baru + drift), anak bereaksi: geleng kepala mereda, tangan
   terangkat, ekspresi think -> surprise di tengah kalimat. Bukti: still
   t23.51 anak besar di perahu, ekspresi terbaca, kacamata di dahi, peti +
   laut + awan 3 lapis. BERES secara visual.
2. **Bawah air karakter kecil, karang blob** -> Reef dirombak total
   (`props/bajo_kit.js`): jalur tengah bersih untuk aktor, batu kecil di
   belakang/samping, cluster karang di tepi jalur, foreground rendah di tepi
   frame, kelp bergoyang, anemone/bintang laut/kerang, ikan + gelembung naik.
   Kamera bawah air didekatkan (jarak ±3,2–3,9 m), aktor digeser ke depan
   (z -0,55..-0,15). Bukti framecheck: kepala ayah 10–13,5% bawah air,
   anak 11,6–15,7%; still t13.04/t20.85 aktor besar di depan, karang jadi
   latar berlapis. BERES sebagian: permukaan split abu-abu di bagian atas
   frame bawah air masih terlihat seperti akuarium — belum setara, dicatat.
3. **Diagram limpa gelap berulang, siluet kecil** -> Diagram dibangun ulang:
   papan krem terang beremisi + bingkai kayu, siluet besar pucat opacity .92,
   limpa merah besar beremisi + halo kuning, penggaris bertanda, sweep
   pemindaian cyan kal10–11, focus kiri/kanan (siluet lawan memudar) kal12/13,
   titik merah kal15, skala .98. Warna rumah kampung didesaturasi
   (#5d8b96/#a87a58/#6d8a72), dressing tambah rak jemur ikan + kano.
   Bukti: still t35.72/t43.69 papan terang, limpa kiri jelas lebih besar,
   saturasi terukur still 0,515/0,496 (metode PIL 270×480). BERES sebagian:
   peneliti/warga masih di tepi frame diagram, papan mengisi frame penuh.
4. **Camcheck FAIL diam 42,3–45,07 + cut tak terdaftar** -> Spline kamera
   ditulis ulang: key drift minimal tiap ±2 dtk, tidak ada dua key identik
   (key tahan kal15 dihapus), transisi kal3/8/16/17 dibuat bertahap dengan
   key antara. Dead-hold warn ditangani drift/push di semua span yang disebut.
   Bukti tidak langsung: framecheck pass (di bawah). **Camcheck ulang wajib
   di Colab oleh parent** (VM timeout di ronde 1) — belum terbukti lolos.
5. **Hook hero kecil** -> Kamera frame0 didekatkan (z 5,2->4,35, push ke
   z 3,35 di 1 dtk = push-in ±1,3x jarak). Bukti framecheck: kepala ayah
   12,5% @0,15 dtk -> 15,7% @1,14 dtk; still t0.50 hero mengisi ±55% tinggi
   frame (perkiraan mata dari still), kacamata kayu terbaca, anak di samping.
6. **Kepadatan + acting** -> Kelp bergoyang, gelembung, ikan sekolah,
   camar, rak ikan, kano; ekspresi berubah per fase (ayah grin/calm/effort/
   puff/proud, anak smile/puff/surprise/think/grin, peneliti surprise di
   twist, warga surprise kal13 + tangan terangkat). Arah hadap mengikuti
   fungsi (membidik ikan, menatap diagram, menatap air kal8).
7. **Lookcheck kontras lokal** -> Detail lokal ditambah (karang terang,
   anemone, halo, sweep). Ukur lookcheck vs look_pack/film_06: hook local
   0,051 (naik dari 0,045 ronde 1), twist 0,043; median FAIL vs film_06
   (0,502 vs target 0,204–0,306) karena film_06 separuh frame lambung kapal
   gelap — pembanding median tidak sebanding, dicatat jujur, bukan diklaim
   lolos.

## Cek mesin VM
- `gate.mjs bajo`: closed, 2 baris yang sama (style anchor belum approved
  Omar + character check belum pass tertulis). Keputusan Omar, tidak dipalsukan.
- `framecheck s=.5`: **PASS** 162 sampel, 201 cek subjek kunci (sesudah
  4 iterasi: 9 -> 5 -> 2 -> 2 -> pass). Catatan: subjek kunci ayah di akhir
  kal7 diakhiri saat fokus pindah ke anak (transisi naik ke perahu).
- Camcheck: belum diulang di VM (timeout ronde 1), wajib Colab.

## Still Colab ronde 2 (parent)
19 beat sama seperti `qa-sidebyside/bajo_pairs.json` + frame0/push:
```
CHROME_PATH=/usr/bin/google-chrome node tools/render.mjs episodes/bajo/index.html --q "s=1" --stills "0,0.5,1,2.83,7.19,10.17,13.04,15.55,18.07,20.85,23.51,26.07,29.03,32.5,35.72,38.38,40.93,43.69,46.58,49.58,52.2,55.15" --dir qc/bajo/r2-colab
CHROME_PATH=/usr/bin/google-chrome node tools/render.mjs episodes/bajo/index.html --q "s=.5" --camcheck
```
QA side-by-side ronde 2 harus memakai look_pack / video Segment Zero asli
begitu ketemu, BUKAN pasangan Banjir/Ramen lama.

## Belum beres / risiko terbuka
- Permukaan split abu bawah air; diagram tokoh di tepi frame; camcheck belum
  terbukti; lookcheck median belum sebanding; gate menunggu Omar; patokan
  angka Segment Zero asli belum ada (menunggu video asli dari Omar/parent).
- Tidak diklaim setara. Penilaian akhir mata Omar + QA independen.
