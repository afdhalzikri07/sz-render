# LOOK TARGETS PER SHOT — Bajo (agen kategori, 19 Des 2026)

Sumber yang benar-benar dilihat agen ini: skill `sz-visual/references/look-targets.md`,
`channel/look_pack/REVIEW.md` + 31 gambar look_pack, `episodes/bajo/{LOOK_TARGETS.md,
refs/,CAMERA_PLAN.md}`, `qa-sidebyside/sheet_bajo_r2_ours.jpg` (19 still R2),
`story/design_bajo.md` + `story/script_bajo.md`, dan **video Segment Zero asli**
`reference-sz/viral_NzyQaEz083Q.mp4` (68,3 dtk, tank/palu) +
`reference-sz/viral_t62JpTmUGNs.mp4` (61,7 dtk, kereta pasir) — still diekstrak
per 8 dtk untuk penilaian ini (t=0/8/16/24/32/40/48/56 kedua video). Di bawah,
pasangan SZ asli ditulis `SZ-tank t=8` / `SZ-kereta t=8` dst supaya parent bisa
ekstrak ulang frame yang sama persis. Angka Banjir/Ramen TIDAK dipakai (koreksi
Omar 01:00 di FIX_R2.md: itu bukan Segment Zero).

## 0. Diagnosis: kenapa langkah ini kemarin setengah hati

Zip: *"This is the most important step… Skipping or thinning this step is the
most common reason a buyer's result looks weak."* Yang terjadi kemarin persis
yang diperingatkan zip:

1. `refs/` hanya berisi **4 salinan byte-identik dari look_pack** (md5 sama:
   char_01, film_06, world_04, light_02). Tidak ada satu pun target khusus
   episode: tidak ada anchor komposisi Bajo, tidak ada cast sheet, tidak ada
   model sheet perahu/kacamata/karang/kampung/diagram, tidak ada key frame.
2. Anchor provisional `film_06_ship_deck.jpg` adalah pilihan terlemah di pack
   untuk episode ini: figur **kecil** di kapal baja raksasa, separuh frame
   lambung hitam datar. Ia tidak mengajarkan apa pun tentang hook Bajo
   (hero besar + kacamata), bawah air, kampung panggung, atau diagram.
   Akibat terukur sudah dicatat sendiri: lookcheck median FAIL karena
   pembandingnya tidak sebanding.
3. Akibatnya builder menebak tiga dunia yang tidak ada di pack (bawah air,
   kampung Bajo, diagram limpa) — dan tiga dunia tebakan itulah yang sekarang
   paling jauh dari SZ asli (lihat peringkat §6). Dunia yang mirip pack
   (perahu di permukaan, langit cumulus) adalah yang paling dekat. Ini bukti
   langsung tesis zip.

Dokumen ini menutup lubang itu tanpa Gemini key: target per shot dipasangkan ke
still SZ asli / look_pack terdekat, deskripsi rebuild 3D-nya ditulis eksplisit
(komposisi, cahaya, warna, kepadatan), dan rute gambar tanpa key ada di §7.

## 1. Hukum look Segment Zero (dari still asli + pack, mengikat semua shot)

1. **Hero besar di hook, benda di tangan terangkat.** SZ-tank t=0: kepala hero
   ±28% tinggi frame, badan ±55%, palu terangkat tinggi di atas kepala,
   dunia (tank hijau, pabrik bata, cerobong, awan cumulus) padat di belakang.
   SZ-kereta t=0: lokomotif mengisi 70% lebar frame diagonal, hero kecil di
   atasnya tapi benda kalimat pertama (karung pasir) terbaca. Dua pola hook
   sah: hero-besar ATAU aset-besar; Bajo memakai hero-besar (ayah+kacamata).
2. **Tidak ada permukaan telanjang.** Tanah SZ selalu bertekstur dan berantakan
   secara masuk akal: ballast rel + daun gugur (SZ-kereta t=48/56), lumpur
   beralur + genangan memantulkan langit (SZ-tank t=16/32), cobblestone +
   rumput di sela (SZ-tank t=8), atap bata + jendela berkorden (film_04).
   Satu material tidak pernah >±25% frame. Pasir polos / air polos / papan
   polos = langsung bukan SZ.
3. **Tiga lapis selalu, foreground buram.** SZ-kereta t=32: rel diagonal
   foreground → lokomotif tengah → gerbong+stasiun belakang. film_04: mobil
   oranye buram foreground bawah → truk tengah → deret rumah belakang.
   Foreground yang lewat/blur adalah tanda tangan kedalaman SZ.
4. **Cahaya matahari rendah dari samping, bayangan panjang sejuk, highlight
   hangat, haze memisahkan latar.** Langit biru jenuh + cumulus putih besar
   dasar rata (world_04, SZ-tank t=0/8). Bayangan biru-navy, bukan abu.
5. **Mekanisme ditunjukkan sebagai overlay x-ray DI DALAM dunia, bukan papan.**
   Ini temuan terpenting dari video asli: SZ-kereta t=8 lokomotif jadi
   transparan biru wireframe, pipa kuning menyala di dalamnya, chip UI gelap
   melayang di atas bertuliskan "▲ 1 TON". SZ-tank t=40: roda tank close-up
   penuh frame, retakan menyala kuning di dalamnya. Chip grafik kecil
   (kurva 1-2-3) melayang di atas frame selama mekanisme berjalan
   (SZ-kereta t=24–56). Diagram limpa Bajo WAJIB meniru pola ini (§5.6),
   bukan papan krem berdiri di jetty.
6. **Close-up ekstrem untuk detail twist.** SZ-tank t=24 roda mengisi frame;
   SZ-kereta t=48 roda merah + percikan api mengisi frame. Detail yang
   dibicarakan kalimat twist tidak pernah kecil di tepi frame.
7. **Wide tetap padat dan terbaca sekilas.** film_03: lembah hijau, jalan
   tanah diagonal, gubuk, bendera merah satu-satunya aksen, gunung ber-haze.
   SZ-kereta t=24: aerial rel lurus menembus hutan musim gugur, chip + nomor
   1/2/3. Wide SZ = satu garis penuntun + satu aksen warna + tekstur di
   mana-mana.
8. **Karakter puppet datar outline tinta di dunia 3D bertekstur** (char_01–07):
   kepala putih bulat sempurna, wajah digambar frontal, badan kostum datar
   berpola (plaid, garis, sulaman terbaca), lengan/kaki noodle hitam tipis,
   tangan mitten, sepatu kecil, **satu trait** per tokoh (kumis, kacamata,
   jambul). Kostum selalu berpola/berdetail — tidak ada badan warna polos
   besar. Orang dewasa kepala sama besar; anak lebih kecil badannya.
9. **Caption 1–2 kata putih bold outline hitam, ±62–70% tinggi**, tidak
   menutup wajah/benda. (Sudah benar di R2, pertahankan.)

## 2. Target karakter (cast sheet — dibuat SEBELUM key frame, zip §2 ronde 0/2)

Pasangan: `char_01_hero.jpg` (konstruksi) + `char_05_lineup_people.jpg`
(variasi orang biasa, beda tinggi/badan) + `char_03_hero_actions.jpg` (pose
berbobot) untuk semua. Ambil konstruksi + kepadatan pola kostum; jangan ambil
identitas/kostum musim dinginnya. Setiap tokoh: depan + 3/4, figur penuh,
latar polos terang, tanpa label teks.

| Tokoh | Trait satu-satunya | Kostum (pola wajib terbaca) | Siluet pembeda |
|---|---|---|---|
| Ayah | kacamata kayu di dahi/mata + jambul kecil | kemeja/rompi cokelat-kunyit **berpola kotak/tenun** + sarung kotak hijau-biru di pinggang, kantong dada, tali pinggang | paling besar, bahu lebar (worker_big) |
| Anak (±9 th) | jambul cokelat tegak | kaos garis oranye-putih (sudah ada, pertahankan) + celana pendek gelap | badan ±70% ayah, kepala ±85% ayah |
| Balita | — (kecil saja trait-nya) | baju kuning polos kecil | ±40% ayah, di air hanya kepala+bahu |
| Peneliti | kacamata bulat + rambut ikal gelap | kemeja teal + rompi lapangan berkantong banyak + topi lapangan di punggung | alat pindai selalu di tangan |
| Warga Bajo non-penyelam | sanggul + anting | kebaya/blus pola bunga kecil + sarung batik cokelat | berdiri di jetty, tangan di pinggang |
| Tetangga darat | topi caping | kemeja hijau pudar + celana panjang, cangkul di bahu | latar kebun, bukan laut |

Cacat R2 terhadap target ini: badan ayah mustard **polos** tanpa pola/kantong
terbaca (melanggar hukum 8 — bandingkan plaid char_01, garis anak yang sudah
benar); peneliti/warga kecil di tepi frame diagram sehingga kostum tidak
pernah terbaca; kepala ayah-anak hampir sama besar di hook sehingga beda usia
kurang terbaca. Character check zip §4 belum pernah dijalankan terhadap sheet
apa pun karena sheet-nya tidak ada — itu yang harus ditutup rute §7.

## 3. Target aset kunci (model sheet — zip §2 ronde 3)

Pasangan gaya sheet: `model_01_door.jpg` / `model_02_tank_views.jpg` (4 tampak
ortografis + 3 detail, latar netral, material nyata, tepi membulat chunky) dan
`model_04_camp_kit.jpg` (kit satu tempat). Satu aset per sheet.

1. **Kacamata kayu (prop hero, 2 ukuran bentuk sama).** Pasangan detail:
   key_01_lab (kacamata di dahi tokoh) + char_01 (trait terbaca). Rebuild:
   bingkai kayu cokelat tua **serat kayu terbaca**, dua lensa kaca bening
   dengan highlight diagonal putih, jembatan hidung, tali karet/kain gelap
   melingkar kepala; skala hero 1,3–1,5× nyata. Di R2 bentuknya sudah terbaca
   tapi melayang lepas dari kepala/tangan di kal18–19 (t52.20/t55.15) —
   kontak adalah bagian dari target, bukan hiasan.
2. **Perahu lepa-lepa kecil.** Pasangan: film_06 (figur di struktur kapal —
   ambil cahaya lautnya saja) + model_04 kit. Rebuild: lambung papan kayu
   **papan per papan dengan celah + paku**, cat biru-hijau pudar mengelupas
   di garis air, cadik bambu dua sisi, tiang + layar lipat, keranjang ikan,
   tali melingkar, dayung, ember, jaring terlipat di haluan. Di R2 lambung =
   slab hitam-cokelat polos mengisi bawah frame (t2.83/t23.51) — melanggar
   hukum 2.
3. **Tombak kayu.** Batang kayu lurus serat terbaca, mata besi kecil berkarat
   ringan, tali pengikat di pangkal. Di R2 terbaca sebagai garis; target:
   mata tombak + tangan menggenggam terbaca di kal4/7.
4. **Karang + ikan.** Tidak ada pasangan pack (dunia baru — justru karena itu
   butuh sheet). Rebuild: bongkahan karang bertekstur kasar cokelat-ungu-
   oranye (bukan blob hijau polos), kipas laut, anemone, bintang laut,
   kerang, rumput laut bergoyang, pasir **beriak + berbintik kerang** bukan
   polos, ikan kecil berkelompok warna perak-kuning-biru, satu ikan hero
   oranye-perak ±40 cm untuk kal7/17. Cahaya: god-ray miring dari permukaan
   (bukan kolom titik-titik vertikal seperti R2), teal jenuh, partikel
   melayang, permukaan air dari bawah = cermin perak-biru bergelombang
   (bukan slab abu).
5. **Kampung panggung.** Pasangan: film_04 (kepadatan kota siang) +
   model_04_camp_kit (kit bangunan). Rebuild: 5–7 rumah panggung kayu
   **bervariasi** (warna dinding pudar beda-beda, atap rumbia/seng beda
   kemiringan, jendela berdaun, tangga ke air), jetty papan berantakan
   (keranjang, jemuran ikan, jaring dijemur, drum, kano terbalik, ayam,
   warga beraktivitas di latar), air di bawah jetty beriak memantulkan tiang.
   Di R2: kotak biru gelap + segitiga atap kuning seragam (t26.07) — terbaca
   sebagai maket, bukan tempat tinggal.
6. **Diagram limpa — REDESAIN TOTAL mengikuti SZ-kereta t=8.** Bukan papan.
   Target: siluet torso **transparan biru-cyan wireframe melayang** di samping
   tokoh yang dipindai (seperti lokomotif x-ray), limpa merah menyala di
   dalamnya dengan halo, chip UI gelap melayang di atas (kurva/angka
   "×1,5" sebagai grafik, bukan teks kalimat), sweep pemindaian menyapu
   torso. Dua torso berdampingan untuk perbandingan kal12–13, yang tidak
   dibicarakan meredup. Latar tetap kampung hidup ber-haze, tokoh tetap aktor
   di depan — diagram adalah overlay di dunia, bukan pengganti dunia.
7. **Alat pindai portabel.** Kotak abu-teal chunky, layar menyala menampilkan
   bentuk limpa merah (bukan oval merah polos seperti R2 t29.03), kabel
   spiral ke probe, probe menempel di perut warga (kontak!). Pasangan:
   key_04_office_model (prop terbaca di meja berantakan) untuk kepadatan
   detail prop.

## 4. Target per shot — 19 beat

Format: pasangan SZ/pack terdekat → komposisi target → cahaya/warna →
kepadatan → jarak hasil R2 sekarang. Waktu dari CAMERA_PLAN.md.

**Kal1 (0,00–5,66) Hook perahu.** Pasangan: SZ-tank t=0 (hero besar, benda
terangkat, dunia padat) + world_04 (langit cumulus). Target: ayah medium
mengisi ±55% tinggi frame kiri-tengah, kacamata kayu **di mata** terbaca di
kata "kacamata kayu", anak di samping kanan lebih kecil, perahu diagonal
bawah frame, laut beriak + kampung panggung kecil ber-haze di horizon kanan,
cumulus besar mengisi langit, foreground tali/ujung cadik buram di sudut
bawah. Cahaya pagi rendah dari kanan, bayangan panjang di papan perahu.
R2 (t2.83): paling dekat dari semua shot, tapi laut = gradasi cyan polos,
lambung slab hitam, awan satu gumpal, tidak ada kampung/foreground, badan
ayah polos. **Jarak: sedang.**

**Kal2 (5,66–8,72) Mengikat kacamata ke anak.** Pasangan: key_01_lab (dua
tokoh berakting di set padat, tangan bekerja) + char_03 actions. Target:
dekat, tangan ayah **menyentuh tali kacamata di kepala anak** (kontak
terbaca), wajah anak frontal bereaksi, papan perahu + keranjang + tali di
foreground bawah, laut+awan belakang. R2 (t7.19): dua tokoh berdiri sejajar
menghadap kamera, aksi mengikat tidak terbaca, tangan tidak kontak.
**Jarak: sedang-jauh (acting/kontak).**

**Kal3 (8,72–11,62) Turun menembus permukaan.** Pasangan: tidak ada di pack;
pola SZ = transisi dunia kontinu (SZ-tank t=32 hujan→genangan). Target:
kamera ikut turun, garis permukaan air memotong frame diagonal sesaat,
gelembung + kaki menendang, cahaya berubah biru terang→teal dalam satu
gerakan, karang mulai terlihat di bawah ber-haze. R2 (t10.17): kepala tokoh
terpotong slab gelap di atas, kolom titik cahaya vertikal seperti tirai LED,
pasir polos mengisi separuh bawah. **Jarak: jauh.**

**Kal4 (11,70–14,38) Lebar bawah air, tombak terangkat.** Pasangan: film_03
(wide terbaca sekilas, satu garis penuntun) diterapkan bawah air. Target:
dua tokoh tengah frame ±40% tinggi, tombak diagonal jadi garis penuntun,
karang bertekstur tiga lapis (foreground kipas laut buram, tengah tokoh,
latar karang ber-haze teal), ikan kecil berkelompok, god-ray miring.
R2 (t13.04): tokoh melayang di sepertiga atas, separuh bawah pasir polos
kosong, karang = tongkat-tongkat kecil jarang. **Jarak: jauh.**

**Kal5 (14,38–16,72) Ayah diam, ikan lewat foreground.** Pasangan: film_04
(foreground buram lewat) + key_05_workshop (hero + mesin + asap kedalaman).
Target: ayah medium diam membidik, **ikan hero besar buram melintas
foreground** di kata "ikan lewat", karang padat belakang. R2 (t15.55): sama
seperti kal4, ikan foreground kecil tidak jadi peristiwa. **Jarak: jauh.**

**Kal6 (16,86–19,28) Anak naik lebih dulu.** Pasangan: SZ-tank t=56 (wide,
subjek kecil tapi dunia terbaca) untuk kontras skala. Target: anak naik
menjauhi kamera ke permukaan terang, ayah tetap kecil di bawah dekat karang,
gelembung mengikuti anak, kontras napas terbaca tanpa kata (mute test).
R2 (t18.07): lambung perahu slab hitam mengisi atas frame, tokoh kecil,
pasir polos dominan. **Jarak: jauh.**

**Kal7 (19,42–22,28) Ayah membidik.** Pasangan: SZ-tank t=24 / SZ-kereta t=48
(close-up mekanisme mengisi frame). Target: ayah medium-besar, ujung tombak
sejajar ikan hero dalam satu garis bidik terbaca, mata menyipit, karang
foreground buram bawah. R2 (t20.85): ayah kecil di kiri, dua pertiga frame
pasir+air kosong, garis bidik lemah. **Jarak: jauh.**

**Kal8 (22,28–24,74) Anak di perahu menatap air.** Pasangan: key_03_engine_yard
(hero + objek + tempat terbaca) + film_06 cahaya laut. Target: anak medium
di perahu, menatap ke air tempat ayah turun (arah hadap berfungsi), ekspresi
kagum/think terbaca, perahu berantakan (keranjang, tali, dayung), laut
beriak + cumulus + kampung jauh. R2 (t23.51): anak terbaca dan ekspresi ada
(perbaikan R2 berhasil), tapi laut polos, peti polos, tidak ada kampung.
**Jarak: sedang.**

**Kal9 (24,74–27,40) Kampung, balita berenang.** Pasangan: film_04 (kota padat
siang, aktivitas latar) + film_01 (deret bangunan warna-warni cahaya emas).
Target: lebar kampung panggung hidup (§3.5), balita mengapung samping jetty
di kata "sebelum bisa berjalan", ibu/warga mengawasi dari tangga, jemuran +
kano + ayam, air beriak memantulkan tiang. R2 (t26.07): rumah kotak biru
gelap atap segitiga kuning seragam, balita nyaris tak terlihat di air,
jetty kosong. **Jarak: jauh.**

**Kal10 (27,40–30,66) Peneliti menemukan.** Pasangan: key_01_lab (tokoh
berakting dengan alat di set padat) + SZ-kereta t=8 (chip UI). Target:
peneliti medium di teras rumah panggung, alat pindai menyala di tangan,
warga menunggu antre di belakang (aktivitas latar), chip kecil mulai muncul.
R2 (t29.03): papan diagram sudah mengisi frame, peneliti terdesak tepi,
layar alat = oval merah. **Jarak: sangat jauh.**

**Kal11 (30,66–34,34) Dipindai satu per satu.** Pasangan: SZ-kereta t=8 x-ray
overlay. Target: dekat, probe menempel perut warga (kontak), torso x-ray
transparan muncul melayang di samping warga, limpa merah menyala di
dalamnya, sweep cyan menyapu. R2 (t32.50): papan beige penuh frame, tokoh
terpotong di kedua tepi, siluet telur pucat. **Jarak: sangat jauh.**

**Kal12 (34,34–37,10) TWIST limpa 1,5×.** Pasangan: SZ-tank t=40 (detail
menyala close-up) + SZ-kereta t=8 (x-ray + chip "1 TON"). Target: **dua torso
x-ray besar berdampingan mengisi frame**, limpa kiri membesar 1,5× menyala
merah+halo pada kata "lima puluh persen", chip grafik "×1,5" melayang di
atas, peneliti+warga kecil tapi utuh di bawah/samping sebagai saksi, kampung
ber-haze di belakang. Ini frame yang harus terbaca mute dalam 1 detik.
R2 (t35.72): papan datar beige ±60% frame, siluet telur pucat, limpa = oval
merah, penggaris ikon, warga menutupi siluet kiri, langit strip + burung.
**Jarak: PALING JAUH dari seluruh episode.** Twist adalah alasan video
ditonton; targetnya sekarang papan penjelasan, target SZ adalah mekanisme
menyala di dalam dunia.

**Kal13 (37,22–39,54) Tetangga darat lebih kecil.** Pasangan: sama kal12 +
char_05 lineup (perbandingan badan). Target: torso x-ray kanan (tetangga)
menyala, limpa kecilnya jelas kalah, tetangga darat bercaping + cangkul utuh
di samping, latar kebun hijau sekilas di sisi kanan (dunia dia), sisi kiri
meredup. R2 (t38.38): papan yang sama persis kal12, tidak ada tetangga,
tidak ada kebun. **Jarak: sangat jauh (pengulangan papan).**

**Kal14 (39,54–42,32) Non-penyelam tetap besar.** Pasangan: film_04 aktivitas
kota. Target: warga perempuan medium di jetty beraktivitas (menjemur ikan),
torso x-ray kecil melayang di sampingnya limpanya tetap besar menyala —
bukti visual "tetap besar" tanpa menghentikan kehidupan kampung. R2
(t40.93): papan sama lagi, warga berdiri diam di depan papan. **Jarak:
sangat jauh (pengulangan papan ke-3).**

**Kal15 (42,32–45,06) Sel darah kaya oksigen.** Pasangan: SZ-tank t=40 retakan
menyala di roda (detail internal menyala). Target: close-up limpa x-ray
mengisi frame, titik-titik merah berdenyut mengalir di dalamnya pada kata
"kaya oksigen", tepi torso wireframe cyan. R2 (t43.69): papan sama ke-4,
titik merah kecil di oval. **Jarak: sangat jauh (pengulangan papan ke-4;
empat beat berturut-turut gambar yang sama = anti-SZ, SZ mengganti skala/
sudut tiap beat).**

**Kal16 (45,06–48,10) Tangki cadangan (cut terdeklarasi).** Pasangan:
SZ-kereta t=8 x-ray menyatu ke aset + t=32 percikan (energi mekanisme).
Target: ayah bawah air medium-besar, torso x-ray menyatu di tubuhnya, limpa
memeras, aliran titik merah menyala menyebar ke lengan/kaki pada kata
"tangki cadangan", karang tiga lapis, god-ray. R2 (t46.58): ayah kecil,
titik merah jarang seperti cacar, pasir polos separuh frame. **Jarak: jauh.**

**Kal17 (48,10–51,06) Naik sore bawa ikan.** Pasangan: film_01 cahaya emas +
light_01_moods (mood sore) + SZ-tank t=48 (backlight sore). Target: ayah
naik ke perahu mengangkat ikan hero, anak menyambut tangan terulur, langit
sore oranye-pink cumulus, laut memantulkan emas, kampung siluet jauh.
R2 (t49.58): ikan oranye menutupi wajah ayah, langit/laut pucat washed,
komposisi datar. **Jarak: sedang-jauh.**

**Kal18 (51,06–53,34) Payoff kacamata diangkat.** Pasangan: SZ-tank t=0
(benda terangkat tinggi) + komposisi kal1 persis. Target: ayah medium
komposisi frame 0, kacamata **dipegang tangan terangkat** di samping wajah,
senyum bangga, cahaya sore. R2 (t52.20): kacamata melayang lepas di atas
kepala tanpa tangan menyentuh — payoff benda gagal secara kontak.
**Jarak: sedang-jauh (kontak).**

**Kal19 (53,34–56,96) Serah terima, loop.** Pasangan: key_01 dua tokoh
berakting + kal1. Target: ayah menyerahkan kacamata ke tangan anak (kontak
dua tangan pada benda yang sama), anak menerima dengan dua tangan, frame
akhir menyambung komposisi frame 0. R2 (t55.15): kacamata melayang di antara
dua kepala, tidak ada serah terima. **Jarak: sedang-jauh (kontak).**

## 5. Aturan rebuild yang mengikat builder (ringkas, dari target di atas)

- Grid 3×3 tiap still: tidak ada sel kosong; satu material ≤±25% frame;
  pasir/air/langit polos tidak boleh jadi sel utuh.
- Foreground buram/lewat di minimal kal1,4,5,7,9,17 (tali cadik, kipas
  laut, ikan, jemuran, ujung perahu).
- Kostum berpola semua tokoh dewasa; badan polos besar = gagal character
  check zip §4.
- Kontak tangan-benda terukur di kal2 (tali), kal11 (probe), kal18–19
  (kacamata). Melayang = gagal, sekecil apa pun.
- Diagram = overlay x-ray + chip (§3.6) di kal10–16; papan berdiri dilarang.
- Empat beat tidak boleh memakai komposisi yang sama (kal12–15 wajib beda
  skala: dua torso → torso kanan+kebun → warga beraktivitas → close-up limpa).
- Bawah air: god-ray miring, permukaan cermin bergelombang, pasir beriak
  berbintik; kolom titik vertikal + slab abu dilarang.
- Perbandingan wajib: still film di kamera/cahaya yang sama → satu sheet
  berdampingan dengan target pasangannya di §4 → daftar beda (bentuk, warna
  terukur, cahaya, kepadatan) → perbaiki → still baru folder baru (zip §6).

## 6. Peringkat jarak dari SZ asli (jawaban laporan)

1. **Kal12 twist — paling jauh.** Papan beige datar vs mekanisme x-ray
   menyala close-up SZ. Ini beat terpenting episode.
2. **Kal13–15** — papan yang sama diulang 3×; SZ tidak pernah mengulang
   komposisi empat beat.
3. **Kal10–11** — tokoh terdesak/terpotong tepi oleh papan; alat pindai ikon.
4. **Kal3–7 + Kal16 bawah air** — pasir polos separuh frame, karang tongkat
   jarang, kolom LED, slab permukaan abu; dunia tebakan tanpa sheet.
5. **Kal9 kampung** — maket kotak seragam vs kota padat hidup film_04.
6. **Kal2, 18, 19 kontak** — aksi mengikat/serah terima tidak terbaca,
   kacamata melayang di payoff.
7. **Kal17** — ikan menutup wajah, sore pucat.
8. **Kal1, 8 — paling dekat** (hook + anak di perahu), tinggal kepadatan:
   laut beriak, lambung berpapan, kampung horizon, foreground, pola kostum.

Pola peringkat ini membuktikan diagnosis §0: yang jauh persis yang tidak
punya look target; yang dekat persis yang mirip look_pack.

## 7. Rute tanpa Gemini key (zip §1 — pilih satu, catat di STATUS.md)

**Rekomendasi: Rute A (manual Nano Banana, gratis)** — Omar generate sendiri
di aplikasi Gemini (gemini.google.com → Images, gratis dengan limit berkala)
atau Google AI Studio; Muse menyiapkan prompt siap tempel + daftar lampiran
persis per gambar. Tanpa key, tanpa biaya, hasil diunduh "full size" ke
`episodes/bajo/refs/`. Alternatif C (ElevenLabs images) hanya bila plan Omar
mendukung dan sesudah upload 4 gambar gaya sekali per channel (zip §1b);
alternatif `none` (pack only, yang berjalan kemarin) dinyatakan jujur
konsekuensinya di §0 dan tidak boleh dipilih diam-diam lagi.

Urutan ronde (zip §2) + daftar gambar minimal yang menutup lubang §6.
Setiap prompt karakter melampirkan **char_01_hero.jpg PERTAMA** + satu sheet
char_02/03/05, baru gambar dunia; kata konstruksi template zip §3 dipakai
utuh; house-style line di semua prompt; tanpa teks/logo/watermark; 9:16;
2K cukup. Setiap gambar masuk `refs/` + satu baris di `refs/REVIEW.md`
(ambil/abaikan); character check zip §4 sebelum jadi target; anchor dipilih
Omar lalu ditulis ke STATUS.md (gate tidak dipalsukan).

| ID | Gambar | Lampiran (urutan) | Menutup shot |
|---|---|---|---|
| C01 | Cast sheet ayah+anak (depan+3/4) | char_01, char_03, char_05 | semua |
| C02 | Cast sheet peneliti+warga+tetangga | char_01, char_05, C01 | 9–14 |
| A01 | **Style anchor = key frame kal1** (ayah+kacamata di mata, perahu, laut, kampung horizon, cumulus) | char_01, C01, film_06, world_04 | 1,2,8,18,19 |
| M01 | Model sheet perahu lepa-lepa + kacamata kayu (detail lensa/tali) | model_02, A01 | 1,2,8,17–19 |
| M02 | Model sheet karang+ikan (kit bawah air) | model_04, A01 | 3–7,16 |
| M03 | Kit kampung panggung (rumah variasi, jetty, jemuran, kano) | model_04, film_04, A01 | 9–14 |
| K04 | Key frame kal4 bawah air lebar | char_01, C01, M02, A01 | 3–7 |
| K09 | Key frame kal9 kampung + balita | char_01, C02, M03, A01 | 9 |
| K12 | **Key frame kal12 twist x-ray dua torso + chip** | char_01, C02, A01 (+ deskripsi SZ-kereta t=8 dalam kata) | 10–15 |
| K16 | Key frame kal16 limpa memeras di tubuh ayah bawah air | char_01, C01, M02, K12 | 16 |
| K18 | Key frame kal18 payoff kacamata terangkat | char_01, C01, A01 | 17–19 |
| P01–P03 | Paint-over still animatic kal1/kal12/kal18 (still dulu, anchor kedua; "same camera, change only quality") | still R2, A01 | hook/twist/payoff |

11 gambar generate + 3 paint-over. Bila limit gratis sempit, prioritas
berurutan: C01 → A01 → K12 → M02 → K04 → M03 → K09 → sisanya; jangan
mengorbankan C01/A01/K12 (cast, anchor, twist). Prompt per ID ditulis Muse
ke `refs/prompts/<ID>.txt` dari template zip §3 + deskripsi §3/§4 dokumen
ini, ditampilkan siap tempel beserta daftar lampirannya — itu pekerjaan
berikutnya sesudah Omar memilih rute; dokumen ini tidak mengarang prompt
setengah jadi. Sambil menunggu gambar, builder tetap bisa bekerja dari
deskripsi rebuild §3–§5 dokumen ini (target tertulis), dan setiap still
dinilai berdampingan dengan pasangan SZ/pack di §4 — bukan dengan
Banjir/Ramen.
