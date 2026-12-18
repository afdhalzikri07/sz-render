# Dunia bawah air Bajo — gap vs Segment Zero + perbaikan konkret

Agen kategori dunia bawah air. Bukti utama: `qa-sidebyside/sheet_bajo_r2_ours.jpg`
(still t10.17/13.04/15.55/18.07/20.85/46.58 = kal3–7,16), kode
`channel/episodes/bajo/film.js` + `props/bajo_kit.js`, `FIX_R2.md`,
`story/design_bajo.md`. Patokan sah: look_pack zip + aturan zip + katalog engine.
Banjir/Ramen BUKAN Segment Zero (koreksi Omar 01:00) — tidak dipakai.
Catatan jujur: look_pack tidak punya still bawah air (terdekat `film_06_ship_deck`
= kepadatan/detail permukaan, `world_01_mountain_line` = haze memisah bidang jauh,
katalog `sea.jpg` = permukaan dari atas); `reference-sz/*.mp4` belum terverifikasi
sebagai Segment Zero asli, jadi tidak diklaim sebagai patokan. Target bawah air
diturunkan dari aturan zip: 3 lapis + foreground lembut, tidak ada permukaan
besar kosong, haze memisah lapis, aktor di depan dan terbaca, dunia berlogika ruang.

**Vonis: belum setara.** Aktor memang sudah besar (FIX_R2), tapi dunianya masih
akuarium: pita abu di atas, tiang titik-titik vertikal, pasir kosong separuh
frame, karang lollipop. Tiga penyebab terbesar di §1–3, sisanya §4–8.
Semua perbaikan di bawah adalah instruksi untuk agen pelaksana; file ini tidak
mengubah `film.js`/`bajo_kit.js`.

## 1. GAP TERBESAR — Permukaan air: `split:1` dipakai sepanjang bawah air (bug, bukan selera)

Bukti: semua still bawah air (t13.04, t15.55, t20.85, t46.58) punya pita
abu-abu berawan di ±20% atas frame dengan garis lurus keras di bawahnya —
persis "akuarium" yang dicatat FIX_R2 §2/§Belum beres, tapi sebabnya belum
ditemukan di sana. Sebabnya di kode:

- `film.js setLight()`: `W.sea.set({ state: name, split: name === 'sea_under' ? 1 : 0 })`.
- Di `sets/sea.js`, `split` BUKAN mode bawah air. Header modul: *"split = 1:
  waterline camera (half above, half below the surface)"*. Shader permukaan
  atas membuang piksel di bawah garis layar, shader underside membuang piksel
  di atasnya. Kamera kal4–7,16 ada di y −1,7…−2,3 (penuh di bawah), jadi garis
  waterline layar memotong frame dan separuh atas menampilkan permukaan
  storm dari atas + langit abu.
- Diperparah state: `SEA_STATES.under = { ...SEA_STATES.storm, Hs: 1.1, cap: .35 }`
  (sets/sea.js) — permukaan bawah dilihat dari bawah adalah laut badai
  ber-whitecap, bukan permukaan tropis pagi Hs 0,16 seperti state `day`.
  Makanya pita atas abu, bukan turquoise terang Snell's window.
- `setLight()` juga berganti state seketika di awal kal3 padahal kamera masih
  y +0,75 di atas air (key K(3)), dan seketika lagi kal8/17: pop cahaya,
  bukan menembus permukaan.

Perbaikan konkret (film.js saja, urutan pertama, murah):
1. `split: 1` HANYA saat kamera benar-benar di waterline: |camY| < 0,35 selama
   penembusan kal3, kal6 (anak naik), kal17. Di luar itu `split: 0` selalu.
   Sea.js sudah menangani sendiri `below`/`nearW` untuk visibilitas
   top/under — percaya itu, jangan paksa split.
2. State permukaan bawah air jangan warisi storm: buat salinan state episode
   (aturan zip: tempat baru = salinan state terdekat) — di film.js setelah
   import sea, tambahkan `SEA.SEA_STATES.under_bajo = { ...SEA.SEA_STATES.day,
   Hs: .22, cap: 0, spray: 0 }` lalu `W.sea.set({ state: 'under_bajo' })` saat
   bawah air. Underside (Snell's window, semi-transparan, lambung perahu
   terlihat dari bawah) sudah ada di sea.js — dia yang harus mengisi atas
   frame, terang turquoise, bukan pita abu.
3. Transisi state mengikuti kedalaman kamera, bukan nomor kalimat:
   `u = clamp((0.25 - camY) / 0.5)`; `W.sea.set({ state: ['day','under_bajo',u] })`
   (API blend [a,b,u] memang disediakan sea.js), dan `ctx.setState` diganti
   saat u melewati 0,5. Kal3/6/17 jadi satu gerakan menembus, sesuai design
   "kamera mengikuti napas".

Uji terima: still t13.04/t20.85 tidak ada garis lurus horizontal; atas frame =
permukaan terang bergelombang + siluet lambung/cadik perahu; strip 6 fps
kal3 tidak ada pop.

## 2. GAP — God rays/fog: skala engine kapal dipakai di karang 4,5 m; haze terlalu lemah, dinding belakang datar

Bukti: t13.04–t46.58 latar belakang = dinding teal rata dengan garis tepi
cakram pasir terlihat; punggungan jauh masih tajam abu-hijau; tiang
titik-titik putih vertikal teratur seperti aerator akuarium. Tiga sebab:

- Light shaft sea.js (`updRays`) dirancang untuk laut terbuka: sel 10 m,
  lebar strip 1–5 m, panjang 22–62 m. Di set sedalam 4,5 m dengan kamera
  5 m dari aktor, shaft-nya entah tidak kena frame entah jadi slab raksasa —
  tidak ada god ray miring terbaca di satu pun still.
- Tiang titik-titik = gelembung ambien sea.js sendiri (`updSprites`: kolom
  gelembung di sel 2,5 m, y −14…−0,4, aktif bila kamera y<0) DITAMBAH 26 bola
  gelembung manual film.js. Dua sistem, dua-duanya kolom vertikal teratur.
- Fog praktis mati di skala ini: state `sea_under`
  (world/states_sea.js) fog `['#5a7894', 0.0006]`, post `uwDen: .026` →
  pada jarak aktor ±5,2 m hanya ±13% campuran teal, punggungan ±11 m ±25%.
  Dome `sky: ['#1c8d98' ×3]` = warna rata. Hasilnya bukan kedalaman air,
  tapi backdrop studio. Bandingkan world_01: haze yang memisah bidang jauh
  adalah ciri look_pack; di sini lapis jauh sama tajamnya dengan aktor.

Perbaikan konkret:
1. Salinan state episode `sea_under_bajo` di layout episode (salin
   `sea_under` dari world/states_sea.js): `post: { ...POST_SEA_UNDER,
   uwDen: .05, uwCol: [.04,.38,.42], caust: 2.2, sat: 1.28 }`,
   fog `['#2e7f8f', 0.012]`. uwDen .05 = aktor 5 m ±22% teal (masih terbaca,
   kulit/kostum tidak dicuci), punggungan 11 m ±42% (mundur). A/B still
   .04/.05/.06, pilih yang aktornya tetap paling kontras — jangan asal gelap.
   Caustics post (`core/post.js`, `caust` pada W.y<uwY) sudah jalan; naikkan
   supaya pasir/karang punya jaring cahaya bergerak, bukan cat rata.
2. God ray skala karang, dibangun di bajo_kit sebagai `rays()` baru (jangan
   utak-atik sea.js): 5–7 quad aditif miring mengikuti arah sun state
   (D(0.10,0.95,0.20) ≈ hampir vertikal, miring ±8°), lebar 0,5–1,1 m,
   dari y 0 turun ke pasir −4,5, alpha puncak 0,10–0,16 memudar ke bawah,
   posisi x −3…+3 z −2…−4 (di belakang aktor, di depan punggungan),
   intensitas berdenyut pelan beda fase (fungsi t murni). Shader contoh:
   rMat di sea.js (e=pow(1−u,2.2), exp(−d/16) → ganti exp(−d/3.5)).
   Satu ray lebar lembut di belakang ayah kal5/7 = rim + kedalaman.
3. Matikan satu sistem gelembung: hapus 26 bola manual film.js, pakai
   `W.sea.bubbles({ id, pos, radius, rate, height, count })` (sprite
   ring+highlight, sudah ada) HANYA sebagai hembusan dari mulut: anak kal6
   saat naik, ayah kal17 saat naik. Penyelam tahan napas tidak mengeluarkan
   gelembung terus-menerus — kolom aerator itu salah logika sekaligus salah
   rupa. Gelembung ambien sea.js tidak bisa dimatikan per-episode tanpa
   menyentuh sea.js; kurangi dampak visualnya lewat uwDen naik (butir 1) dan
   catat sebagai utang engine: usul flag `ambientBubbles: 0` di sea.set().
   Partikel melayang (marine snow) pengganti kepadatan udara: pakai
   `kit/steam.js mist()` sangat tipis (dens .05, box kecil sekitar karang)
   atau titik-titik kecil lambat di bajo_kit — gerak lambat acak, BUKAN
   kolom naik teratur.

Uji terima: t15.55 terlihat ≥2 shaft miring lembut; punggungan jelas lebih
pucat/biru dari karang tengah; tidak ada tiang titik teratur; aktor tetap
objek paling kontras.

## 3. GAP — Komposisi kal3–7,16: aktor di pita atas, separuh bawah pasir kosong; "di depan" belum jadi

Bukti: t13.04/t15.55/t46.58 aktor menempati ±15–40% tinggi frame, di
bawahnya ±45% pasir pucat hampir kosong dengan bayangan besar tak berobjek.
FIX_R2 mengklaim kamera 3,2–3,9 m; itu hanya dz. Jarak kamera→target
sebenarnya: kal5 √(2,9²+0,2²+4,35²)≈5,2 m, kal7 ≈5,5 m, kal16 ≈5,3 m
(key spline film.js). Kamera menyamping diagonal dari x +2,5, aktor
x −0,5…0,7: ayah–anak terkompresi tumpang tindih (t13.04 badan anak menutup
ayah), arah hadap yaw 0,35–0,5 tidak menghadap kamera maupun ikan secara
meyakinkan. Foreground cluster di bajo_kit (±3,4, z lokal 1,6 → dunia z 0,2)
jatuh di luar frame / di belakang kamera pada sudut ini — lapis depan yang
dijanjikan design tidak pernah masuk gambar. Fokus DOF kal5 di
[−0,6,−3,−2] ada di belakang aktor, jadi kalaupun ada foreground ia tidak
lembut sebagaimana aturan zip (soft foreground layer).

Per kal:
- kal3 (t10.17): aktor terpotong lambung gelap di kiri-atas, karang di bawah
  terputus garis permukaan; turunnya tidak terbaca. Cadik/float perahu
  (z +2,35, ke arah kamera) menghalangi. Perbaiki: kamera turun di sisi
  berlawanan cadik (x negatif) atau float digeser; aktor jangan pernah
  terpotong lambung di beat "turun".
- kal4–5 (t13.04 vs t15.55): komposisi nyaris identik, hanya ekspresi
  berubah. Design kal5: "ikan melintas foreground pada 'ikan lewat'" —
  kenyataannya heroFish di z −2,1 (1,5 m DI BELAKANG aktor z −0,55),
  y −2,75 di bawah mereka, kecil cokelat di tengah pasir. Pindahkan lintasan
  ke z +0,6…+1,0 (antara kamera dan aktor), y sejajar dada aktor, skala
  1,3→1,6: ikan besar lembut (DOF) melintas = bukti 3 lapis + event kalimat.
- kal6 (t18.07): anak naik tapi terpotong lambung di atas, ayah di bawah
  di antara tongkat kelp; kontras "anak naik dulu, ayah tetap" lemah karena
  kamera lebar dan keduanya kecil relatif frame. Perbaiki: kamera lebih
  rendah dan dekat ayah (ayah besar di bawah frame), anak naik menjauh
  mengecil menembus permukaan terang — beda skala = cerita napas.
- kal7 (t20.85): ayah di kiri, tombak horizontal ke tepi kanan, ikan target
  tidak segaris dalam 3D: tombak di z ≈ −0,2, heroFish z −2,1 — beda
  kedalaman 1,9 m, "membidik" hanya kebetulan layar (dan di still pun ujung
  tombak menunjuk ruang kosong). Samakan z ikan dengan garis tombak
  (±0,2 m), ikan berhenti/bergetar di ujung bidik pada kata "membidik".
- kal16 (t46.58): pengulangan persis komposisi kal7 + titik merah mengelilingi
  KEPALA. Design: limpa memeras di tubuh. Titik merah pindah ke torso
  (pos.y+0,55 pada pose renang miring, bukan +1,05), dan kamera lebih dekat
  dari kal7 supaya beat mekanisme tidak terasa stok ulang.

Perbaikan kamera umum: targetkan dada aktor, bukan y −2,45; turunkan kamera
ke y aktor −0,3 (sedikit di bawah, aktor melawan permukaan terang = siluet
+ rim), jarak nyata 3,4–4,0 m (hitung 3D, bukan dz), aktor di 55–70%
tinggi frame, pasir tinggal strip bawah ±20% yang diisi karang rendah +
caustics. Foreground wajib masuk frame: satu cluster karang/kelp besar
lembut di sudut bawah-kiri atau bawah-kanan tiap shot bawah air, di dalam
kerucut kamera kal4–7 (uji dengan still, bukan koordinat harapan), fokus
DOF dikunci ke aktor (focusTrack titik = posisi aktor, bukan titik tetap
di belakangnya).

## 4. Karang: lollipop, bukan karang

Bukti t13.04/t20.85: batang silinder miring + bola di ujung, warna permen
di atas gumpalan icosahedron abu-hijau rata. `reef()` cluster(): satu
silinder (r .025–.06) + satu sphere per cabang, tanpa percabangan rekursif,
tanpa bentuk karang yang dikenali (staghorn bercabang, brain beralur,
table datar, kipas). Anemone = bola warna acak di pasir; bintang laut =
kerucut 5 sisi; sea fan = cakram opacity .75. Material `M.paint/M.matte`
datar, tanpa variasi per-vertex, tanpa ujung terang (growth tip) yang
menangkap cahaya.

Perbaikan di bajo_kit `reef()` (tetap modul episode, gaya engine):
1. Cabang rekursif 2–3 tingkat: batang induk → 3–5 anak lebih tipis miring
   25–45° → ujung bola kecil emissive tipis (emissive warna cabang ×0,35).
   Satu cluster staghorn 9 batang × rekursi = ±120 mesh kecil; gabung
   geometri per cluster (pola kit/foliage.js: clump + kartu, 3 draw call)
   supaya tidak meledakkan draw call. Contoh bentuk bercabang dari katalog:
   `sets/desert_flora_kit.js ocotillo()/deadBranch()` — pola percabangan
   yang sama, ganti material/warna.
2. Tiga bentuk dikenali, bukan satu: staghorn (rekursif), brain (sphere
   gepeng + material `materials/lib.js` limestone/desert_rock dengan col
   kehijauan, atau alur dari torus melingkar), table (cakram lebar tipis
   di batang pendek). Batu dasar pakai `ML.get('desert_rock'|'limestone')`
   bukan matte rata; pasir pakai `ML.get('desert_ground')` (ripple+pebble)
   menggantikan sandMat rep 4 di cakram 22 m yang grain-nya raksasa.
3. Warna diturunkan saturasinya ±30% dan diikat ke palet look_pack (area
   warna jenuh besar, bukan confetti): 2 warna dominan per cluster
   (mis. ungu-krem, oranye-cokelat), aksen terang hanya di ujung cabang.
   Di bawah uwDen .05 warna akan teredam teal — uji di still, bukan di kode.
4. Cakram pasir: perbesar/miringkan tepi (radius 11→16, turunkan tepi jauh
   y −0,6) supaya garis tepi cakram tidak terlihat melawan dinding; atau
   tutup dengan punggungan kedua lebih jauh + lebih pucat (lapis ke-4).

## 5. Kelp: tongkat kerucut di luar frame, goyang dari tengah

`reef()` kelp: 16 kerucut gepeng (scale.z .35) di |x|>2,6, tinggi 1,1–2,2
dari pasir −4,55 → ujung −3,45…−2,35, di bawah aktor dan kebanyakan di luar
frame. film.js memutar `rotation.z` pada mesh yang originnya di tengah
batang: pangkal ikut bergeser, bukan berayun dari akar. Di still terbaca
sebagai tongkat hijau tegak (t18.07).

Perbaikan: kelp = pita melengkung (plane strip 6 segmen, lebar .12–.2,
tinggi 1,8–2,8) dengan origin di pangkal (geometry.translate(0,h/2,0)),
ayun rotation.z/x kecil dari pangkal + fase per helai; pola kartu daun
kit/foliage.js (normal dari massa, cahaya mengikuti bentuk). Tanam 3 rumpun:
satu foreground sudut frame (lembut, §3), dua midground di tepi jalur aktor
x ±2,2 z −2,5, ujung mencapai y −1,8 (sejajar aktor, memberi skala vertikal).
Warna hijau tua desaturasi, tepi lebih terang (vertex color / emissive
sangat tipis) supaya terbaca melawan teal.

## 6. Ikan: balon berekor kerucut, sekolah mengorbit, bukan berenang

`fish()`: sphere gepeng + cone tail + 2 bola mata. Tanpa sirip punggung/
dada/ekor bercabang, tanpa garis/strip, tanpa mulut; animasi film.js hanya
rotation.z seluruh badan — ekor tidak mengibas, badan tidak melentur.
Sekolah 14 ekor ukuran sama (.8 ≈ 0,45 m — besar), warna primer bergantian,
mengorbit elips r 2,7–4,5 di y −3,05 (di bawah aktor, di atas pasir):
terbaca sebagai confetti melayang, bukan kawanan. Heading
`rotation.y = -a - π/2` tidak mengikuti tangen elips (faktor z .55), jadi
sebagian fase ikan meluncur menyamping.

Perbaikan:
1. `fish()` tambah: sirip ekor bercabang (2 cone gepeng / shape datar),
   sirip punggung segitiga gepeng, 2 sirip dada kecil berputar, 1–2 strip
   vertikal (torus gepeng tipis / material vertex), mata satu sisi dominan.
   Kelompokkan ekor sebagai sub-group berporos di pangkal ekor.
2. Animasi per ikan: kibas ekor rotation.y sin(t*8+phase)*.5, badan
   rotation.y sin(t*8+phase−.6)*.12 (gelombang berjalan), sirip dada
   berputar pelan. Hero fish lebih besar + pola strip khas (ikan yang sama
   yang dibawa pulang kal17 — kontinuitas benda seperti kacamata).
3. Sekolah jadi kawanan: 18–24 ekor kecil (.35–.55), satu-dua warna
   (perak-biru/kuning ekor), formasi longgar mengikuti satu lintasan
   melengkung melewati belakang aktor (bukan orbit penuh mengelilingi set),
   heading dari turunan lintasan, kecepatan sama + jitter fase kibas.
   Satu lintasan foreground terpisah untuk kal5 (§3).

## 7. Skala & logika ruang (kal3–7,16)

- Kedalaman tidak konsisten: pasir −4,53, aktor kaki −2,32 kepala ±−1,0
  (pose lean .78), permukaan 0. Aktor berenang 1–2 m di bawah permukaan
  tapi karang 4,5 m di bawahnya tidak terjangkau tombak 2,1 m; ikan sekolah
  di −3,05 di antara keduanya tanpa alasan. Tetapkan satu logika: karang
  dangkal Bajo ±3 m — naikkan reef ke y −3,1, aktor di −1,9, ikan di
  ketinggian aktor, kelp ujung −1,2. Semua lapis dalam satu tarikan napas
  visual; permukaan terang tetap terlihat di atas kepala aktor.
- Ayah–anak jarak x 1,2 m tapi z sama dan kamera diagonal: tumpang tindih.
  Pisahkan kedalaman: anak z +0,35 lebih dekat kamera dan sedikit lebih
  tinggi (baru belajar, dekat permukaan), ayah z −0,55 lebih dalam —
  beda skala + beda kedalaman = hierarki cerita terbaca tanpa kata.
- Kacamata rotasi tetap (0,.25,0) tidak mengikuti lean kepala saat renang;
  di t13.04 kacamata melayang miring dari wajah. Ikat rotasi ke lean pose
  (rotation.x ≈ −lean*.6) — detail kecil, tapi kacamata adalah benda hero.
- Bayangan besar di pasir tanpa objek (t13.04 bawah) = bayangan perahu/
  aktor dari sun hampir vertikal state sea_under; setelah reef naik dan
  kamera turun (§3) periksa lagi; bayangan aktor di karang justru bagus
  untuk grounding bila jatuh di karang, bukan di pasir kosong.
- Gelembung dari mulut hanya saat hembus (§2.3); anak kal6 naik = hembus,
  ayah diam kal5/7 = tidak ada gelembung. Logika napas = cerita episode ini.

## 8. Kepadatan 3 lapis — resep per shot bawah air

Aturan zip: ≥4 cluster outdoor, tidak ada sel 3×3 kosong, foreground lembut,
kehidupan di belakang. Keadaan sekarang: foreground di luar frame, mid =
aktor + jalur kosong, back = dinding rata + punggungan tajam, bawah =
pasir kosong. Resep tetap tiap shot kal3–7,16:
- Depan (lembut, DOF): 1 cluster karang/kelp besar di sudut bawah frame +
  sesekali ikan foreground melintas (kal5 wajib).
- Tengah (tajam): aktor + tombak + ikan target segaris + 2 rumpun kelp
  tepi jalur + karang table/brain di bawah aktor (bukan pasir).
- Belakang (haze): punggungan karang 2 tingkat makin pucat + shaft cahaya
  + kawanan kecil melintas + permukaan terang + siluet lambung perahu.
- Bawah frame: karang rendah + caustics bergerak + bintang laut/kerang
  secukupnya; pasir kosong maksimal strip tipis.

## Urutan pengerjaan yang disarankan

1. §1 split/state/transisi (film.js, paling murah, menghilangkan akuarium).
2. §3 kamera + foreground + ikan kal5/kal7 segaris + titik merah kal16.
3. §2 state salinan uwDen/caust + rays() skala karang + gelembung mulut.
4. §7 naikkan reef, pisah kedalaman ayah–anak.
5. §4–6 karang rekursif/bentuk, kelp pita, ikan bersirip + kawanan.
Tiap langkah: still s=1 t10.17/13.04/15.55/18.07/20.85/46.58 disandingkan
look_pack (film_06 kepadatan, world_01 haze) sebelum lanjut. Tidak diklaim
setara sebelum mata Omar menilai; patokan angka Segment Zero asli masih
menunggu video aslinya.
