# KEPADATAN SET & DETAIL HIDUP — Bajo (agen kategori, 19 Des 2026)

Bukti yang dibaca: `qa-sidebyside/sheet_bajo_r2_ours.jpg` (19 still t2.83–t55.15),
`film.js`, `props/bajo_kit.js`, katalog `channel/engine/{sets,props,kit,world,materials}`,
look_pack `world_*`+`film_*` (+`key_*`), 1 frame dari tiap `reference-sz/viral_*.mp4`.
Tidak ada kode diubah. Semua koordinat di bawah = koordinat dunia film.js sekarang
(air y=0, perahu di origin, kampung x≈8–20 z≈−8, kamera selalu di z>0 menatap −z).

## Patokan kepadatan Segment Zero asli (dari look_pack + reference-sz)

- **Tidak ada bidang kosong besar.** `world_03_factory_spring`: foreground pagar+teko
  biru, mid deretan tank+roda cadangan, background pabrik bata+cerobong berasap+birch.
  `film_04_town_crossing`: mobil foreground terpotong, zebra cross mid, deretan rumah
  background — 3 lapis semua terisi benda berfungsi. `key_01_lab`: rak, meja, kelelawar
  gantung, tray di foreground; tidak ada dinding polos.
- **Pengulangan ritmis = kepadatan murah**: porthole+karat berderet (`film_06_ship_deck`),
  roda tank berderet, pagar berderet, lampu jalan berderet (`film_01`). Bajo sudah punya
  bahan ritme (tiang rumah, tiang dermaga, ikan jemur) tapi jumlahnya terlalu sedikit
  dan sebagian tertutup papan diagram.
- **Detail kecil hidup selalu ada**: asap cerobong, uap loko (`viral_t62JpTmUGNs`,
  `key_03`), burung kecil di palang. Bukan dekorasi acak — semua benda punya fungsi
  di tempatnya (teko di pagar, karung di peron, roda cadangan di yard).
- Kesimpulan ukur: di still SZ, bidang polos terbesar ≈ langit/awan saja. Di sheet r2
  Bajo, bidang polos terbesar = **papan diagram (t29–t43, ±55% frame)**, **pasir dasar
  laut (t10–t20, ±35% frame bawah)**, dan **laut+horizon kosong di belakang perahu
  (t2.83/t7.19/t23.51)**. Tiga itu yang harus diisi, urut prioritas di bawah.

## Vonis per lokasi (paling kosong → paling padat)

1. **Kampung/diagram (t26–t43) — PALING KOSONG.** Papan krem polos mengisi frame,
   dermaga = 1 box datar, rumah tertutup papan, air di bawah dermaga cyan polos,
   peneliti/warga terpotong di tepi. Ini ±17 detik = sepertiga episode.
2. **Bawah air (t10–t20, t46) — kosong di bawah.** Pasir polos sepertiga frame,
   karang = tongkat-tongkat kurus, garis cahaya vertikal terbaca seperti LED strip
   akuarium, ikan sekolah hampir tak terlihat.
3. **Perahu siang (t2.83, t7.19, t23.51) — kosong di belakang.** Horizon laut+awan
   saja; dek kosong di tengah; balok cadik memotong frame bawah sebagai garis
   diagonal tak terjelaskan.
4. **Perahu sore (t49–t55) — paling mending** (langit dawn bertekstur), tapi set
   identik dengan siang: tidak ada penanda sore selain langit (lampu, siluet kampung,
   camar pulang). Payoff kacamata layak dapat dunia yang terasa "pulang".

---

## 1. KAMPUNG / DIAGRAM — perbaiki dulu

Keadaan sekarang (film.js baris 42–60): jetty 1 box 11×0.14×2.2 di (13.5,1.2,−4);
tiang dermaga **cuma 1 baris** z=−3.1 (baris belakang z≈−4.9 tidak ada → dermaga
terlihat melayang dari sudut t26); 3 rumah `BK.stiltHouse` di z −7.6..−8.8;
rak ikan (9.3,1.28,−4.6) + kano (10.2,−0.08,−1.9) + crate sail_kit (11.2,1.28,−3.2);
diagram (13.5,1.3,−4.75) skala .98; scanner melayang di (12.35,2.2,−3.55) tanpa meja;
balita berenang (10.45,−1.05,−1.7) nyaris tak terbaca di still.

### Foreground (z −1.5..−2.8, tepi frame, jangan tutup aktor)
- **Kano kedua + dayung** di kanan bawah: `BK.boat()` skala .62 di (16.8,−0.05,−2.2),
  rotY −0.35, dayung disandarkan. Kano yang ada di kiri; dua kano = ritme + bingkai.
- **Tiang pancang + tali tambat** foreground kiri (8.2, 0, −2.4): silinder r.09 h2.2
  + `props/sail_kit.js` `thread(ctx,{col:'#c9b48a'})` dari tiang ke haluan kano
  (sag .25) — tali melengkung = detail hidup murah, bergoyang via `set(...,t)`.
- **Keranjang ikan + ikan melompat** di dermaga dekat kamera (10.6,1.28,−3.15):
  silinder burlap seperti basket di `BK.boat()` + 3× `BK.fish('#c8b28a',.55)` miring
  acak; 1 ikan `rotation.z = sin(t*9)*.3` sesekali (hidup, fungsi jelas: hasil tangkap).
- Busa cincin di kaki tiang: `W.sea.hull({id:'jetty',pos:[13.5,-3.1],yaw:0,len:11,beam:2.2,speed:0})`
  dari `sets/sea.js` — **API ini belum dipakai sama sekali di film.js** (lihat §5).

### Midground (dermaga z −3..−5.2 — tempat aktor berdiri, isi celah antar aktor)
- **Papan dermaga per-plank, bukan 1 box**: ganti box dengan ±28 plank
  `G.rbox(.36,.07,2.2)` berjajar x 8.2..18.8, y jitter ±.012, warna wood bergantian
  2–3 tone (`kit/mat.js` `wood({col,boards:1})`, atau `materials/lib.js`
  `weathered_wood`/`teak_deck`). Pola SZ: permukaan tanah selalu bertekstur ritmis
  (cobble `world_03`, plank peron `key_03`). Ini satu perubahan terbesar untuk t26–t43
  karena dermaga mengisi ±25% frame bawah.
- **Baris tiang belakang** z=−4.9 (8 tiang sama seperti baris depan) + **balok silang
  diagonal** antar tiang (rotZ ±0.6) di 3 bentang — logika ruang: dermaga harus
  terlihat ditopang dari semua sudut kamera t26 (kamera x7.3→13).
- **Meja scanner**: `props/cellar_dress.js` `crate(ctx,.8)` di (12.35,1.28,−3.75)
  sebagai meja, scanner di atasnya y≈1.95. Sekarang scanner melayang di udara —
  cacat logika yang terbaca di t29.
- **Jemuran pakaian** antara rumah h1–h2 / di atas dermaga belakang: tali
  `sail_kit.js thread()` dari (11.0,3.1,−5.6) ke (14.2,3.3,−5.9) + 5 kain
  `PlaneGeometry(.55,.7)` warna pudar (merah bata, teal, krem, oranye, biru),
  `rotation.x = sin(t*1.7+i)*.18`, `rotation.y` kecil. Jemuran = penanda kampung
  nelayan paling terbaca + gerak angin. Posisikan **di atas/samping papan diagram**,
  bukan di belakangnya (papan z−4.75 h≈3.2 menutup z<−5 di tengah frame).
- **Rak ikan kedua** di kanan (17.6,1.28,−4.4) rotY −0.2, ikan 7 ekor — menyeimbangkan
  rak kiri yang sekarang sendirian; ritme dua rak mengapit diagram.
- **Tempayan/barrel + karung**: `props/cellar_dress.js` `barrel(ctx)` (17.0,1.28,−4.9),
  `sack(ctx)` ×2 (16.4/16.75,1.28,−3.3), `crate(ctx,.7)` tumpuk 2 di (9.0,1.28,−3.4).
  Semua origin di lantai y=0 → tinggal set y=1.28 (permukaan dermaga).
- **Ayam / kucing dermaga** (opsional, 1 ekor): badan sphere kecil + kepala, jalan
  pelan x 15.5↔17.5 di z−3.2, patuk tanah periodik. SZ memakai hewan kecil sebagai
  detail hidup (`char_06` kucing). Kalau waktu sempit, lewati — jemuran+keranjang dulu.
- **Warga latar**: `cast/crowd.js` `make(ctx,{n:4,layout:'group',origin:[18.6,1.28,-4.2],yaw:2.6,mode:'mill',defs:[...CAST_CIVIL]})`
  di ujung kanan dermaga + 2 orang di teras rumah h3. Kampung berisi 4 orang total
  terbaca sepi; SZ town selalu ada figur latar. `mill` = jalan-berhenti-lihat, hidup
  tanpa acting khusus. Jaga jangan masuk jalur kamera t35–t43 (x>17.5 aman).

### Background (z −6..−30)
- **Baris rumah kedua**: 4× `BK.stiltHouse` skala .8–1.0 di z −13..−16, x 7/11/15/19,
  warna lebih pudar/desaturasi (jarak). Sekarang 3 rumah segaris = dinding; dua baris
  = kampung. Variasikan rotY ±0.15 dan tinggi tiang (y offset −0.2..0.2).
- **Atap/jendela hidup**: jendela lit yang sudah ada di stiltHouse (`#ffe9b0`) —
  buat 2–3 jendela rumah baris belakang menyala lebih terang saat sore; siang tetap.
- **Asap dapur**: `kit/steam.js` `plume(ctx,{pos:[16.2,5.6,-8.8],dir:[.3,1.1,0],n:26,life:3.2,r0:.12,r1:.55,spread:.08,wind:[.25,0,0],lit:'#e8e2d4',dark:'#9a948a',dens:.32})`
  dari atap h2 — padanan asap cerobong `world_03`. Satu plume cukup.
- **Mangrove/pohon tepi air** di ujung kiri-kanan background (x 4.5 dan 23, z −9):
  `kit/foliage.js` `build(ctx,{shrubs:[{x,z,r:1.6,seed},{...r:1.1}...]})` — **hanya
  shrubs** (lime tree `trees` = pohon kota Eropa, bioma salah; shrub bulat gelap
  terbaca sebagai semak bakau dari jauh). Akar: 5 silinder miring ke air per semak.
- **Perahu layar jauh** di horizon kanan (26,0,−34) skala 1.6 + layar segitiga krem
  (plane) — 1 siluet cukup, bergerak x pelan 0.15 m/s. Mengisi horizon kosong t26.

### Papan diagram itu sendiri (bukan set, tapi sumber kekosongan)
- Papan 4.1×3.15 polos = anti-SZ. Tambah **bingkai dalam + garis grid tipis + 2 label
  strip** (rbox tipis krem gelap di bawah tiap siluet, seperti label museum) dan
  **kaki penyangga diagonal** ke dermaga. Atau kecilkan skala ke .82 dan geser
  x 13.9 supaya rumah+jemuran terlihat di kiri papan. Keputusan di agen diagram;
  dari sisi kepadatan: papan tidak boleh >40% luas frame.

## 2. BAWAH AIR — isi dasar, matikan "LED strip"

Keadaan: reef di (0,−4.55,−1.4); aktor y≈−2.3 (2.2 m di atas pasir — melayang
tinggi, dasar jauh di bawah); sekolah ikan 14 ekor orbit r2.7–4.5 z−2.6 (di belakang
aktor, kecil); gelembung 26 butir x−1.6..1.8 (bukan dari mulut); kelp 16 cone.

- **Padang lamun (seagrass) di pasir foreground**: 120–180 blade tipis
  (cone r.02 h.35–.6, hijau `#3f8f5f`/`#57a86b`) tersebar x−6..6, z 0.5..−3.5,
  **rapat di foreground bawah frame** (z>−0.5) dan menipis ke jalur aktor.
  Goyang sama seperti kelp (`rotation.z=sin(t*1.4+phase)*.13`). Ini mengisi 35%
  pasir polos dengan tekstur hidup — padanan rumput `world_03`/`film_03`.
  Pakai InstancedMesh kalau perlu; 150 cone biasa juga ringan.
- **Gunduk pasir + riak**: 6–8 gunduk sphere pipih (scale y .12) warna pasir gelap
  `#c9a86a` + garis riak torus pipih tipis. Dasar tidak lagi bidang datar.
- **Karang meja (table coral) midground**: 3 lempeng silinder r.7–1.1 h.08 di atas
  batang, x ±3.2/−4.5, z−2.8, warna `#c95f9e`/`#f29b4a` — bentuk karang terbaca
  sebagai karang, bukan tongkat. Cluster tongkat yang ada dipertahankan tapi
  **dirapatkan** (n 9→14 per cluster, radius sebar .9→.6) supaya terbaca rumpun.
- **Ikan sekolah pindah ke jalur terlihat**: orbit pusat (0,−2.9,−3.4) r 3.2,
  y −2.6..−3.3, tambah 10 ekor kecil (.5) warna perak/biru; sesekali 3 ekor
  melintas foreground bawah (z 0.8, y−3.4, x −4→4 dalam 4 dtk) — lapisan foreground
  bergerak. Ikan hero yang ada tetap.
- **Penyu / pari siluet jauh**: 1 pari (sphere pipih scale 2.2,.18,1.4 + ekor tube)
  meluncur pelan di background (x −7→7, y−1.6, z−7.5, 14 dtk, kepak `rotation.z`
  sin) — kedalaman background bawah air yang sekarang kosong total di atas ridge.
- **Partikel plankton**: 200 titik kecil (Points, size .02, opacity .35) melayang
  turun pelan di kotak x±4 y−0.5..−4 z 1..−4 — air terasa berisi. Murah, hidup.
- **Gelembung dari mulut + dari karang**: pindahkan emitter gelembung yang ada ke
  posisi kepala ayah/anak (sudah ada headOf di film.js) saat berenang; tambah
  `W.sea.bubbles({id:'reef',pos:[-2.9,-3.9],radius:.5,rate:6,height:3.4,count:40})`
  dari `sets/sea.js` di cluster karang kiri. Gelembung acak di tengah air = akuarium.
- **Bayangan perahu di permukaan**: hull perahu di y0 sudah ada tapi dari bawah
  terbaca gumpalan gelap (t10 atas). Tambah cadik float + tali jangkar turun
  (thread sail_kit dari haluan ke pasir) supaya siluet di atas terbaca "perahu kita".
- **Garis cahaya LED**: itu light shaft `sea_under`. Dari sisi set, kurangi kesan
  strip dengan lamun+partikel+ikan di jalur cahaya; sisanya urusan agen look.
  Jangan tambah benda vertikal terang lain di bawah air.

## 3. PERAHU SIANG — beri dunia di belakang + isi dek

Keadaan: `BK.boat()` deck y.55, crate+basket+rope di dek, tiang mast telanjang
(−0.9,1.6,0), cadik float z+2.35 (ke arah kamera → balok diagonal di frame bawah
t2.83/t23.51), camar 6 ekor orbit pusat (4,0,−6) r13 h9 (hampir tak pernah masuk
frame perahu), horizon kosong.

- **Kampung di background perahu**: rumah-rumah di x8–20 z−8 tidak masuk frame
  kamera perahu (target x≈0). Tambah **siluet kampung jauh** di (−14..−26, 0, −30):
  5 stiltHouse skala 1.3 pudar + tiang-tiang, atau geser 2 rumah baris belakang
  kampung ke x 2..6 z−16 supaya tepi frame kanan t7.19 menangkapnya. Cerita:
  perahu dekat kampungnya, bukan di tengah samudra kosong. Ini juga menambal
  logika ruang: anak berenang ke kampung (kal9) dari perahu — jarak harus terbaca.
- **Pulau/karang jauh kiri** (−30,0,−42): gunduk sphere pipih hijau gelap r9 h1.6
  + 3 shrub foliage di atasnya. Horizon SZ selalu punya penutup (`world_01`
  pegunungan, `film_03` bukit). Satu siluet, selesai.
- **Kano lain + nelayan jauh** (7.5,0,−13) skala .8, 1 figur duduk, dayung bergerak
  pelan; dan **pelampung/bui** 3 buah (sphere oranye r.18 + tiang kecil) di
  (−4,0,−7),(5,0,−9),(−8,0,−12) bergoyang ikut gelombang `W.sea.heightAt(x,z,t)`.
  Bui = penanda jalur/karang, fungsi jelas, ritme di air kosong.
- **Busa lambung**: `W.sea.hull({id:'boat',pos:[0,0],yaw:0,len:4.2,beam:1.1,speed:0})`
  + `W.sea.trail(...)` sangat tipis kalau perahu dianggap baru berhenti.
  Sekarang perahu menempel di air kaca tanpa kontak — di t23.51 paling terbaca.
- **Isi dek (midground)**: jaring terlipat (torus pipih burlap + thread melingkar)
  di (1.7,.6,.25); ember `cellar_dress.js barrel` skala .55 di (−1.7,.56,−.25);
  dayung cadangan disandar mast; **layar tergulung di mast** (silinder horizontal
  krem r.09 l1.6 di y2.2 + tali thread ke haluan/buritan) — mast telanjang sekarang
  terbaca tiang bendera tanpa bendera. Ikan hasil tangkap di basket: 3 fish miring.
- **Cadik**: float z+2.35 terlalu dekat kamera (kamera z3.0–4.35). Kecilkan jarak
  cadik di `BK.boat()` float z 2.35→1.75 dan balok penghubung ikut, atau putar
  perahu rotY 0.18 supaya cadik terbaca sebagai cadik, bukan garis diagonal.
  Skala: perahu cadik Bajo asli cadik ±2 m dari lambung — 1.75 masih masuk akal
  untuk lambung lebar 1.24. Keputusan geometri di agen perahu; dari kepadatan:
  foreground harus terbaca, bukan memotong.
- **Camar masuk frame**: orbit sekarang pusat (4,0,−6) r13 h9 — di still perahu
  tak terlihat, di diagram cuma 1 ekor. Ubah `HL.circling({center:[0,0,-4],radius:8,height:6.5})`
  untuk fase perahu dan pusat kampung (13,0,−6) r9 h8 untuk fase kampung
  (flight bisa diganti per fase di update). Tambah **2 camar hinggap** di tiang
  pancang/bui: badan+sayap lipat diam, kepala menoleh periodik.

## 4. PERAHU SORE (payoff) — penanda pulang

Set sama persis dengan siang; hanya langit dawn. Tambah 3 penanda murah:
- **Lentera menyala di mast**: `props/hand_lantern.js` `lantern(ctx,{halo:.9})`,
  `set({p:[-0.9,2.35,0],on:1,swing:sin(t*1.1)*.06})` hanya fase sore (on=0 siang).
  Titik hangat = fokus payoff + detail hidup berayun. Alternatif berpoint-light:
  `props/lantern.js` `handLantern(ctx,{I:2.2})` di dek (1.9,.56,.3).
- **Lampu kampung menyala** di background (§3): jendela lit diperkuat + 3 titik
  `kit/mat.js lampGlow()` kecil di siluet rumah jauh. Sore = kampung menunggu.
- **Camar pulang**: orbit camar diturunkan h 6.5→4.5 dan diarahkan melintas
  background sekali (bukan orbit) saat kal17–18.
- **Asap dapur kampung** (§1 plume) tetap jalan — dari perahu sore terlihat tipis
  di background kalau siluet kampung masuk frame.

## 5. Aset katalog belum dipakai — nama modul persis

Sudah dipakai film.js: `sets/sea.js` (world), `props/harbour_life.js` (gulls,
circling), `props/sail_kit.js` (crate), `kit/mat.js`, `props/bajo_kit.js` (semua).
Belum dipakai dan relevan:

| Modul | Fungsi persis | Pakai untuk |
|---|---|---|
| `sets/sea.js` | `W.sea.hull({id,pos,yaw,len,beam,speed})` | busa lambung perahu, kano, kaki dermaga |
| `sets/sea.js` | `W.sea.bubbles({id,pos,radius,rate,height,count})` | gelembung karang/penyelam |
| `sets/sea.js` | `W.sea.trail({id,pts,width,spread,fade,kind:'wake'})` | jejak kano nelayan jauh |
| `sets/sea.js` | `W.sea.heightAt(x,z,t)` | bui/kano naik-turun gelombang asli |
| `props/sail_kit.js` | `thread(ctx,{col})` → `set(a,b,slack,t)` | tali tambat, jemuran, tali layar, tali jangkar |
| `props/sail_kit.js` | `board(ctx,{w,h,raft,post})` | alternatif papan diagram berbingkai (cek dulu tampilannya) |
| `props/cellar_dress.js` | `barrel(ctx)`, `crate(ctx,s)`, `sack(ctx)` | dermaga + dek: meja scanner, tempayan, karung |
| `sets/dock.js` | `sacks(PILE,{seed,s})` | tumpukan karung siap pakai di dermaga |
| `props/hand_lantern.js` | `lantern(ctx,{halo})` → `set({p,on,swing})` | lentera mast sore (tanpa point light, murah) |
| `props/lantern.js` | `handLantern(ctx,{I})`, `wallLantern(ctx,{I})` | lentera dek/teras rumah sore |
| `kit/steam.js` | `plume(ctx,{pos,dir,n,life,r0,r1,wind,lit,dark,dens})` | asap dapur kampung |
| `cast/crowd.js` | `make(ctx,{n,layout:'group',origin,yaw,mode:'mill',defs})` | warga latar dermaga/teras |
| `kit/foliage.js` | `build(ctx,{shrubs:[{x,z,r,seed}]})` | semak bakau/pulau (jangan `trees` lime) |
| `materials/lib.js` | `weathered_wood`, `teak_deck` | plank dermaga/dek bertekstur |
| `props/coffee_pot.js` | `build(ctx,{scale})` → `set({p,steam})` | teko di dermaga dekat peneliti (detail SZ `world_03`) |

Sengaja **tidak** direkomendasikan: `sets/harbour.js` build utuh (jetty 34×48 m +
kota + crane — skala/era salah, tapi plank-per-plank-nya jadi acuan tekstur dermaga),
`props/harbour_life.js` `tug()` (18 m, komentar film.js sudah benar menolaknya),
`props/street_furniture.js`, `sets/town_foliage.js` trees (bioma kota Eropa),
`kit/dust.js`/`kit/weather.js` (debu lumpur kendaraan — salah medium untuk laut).

## 6. Cacat logika ruang / skala yang terbaca di still

1. Scanner melayang tanpa meja (t29) → crate meja §1.
2. Dermaga 1 baris tiang, tanpa balok silang → terlihat melayang (t26) → §1.
3. Perahu bobbing (`boat.position.y=sin*.045`) tapi aktor berdiri di koordinat tetap
   F_BOAT/S_BOAT — kaki meluncur ±4.5 cm terhadap dek; parentkan offset aktor ke
   bob perahu atau matikan bob saat aktor berdiri. Sama untuk kano kampung.
4. Cadik float z2.35 vs kamera z3.0: foreground tak terbaca + hampir menyentuh
   kamera → §3.
5. Aktor bawah air 2.2 m di atas pasir dengan reef y−4.55: tidak ada acuan skala
   di antara aktor dan dasar → lamun + karang meja + ikan jalur tengah §2, atau
   naikkan reef ke y−3.9 (dasar 1.6 m di bawah aktor, tetap aman dari tabrakan visual).
6. Kampung x8–20 vs perahu x0: dua dunia terpisah 10+ m tanpa penghubung visual;
   kamera kal9 melompat. Siluet kampung di background perahu (§3) + bui jalur
   menghubungkan geografi: perahu → bui → kampung.
7. Rumah stiltHouse: lantai porch y1.5 lokal tapi rumah diletakkan y0 → porch 1.5 m,
   dermaga 1.2 m, beda 0.3 m tanpa tangga penghubung terbaca. Samakan: rumah y−0.3
   atau dermaga naik 1.5 (aktor+diagram ikut). Tangga yang ada di sisi rumah
   (x w/2+.55) menghadap kosong, bukan ke dermaga.
8. Balita berenang di kampung (10.45,−1.05,−1.7) di bawah dermaga tanpa orang dewasa
   mengawasi di dekatnya dan hampir tak terlihat — pindahkan ke air terbuka kiri
   dermaga (8.6,−0.9,−1.6) dekat rak ikan, atau beri figur ibu di tepi dermaga
   menatapnya. Detail hidup harus terbaca, bukan tersembunyi.

## 7. Urutan pengerjaan (dampak per jam kerja)

1. Plank dermaga + tiang belakang + balok silang + meja scanner (§1) — menambal
   17 detik terpanjang.
2. Jemuran + rak ikan kedua + barrel/sack/crate + crowd warga (§1).
3. Padang lamun + partikel + ikan jalur + pari jauh (§2).
4. Siluet kampung/pulau background perahu + bui + `sea.hull` busa (§3).
5. Isi dek + layar tergulung + camar orbit per fase (§3).
6. Lentera sore + lampu kampung (§4).
7. Baris rumah kedua + asap dapur + mangrove (§1 background).

## 8. Cek terima (still yang sama, side-by-side look_pack)

- t26/t35: dermaga berplank terbaca, jemuran atau rak kedua masuk frame, tidak ada
  benda melayang, papan ≤40% frame.
- t13/t20: pasir bawah frame bertekstur lamun, ≥3 ikan terbaca, tidak ada bidang
  polos >20% frame selain air jauh.
- t2.83/t23.51: background ada siluet kampung/pulau atau bui; busa di lambung;
  cadik terbaca sebagai cadik.
- t52: lentera menyala + lampu kampung terlihat; set terasa sore, bukan siang
  berganti langit.
- Semua lokasi: foreground/mid/background masing-masing ≥1 benda berfungsi +
  ≥1 gerak kecil hidup (jemuran, ikan, camar, gelembung, asap, lentera berayun).
