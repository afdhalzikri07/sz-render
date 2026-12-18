# UPGRADE PLAN — Bajo naik kelas ke Segment Zero

Tanggal riset: 19 Des 2026. Status: riset engine/katalog saja, `film.js` tidak diubah.
Acuan sah saat riset: episode contoh engine (`golden-spike`, `town-square`),
`look_pack/REVIEW.md`, referensi `sz-visual`, dan still/video Segment Zero asli yang
sedang dibedah agen analisis. Saat dicek, `reference-sz/` baru berisi
`viral_NzyQaEz083Q.mp4`; belum ada still hasil bedah, jadi rencana look target di
bawah menyebut cara mengambil still itu begitu tersedia. Angka Banjir/Ramen lama
tidak dipakai sebagai angka Segment Zero.

Kesimpulan keras: Bajo sekarang memakai engine yang sama, tetapi belum memakai
cara produksi contohnya. Contoh Segment Zero bukan sekadar spline kamera + figur
berdiri: setiap kata punya blocking, kontak tangan-prop terukur, reaksi berantai
1–3 frame, fokus yang berpindah ke subjek kalimat, dunia katalog padat yang hidup,
cahaya terarah, dan explainer yang terjadi di dalam dunia. Bajo masih banyak
pose manual dari `R6.stand`, prop ditempel perkiraan, set buatan primitif, dan
diagram papan. Itu sebabnya terasa tambal sulam.

---

## 1. Teknik episode contoh yang belum kita pakai

### 1.1 Kamera ditulis sebagai blocking per kata, bukan daftar posisi per kalimat

- `engine/examples/golden-spike/plan.js:keys(T,T1,DUR)` memisahkan rencana panggung
  dari film: posisi tokoh/prop (`P`) dan key kamera pada waktu kata. Setiap key
  punya alasan komposisi: frame 0 aide + palu + spike, push-in 1 detik, naik untuk
  melihat dua lokomotif, turun ke spike, mundur untuk serah terima, profil untuk
  ayunan, operator untuk payoff informasi, lebar untuk sorak, akhir push-in ke
  hero + benda plant.
- `golden-spike/film.js` memakai satu `spline(camK,true)`, kamera mendarat 0,2 dtk
  sebelum hit, lalu shake 2 frame. Gerak bukan drift dekoratif; kamera mengantar
  mata dari subjek lama ke subjek baru sebelum kata kuncinya bunyi.
- `town-square/film.js` memakai satu kamera kontinu: rendah di sudut dengan mayor
  foreground, crane naik saat perubahan terjadi, turun lagi ke sudut yang sama
  untuk before/after. Komposisi awal dan akhir sengaja sebanding.
- Bajo sekarang: spline memang kontinu dan ada drift key, tetapi key kebanyakan
  mengikuti batas kalimat dan target tetap. Banyak shot terasa kamera mengambang
  di sekitar subjek, bukan mengantar aksi. Perbaikan: buat `plan.js` Bajo berisi
  posisi panggung tetap (perahu, jalur selam, karang, jetty, diagram, titik
  payoff) + key kamera per kata kunci, bukan per kalimat saja. Setiap key wajib
  menjawab: subjek kalimat siapa, benda apa yang harus terbaca, foreground apa,
  latar apa, dan ke mana mata diarahkan berikutnya.

### 1.2 DOF/focus track adalah alat bercerita

- `core/cam.js:focusTrack()` + `focus(ctx,FT,t,cam)` dipakai kedua contoh.
  Golden-spike memindahkan fokus: palu di tangan → lokomotif jauh → spike →
  wajah boss → titik kontak → operator → knob telegraf → boss. Ada mode
  `look:'close'|'wide'` dan durasi pull 0,25–0,8 dtk.
- Town-square fokus mayor → sinyal hero → persimpangan lebar → mayor lagi.
- Bajo sudah memanggil `focusTrack`, tetapi hanya 7 titik untuk 57 dtk dan
  targetnya koordinat kasar, bukan kepala/prop hidup. Akibatnya DOF ada, tetapi
  tidak memandu cerita. Perbaikan: fokus per beat/kata kunci, target fungsi hidup
  seperti contoh (`() => fatherHead`, `() => gogglesWorld`, ujung tombak, ikan,
  probe, limpa), pull tiba sebelum kata kunci. Foreground dekat dibuat lembut,
  subjek tajam, latar jatuh bertahap.

### 1.3 Acting library hampir tidak dipakai

Bukti hitung pemanggilan di kode:

- Bajo: hanya `R6.make`, `R6.stand`, `R6.expr`, `R6.blink`. Tidak ada satu pun
  gesture `cast/acting.js` yang benar-benar dipakai.
- Contoh: `A.over` 16x, `A.stance`, `A.stepInto`, `A.hold`, `A.give`, `A.take`,
  `A.inHand`, `A.handoff`, `A.react`, `A.armsUp`, `A.laugh`, `A.nod`, `A.yell`,
  `A.hips`, `A.toast`, `A.strike`, plus `cast/crowd.js:crowd.react`.

Teknik yang harus masuk Bajo:

- `A.hold`, `A.give`, `A.take`, `A.handoff`, `A.inHand` untuk kacamata kayu dan
  tombak. Benda hero tidak lagi ditempel dari perkiraan kepala; tangan memegang,
  menyerahkan, menerima, mengangkat.
- `A.point` untuk peneliti menunjukkan limpa; `A.nod` untuk persetujuan/penemuan;
  `A.hips`/`A.yell` seperlunya untuk reaksi manusiawi; `A.armsUp`/`A.laugh`
  untuk payoff keluarga.
- `A.react(S,kind,t,t0)` untuk reaksi 1–3 frame terlambat dan berbeda tiap tokoh:
  anak kaget saat ikan lewat, peneliti/warga gasp saat limpa membesar, keluarga
  cheer saat ayah naik bawa ikan.
- `cast/crowd.js:make()` + `crowd.react()` untuk warga kampung. Kampung tidak
  boleh hanya peneliti + satu warga + balita yang diam; perlu kelompok kecil yang
  hidup, menoleh, bereaksi tidak serempak.
- `R6.exprTrack()` + `exOf()` seperti contoh, bukan memilih ekspresi per rentang
  kalimat. Ekspresi berubah pada kata, dengan transisi dan squash. Tambahkan
  `lookAt` yang benar-benar mengikuti benda/orang, bukan titik tetap di depan.
- `R6.walk`, `A.stepInto`, `A.stance` untuk gerak di jetty/perahu agar kaki tidak
  meluncur dan tokoh masuk pose dengan berat badan. Untuk renang, buat modul
  acting episode sendiri setara `cast/acting_ep.js` di golden-spike: fase kayuh,
  meluncur, menahan napas, membidik, naik, napas pertama. Jangan lagi
  `stand + lean + kaki digeser`.

### 1.4 Kontak dan framing diukur, bukan dikira-kira

- Golden-spike menyediakan `subjects(t)` dan `contacts(t)`: framecheck memeriksa
  siapa memainkan kata kerja tiap beat, tangan ↔ gagang palu, muka palu ↔ rel,
  kaki meluncur. Plant kaki diteruskan ke checker.
- Bajo `contacts()` mengembalikan `[]`, plant selalu `null`. Karena itu kontak
  tangan-kacamata, tangan-tombak, kaki-dek/jetty, probe-kulit/diagram tidak
  pernah terbukti.
- Perbaikan wajib: contacts untuk tangan ayah ↔ kacamata, tangan anak ↔ kacamata,
  tangan ayah ↔ tombak, ujung tombak ↔ arah ikan saat membidik, probe ↔ titik
  pindai, kaki ↔ dek/jetty. Subjects per kata, bukan hanya per rentang kalimat.

### 1.5 Prop hero diperbesar dan diberi peristiwa fisik

- Golden-spike palu hero digambar 1,35x ukuran nyata agar terbaca di ponsel.
  Saat hit: `A.strike` lima fase, kamera shake 2 frame, `props/war_fx.js`
  impact sparks, puffs, rel jolt, prop dekat hop, semua tokoh bereaksi beda.
- Bajo kacamata sudah 1,25/0,95, tetapi peristiwa fisiknya lemah: ikatan tidak
  terlihat, angkat/serah terima tidak dipegang, tombak tidak punya fase bidik-
  lepas-kena, ikan tidak bereaksi, air tidak pecah saat masuk/naik.
- Perbaikan: kacamata hero 1,35–1,5x konsisten; event frame-exact untuk ikatan
  dikencangkan, masuk air, anak menembus permukaan, tombak dilepas/ikan menghindar
  atau tertangkap, probe menyentuh, limpa membesar, ayah muncul bawa ikan,
  kacamata diangkat/diserahkan. Tiap event: gerak tokoh + prop + partikel/riak +
  reaksi tokoh lain + fokus kamera.

### 1.6 Dunia katalog dipakai sebagai tempat hidup, bukan latar tempel

- Town-square memakai `sets/town_square_demo.js:assemble` +
  `sets/town_traffic.js` dengan 44 kendaraan hidup. Dunia berubah: antrean macet
  menjadi ring mengalir, kerb turun, sinyal terbang, cahaya berubah.
- Golden-spike memakai set promontory, dua lokomotif katalog, flora, tiang
  telegraf, kerumunan 10 orang + 3 figuran samping. Setiap lapisan punya gerak.
- Bajo hanya memakai `sets/sea.js`, camar `harbour_life.gulls`, satu crate
  `sail_kit`, lalu membangun perahu/karang/rumah/diagram primitif sendiri.
  Kampung dan bawah air terasa model panggung kecil.
- Perbaikan: bangun tiga tempat sebagai set penuh: perahu+laut terbuka,
  karang bawah air, kampung panggung di atas air. Masing-masing foreground,
  midground aksi, background jauh, kehidupan latar, dan perubahan keadaan.

### 1.7 Cahaya adalah state terarah, bukan ganti preset di batas kalimat

- Golden-spike membuat state khusus `promontory_low`: matahari rendah dari kanan
  belakang aksi, bayangan panjang ke kamera, sisi terang/gelap jelas, sky dibake
  untuk state itu, shadow difit ke area aksi (`W.fitShadow`).
- Town-square mengganti `town_mid` ke `town_gold` di dalam flash
  `kit/transitions.js:flash`, jadi perubahan cahaya adalah peristiwa cerita.
- Bajo mengganti `sea_day/sea_under/sea_dawn` mendadak di batas kalimat. Risiko
  lompatan warna dan permukaan seperti akuarium.
- Perbaikan: state Bajo sendiri turunan `world/states_sea.js`: pagi laut dengan
  matahari samping-belakang, bawah air dengan shaft/caustics/haze, kampung siang
  hangat, sore payoff emas. Blend state/sky selama kamera menembus permukaan dan
  saat naik sore; jangan snap. Pakai `kit/light.js:beam` untuk shaft bawah air
  dan `kit/transitions.js:flash/fade` hanya bila ada peristiwa cahaya yang masuk
  akal, bukan untuk menutup cut.

### 1.8 Post chain dipakai penuh

`core/post.js:makePost` menyediakan AO, aerial fog, sun rays, DOF, bloom,
tone mapping/grade, split toning, sharpening dunia, underwater haze/caustics.
Puppet dilindungi mask alpha agar warna tokoh tetap.

Bajo mengandalkan preset state, belum menata post per tempat. Perbaikan:

- AO dan shadow contact agar perahu/jetty/karang menempel, tidak melayang.
- Aerial perspective/haze untuk kampung dan horizon; bawah air haze + caustics
  dari state `sea_under`, bukan sekadar tint teal.
- Bloom hanya untuk matahari di air, layar scanner, halo limpa, titik oksigen.
- Split toning hangat di sore, dingin di bawah air; saturasi dunia dijaga,
  warna puppet tidak ikut digeser.
- Motion blur minimum dinaikkan hanya pada event cepat seperti contoh
  (`mbMin` golden-spike 8 di sekitar hit, 4 di luar), bukan rata sepanjang film.

### 1.9 Explainer terjadi di dalam dunia

- `sets/explain_loops.js`: garis rute bercahaya di atas rel nyata, roda raksasa
  membuktikan kemiringan. `sets/explain_wedges.js`: dua wedge bercahaya tumbuh
  berdampingan, angka besar di atasnya. `kit/xray.js`: band pindai menyapu benda
  dan memperlihatkan isi di dalamnya.
- Bajo masih papan diagram dengan dua siluet. Itu penurunan kelas terbesar di
  tengah film.
- Perbaikan konsep: limpa jangan dijelaskan di papan. Gunakan bahasa xray:
  band pindai menyapu tubuh ayah/warga, siluet tubuh menjadi tembus pandang,
  limpa merah membesar di dalam tubuh, titik oksigen mengalir, lalu kamera
  mengikuti titik itu kembali ke ayah bawah air. Diagram perbandingan boleh ada
  sebagai benda kecil di jetty, tetapi twist utama harus terjadi pada tubuh dan
  di dalam dunia. Ini menyambungkan kalimat 10–16 menjadi satu peristiwa visual,
  bukan enam shot papan yang sama.

---

## 2. Aset katalog relevan yang belum dipakai maksimal

### Laut, permukaan, bawah air

| Modul | Yang diambil untuk Bajo | Status sekarang |
|---|---|---|
| `sets/sea.js:world/build` | laut horizon nyata, shallow turquoise, underside Snell window, split waterline, caustics/haze/shaft/bubbles dari state bawah air | dipakai, tetapi `sea.hull`, `sea.trail`, `sea.bubbles`, split dan blend state belum dipakai |
| `sets/sea.js:sea.hull()` | foam lambung perahu/canoe, bow wave, churn buritan | belum |
| `sets/sea.js:sea.trail()` | jejak foam perahu, riak jalur renang/naik | belum |
| `sets/sea.js:sea.bubbles()` | gelembung naik dari penyelam/ikan | belum, masih bola manual |
| `world/states_sea.js` | `sea_day`, `sea_under`, `sea_dawn`, post sea/under/dawn | dipakai sebagian, belum state turunan Bajo |
| `world/sky_sea.js` / `world/skies_sea.js` | langit laut, dawn, under, blend antar preset | lewat sea world, belum ditata per beat |
| `kit/light.js:beam/additive` | shaft matahari bawah air, glow scanner/limpa | belum |
| `kit/steam.js:mist/plume` | kabut napas/semprotan air halus, uap pagi bila perlu | belum |
| `kit/dust.js:impact` | cipratan/puff saat masuk air, ikan jatuh ke dek, kaki mendarat | belum |

### Pelabuhan, kampung, perahu

| Modul | Yang diambil | Catatan |
|---|---|---|
| `sets/harbour.js` | jetty kayu detail per papan, tiang, bollard, tali melingkar, tangga besi, shed/workshop, tiang bendera, batu pantai, kota jauh/haze | belum dipakai utuh karena galangan 1930-an salah dunia; ambil bahasa detail jetty/dressing, jangan filmkan crane/galangan sebagai kampung Bajo |
| `sets/dock.js:dock/sacks` | dermaga papan tua detail, karung ikan/bekal foreground | belum |
| `props/harbour_life.js:gulls/circling` | camar hidup | sudah dipakai |
| `props/harbour_life.js:tug` | hanya bila perlu kapal jauh sangat kecil di horizon | jangan dekat; 18 m menelan perahu Bajo |
| `props/sail_kit.js:crate/thread/hook/board/needle` | crate, tali sagging nyata, kait, papan gambar, jarum layar untuk dressing jetty/perahu | baru crate |
| `props/fleet.js:coast/battleship/carrier` | siluet jauh di horizon hanya bila cerita butuh | umumnya jangan; dunia Bajo harus kampung nelayan, bukan armada perang |
| `kit/foliage.js` / `sets/town_foliage.js` | pohon, semak, planter untuk tepi kampung/daratan jauh | belum; sesuaikan jadi vegetasi pantai, bukan taman kota Eropa mentah |
| `sets/hill_meadow.js` | teknik rumput/daun alpha-card bergoyang untuk rumput laut/padang lamun | belum; adaptasi tekniknya, jangan tempel bunga darat bawah air |
| `sets/town.js`, `sets/town_kit.js`, `sets/town_square.js` | kepadatan bangunan, jalan, dressing, kehidupan kota | belum; ambil prinsip kepadatan/lapisan, bukan arsitektur kotanya |

### Explainer, scanner, diagram

| Modul | Yang diambil |
|---|---|
| `kit/xray.js:build` | band pindai menyapu tubuh, shell tembus pandang, isi bercahaya, gate frame. Ini pengganti papan diagram sebagai twist utama. |
| `sets/explain_loops.js` | garis bercahaya di dunia nyata, draw-on mengikuti kata, label/angka sebagai benda |
| `sets/explain_wedges.js` | perbandingan dua bentuk tumbuh berdampingan, angka besar, glow edge |
| `kit/letter.js` | angka/label 3D besar untuk `1,5x` bila perlu, bukan teks kecil di papan |
| `props/news_board.js` | hanya bila papan investigasi memang dibutuhkan; portrait, kartu besar, benang merah. Lebih baik dari papan primitif, tetapi tetap pilihan kedua setelah xray tubuh. |
| `props/town_boards.js:placard/crashBoard` | papan perbandingan ikon yang berubah; bisa untuk hitungan limpa kecil vs besar di jetty |
| `sets/lab.js` + `sets/lab_kit.js` | bahasa interior/dressing alat, lampu, rak botol, papan; ambil detail scanner station kecil di jetty, jangan pindahkan cerita ke lab 1940-an |
| `sets/map_table.js` | meja relief Sulawesi/laut sebagai insert lokasi bila perlu; jangan jadi shot peta generik |

### Material dan permukaan

Bajo sekarang dominan `kit/mat.js` warna datar dan primitif. Katalog material
`materials/lib.js` belum dipakai. Yang relevan:

- `weathered_wood`, `sawn_boards`, `planks`, `teak_deck` untuk perahu/jetty/rumah.
- `corrugated_tin`, `standing_seam`, `pantiles` untuk atap kampung yang bervariasi.
- `mottled_cloth`, `plaid`, `cloth`, `wool_knit` untuk layar, tirai, pakaian/jaring.
- `burlap` lewat `kit/mat.js`, `rope`, `timber`, `woodTex` untuk tali, keranjang, jaring.
- `glass_clear`, `glass_dark`, `glass_frosted` untuk kacamata/scanner.
- `water_still` hanya untuk permukaan tenang kecil; laut utama tetap `sets/sea.js`.
- `soil`, `gravel_path`, `fieldstone_wall`, `limestone` untuk tepi daratan/batu.
- `kit/weather.js:weather` untuk lumut, garam, noda air, debu pada perahu/jetty/
  rumah agar tidak terlihat baru keluar dari editor.
- `kit/mat.js:paint/wood/rope/burlap/glass/brass/steel` tetap basis agar satu
  palet dan skala tekstur.

### Cast dan kehidupan

- `cast/costumes_civil.js`: jangan hanya worker_big/kid/reporter/farmer_sweater.
  Pilih variasi warga, peneliti, anak, orang tua dari lineup; buat kostum episode
  ayah/anak/peneliti seperti golden-spike membuat `cast/costumes_ep.js`.
- `cast/crowd.js`: warga kampung 6–10 orang, layout longgar di jetty/rumah,
  reaksi gasp/cheer tidak serempak.
- `cast/acting.js`: gesture dan reaksi di atas.
- `cast/figure.js:exprTrack/talkE/lookAt`: ekspresi per kata, mulut bicara bila
  tokoh memang berbicara, mata mengikuti subjek.

---

## 3. Gap Bajo vs contoh/look pack per 19 beat

Urutan tabel mengikuti beat; kolom dampak menunjukkan prioritas perbaikan.
Penyebab menyebut kode sekarang agar ronde berikutnya tidak menebak.

| Beat | Gap terbesar | Penyebab di kode | Perbaikan konkret | Dampak |
|---|---|---|---|---|
| 1 Hook perahu | Hero membaik, tetapi perahu/dunia masih panggung kecil; kacamata ditempel, bukan dipakai/dipegang; tidak ada foam lambung/kehidupan latar cukup | `boat()` primitif, goggles posisi dari `headOf`, sea hull/trail tidak dipanggil | plan panggung, perahu detail material weathered/teak, sea.hull+trail, tali/jaring/ikan/kepiting foreground, camar + perahu jauh, kacamata kontak tangan/wajah, fokus hidup ke kacamata | Sangat tinggi |
| 2 Ikat kacamata | Ikatan tidak terlihat sebagai peristiwa; tangan hanya koordinat | hands manual, contacts kosong | `A.hold/give/take/inHand`, close fokus tangan-kepala, strap menegang, anak bereaksi 2 frame kemudian | Sangat tinggi |
| 3 Turun | Masuk permukaan belum jadi event; state cahaya snap; pose renang dari stand+lean | `swimPose`, `setLight` snap | acting selam episode, cipratan/riak/bubbles sea, split waterline, blend sea_day→sea_under, kamera ikut menembus permukaan | Sangat tinggi |
| 4 Tanpa tabung/sirip | Bawah air masih akuarium; tombak ditempel; karang dekoratif | reef primitif, spear posisi tetap relatif ayah | shaft/caustics/haze, foreground kelp lembut, ikan berlapis, tombak di tangan dengan kontak, gerak kayuh-luncur | Tinggi |
| 5 Ayah diam, ikan lewat | Diam mudah terasa mati; ikan hero melintas lurus | drift sinus kecil, heroFish lerp lurus | ayah menahan napas mikro-gerak, ikan menghindar/menoleh, foreground ikan lain, fokus ikan→mata ayah | Tinggi |
| 6 Anak naik | Kontras napas belum dramatis; permukaan tidak pecah | posisi lerp, tidak ada splash/napas | anak kick kuat, bubbles, menembus permukaan, napas pertama, ayah tetap kecil/tajam di bawah, fokus pull anak | Sangat tinggi |
| 7 Membidik | Bidik belum terbaca sebagai fase aksi; ujung tombak-ikan tidak terukur | spear rotation tetap, contacts kosong | fase bidik-tahan-lepas ala strike, garis pandang, ikan bereaksi, kamera land sebelum kata, kontak ujung tombak | Sangat tinggi |
| 8 Dugaan latihan | Sudah ada anak, tetapi set kosong dan reaksi tunggal | hanya son di perahu | anak basah menatap air, ayah bayangan bawah permukaan, warga/peneliti mulai masuk latar, geleng + ekspresi track | Tinggi |
| 9 Balita/kampung | Kampung 3 rumah primitif, balita dan warga kurang hidup | stiltHouse sederhana, toddler swimPose | kampung panggung padat berlapis, crowd warga, perahu/canoe/rak ikan/jaring, balita berenang dengan acting, vegetasi pantai | Sangat tinggi |
| 10 Peneliti menemukan | Scanner kecil, peneliti diam memegang udara | scanner ditempel, hands manual | scanner station di jetty, probe di tangan kontak, layar menyala bloom, peneliti point/nod, warga menoleh berantai | Tinggi |
| 11 Dipindai | Papan mulai mendominasi; proses pindai tidak menyentuh tubuh | diagram board + sweep plane | xray band menyapu tubuh warga/ayah, isi limpa muncul, probe mengikuti band, fokus probe→limpa | Sangat tinggi |
| 12 Twist 50% | Limpa membesar di papan, bukan penemuan di tubuh; tokoh di tepi | diagram dua siluet | limpa di dalam tubuh membesar 1,5x pada kata persen, halo/angka 1,5x, gasp crowd 1–3 frame, kamera push/focus close | Sangat tinggi |
| 13 Tetangga darat | Perbandingan masih dua gambar di papan | focus opacity siluet | dua tokoh nyata berdampingan, xray keduanya, limpa kecil vs besar, warga bereaksi, ruler/angka di dunia | Tinggi |
| 14 Tetap besar | Shot mengulang beat 12–13 | diagram sama, villager diam | warga tidak menyelam di jetty dengan xray tetap besar, anak/peneliti menunjuk, kehidupan kampung lanjut | Tinggi |
| 15 Kaya oksigen | Titik merah dekoratif di papan | dots orbit | titik oksigen lahir di limpa, mengalir ke dada/kepala, denyut sinkron kata, bloom terkendali | Tinggi |
| 16 Memeras/tangki | Cut ke bawah air + titik orbit di tubuh; mekanisme belum menyatu | cut terdeklarasi, dots manual | transisi mengikuti titik oksigen dari tubuh kampung ke ayah bawah air bila memungkinkan; limpa xray memeras, titik menyebar, ayah meluncur lebih lama | Sangat tinggi |
| 17 Naik bawa ikan | Payoff ikan ditempel, keluarga belum merayakan | catchFish lerp, son diam | ayah muncul splash, ikan menggelepar di tangan, anak armsUp/laugh, warga cheer, cahaya dawn blend | Tinggi |
| 18 Kacamata diangkat | Benda plant diangkat tanpa tangan kontak | gogF lerp ke udara | tangan melepas strap, angkat kacamata hero, tetes air, fokus kacamata, ekspresi proud | Sangat tinggi |
| 19 Serah ke anak | Akhir belum jadi handoff emosional; drift saja | gogF lerp ke kepala anak | `A.give/take/handoff`, anak menerima/memakai, ayah nod, komposisi frame 0 berubah makna, gerak sampai frame akhir | Sangat tinggi |

### Lima gap terbesar lintas film

1. **Explainer papan vs xray tubuh.** Tengah film kehilangan bahasa Segment Zero.
2. **Acting/kontak manual.** Tokoh belum benar-benar memegang, menyerahkan,
   membidik, bereaksi; benda hero melayang secara konsep walau terlihat dekat.
3. **Set primitif dan kurang hidup.** Perahu, karang, kampung belum punya
   kepadatan, material, lapisan, dan kehidupan katalog.
4. **Kamera/fokus belum mengantar kata.** Spline ada, tetapi blocking dan focus
   track belum sepadat contoh.
5. **Peristiwa fisik lemah.** Masuk air, naik, bidik, pindai, membesar, muncul,
   angkat kacamata belum punya fase, partikel, reaksi, dan bunyi visual yang
   membuat beat terasa mahal.

---

## 4. Look targets yang benar untuk Bajo

### Prinsip zip yang kemarin dilanggar

`references/look-targets.md` menyebut look targets langkah paling penting:
gambar target tiap shot/karakter/aset dibuat dulu, lalu dunia 3D dibangun ulang
mengikutinya dan setiap tahap dicek terhadap gambar itu. Rute `none` adalah
pilihan terakhir dan tidak boleh dipilih diam-diam. Bajo kemarin memilih
pack-only, hanya 4 gambar referensi, tanpa target episode. Itu akar kualitas
set/prop kurang setia.

Rute tanpa Gemini key untuk ronde ini:

- Gunakan look_pack sebagai style anchor dan konstruksi karakter.
- Gunakan still Segment Zero asli dari `reference-sz/` begitu agen analisis
  mengekstraknya: pilih still fungsi shot yang sama (hook hero+benda, wide dunia,
  insert benda, explainer, payoff), bukan menyalin tempat/tokohnya.
- Buat target episode berupa **still kunci yang disetujui sebelum bangun ulang**:
  bila tidak ada image generator, target dibuat dari komposisi still Segment Zero
  asli + look_pack + sketsa/paint-over lokal + render grey/blocking. Yang penting
  tiap shot punya gambar target konkret, bukan hanya teks.
- Setiap target wajib menyebut: ambil apa dari referensi, jangan ambil apa,
  ukuran hero/kepala, foreground, subjek, latar, arah cahaya, palet, benda hero,
  ekspresi, dan event kata kunci.

### Paket target minimum sebelum rebuild

1. **Style anchor Bajo**: satu still Segment Zero asli eksterior siang + 
   `film_06_ship_deck.jpg` untuk cahaya laut; `char_01_hero.jpg` +
   `char_03_hero_actions.jpg` untuk konstruksi/pose. Anchor provisional lama
   tidak cukup karena film_06 figur kecil di set besar; hook Bajo butuh hero besar.
2. **Character sheet ayah**: depan/samping, kostum nelayan Bajo, kacamata kayu
   di dahi/mata/tangan, ekspresi grin/effort/puff/proud, pose membidik dan naik
   bawa ikan.
3. **Character sheet anak**: kostum, kacamata lebih kecil, pose ikat, kayuh,
   naik napas, reaksi think/surprise, menerima kacamata.
4. **Peneliti + warga lineup**: variasi tubuh/kostum, pose probe, point, gasp,
   cheer; crowd kampung tidak seragam.
5. **Model sheet perahu cadik**: sisi/depan/atas, dek, cadik, mast, jaring,
   keranjang, tali, ikan, material kayu lapuk, foam lambung.
6. **Model sheet kacamata + tombak**: ukuran hero, strap, kaca, kontak tangan,
   ujung tombak, rubber loop.
7. **World target perahu/laut pagi**: hero besar, foreground tali/perahu,
   horizon, camar, perahu jauh, langit cumulus, cahaya samping-belakang.
8. **World target bawah air**: Snell window, shaft, caustics, karang berlapis,
   kelp foreground lembut, ikan, gelembung, aktor besar di jalur bersih.
9. **World target kampung panggung**: jetty detail, rumah bervariasi, rak ikan,
   jaring, canoe, warga hidup, vegetasi pantai, latar pulau/haze.
10. **Explainer target xray**: tubuh warga/ayah di jetty, band pindai, limpa
    merah membesar, angka 1,5x, reaksi crowd. Bukan papan.
11. **Key frame hook**: frame 0 dan frame sesudah push-in.
12. **Key frame twist**: kata “lima puluh persen”, limpa di tubuh membesar.
13. **Key frame payoff**: ayah angkat kacamata, anak menerima, komposisi frame 0
    dengan cahaya sore.
14. **Target per 19 beat**: satu gambar/komposisi per beat, dipasangkan dengan
    still Segment Zero asli fungsi sama. Beat yang satu tempat boleh berbagi world
    target, tetapi framing/event tiap beat tetap sendiri.

### Cara memakai target selama rebuild

- Bangun grey/blocking dulu mengikuti target, render still, sandingkan
  berdampingan, perbaiki komposisi sebelum detail.
- Sesudah komposisi lolos, masukkan material katalog, dressing, kehidupan,
  cahaya, post. Render lagi side-by-side.
- Acting dicek pada frame event, bukan hanya tengah kalimat.
- Tidak ada shot dianggap selesai hanya karena framecheck/camcheck lolos.
  Checker menjaga framing/kontak/kamera; mata membandingkan target.

---

## 5. Urutan rebuild yang disarankan

1. Kunci look targets + still Segment Zero asli per fungsi shot.
2. Buat `plan.js` Bajo: panggung, posisi, kamera per kata, fokus per kata.
3. Buat kostum episode + acting selam/handoff/bidik; pasang contacts/subjects.
4. Rebuild tiga dunia dari katalog/material: perahu-laut, karang, kampung.
5. Ganti diagram papan dengan xray tubuh + explainer di dunia.
6. Hidupkan crowd, ikan, camar, air, foam, bubbles, shaft, dressing.
7. Cahaya state turunan + blend + post per tempat.
8. Still side-by-side per beat, perbaiki, baru animatic dan gerak frame-by-frame.

Jangan mulai dari menambah dekorasi kecil ke film sekarang. Fondasinya yang
perlu naik kelas: target gambar, blocking, acting/kontak, set katalog, explainer
xray. Sesudah itu detail kecil baru terasa mahal, bukan menutupi kekurangan.
