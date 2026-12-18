# Beat / tempo / naskah — Bajo (agen NASKAH/TEMPO/BEAT)

Sumber yang dibaca: `story/script_bajo.md`, `story/design_bajo.md`,
`episodes/bajo/audio/vo_timeline_final.json` (VO final 57,17 dtk, kata terakhir
selesai 56,96), skill `sz-story` (`SKILL.md`, `references/script.md`,
`references/timeline.md`), `reference/REFERENCE_BIBLE.md` + data Banjir/Ramen,
`channel/episodes/bajo/CAMERA_PLAN.md`, dan event aktual di `film.js` episode.
`reference-sz/` hanya berisi 2 file mp4 mentah (61,73 dan 68,27 dtk) tanpa data
beat terukur, jadi angka pembanding yang dipakai adalah Banjir/Ramen yang sudah
dibedah frame-by-frame di REFERENCE_BIBLE. **VO dan naskah tidak diubah** —
semua penyesuaian di bawah adalah timing visual/event saja.

## Angka dasar (terukur dari timeline final)

- 162 kata / 57,17 dtk = **170 kata/menit**. Di bawah patokan skill 240 wpm
  (bahasa Inggris) dan di bawah Banjir 183,6 wpm, tapi ini tempo Indonesia yang
  sudah dikunci Gate A — bukan cacat, konsekuensinya visual yang harus mengisi.
- Durasi kalimat: median **2,78 dtk**, rata-rata 2,97, rentang 2,28–5,66
  (hook 5,66; sisanya 2,28–3,68). 19 kalimat, 7–17 kata/kalimat.
- Jeda antar-kalimat di VO final hampir nol: 15 dari 18 jeda = 0,00 dtk,
  terbesar 0,14 dtk. Jeda yang direncanakan naskah (0,3 sebelum kal.8, 0,35
  sebelum kal.12, 0,25 sebelum kal.14, 0,2 sebelum kal.19) **tidak ada di VO
  final**. Artinya tanda baca beat harus dibuat gambar: deselerasi kamera,
  tahan ekspresi, event yang selesai tepat di akhir kalimat — bukan menunggu
  senyap yang tidak datang.
- Fase: setup kal.1–7 = 22,28 dtk (39%), dugaan+peneliti kal.8–11 = 12,06 dtk,
  twist+mekanisme kal.12–16 = 13,76 dtk, payoff kal.17–19 = 8,86 dtk.

## Temuan 1 — 1 kalimat = 1 shot terlalu rapat; kelompokkan jadi 12 tarikan visual

CAMERA_PLAN menyebut 19 shot-beat, median ±3,0 dtk. Angka persisnya: median
kalimat 2,78 dtk. Patokan lolos REFERENCE_BIBLE: beat visual median
**3,5–5,5 dtk**; Banjir median **4,5 dtk** (11 beat / 53,87 dtk, hook dan
aerial 9–9,5 dtk sebagai tarikan panjang). Bajo 2,78 di bawah batas bawah —
kalau tiap kalimat me-reset framing/subjek, film terasa buru-buru dan tidak
pernah "tinggal" di satu dunia, persis risiko nomor 7 di CAMERA_PLAN.
Di `film.js` ini diperkuat pola metronom: key kamera di tiap awal kalimat
(`K(n)`) plus key tengah di `TL_(n)+1,15…1,85` — reframing tiap ±1,4 dtk
tanpa kaitan ke kata kunci.

Perbaikan (visual saja): jangan reset framing per kalimat. Kelompokkan 19
kalimat menjadi **12 tarikan visual** (satu gerakan kamera kontinu per
tarikan, event kecil di dalamnya tiap 0,4–0,6 dtk sesuai skill sz-story:
reaksi kecil adalah *event*, bukan shot):

| Tarikan | Kal. | Waktu | Durasi | Satu gerakan |
|---|---|---|---|---|
| 1 | 1 | 0,00–5,66 | 5,66 | Hook: push-in perahu, ayah+kacamata |
| 2 | 2 | 5,66–8,72 | 3,06 | Dekat: ikatan kacamata ke anak |
| 3 | 3–4 | 8,72–14,38 | 5,66 | Ikut turun menembus permukaan → lebar bawah air, tombak |
| 4 | 5–6 | 14,38–19,28 | 4,90 | Ayah diam di karang → anak naik melewati kamera |
| 5 | 7–8 | 19,42–24,74 | 5,32 | Ayah membidik → kamera naik ke anak di perahu (dugaan) |
| 6 | 9–10 | 24,74–30,66 | 5,92 | Travel kampung: balita berenang → peneliti menyalakan alat |
| 7 | 11 | 30,66–34,34 | 3,68 | Dekat: pemindaian limpa satu per satu |
| 8 | 12–13 | 34,34–39,54 | 5,20 | Diagram dua siluet: membesar → perbandingan tetangga |
| 9 | 14–15 | 39,54–45,06 | 5,52 | Warga tidak menyelam → titik merah berdenyut |
| 10 | 16 | 45,06–48,10 | 3,04 | CUT terdeklarasi → bawah air, limpa memeras di tubuh ayah |
| 11 | 17–18 | 48,10–53,34 | 5,24 | Naik sore bawa ikan → kacamata diangkat (komposisi frame 0) |
| 12 | 19 | 53,34–56,96 | 3,62 | Aphorism + serah terima kacamata, tahan frame loop |

Median tarikan = **5,22 dtk** (di dalam 3,5–5,5, dekat ujung atas karena VO
170 wpm memang lebih lambat dari Banjir — itu benar, bukan untuk dikejar).
Di dalam tarikan, kamera tidak berhenti: drift/push pelan terus, event kata
kunci yang memberi ritme. Key kamera tengah kalimat (`TL_+1,4` dsb) hanya
dipertahankan bila bertepatan dengan event; selebihnya hapus supaya tidak
jadi metronom.

## Temuan 2 — Hook 3 detik: angka belum terdengar, gambar harus menjual anomali duluan

Kalimat 1 adalah yang terpanjang (17 kata, 5,66 dtk). Dalam 3 detik pertama
penonton baru mendengar "Nelayan ini menyelam hanya bermodal kacamata kayu,
dan bisa…" — kata benda plant ("kacamata kayu") di **1,74–2,66**, tapi angka
hook "lima jam" baru di **3,90–4,68** dan "di bawah air" di 5,18–5,66.
Bandingkan Banjir: benda kalimat pertama (roda pintu air) mengisi frame 0,
hero ±51% tinggi frame. Bajo saat ini hero ±35% (CAMERA_PLAN, hasil cek VM)
dan push-in `film.js` selesai di t=1,0 — sebelum kata "kacamata" diucapkan.
Jadi 0–3 dtk Bajo lebih lemah dari referensi di dua hal sekaligus: hero lebih
kecil, dan event visual terbesar selesai sebelum kata kuncinya.

Penyesuaian visual (tanpa mengubah VO):
1. Frame 0: hero diperbesar mendekati ±45–51% frame, kacamata kayu terbaca
   tanpa caption (sudah dicatat sebagai cacat di CAMERA_PLAN — ini prioritas
   beat, bukan cuma framing).
2. Push-in jangan selesai di 1,0: bagi dua — push awal 0–1,0, lalu lean/push
   kedua yang **mendarat di "kacamata kayu" 1,74–2,66** (kilau kaca + ayah
   menoleh ke kamera di kata itu, bukan sebelumnya).
3. Event pengisi 2,66–3,90 (antara "kayu," dan "lima jam"): tangan ayah
   menyentuh permukaan air, riak membesar, ikan kecil lewat di bawah perahu,
   anak menatap air. Penonton melihat "alatnya cuma ini, lautnya sebesar itu"
   sebelum angka datang.
4. Di "lima jam" 3,90–4,68 beri penanda waktu visual satu-satunya: bayangan
   matahari bergeser cepat / busur matahari kecil di latar bergerak — angka
   dapat benda di layar sesuai aturan skill (tiap angka konkret punya objek).
   Jangan pakai penghitung teks.
5. Menunduk ke air tepat di "di bawah air" 5,18, lalu tarikan 2 mulai 5,66
   tanpa jeda — hook menyambung ke ikatan kacamata anak sebagai satu napas.

## Temuan 3 — Event twist/mekanisme di film.js mulai terlalu awal (membocorkan + salah urutan)

Posisi twist di naskah sudah benar: kal.12 mulai 34,34 = 60,3% durasi suara,
kata kunci "lima puluh persen" 35,68 = 62,6%, selesai 37,10 = 65,1% — di
dalam rentang skill 60–80%. Detail twist dapat 1,42 dtk suara ("lima puluh
persen lebih besar" 35,68–37,10), di atas syarat ±1 dtk. Yang salah adalah
event visualnya di `film.js` saat ini:

- **Diagram membesar terlalu dini.** `grow: lineU(t,12)` berjalan sepanjang
  kal.12 (34,34–37,10); pada kata "lima" (35,68) limpa sudah ±48% membesar.
  Gambar membocorkan jawaban sebelum angka diucapkan — melanggar aturan
  skill "the picture must not give it away earlier". Perbaikan: dua siluet
  tampil **sama besar** selama kal.11–awal 12; `grow` mulai tepat di
  **35,68 ("lima")**, selesai di **36,78 ("besar")**, lalu tahan ukuran penuh
  sampai akhir kal.13 supaya perbandingan terbaca ≥1 dtk penuh.
- **Limpa memeras di kalimat yang salah.** `squeeze` aktif sepanjang kal.15
  (42,32–45,06, "menyimpan sel darah merah") — padahal kal.15 adalah
  *mengisi*, memerasnya kal.16 di kata "memerasnya" 46,42. Perbaikan: kal.15
  titik merah **berdenyut/mengisi** (denyut puncak di "kaya oksigen"
  44,26–45,06), `squeeze` hanya 46,42–47,74 ("memerasnya seperti tangki"),
  titik merah mengalir keluar di "tangki cadangan" 47,20–48,10.
- **Sapuan pindai selesai sebelum kata "dipindai".** `scan` berjalan
  27,40–30,80 (kal.10), sedangkan "dipindai" baru 32,76–33,46. Perbaikan:
  alat menyala di "menemukan" 28,48 (kal.10, micro-hook visual), sapuan
  pindai + bentuk limpa muncul di layar alat pada **32,76–34,34**
  ("dipindai satu per satu" — sapuan berulang ke warga berikutnya di
  "satu per satu" 33,46–34,34, membuktikan "satu per satu" secara visual).

Pola yang sama (event menyebar rata sepanjang kalimat, bukan mendarat di kata
kunci) ada di beberapa tempat lain — lihat tabel per kalimat.

## Kepadatan informasi & risiko sag tengah

- Setup 39% sebelum dugaan pertama (kal.8 di 22,28). Micro-hook suara hanya
  di kal.8 dan kal.10; skill menyarankan micro-hook/lelucon kering ±tiap
  10 dtk. Celah 0–22 dtk ditutup visual: kontras napas kal.6–7 adalah
  pertanyaan visual ("kenapa ayahnya belum naik?") — pastikan anak menembus
  permukaan dan menghirup udara **terlihat** (lihat kal.6 di bawah), dan beri
  satu event kering kecil di kal.4–5 (ikan lewat tepat di depan tombak lalu
  kabur / ayah menggeleng kecil) supaya 11–17 dtk tidak datar.
- Blok penjelasan kal.11–15 = 14,40 dtk berturut-turut di kampung/diagram
  sebelum kembali ke bawah air kal.16. Ini padanan beat aerial Banjir
  9,5 dtk tanpa karakter yang disebut REFERENCE_BIBLE sebagai bagian paling
  "kosong". Bajo lebih panjang. Mitigasi visual: (a) ayah/anak tetap hadir
  di frame kampung (anak menonton pemindaian, bukan hilang 14 dtk);
  (b) skala berubah tiap kalimat — dekat alat (11) → dua siluet (12) →
  geser tetangga (13) → lebar warga (14) → dekat titik merah (15) — sudah
  di CAMERA_PLAN, pertahankan dan jangan biarkan diagram jadi papan datar
  statis; (c) kal.12–14 adalah fakta yang sama diulang 3× sebagai tangga
  bukti (besar → lebih besar dari tetangga → tetap besar walau tidak
  menyelam): tiap anak tangga wajib punya event berbeda (membesar /
  penggaris berhenti / limpa kedua menyala sama besar), kalau tidak penonton
  merasa diulang.
- Payoff: kal.18 "mengangkat" 51,30, aphorism kal.19 53,34–56,96 (3,62 dtk,
  di dalam batas 3–5 dtk sesudah payoff), ekor film 0,21 dtk. Struktur benar.
  Yang perlu diperbaiki hanya timing serah terima (kal.19 di bawah): frame
  loop harus **selesai dan tertahan** sebelum kata terakhir, bukan tiba
  bersamaan dengan kata terakhir.

## Analisis per kalimat + penyesuaian visual timing

Kata kunci = kata tempat event harus mendarat (t0 dari timeline final).
"Saat ini" = perilaku `film.js`/CAMERA_PLAN; "Sesuaikan" = perubahan visual saja.

| Kal | Waktu (durasi) | Fungsi beat | Event kata kunci | Saat ini → Sesuaikan |
|---|---|---|---|---|
| 1 | 0,00–5,66 (5,66) | Hook: benda + anomali + angka | "kacamata kayu" 1,74; "lima jam" 3,90; "bawah air" 5,18 | Push selesai 1,0, hero ±35% → push dua tahap mendarat 1,74, hero ±45–51%, penanda matahari di 3,90, menunduk 5,18 (Temuan 2) |
| 2 | 5,66–8,72 (3,06) | Plant kedua: kacamata ke anak | "mengikat" 6,52 | Tangan di posisi sepanjang kalimat → tangan masuk 5,66, ikatan dikencangkan tepat 6,52–7,28 ("mengikat kacamata"), anak mengerjap di "anaknya" 8,22 |
| 3 | 8,72–11,62 (2,90) | Turun: napas terakhir di permukaan | "menarik napas" 9,22; "turun" 11,22 | Turun rata sepanjang kalimat (`lineU`) → dada anak mengembang 9,22–10,00, tahan di permukaan sampai "ayahnya" 10,84, tendangan pertama + tembus permukaan 11,22–11,62 |
| 4 | 11,70–14,38 (2,68) | Daftar alat (negasi visual) | "tabung" 11,92; "sirip" 12,80; "tombak kayu" 13,64 | Lebar statis → tiga event kecil berurutan: kamera lewat punggung ayah kosong di "tabung", kaki telanjang mengayuh di "sirip", tombak terangkat 13,64. Negasi harus terlihat, bukan cuma tidak ada |
| 5 | 14,38–16,72 (2,34) | Diam menunggu (tarikan 4) | "diam" 15,54; "ikan lewat" 16,18 | Ikan hero melintas rata sepanjang kalimat → ikan masuk foreground 15,76 ("menunggu"), melintas di depan ayah 16,18–16,72; ayah benar-benar diam 15,54–16,72 kecuali mata mengikuti ikan |
| 6 | 16,86–19,28 (2,42) | Kontras napas 1: anak naik | "naik lebih dulu" 17,16; "udara" 18,90 | Anak sampai permukaan di ±75% kalimat (±18,7) → naik mulai 17,16, tembus permukaan + hirup udara terlihat di 18,44–19,28 ("mencari udara"); ayah tetap kecil di bawah frame sepanjang kalimat |
| 7 | 19,42–22,28 (2,86) | Kontras napas 2: ayah tetap | "masih di bawah" 19,82; "membidik" 20,62 | Ikan hero melintas rata → ujung tombak sejajar ikan tepat 20,62–21,34 ("membidik ikan"), ikan lolos/kabur kecil di "makan malam" 21,54 sebagai event kering; kamera mulai naik antisipasi 21,54 menuju tarikan 5 |
| 8 | 22,28–24,74 (2,46) | Dugaan salah (micro-hook 1) | "cuma latihan" 23,54–24,16 | Geleng anak sepanjang kalimat meluruh → anak menatap air 22,28, geleng kecil + ekspresi think→surprise memuncak di "latihan" 23,70; tanpa jeda VO, deselerasi kamera 24,16–24,74 jadi tanda baca |
| 9 | 24,74–27,40 (2,66) | Bukti dugaan (separuh benar) | "berenang" 26,10; "sebelum bisa berjalan" 26,48 | Balita berenang terus (hadir kal.8–17) → balita mengapung/menendang terlihat pertama kali di "berenang" 26,10, orang tua melepas tangan di "sebelum bisa berjalan" 26,48–27,40 |
| 10 | 27,40–30,66 (3,26) | Micro-hook 2: yang tidak bisa dilatih | "menemukan" 28,48; "tidak bisa dilatih" 29,54 | Sapuan pindai sudah jalan → alat pindai menyala 28,48, peneliti menoleh ke diagram/warga di "tidak bisa dilatih" 29,54; diagram belum menunjukkan ukuran apa pun |
| 11 | 30,66–34,34 (3,68) | Prosedur: dipindai satu per satu | "Sulawesi" 31,54; "dipindai" 32,76; "satu per satu" 33,46 | Sapuan selesai 30,80 → papan nama kampung terbaca sesudah 31,54 (sesudah detik ke-3, sesuai naskah), sapuan + bentuk limpa di layar 32,76, pindah ke warga berikutnya 33,46; siluet masih sama besar |
| 12 | 34,34–37,10 (2,76) | **Twist** | "lima puluh persen" 35,68; "lebih besar" 36,58 | Membesar rata sejak 34,34 (±48% di kata kunci) → sama besar sampai 35,68, membesar 35,68–36,78, tahan penuh; ekspresi surprise peneliti di 35,68, bukan sepanjang kalimat |
| 13 | 37,22–39,54 (2,32) | Tangga bukti 2: vs tetangga darat | "tetangga darat" 37,96; "tidak menyelam" 38,78 | Geser kanan → garis ukur/penggaris berhenti di limpa kecil 37,96–38,62, tetangga di kebun menggeleng/menatap air takut di "tidak menyelam" 38,78 (event kering) |
| 14 | 39,54–42,32 (2,78) | Tangga bukti 3: bawaan lahir | "Bahkan" 39,54; "tetap besar" 41,76 | Lebar warga+diagram → warga yang tidak menyelam melangkah maju di "Bahkan", limpa diagramnya menyala sama besar tepat 41,76–42,32; ini kalimat penutup argumen, beri deselerasi kamera di akhirnya |
| 15 | 42,32–45,06 (2,74) | Mekanisme 1: menyimpan | "sel darah merah" 43,24; "kaya oksigen" 44,26 | `squeeze` aktif (salah) → titik merah mengisi limpa 43,24–44,08, denyut puncak 44,26–45,06; belum ada yang diperas |
| 16 | 45,06–48,10 (3,04) | Mekanisme 2: tangki cadangan | "memerasnya" 46,42; "tangki cadangan" 47,20 | CUT kampung→karang di 45,06 (terdeklarasi, pertahankan) → limpa di tubuh ayah memeras 46,42–47,20, titik merah mengalir 47,20–48,10, ayah mengayuh lebih kuat sesudahnya; mute test lolos di sini |
| 17 | 48,10–51,06 (2,96) | Pulang: ikan untuk keluarga | "naik" 49,22; "membawa ikan" 49,54 | Naik rata → ayah menembus permukaan 49,22–49,54, ikan terangkat berkilau 49,54–50,22, anak menyambut/mengulurkan tangan di "keluarganya" 50,40 |
| 18 | 51,06–53,34 (2,28) | Payoff benda | "mengangkat" 51,30; "kacamata kayu" 51,74 | Kacamata naik rata sepanjang kalimat → angkat mulai 51,30, **selesai dan tertahan di 52,14–52,44** ("kacamata kayu"), wajah ayah terbuka + senyum di "wajahnya" 52,82; komposisi = frame 0 |
| 19 | 53,34–56,96 (3,62) | Aphorism + loop | "bukan di kacamata" 54,08; "lahir bersamanya" 55,98 | Serah terima rata, selesai bersamaan kata terakhir 56,96 → kacamata bergerak ke anak 54,08–55,04 ("bukan di kacamata"), anak menerima + ayah menatap anak 55,20–55,98, **frame loop final tertahan 55,98–57,17** (±1,2 dtk) dengan gerak hidup kecil (perahu bergoyang, camar) supaya loop terbaca dan tidak freeze |

## Ringkasan penyesuaian (urutan prioritas)

1. **Kelompokkan 19 shot-beat jadi 12 tarikan visual** (median 2,78 → 5,22
   dtk, masuk patokan 3,5–5,5; Banjir 4,5). Hapus key kamera metronom yang
   tidak bertepatan event.
2. **Hook**: hero ±45–51%, push mendarat di "kacamata kayu" 1,74, penanda
   waktu visual di "lima jam" 3,90 — karena angka hook baru terdengar di
   detik ke-3,9, gambar yang menjual anomali di 0–3 dtk.
3. **Event mendarat di kata kunci, bukan menyebar rata sepanjang kalimat** —
   terutama twist (membesar mulai 35,68, bukan 34,34), mekanisme (mengisi
   kal.15, memeras kal.16 di 46,42), sapuan pindai (32,76, bukan 27,40),
   dan serah terima payoff selesai 55,98 dengan tahan loop ±1,2 dtk.
4. Tanda baca beat dibuat gambar (deselerasi/tahan ekspresi di akhir kal.8,
   12, 14, 19) karena jeda terencana naskah tidak ada di VO final.
5. Blok kampung/diagram 14,40 dtk: anak tetap hadir, skala berubah tiap
   kalimat, tiga anak tangga bukti kal.12–14 masing-masing event berbeda.

Tidak ada usulan ganti VO/naskah: posisi twist (65,1%), payoff (3,62 dtk
sesudahnya), plant/payoff kacamata, dan dua micro-hook sudah sesuai skill.
Yang belum setara Segment Zero adalah ritme visualnya — rapat per kalimat
dan event yang mendahului kata kuncinya — dan itu semua bisa diperbaiki di
timing visual tanpa menyentuh suara.
