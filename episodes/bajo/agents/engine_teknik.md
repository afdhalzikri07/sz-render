# Engine & teknik contoh Segment Zero yang belum dipakai di Bajo

Tanggal cek: 19 Des 2026. Metode: baca dua contoh resmi
(`channel/engine/examples/golden-spike/film.js` 197 baris,
`channel/engine/examples/town-square/film.js` 89 baris), film contoh engine
(`channel/engine/film.js`), `channel/engine/main.js`, `channel/engine/core/`
(cam/post/stage/world/take/layout/captions/util — salinan di
`episodes/bajo/core/` identik byte-per-byte dengan engine, jadi semua teknik
di bawah tersedia tanpa porting), skill `sz-visual/references/engine.md`,
`channel/look_pack/REVIEW.md`, lalu bandingkan baris-per-baris dengan
`channel/episodes/bajo/film.js` (301 baris). Tidak ada kode diubah.

## Fakta pembuka (kenapa jaraknya terasa)

Bajo mengimpor pustaka acting tapi **tidak pernah memanggilnya satu pun**:
`import * as A from './cast/acting.js'` di `bajo/film.js:9`, dan grep `A\.`
di seluruh file = 0 panggilan. Semua pose Bajo = `R6.stand` + tangan mentah
`{a:[...]}`/`{p:[...]}` yang ditulis tangan (mis. `bajo/film.js:156,161-162,
169-171,183-185,241,244`), ekspresi diganti instan per baris
(`bajo/film.js:231-236,242,245`), `lookAt` = offset tetap dari posisi badan,
bukan objek cerita (`bajo/film.js:233,237,247`), prop melayang mengikuti
`mix3` manual (`bajo/film.js:249-272`), `contacts()` kosong
(`bajo/film.js:299`), `plant: null` untuk semua subjek
(`bajo/film.js:292-296`), kamera hanya dikunci ke awal baris `TL_(n)`
(panggilan `L.T(` per kata = 0), cahaya diganti hard-switch
(`bajo/film.js:193-199`), dan `mbMin` konstan 4 (`bajo/film.js:287`).

Yang **sudah** dipakai Bajo dan tidak dihitung sebagai temuan: spline kamera
monoton satu take (`core/cam.js:26-37` via `bajo/film.js:85-131`),
`focusTrack` dasar (`bajo/film.js:133-138`), bake sky per state
(`bajo/film.js:22-23`, pola `engine.md` §5), `subjects(t)` dasar
(`bajo/film.js:288-298`), deklarasi `cuts` beralasan (`bajo/film.js:285`),
skala hero prop sebagian (kacamata ayah 1.25×, `bajo/film.js:61` — banding
palu 1.35× di golden-spike:46), dan `setRange`/`setShadow` yang sudah
dikerjakan `sets/sea.js:394,401` di dalam `SEA.world()`.

---

## 5 teknik belum dipakai, paling berdampak

### 1. Pustaka acting utuh + `exprTrack` + reaksi berjenjang 1–3 frame (ACTING)

**Di contoh:** golden-spike tidak pernah menulis tangan mentah. Semua gestur
adalah fungsi bernama yang dilapis ke pose dasar dengan `A.over(S, gesture)`:
`A.hold` (141,150-151), `A.give`/`A.take` dengan `u` yang sama supaya
serah-terima terjadi di frame yang sama (142,150; definisi
`cast/acting.js` header "give/take … switch S.holds at u = o.pass"),
`A.nod` (152), `A.armsUp` (145,188,191), `A.hips` (179), `A.laugh` (180),
`A.toast` ke titik clink bersama (184), `A.stance` (92,144,179). Town-square
sama: `A.hips` (74), `A.yell` tepat di kata "jammed" (75), `A.react
'gasp'` (76), `A.react 'cheer'` (77), `A.laugh` (78).
Ekspresi bukan ganti instan: `R6.exprTrack(keys, seed)` per tokoh
(golden-spike:60-69, town-square:38-39) — perubahan 2–8 frame, alis dulu
baru mulut, mata berganti saat blink, kepala pop, `sq` squash
(`cast/figure.js:163-171`). Kunci ekspresi ditaruh di waktu kata `T(i)` dan
di sekitar event (`tHit-.1 effort` durasi .06, `tHit+.1 surprise` durasi .08,
golden-spike:62), dan tiap tokoh punya seed + jadwal sendiri (crowd digeser
`i*.03`–`i*.05` detik, golden-spike:68).
Reaksi orang sekitar: `A.react(S, kind, t, t0)` dengan kind
flinch/duck/lean/jump/gasp/cheer (`cast/acting.js:442-455`), tiap orang
1–3 frame terlambat dan beda jenis (golden-spike:70,120,143,172,179,182-192;
crowd lewat `crowd.react({at, kind:[...], spread:3, near, radius})`).

**Di Bajo sekarang:** ayah/anak/peneliti/warga/toddler = patung `R6.stand`
dengan tangan statis per baris; satu-satunya "reaksi" adalah goyang yaw
manual anak di baris 8 (`bajo/film.js:183`). Wajah berubah seketika di batas
baris. Ini penyebab utama rasa "asal hidup", bukan kamera.

**Cara menerapkan ke Bajo (tanpa ubah engine):**
- Buat `exFather/exSon/exResearcher/exVillager` dengan pola golden-spike:60
  (`exOf` + `exprTrack`), kunci di kata, bukan baris: mis. ayah
  `calm→smile` di kata "kacamata" l1, `effort` (durasi .06) sesaat sebelum
  tombak lepas l7, `surprise/grin` saat ikan kena, `proud` l18-19; anak
  `surprise` + `gulp` saat naik l6, `think→surprise` l8 (ganti logika
  `lineU<.55` di `bajo/film.js:235`).
- Lapisi gestur bernama: ayah `A.point` ke karang l5, `A.nod` ke anak l2,
  peneliti `A.point(diagram)` l11-12 lalu `A.react 'gasp'` 2 frame sesudah
  diagram membesar l12, warga `A.hips`→`A.armsUp`/`A.laugh` l13-14,
  toddler `A.wave` dari air l9. Anak l8: `A.react 'gasp'` + tangan ke dada
  menggantikan goyang yaw manual.
- `lookAt` diarahkan ke objek cerita yang bergerak seperti golden-spike:
  146,157,174,181,185,189 (tangan serah-terima → titik kontak → kepala
  lawan), bukan offset tetap `pos+[2,1.4,3]`.

### 2. Kontak prop sungguhan: `inHand`/`give`/`take`/`handoff` + `contacts()` (STAGING/POLISH)

**Di contoh:** prop hero tidak pernah diposisikan manual. Palu ditempel ke
tangan dengan `A.inHand(boss,'R',hamW,SB)` / `A.inHand(aide,...)`
(golden-spike:162-163), botol insinyur sama (185); titik serah-terima
dihitung `A.handoff(B1,A0)` (85). Saat strike, tangan memakai target
`{grip, bar}` di sepanjang gagang sehingga kepalan tidak lepas dari gagang
(`cast/acting.js` strike; dicek `contacts()` golden-spike:129-132:
hand↔handle max .01 m, hammer face↔rail max .005 m). Prop di sekitar event
ikut hidup: `GS.hop(t,tHit)`, rel jolt 2 frame, sparks+puffs bertahap
1–2 frame (golden-spike:50-52,137-138,167-168), dan glint terjadwal di kata
tertentu `GS.glint(ts, camAt, [T(17),T(57)])` (177).

**Di Bajo sekarang:** tombak melayang di `FS.pos+[.55,.75,.35]` rotasi tetap
(`bajo/film.js:260-263`) — tidak di tangan, tidak pernah menusuk; kacamata
payoff terbang lewat `mix3` ke titik udara `[0.15,2.75,0.35]` lalu ke kepala
anak (`bajo/film.js:251-252`) tanpa tangan yang mengangkat/memberi; ikan
tangkapan teleport-lerp (`bajo/film.js:267-272`); `contacts()` mengembalikan
`[]` (`bajo/film.js:299`) sehingga framecheck tidak bisa menangkap semua itu.

**Cara menerapkan:**
- Tombak: `A.hold({side:'R'})` + `A.inHand(father,'R',spear,FS)` selama
  l4-7 dan l16-17; momen menusuk l7 dibuat sebagai event 5 fase meniru
  `A.strike(t,K,o)` (`cast/acting.js:383`, dipakai golden-spike:88,153-154:
  wind-up → creep di puncak → blow cepat → rebound → settle), target =
  heroFish; ikan kena = `impact` kecil (gelembung burst, bukan sparks) +
  `hop` karang/kelp 2 frame.
- Kacamata payoff l18-19: ayah `A.take`-style angkat dari wajah ke tangan
  (`hold at` tinggi), lalu `A.give(u,{to:A.handoff(fatherPos,sonPos)})` dan
  anak `A.take(u,...)` dengan `u` sama — persis pola golden-spike:142+150.
  `gogF` ditempel `inHand` selama di tangan, baru ke kepala anak.
- Isi `contacts()`: tangan R ayah↔gagang tombak (max .01), ujung tombak↔ikan
  saat impact (max .005), tangan ayah↔kacamata l18-19; isi `plant` dari
  `S.feet` seperti `plantOf` golden-spike:121,155 supaya kaki meluncur
  terdeteksi. Tambah glint kacamata di frame 0 dan kata "kacamata" l19
  (pola golden-spike:177) — plant/payoff terbaca di HP.

### 3. Kamera & fokus dikunci ke event/kata, bukan baris (KAMERA/POST)

**Di contoh:** kunci kamera di waktu kata `T(i)` dengan komentar kata
pemicunya (golden-spike `plan.js:11-23`, film:94-101; town-square:32,41-50).
Tiga trik yang belum ada di Bajo sama sekali:
(a) **tension key** — angka ke-9 = 1 membuat kamera berhenti lembut di kunci
itu (`core/cam.js:6-8,33`); golden-spike:97 mendarat 0.2 dtk sebelum hit.
(b) **shake event 2 frame** di `camAt` (golden-spike:103: ±.012 y, ±.006 x,
tanda berganti per frame) + `mbMin` naik 4→8 hanya di jendela event
(golden-spike:125; kontrak `main.js:30-34`).
(c) **focus track hidup**: target berupa fungsi `() => bossHead` yang
mengikuti kepala rig, preset `look:'wide'|'close'`, `pull` .25–.8 per kunci
(golden-spike:105-117; town-square:54-61; definisi `core/cam.js:14-19,45-63`).
Push-in pembuka juga terukur: frame tumbuh ≥1.15 dalam 1 dtk
(plan.js:14, town-square:43).

**Di Bajo sekarang:** 45 kunci tapi semuanya di `TL_(n)`/offset baris, tanpa
tension, tanpa shake, `camAt = t => cam(t)` polos (`bajo/film.js:132`),
`mbMin` konstan, focus hanya 7 titik statis dengan satu `'close'` dan tanpa
`'wide'` (`bajo/film.js:133-138`) — wajah yang bergerak (berenang) tidak
pernah jadi target fokus.

**Cara menerapkan:**
- Tambah kunci kata untuk 4 event: kata "menarik napas" l3 (push-in +
  tension 1, kamera mendarat sebelum turun), kata "membidik" l7 (kunci
  tension di `tHit-.2`, shake 2 frame saat tombak kena, `mbMin` 8 di
  `[tHit-.3, tHit+.5]`), kata "lima puluh persen" l12 (push ke diagram,
  focus `close` pull .25), kata "Rahasianya" l19 (push-in akhir ≥1.15).
- Focus: target fungsi `() => father.J.Hc` / `son.J.Hc` (simpan kepala tiap
  frame seperti golden-spike:104,159,175), `look:'wide'` untuk establishing
  kampung l9-10 dan reef l4, `'close'` untuk kacamata l2/l18 dan diagram
  l12-15. Ini yang membuat DOF post (`core/post.js` AO→fog→rays→DOF→bloom)
  terasa sinematik, bukan sekadar blur latar tetap.
- Opsional kecil: `place(ctx, C, roll)` (`core/cam.js:39-42`) roll ±.02 rad
  mengikuti arah renang l3/l6 — contoh tidak memakainya, jadi prioritas
  rendah; jangan sebelum 3 trik di atas.

### 4. Transisi cahaya di-blend / disembunyikan di flash, bukan hard-switch (LIGHT/POST)

**Di contoh:** town-square mengganti cahaya siang→emas **di dalam putih
flash** pada objek hero yang terbang: `kit/transitions.js` `flash(ctx)`,
`FL.set({at, k: sin(...)})`, state diganti tepat di puncak `tFlash`
(town-square:21,30,34,67,71). Header `kit/transitions.js:1-16` juga
menyediakan `fade` (dip-to-dark/white) dan `binocular` (mask dua lingkaran,
glint kaca) dan aturan: lompatan tempat boleh di frame yang tertutup penuh
(k≥1) asal didaftarkan di `cuts`. Untuk blend halus ada
`core/world.js:makeLight` (header baris 10-20): `setLight(a,b,u,{slide})`
mencampur sun/fog/post/env/sky per frame, `slide:true` = matahari bergerak
(day→golden), dipanggil tiap frame. Golden-spike menambah state cahaya
sendiri dengan menyalin state terdekat dan mengubah sun rendah dari kanan
belakang (film:31-35) — persis resep `engine.md` §5.

**Di Bajo sekarang:** `setLight(t)` mengganti `sea_day/sea_under/sea_dawn`
seketika di batas baris (`bajo/film.js:193-199`) — permukaan air dilewati
kamera l3 dan l17 tapi cahaya pop dalam 1 frame; perpindahan kampung→reef
l16 adalah hard cut telanjang (dideklarasikan jujur di `bajo/film.js:285`,
tapi tetap terlihat sebagai potongan). Padahal `kit/transitions.js` sudah ada
di folder episode (`episodes/bajo/kit/transitions.js`).

**Cara menerapkan:**
- Turun l3 / naik l17: blend `makeLight` `sea_day→sea_under` u mengikuti
  y kamera melewati permukaan (bukan batas baris), `slide:false` (matahari
  atas air vs cahaya dari atas bawah air memang beda arah); naik sore l17
  blend ke `sea_dawn` dengan `slide:true` selama ±1.5 dtk.
- Cut l16: sembunyikan di `flash` pada diagram saat kata "memerasnya"
  (k naik 0→1→0 dalam .7 dtk, pola header transitions:13-16) atau `fade`
  dip teal gelap .5 dtk menyerupai menyelam — cut tetap didaftarkan, tapi
  mata penonton tidak melihat potongannya.
- `binocular` mask untuk POV kacamata kayu 1–1.5 dtk di l5 (ayah menunggu
  ikan): r dari .55→1.2 membuka ke reef — teknik khas contoh yang sangat
  cocok untuk cerita ini dan belum tersentuh.

### 5. Staging hidup: crowd `mill`, jalan tanpa meluncur, tidak ada teleport (STAGING)

**Di contoh:** latar tidak pernah patung. Golden-spike: crowd 10 orang
`CR.make({layout:'group', plan:[[0,'ease']], seed})` + 3 figuran samping,
semua bereaksi dan bersorak dengan offset per orang (film:56-59,187-193);
boss/aide **berjalan** ke posisi dengan pola `walkTo` lokal (film:75-84):
`A.stepInto` 0.4 dtk sebelum jalan (kaki masuk pose pertama, tanpa lompat)
dan 0.6 dtk sesudahnya masuk `A.stance` — kaki tidak pernah meluncur;
aide sengaja pindah posisi supaya tidak menutupi boss (143-145). Town-square:
44 kendaraan lalu lintas hidup `sets/town_traffic.js` (film:29,68) dan kaki
walikota mengikuti kerb yang turun `curbY(t)` + `footY` (35,73).
`cast/crowd.js` header: mode `march/attention/ease/mill` (mill = tiap orang
jalan ke titik baru tiap 5–8 dtk, berhenti, menoleh).

**Di Bajo sekarang:** kampung l9-15 berisi peneliti+warga+anak yang berdiri
statis di titik tetap selama ±23 dtk (`bajo/film.js:187,240-247`); anak
teleport perahu→jetty antara l8/l9 dan jetty→perahu l17 (`bajo/film.js:187-
188`), ayah hilang total l8-15 (`fatherState` return null,
`bajo/film.js:173,234`); tidak ada warga lain di kampung stilt-house.

**Cara menerapkan:**
- Kampung: `crowd.make` n=8-10 mode `mill` di jetty + 2-3 figuran di perahu
  latar, defs campuran `CAST_CIVIL`, reaksi `gasp/lean` berjenjang saat
  diagram membesar l12 dan `cheer` kecil l14 — kampung terasa dihuni, bukan
  diorama (banding look_pack `film_04_town_crossing.jpg`: kepadatan +
  karakter besar di frame, `look_pack/REVIEW.md`).
- Anak jalan di jetty l9→l11 dengan pola `walkTo` golden-spike:75-84
  (salin helper-nya, itu memang pola episode), peneliti melangkah mendekat
  ke diagram l11, warga mundur selangkah l13 — semua `stepInto` di awal/
  akhir supaya tidak meluncur di papan jetty.
- Hilangkan teleport yang terlihat: anak l8→l9 tetap di perahu sampai kamera
  crane ke kampung (kamera yang pindah, bukan anak), atau anak berenang ke
  jetty terlihat di latar l9. Ayah l8-15: tampilkan kecil di reef latar
  kampung/diagram tidak perlu — cukup jangan hilang saat kamera masih di
  perahu l8 (sekarang ayah hilang tepat saat anak bereaksi sendirian).

---

## Teknik lain yang belum dipakai (dampak lebih kecil, tetap dicatat)

| Teknik | Rujukan persis | Keadaan Bajo | Pakai untuk |
|---|---|---|---|
| `plan.js` bersama film+framecheck | golden-spike `plan.js:1-10` (posisi panggung angka polos) | posisi tersebar inline `bajo/film.js:140,187,240,243` | satu sumber posisi jetty/diagram/perahu; framecheck & film tidak drift |
| `subjects()` per kata + `plant` | golden-spike:121-128 | key per rentang baris, `plant:null` | gerbang framing per kata, kaki meluncur ketahuan |
| Event timing frame-exact | `tHit=Math.round((T(39)+.01)*30)/30` golden-spike:51; taps telegraf 90,171-176 | semua event = `lineU` baris | kunci hit tombak/gasp ke frame 30fps, bukan persen baris |
| Prop hop/jolt/sparks berjenjang | golden-spike:50-52,137-138,167-168 (`props/war_fx.js` impact/puffs) | gelembung loop generik `bajo/film.js:212-217` | burst gelembung di mulut anak l6, percik air saat naik l17 |
| `layers()` cross-dissolve | `main.js:8,40-43` | tidak dipakai | dissolve reef↔diagram menggantikan cut l16 (alternatif flash #4) |
| `clock(t)` story-time shader | `main.js:9,32` | tidak dipakai | bekukan caustics/kelp saat momen diagram, atau slow-mo napas l3 |
| `mbMax(t)` cap sub-frame | `main.js:10,23` | tidak dipakai | izinkan mb 32 hanya di whip/tombak, hemat render Colab |
| State cahaya turunan sendiri | golden-spike:32 (salin+ubah sun) | hanya 3 state sea bawaan | `sea_dawn_low` sun lebih rendah dari belakang perahu untuk payoff l17-19 (long shadow ke kamera) |
| `fitShadow` per adegan | golden-spike:36 `W.fitShadow(0,0,16)` | shadow tetap dari `sea.world` half 26 | shadow lebih rapat/tajam di perahu & jetty, longgar di reef |
| Acting episode sendiri | golden-spike `cast/acting_ep.js:52-57` `tapKey` (jari di knob, nod per tekan) | tidak ada modul acting episode | `swimStroke`/`breathHold` khusus Bajo: dada naik, pipi puff, tangan pegang lutut saat menahan napas l5-7 |
| Kostum episode sendiri | golden-spike `cast/costumes_ep.js` (BOSS/RIVAL) | ayah=`worker_big`, anak=`kid` generik `bajo/film.js:74-78` | trait tunggal per tokoh (look_pack char_01: satu trait) — ayah ikat kepala, peneliti rompi/kamera |
| `ctx.optional` modul opsional | golden-spike:34 sky opsional | import langsung semua | ketahanan render parsial; dampak visual nol |
| `film_dur` tail sesudah kata terakhir | golden-spike:26, `engine.md` §4 | `film_dur=dur=57.17` | tahan 0.5-0.8 dtk sesudah "bersamanya" untuk cheer/reaksi anak sebelum selesai |

## Urutan pengerjaan yang disarankan

1. #1 acting+exprTrack (dampak terbesar, nol risiko engine) →
2. #2 kontak prop + contacts (payoff kacamata & tombak jadi nyata) →
3. #3 kamera/fokus event (rasa film) →
4. #4 blend cahaya + flash cut l16 →
5. #5 crowd/walk kampung.
Setiap langkah dicek dengan pola contoh: `framecheck` (subjects/contacts)
dan `--camcheck` sebelum render penuh (golden-spike:9, town-square:10).
