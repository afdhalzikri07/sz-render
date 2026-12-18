# PROP HERO — Bajo: gap per prop + perbaikan konkret

Sumber dibaca: `STATUS.md`, `story/design_bajo.md`, `channel/episodes/bajo/props/bajo_kit.js`,
`film.js` (pemakaian prop), katalog `channel/engine/props+kit` (terutama `sail_kit.js`,
`harbour_life.js`, `cellar_dress.js`, `office_laptop.js`, `kit/mat.js`),
`channel/look_pack/model_01_door.jpg`, `model_02_tank_views.jpg`, `model_04_camp_kit.jpg`,
`film_06_ship_deck.jpg`, `qa-sidebyside/sheet_bajo_r2_ours.jpg`, dan still dari
`reference-sz/viral_NzyQaEz083Q.mp4` + `viral_t62JpTmUGNs.mp4` (logo SEGMENT ZERO terbaca
di still kedua — ini referensi asli, bukan Banjir/Ramen).

## Patokan Segment Zero untuk prop (dari referensi, bukan tebakan)

1. **Prop hero = model, bukan ikon.** `model_01/02/04`: setiap benda punya bevel, panel
   terpisah, baut/paku, engsel, aus di tepi, kotoran di celah, dan siluet yang tetap
   terbaca dari 6 arah (model_02). Tidak ada permukaan polos satu warna sebesar telapak
   tangan. Prop Bajo sekarang kebalikannya: torus + silinder + bola polos.
2. **Detail skala manusia menempel di benda besar.** Di still referensi tank/kereta,
   benda raksasa tetap punya tangga, pegangan, kabel, peti, karung, papan — lapisan
   kecil yang membuktikan skala. Perahu Bajo: satu peti polos + donat tali, selesai.
3. **Benda yang disebut narasi harus terbukti di frame yang sama** (design_bajo §6):
   kacamata di frame 0, tombak terangkat pada kata "tombak kayu", alat pindai menyala
   pada "menemukan", ikan terangkat pada "membawa ikan", kacamata diangkat pada
   "mengangkat". Sekarang beberapa event itu terjadi tapi bendanya tidak terbaca /
   tidak dipegang siapa pun (lihat per prop).
4. **Kontak tangan adalah bukti skala.** Di look_pack, alat selalu punya pegangan,
   tali, engsel yang masuk akal di tangan. Prop Bajo melayang: kacamata payoff,
   tombak, alat pindai, ikan — empat-empatnya tidak benar-benar digenggam.

---

## 1. KACAMATA KAYU — prop hero utama (plant frame 0 → payoff kal.18–19)

### Gap (bukti sheet R2 + kode)
- **Frame 0 tidak membuktikan kalimat.** Di t2.83 dan t7.19 kacamata duduk di **dahi**
  seperti kacamata steampunk, bukan menutup mata. Design §5–6: "kacamata kayu ada di
  frame 0, di wajah tokoh". Penonton membaca "aksesori lucu", bukan "alat selam
  satu-satunya". Di bawah air (t13.04/15.55) barulah menutup mata, tapi berubah jadi
  dua cincin hitam tebal — mata tokoh hilang total, ekspresi acting ikut hilang.
- **Tidak terbaca sebagai kayu.** `goggles()`: torus `M.wood({boards:1})` dengan tile
  bawaan 2,4 m — tekstur serat membentang 2,4 m di atas cincin Ø0,17 m, jadi serat
  praktis tidak ada; yang terlihat cokelat polos/hitam. Tidak ada end-grain, tidak ada
  sambungan, tidak ada lashing rotan, tidak ada aus. Bandingkan model_04: kayu selalu
  punya serat arah, mata kayu, tepi terang karena aus.
- **Kaca mati.** `CircleGeometry` opacity .45 warna pucat: di sheet terbaca putih
  buram seperti mata kartun, tanpa pantulan langit, tanpa tetes air, tanpa kedalaman
  cup di belakangnya. Cup silinder terbuka (`openEnded`) tidak pernah terlihat karena
  kamera selalu frontal — prop hanya dirancang untuk satu arah, melanggar patokan
  model_02 (terbaca semua arah).
- **Strap tidak ada secara visual.** Tube r.016 warna gelap melingkar di belakang
  kepala; dari depan/samping hilang. Padahal kal.2 adalah "ayah **mengikat** kacamata
  ke anak" — ikatan/knot-nya tidak pernah terlihat, dan di kode tidak ada animasi
  ikat: `gogS` cuma muncul menempel di kepala anak sejak kal.2 (`film.js`), digeser
  −0,12 m ke bawah tanpa alasan.
- **Payoff melayang, bukan diangkat.** Kal.18–19 posisi kacamata di-lerp ke titik
  dunia `[0.15, 2.75, 0.35]` lalu `[0.62, 1.78, 0.3]` dengan rotasi tetap — di
  t52.20/t55.15 kacamata **mengambang di atas kepala ayah/anak tanpa tangan
  menyentuhnya**. Ini kegagalan terburuk prop hero: momen emosi penutup terlihat
  seperti ikon UI melayang. Anak juga tidak pernah menerima/memakai: `gogS` dimatikan
  sejak kal.17, kacamata ayah berhenti di udara di antara mereka. Plant/payoff
  "benda yang sama" putus di detik terakhir.
- **Skala kebesaran tanpa detail penyeimbang.** Lebar total ≈0,55 m pada skala 1,25
  (pusat ±0,105 + rim luar 0,113, ×1,25) — lebih lebar dari kepala tokoh. Segment
  Zero memang membesarkan prop hero, tapi membayarnya dengan detail; di sini besar +
  polos = mainan plastik.

### Perbaikan konkret
1. **Bangun ulang sebagai benda rakitan tangan**, bukan torus:
   - Cup tiap mata: 8–10 bilah kayu melengkung (segment silinder terpisah, celah
     gelap 1–2 mm antar bilah) atau lathe berprofil: bibir depan tebal membulat,
     leher menyempit ke wajah, flange kulit/rotan di belakang yang menempel kulit.
   - Rim depan: cincin kayu dengan **end-grain** (tekstur cincin tahunan) + 4–6
     lashing rotan kecil melilit rim-cup (tube kecil melingkar, warna rotan pucat).
   - Bridge: jembatan kayu/rotan melengkung + **tanda pengenal unik**: lilitan benang
     merah 3 putaran di bridge kiri + takik ukiran kecil. Tanda ini yang membuktikan
     "benda yang sama" di frame 0, di kepala anak, dan payoff — penonton bisa
     melacaknya tanpa sadar. Kacamata anak: bentuk sama, **tanpa** benang merah
     (atau benang biru), supaya tidak tertukar.
   - Material: `M.timber('#8a5a33', {tile:.16, worn:.55})` atau bake khusus — serat
     harus selesai dalam ±15 cm, bukan 2,4 m. Tepi bibir lebih terang (aus kena
     tangan/air garam), bagian dalam cup lebih gelap basah.
2. **Kaca hidup:** cembung sedikit (sphere cap), tint hijau-biru muda, satu streak
   pantulan langit (plane tipis additive miring atau envmap), 5–8 tetes air kecil
   (sphere r.004–.008) di bibir bawah sesudah naik dari air. Di bawah air kaca
   **tidak** menelan mata: opacity turun / mata tokoh tetap terlihat samar di
   baliknya supaya acting tidak mati.
3. **Strap terbaca + bisa diikat:** strap pipih lebar ±3,5 cm (bukan tube), anyaman
   rotan/kain (tekstur garis silang), terlihat dari depan di sisi kepala, knot +
   dua ujung menjuntai di samping (bukan belakang) supaya kal.2 bisa menunjukkan
   tangan ayah menarik ujung strap dan knot mengencang pada kata "mengikat".
   Tambah anchor `strapEndL/R`, `bridge`, `grip` di builder.
4. **Kontak tangan wajib di payoff:** kacamata di-parent ke joint tangan ayah sejak
   mulai diangkat (jari melilit strap/bridge), lalu berpindah ke tangan anak —
   bukan lerp titik dunia. Frame akhir = komposisi frame 0 (design §7) tapi
   kacamata **di tangan anak / mulai naik ke dahi anak**, benang merah terlihat.
   Uji: pause di frame mana pun kal.18–19, selalu ada jari menyentuh benda.
5. **Frame 0:** kacamata menutup mata ayah (atau setengah terangkat di dahi dengan
   satu tangan memegangnya, mata menatap kamera di bawahnya) — yang tidak boleh:
   duduk rapi di dahi seperti topi. Ukuran turunkan ke lebar ±0,44 m, ketebalan
   rim naik; terbaca karena detail + kontras, bukan karena raksasa.

## 2. TOMBAK

### Gap
- Di sheet (t13.04, t15.55, t20.85, t46.58) tombak terbaca sebagai **garis hitam
  tipis melintang wajah** — mata tombak baja (cone .34 m) selalu keluar frame kanan
  atau menyatu latar. Kal.4 "tombak terangkat" dan kal.7 "ujung tombak sejajar ikan"
  tidak terbukti: tidak ada ujung, tidak ada ikan sejajar, yang ada tongkat.
- Batang silinder seragam r.021–.026, kayu tile bawaan = polos; tidak ada ruas
  bambu, lilitan grip, atau lashing mata tombak. Loop karet merah r.09 tidak pernah
  terlihat (kecil, di belakang, warna gelap).
- **Tidak dipegang:** posisi = `FS.pos + (.55,.75,.35)`, rotasi tetap
  `(1.25, 0, -1.15)` — tombak melayang sejajar tubuh, tangan tidak di grip, arah
  tidak mengikuti ikan/heroFish. Di perahu (kal.<3, ≥17) tombak disandarkan di
  `(-1.15,.75,-.3)` — di sheet t23.51 terlihat sebagai tongkat diagonal misterius
  di foreground bawah, tidak terbaca benda apa.

### Perbaikan konkret
1. Batang **beruas**: 5–6 segmen bambu/kayu r.030→.022 menirus, node ring tipis di
   tiap ruas, serat tile kecil (.3 m), grip lilitan rotan gelap 25 cm di titik
   genggam + lashing silang di pangkal mata tombak.
2. Mata tombak bersiluet: baja pipih daun ±28 cm dengan **barb/duri balik** dua sisi
   + kilau tepi (steel rough rendah di bevel) — siluetnya harus terbaca walau
   backlight bawah air. Ini bagian yang disebut "membidik": wajib masuk frame kal.7
   bersama ikan target dalam satu garis.
3. Karet pelontar terbaca: band merah-cokelat dari pangkal tombak ke pergelangan
   tangan ayah, meregang saat membidik (kal.7), kendur saat diam (kal.5) — gerak
   kecil ini menjual fungsi tanpa kata. Tambah tali pengaman tipis tombak→pergelangan
   (pakai pola `sail_kit.thread` sagging) supaya ikan hasil tangkapan nanti nyambung.
4. Parent ke tangan: grip di telapak, tangan kedua menahan band; arah tombak
   di-aim ke heroFish (lookAt ujung→ikan), bukan rotasi tetap. Di perahu: tombak
   terbaring di dek di samping basket ikan, mata tombak terlihat, bukan tongkat
   diagonal foreground.

## 3. PERAHU CADIK

### Gap
- Hull = lathe diskala x3,4 → **bak mandi memanjang**: tidak ada sheer (lengkung
  haluan naik), tidak ada taper haluan/buritan yang membedakan depan-belakang,
  dek = slab datar 3,6×0,95 m menimpa hull, trim teal = slab kedua. Di sheet
  terbaca rakit/panggung, bukan perahu cadik Bajo. Cadik (float) hampir selalu di
  luar frame / di belakang; dua beam melintang tidak terbaca menyambung ke float —
  ciri paling khas perahu ini justru tidak pernah terbukti di gambar.
- Dressing miskin vs katalog: peti = box polos .55 m (bandingkan `sail_kit.crate`:
  batten sudut, brace diagonal, paku, spool, coil kawat), tali = torus donat datar,
  basket burlap nyaris tak terlihat, tiang stub tanpa layar/rigging/dayung/jaring.
  Tidak ada bangku, ruang kaki, ribs dalam hull — tokoh **berdiri di atas slab**
  seperti di panggung (t2.83, t49.58 kaki di tepi dek).
- Garis air tidak ada: hull cokelat seragam masuk air tanpa algae/waterline, tanpa
  wake/kontak busa; perahu melayang di atas laut kartun. Tiang cokelat diagonal di
  foreground beberapa shot (beam cadik?) malah mengganggu baca.

### Perbaikan konkret
1. Hull papan: profil sheer naik di haluan, taper dua ujung (haluan lebih runcing),
   gunwale rail kayu gelap membingkai dek, 4–5 ribs + 2 bangku melintang + lantai
   papan di dalam (tokoh duduk/berdiri **di dalam**, kaki di lantai, bukan di slab).
   Papan hull `M.wood({boards:6, tile:1.2, worn:.5, painted:.35, paintCol:teal})`
   — cat teal mengelupas di tepi papan, bukan slab teal utuh. Waterline: pita
   hijau-algae + busa kontak tipis di lambung.
2. Cadik dibuktikan: float menirus dua ujung, dua beam melintang **di sisi kamera**
   dengan lashing rotan silang di tiap sambungan (tube kecil X), float menyentuh
   air dengan riak kecil. Komposisi frame 0/payoff: float + beam masuk frame bawah
   sebagai foreground layer, bukan tongkat diagonal tanpa konteks.
3. Ganti dressing polos dengan katalog: peti → `sail_kit.crate(ctx)` (skala .8),
   tambah `cellar_dress.barrel/sack` kecil, dayung bersandar (bilah pipih + gagang,
   ukiran sederhana), jaring terlipat (torus pipih + tekstur jala bake / garis
   silang), basket ikan anyaman dengan ikan di dalamnya (penghubung kal.17),
   gulungan tali = 3 torus bertumpuk miring + ujung tali menjuntai ke dek
   (pola coil `sail_kit`), labu air/kelapa 2–3 biji. Tiang: beri layar segitiga
   terlipat/tergulung di boom + 2 tali rigging (`sail_kit.thread`) atau hapus tiang
   sekalian — stub telanjang terbaca tiang bendera.
4. Skala di tangan/kaki: bangku setinggi lutut anak, peti setinggi pinggang anak,
   dayung sepanjang tubuh ayah — benda-benda ini yang mengunci skala perahu
   terhadap tokoh, seperti peti/karung di still referensi.

## 4. IKAN HASIL TANGKAPAN (+ heroFish target)

### Gap
- Ikan = bola pipih oranye + cone ekor belah ketupat + 2 titik mata: **balon ikan**.
  Tidak ada sirip punggung/dada, insang, mulut, sisik, gradasi perut, ekor bercabang.
  Warna oranye datar `M.paint rough .35` tanpa kilau basah.
- Kal.17 t49.58: ikan menempel menutupi dada/wajah ayah, tidak dipegang (posisi
  lerp titik dunia, rotasi goyang sin), tidak ada lubang tombak, tali, atau tetes
  air — padahal ini bukti hasil kerja seharian, payoff kedua sesudah kacamata.
  Sesudah kal.18 ikan dipindah ke `(-1.35,.95,.15)` dan hilang dari cerita.
- Kontinuitas target→hasil lemah: heroFish oranye 1,3 di bawah air dan catchFish
  oranye 1,05 memang sewarna (bagus), tapi bentuk generik membuat penonton tidak
  bisa mengenali "ikan yang sama yang dibidik kal.7". Ikan sekolah/rak jemur memakai
  mesh yang sama persis — semua ikan di dunia ini satu balon, beda warna/skala.

### Perbaikan konkret
1. Satu spesies hero yang dirancang: badan menirus ke ekor (lathe/sphere dimodif),
   ekor bercabang dua lobus, sirip punggung + 2 sirip dada tembus cahaya
   (plane melengkung opacity .55, garis jari-jari), garis insang melengkung gelap,
   mulut kecil, mata dengan highlight. Tekstur bake: sisik busur bertumpuk +
   gradasi punggung biru-hijau → perut perak + garis lateral kuning — ciri yang
   sama di heroFish bawah air, ikan tangkapan, dan 1–2 ikan di basket (bukan di
   rak jemur; rak pakai ikan kering pucat bentuk lebih pipih).
2. Basah & berat: specular kuat (rough .15, clearcoat bila bisa), badan melengkung
   sedikit menggantung dari titik pegang, ekor mengepak melemah (amplitudo turun
   kal.17→18), 6–10 tetes air jatuh dari perut/ekor saat diangkat.
3. Dipegang dengan benar: tali lewat insang ke tangan ayah (atau tangan di bawah
   perut + tombak masih menembus — pilih satu, tali lebih aman dibaca), ikan
   terangkat **di samping** wajah, bukan menutupi; ukuran ±55 cm (sepanjang lengan
   ayah) supaya "makan malam keluarga" terbaca. Sesudah payoff ikan masuk basket
   di dek (terlihat), bukan teleport hilang.

## 5. ALAT PINDAI (scanner)

### Gap
- Di t29.03/t32.50 alat pindai terbaca **TV/monitor kecil di atas meja**: box
  .62×.5 m diskala 1,45 = ±0,9×0,72 m — sebesar TV, bukan alat portabel. Layar
  datar teal + elips pink = ikon, bukan citra ultrasound; tidak ada speckle, kipas
  pindai, skala kedalaman, tombol, handle, bezel.
- **Probe tidak pernah menyentuh perut siapa pun.** Kabel tube + probe di
  `(.42,-.66,.18)` menggantung di belakang box; posisi scanner tetap di dunia
  `(12.35,2.2,-3.55)`, tangan peneliti pose grip di udara. Kal.10–11 design:
  "alat pindai menyala pada 'menemukan'", "alat pindai di perut warga, layar
  menampilkan bentuk limpa pada 'dipindai'" — dua-duanya tidak terjadi di gambar;
  yang bekerja justru papan diagram, scanner jadi pajangan.
- Elips pink di layar mendahului/menyaingi diagram limpa: dua gambar limpa
  sekaligus (layar + papan) membagi perhatian di beat twist.

### Perbaikan konkret
1. Kecilkan jadi alat genggam/tenteng sungguhan ±34×26 cm: badan miring (layar
   condong ke peneliti), bezel gelap, handle atas, baris 4 knob + tombol power
   menyala hijau, speaker grill, label strip tanpa teks, kaki karet, aus di sudut.
   Diletakkan di bangku/peti `sail_kit.crate` di teras, bukan melayang.
2. Layar = canvas texture ultrasound (teknik sama seperti `sail_kit.board`
   blueprint): latar hitam, kipas/fan abu-abu speckle noise, busur limpa terang di
   dalam kipas, tick kedalaman di sisi, sweep line bergerak sinkron dengan
   `diagram.set({scan})`. Tanpa teks. Layar menyala (emissive naik + glow spill
   cyan tipis ke wajah peneliti) tepat pada kata "menemukan".
3. Probe di tangan peneliti menempel perut warga: probe pipih melengkung + blob
   gel bening di kulit, kabel catenary probe→alat (`sail_kit.thread` pola sag),
   tangan kedua peneliti menunjuk layar. Warga berbaring/duduk miring di bangku
   teras — kontak probe-perut-layar dalam satu frame kal.11 adalah bukti
   "dipindai", papan diagram baru mengambil alih kal.12.
4. Di layar cukup **satu** busur limpa kecil; pembesaran 1,5× tetap milik papan
   diagram supaya twist punya satu panggung.

---

## Katalog: ganti / tambah (jangan bangun ulang yang sudah ada)

| Kebutuhan | Katalog | Cara pakai |
|---|---|---|
| Peti dek + teras | `props/sail_kit.js: crate(ctx)` | ganti box polos di perahu & dudukan scanner; batten+paku+spool sudah setara model_04 |
| Tali melengkung (rigging, tali tombak, kabel probe, ujung strap) | `props/sail_kit.js: thread(ctx)` | sag + sway bawaan; tebalkan r untuk kabel |
| Tekstur layar/plan di dalam dunia | pola `sail_kit.board` blueprint canvas | tiru tekniknya untuk layar ultrasound, bukan board-nya |
| Layar + bezel detail | `props/office_laptop.js: buildLaptop` | acuan detail bezel/engsel/keyboard untuk scanner |
| Barrel, karung, peti kecil | `props/cellar_dress.js: barrel/sack/crate` | dressing dek & teras kampung, skala .6–.8 |
| Camar hidup di perahu/kampung | `props/harbour_life.js: gulls/circling` | sudah dipakai film.js — pastikan masuk frame frame0/payoff sebagai lapisan langit |
| Kayu aus/serat | `kit/mat.js: timber/wood({tile,worn,painted})` | tile kecil untuk prop tangan (.16–.3), painted mengelupas untuk hull |
| Jangkar kecil/hook | `sail_kit.hook` skala mini | jangan dipakai utuh (skala crane); pola block+rope untuk katrol jaring bila perlu |

Tidak ada di katalog dan memang harus dibangun episode: kacamata kayu, tombak,
perahu cadik, ikan hero, scanner — tapi kelimanya harus naik ke standar detail
katalog di atas (bevel, sambungan, aus, anchor tangan), bukan primitif polos.

## Plant/payoff — cek kontinuitas benda yang sama

1. Kacamata: benang merah bridge terlihat frame 0 → kal.2 diikat ke anak (kacamata
   anak tanpa benang merah, ayah tetap memakai yang berbenang? — putuskan: design
   §5 "kacamata yang sama frame 0 → diikat ke anak → diangkat di akhir" berarti
   **satu** kacamata berpindah ayah→anak→diangkat ayah→diberikan anak. Kode sekarang
   dua kacamata (gogF+gogS) tampil bersamaan di bawah air — itu melanggar design
   dan membingungkan plant. Perbaiki alur: satu hero goggles berpindah tangan/kepala;
   bila ayah dan anak sama-sama menyelam, anak memakai kacamata kedua yang jelas
   beda tanda, dan yang berbenang merah tetap dilacak kamera.)
2. Tombak yang membidik kal.7 = tombak yang talinya memegang ikan kal.17 =
   tombak terbaring di dek payoff. Jangan hilang-muncul per fase.
3. Ikan target kal.5/7 (garis lateral kuning) = ikan tangkapan kal.17 = ikan di
   basket frame akhir.
4. Perahu frame 0 = perahu payoff: komposisi sama, beda cahaya sore + ikan di
   basket + kacamata berpindah — loop terbaca dari bendanya, bukan cuma posisi tokoh.
5. Scanner menyala kal.10 → probe di perut kal.11 → sweep layar sinkron sweep papan
   kal.12: satu rantai sebab-akibat benda.

## Urutan perbaikan (dampak terbesar dulu)

1. **Kacamata payoff kontak tangan + frame 0 menutup mata + benang merah + material
   kayu tile kecil.** Ini plant/payoff seluruh episode.
2. **Tombak dipegang, mata tombak+ikan segaris kal.7, band karet terbaca.**
3. **Scanner kecil + probe di perut + layar ultrasound canvas.**
4. **Ikan hero satu spesies + tali insang + tetes air + masuk basket.**
5. **Perahu: hull sheer + cadik terbukti di frame + dressing katalog + tokoh di
   dalam hull.**

## Uji terima (still yang wajib lolos sebelum animatic)

- Frame 0 & t±1 dtk: kacamata menutup mata/dipegang, benang merah + serat kayu +
  strap sisi terbaca pada 270×480; cadik masuk frame; mute test: "alat selam kayu"
  terbaca tanpa caption.
- Kal.2: tangan ayah menarik strap, knot terlihat.
- Kal.7: mata tombak, band meregang, ikan target segaris dalam satu frame.
- Kal.11: probe–perut–layar ultrasound satu frame, tangan peneliti kontak dua-duanya.
- Kal.17: ikan di tali insang di samping wajah, tetes air, garis lateral sama
  dengan ikan kal.7.
- Kal.18–19: tidak ada satu frame pun kacamata melayang; frame akhir anak memegang/
  memakai kacamata berbenang merah, komposisi = frame 0.
- Semua prop hero: pause acak, benda selalu punya bevel/sambungan/aus yang terlihat
  dan selalu kontak tangan/permukaan — tidak ada primitif polos, tidak ada melayang.
