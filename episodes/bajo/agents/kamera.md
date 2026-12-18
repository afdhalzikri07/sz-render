# KAMERA & TRANSISI — Bajo vs Segment Zero asli (19 Des 2026)

Patokan: `reference-sz/viral_t62JpTmUGNs.mp4` (61,7 dtk, kereta pasir) +
`viral_NzyQaEz083Q.mp4` (68,3 dtk, tank) — still seek t0,1,2,4,…,66 kedua video
dilihat frame-by-frame; look_pack `film_01/02/06`, `key_03`; aturan zip
`sz-visual/references/camera.md`. Banjir/Ramen TIDAK dipakai. Angka Bajo:
spline `film.js` saat ini dihitung ulang persis (replikasi hermite mono
`core/cam.js`, sampel 40/shot) + sheet `qa-sidebyside/sheet_bajo_r2_ours.jpg`.
Tidak ada render/camcheck baru di ronde ini — camcheck Colab tetap wajib.

## Cara kamera Segment Zero asli (yang harus ditiru polanya)

1. **Rentang skala ekstrem dalam satu kalimat.** Hook kereta: t0 wide tempat
   (hero kecil di atas loko, dunia penuh) → t1–2 medium hero+benda → t4 detail
   roda mengisi >60% frame. Tank: t0 hero raksasa foreground → t1–2 aerial
   pull-back halaman tank → t4 whip-blur → t6 medium. Bajo: jarak kamera-target
   hanya 3,3–7,9 m sepanjang film, semua medium — tidak ada wide, tidak ada
   detail. Ini gap terbesar.
2. **Kamera jalan di diagonal kedalaman, foreground mengisi bawah frame.**
   Rel/penggaris/koin/roda raksasa di 25–40% bawah, aksi tengah, tujuan atas
   (camera.md §6). Bajo bawah air: aktor menempel tepi atas, 50% bawah pasir
   kosong (sheet t10,17/13,04/15,55/20,85/46,58); diagram: papan datar
   memenuhi frame, tokoh terpotong di tepi (t35,72/38,38/40,93/43,69).
3. **Transisi tempat = gerak terbaca atau tertutup, bukan lompat diam-diam.**
   Whip-blur terlihat (kereta t14, tank t4/t42), flash putih (tank t38),
   fly-over aerial (kereta t18–22, tank t50–58). MAD antar-still 1–4 dtk:
   28–110 (median ±55) — frame berubah total tiap beat. Dissolve tidak terlihat
   di kedua video; zip melarang dissolve antar-aransemen (wajah dobel) dan
   whip pan telanjang di jalur murah — whip hanya sebagai gerak termotivasi
   ber-motion-blur / tertutup flash/dark (`kit/transitions.js`).
4. **DOF selalu, fokus = subjek kalimat.** look_pack film_01/02: latar blur
   jelas, foreground/subjek tajam. Pull terjadi di kata benda, 0,4–0,8 dtk.
5. **Hook push-in mendarat di kata benda**, lalu gerak lanjut (bukan
   push → pull-back). Event tiap 0,4–0,6 dtk di 3 dtk pertama.

## Diagnosis spline Bajo saat ini (terukur)

- **Hard cut tak terdaftar 37,17 = span key 37,10→37,22** (`[TLE(12),14.1,2.55,2.2,…]`
  → `K(13)=[15.35,2.4,0.9,…]`): kamera 1,81 m dalam 0,12 dtk = **15,1 m/s**,
  target 7,6 m/s. Bukan bug camcheck — memang lompatan. Pola sama lebih kecil:
  **11,62→11,70** (`TLE(3)`→`K(4)`) 3,9 m/s = cut 11,67 yang dilaporkan ronde 1.
  Akar: key "akhir kalimat" + key "awal kalimat berikut" di celah antar-kalimat
  0,08–0,12 dtk. Setiap pasangan key berjarak <0,3 dtk dengan beda posisi
  >0,3 m akan terbaca cut.
- **Cut terdaftar 45,06** (kal16): dua key di t sama persis, lompat 12,5 m.
  Sah menurut zip tapi telanjang — SZ asli menutup lompatan seperti ini
  (flash/dark/whip). Perbaiki dengan flash glint, tetap daftarkan di `cuts`.
- **Travel tempat dicuri dari shot reaksi:** kal8 anak di perahu hanya
  ±1,25 dtk, lalu 23,53→24,74 kamera terbang 4,86 m (4,0 m/s, target 8,2 m/s)
  ke kampung selagi VO masih "latihan sejak kecil". Sama: kal7 ekor
  21,38→22,28 kamera naik 2,48 m (2,75 m/s, putar maks 22°/dtk) meninggalkan
  ayah membidik sebelum kalimat selesai; kal5 ekor naik ke kal6 (2,0 m/s);
  kal16 ekor 47,15→48,10 naik 3,17 m/s. Gerak tercepat film justru terjadi
  di ekor kalimat, bukan di kata kunci — kebalikan SZ.
- **Hook:** push 0→1 dtk skala 1,31× (lolos ≥1,15×) tapi mendarat di 1,0 dtk,
  sebelum kata "kacamata" (1,74), lalu **pull-back 1,0→3,2** (jarak 3,63→±3,9)
  = zoom pumping in-out-in yang dilarang zip; pull-back mulai <1,6 dtk.
- **Dead hold / frame-barely-changes:** analitik tidak ada span diam total
  (drift R2 bekerja; span lambat terpanjang 53,3–53,6). Risiko warn camcheck
  (subjek <3% layar + jarak <5% dalam 1,5 dtk) tertinggi: kal19 (spd median
  0,12 m/s, putar 0,7°/dtk, skala −10%/3,6 dtk ≈2,8%/dtk < drift 3–5%/dtk),
  kal18 (0,20 m/s), kal12–14 diagram (target nyaris diam, jarak ±7 m,
  putar median 1,0–2,1°/dtk). Warn ≠ fail, tapi di SZ frame berubah total
  tiap 1,5 dtk — drift kosmetik tidak setara.
- **Fokus:** `focusTrack` hanya 8 key untuk 19 kalimat, semua titik statis
  (bukan fungsi subjek bergerak), pull di awal kalimat bukan di kata kunci.
  Titik kal5 `[-0.6,-3.0,-2]` ada ±1,6 m di belakang ayah
  (`[-0.5,-2.32,-0.55]`) — yang tajam karang, bukan ayah. Tidak ada pull ke:
  kacamata (1,74), anak kal2/kal6, tombak (13,64), ikan kal7, balita kal9,
  alat pindai (32,76), limpa kanan kal13, warga kal14, titik merah kal15,
  kacamata diangkat kal18, serah terima kal19. `look:'close'` kal12 tidak
  pernah dikembalikan eksplisit (bertahan s.d. kal16) — diagram 11 dtk blur
  foreground terus tanpa keputusan.
- **Framing bawah air salah sumbu:** target y −2,35…−2,6 sedangkan kepala
  ayah ±−0,95 (pos −2,32 + lean) → kepala 1,4–1,6 m di atas target pada jarak
  ±5,2 m = menempel tepi atas, pasir kosong separuh frame. Bukan masalah
  jarak (R2 sudah mendekat) — masalah target y dan sudut kamera terlalu datar.
- **Reversal channel:** x berbalik 17×, z 21× di key (zip §8: tiap channel
  satu arah antar-key, hanya tinggi/jarak boleh satu puncak). Akibatnya
  kamera "bernapas" maju-mundur tiap kalimat (skala kal2 −24%, kal5 −12%,
  kal8 −46%, kal11 −31%, kal13 −20% vs kal7 +67%, kal15 +30%) — terasa
  goyang tanpa event, bukan fly-in termotivasi.

## Perbaikan global (lakukan dulu, baru per shot)

G1. **Hapus semua pasangan key celah <0,3 dtk.** Ganti pola `TLE(n)`+`K(n+1)`
    dengan satu key di kata terakhir kalimat n yang sudah mengarah ke framing
    n+1 (gerak mulai di kata itu, mendarat di kata kunci n+1). Konkret:
    hapus `[L.TLE(3),…]` dan `[L.TLE(12),…]`; geser `K(4)`→`M(L.T(39),…)`
    ("hanya" 13,32) dan `K(13)`→`M(L.T(106),…)` ("lebih" 36,58) dengan posisi
    antara (lihat tabel). Kriteria: tidak ada span key <0,3 dtk; kecepatan
    antar-key maks ≤2,2 m/s kecuali whip terdaftar.
G2. **Travel tempat dipindah ke kata penghubung + ditutup.** Kal8→9 dan
    kal15→16 pakai `kit/transitions.js`: flash glint di kacamata anak
    (kal8→9, k=1 di 24,74) dan fade dip-to-dark 0,6 dtk di "Saat menyelam"
    (kal15→16, gelap penuh 45,06). Lompatan kamera di frame tertutup tetap
    didaftarkan: `cuts:[{t:L.TL_(9),why:'boat->village under goggle glint'},
    {t:L.TL_(16),why:'diagram->reef under dip to dark'}]`. Tanpa ini camcheck
    fail walau visual tertutup (camera.md §7).
G3. **Satu arah skala per kalimat:** push-in ATAU pull-back, tidak dua-duanya.
    Pull-back hanya untuk bukti jumlah/tempat (kal9 kampung, kal14 warga,
    kal17 sore). Sisanya push 6–15% atau arc 8–12°.
G4. **Target y bawah air naik ±0,9 m** (target −1,5…−1,7, kamera y −2,6…−2,9
    menengadah sedikit): kepala di 30–40% tinggi frame, karang foreground
    lembut di bawah caption, permukaan+gelembung di atas. Ini meniru staging
    kedalaman SZ (foreground bawah / aksi tengah / tujuan atas).
G5. **focusTrack ditulis ulang per kata kunci** (tabel di bawah), target
    fungsi subjek bila subjek bergerak (`t=>headPos(t)`), pull 0,45–0,7 dtk
    mulai di kata benda. Preset: `wide` kal9/kal17, `close` kal1 detail,
    kal11–12, kal18; selain itu `full`. `noDof:[]` tetap.
G6. **Tension 0,9** (elemen ke-9 key) pada key sebelum travel cepat
    (kal8 akhir, kal15 akhir) supaya spline tidak swing mundur dulu.

## Gap + perbaikan per shot (19 beat)

Jarak/skala/kecepatan = terukur spline sekarang. Key usulan format
`[t, x,y,z, tx,ty,tz, fov(,tension)]`, t dari `L.T(i)` kata kunci.

| Kal | Gap vs SZ asli | Perbaikan konkret |
|---|---|---|
| 1 (0–5,66) | Push 1,31× lolos tapi mendarat 1,0 sblm "kacamata" 1,74, lalu pull-back pumping; medium terus 5,7 dtk (SZ: wide→medium→detail dlm 4 dtk) | Key: `[0,2.3,2.15,5.6,-0.2,1.25,0,54]` wide perahu+laut (hero ±30%) → `[L.T(5),0.95,1.78,3.15,-0.32,1.5,0,48]` push mendarat di "kacamata" (skala ±1,5×) → `[L.T(13),1.35,1.72,3.3,0.05,1.3,0,50]` arc kanan pelan TANPA pull-back (jarak tetap ±3,6) membuka anak utk kal2. Fokus: ayah→kacamata pull 0,5 di T(5), `close`. |
| 2 (5,66–8,72) | Skala −24% (mundur) saat aksi mengikat; tangan/kepala anak bukan detail | Push-in ke tangan+kepala anak: `K(2)=[1.7,1.75,2.9,0.35,1.45,0.1,48]`, `M(L.T(23),[1.95,1.62,2.55],[0.5,1.5,0.15],46)` ("sama" 7,46) skala +18%. Fokus pull ayah→kepala anak di T(20) "mengikat", 0,45. |
| 3 (8,72–11,62) | Turun menembus permukaan sudah benar arahnya, tapi skala −16% (menjauh) + cut 11,67 di ekor | Ikuti anak turun sambil push: hapus key TLE(3); `M(L.T(33),[2.75,-1.15,3.55],[0.1,-1.55,-0.4],52)` ("ayahnya" 10,84) lalu langsung key kal4 di T(39). Kamera y menembus 0 di ±10,6 (kata "mengikuti") — permukaan jadi transisi alami, jangan berhenti di atas air. Fokus: anak (fungsi pos) pull 0,7 di T(30) "napas". |
| 4 (11,70–14,38) | Kepala tepi atas, pasir kosong 50%; "tanpa tabung/sirip" tidak dibuktikan kamera (SZ: tiap klaim ada objeknya) | Target naik: `M(L.T(39),[2.9,-2.75,3.6],[-0.2,-1.6,-0.7],52)`, arc kiri ke tombak `M(L.T(40),[2.35,-2.6,3.15],[-0.35,-1.7,-0.6],50)` ("tombak" 13,64) — tombak diagonal foreground bawah-kiri→tengah. Fokus pull ayah→ujung tombak di T(40), 0,45. |
| 5 (14,38–16,72) | Ekor kalimat kamera kabur naik 2,0 m/s ke kal6; fokus di karang belakang ayah | Tahan di ayah, push pelan + ikan foreground lewat dekat lensa (DOF lembut): `K(5)=[2.2,-2.65,3.0,-0.45,-1.65,-0.8,50]`, `M(L.T(47),[2.45,-2.5,2.8],[-0.3,-1.6,-0.7],50)` ("lewat" 16,40). Naik ke kal6 baru mulai di T(49) "Anaknya". Fokus ayah fungsi-pos, `full`. |
| 6 (16,86–19,28) | Arah naik benar, tapi kamera lalu turun lagi −1 m di ekor (reversal) meninggalkan anak | Tilt+rise mengikuti anak sampai permukaan, berhenti di split-level: `M(L.T(53),[3.0,-0.55,3.9],[0.55,-0.75,0],52)` ("dadanya" 17,90), tahan drift di permukaan s.d. T(56). Turun ke ayah = gerak kal7, mulai di "Ayahnya" 19,42 sbg whip-tilt turun 0,5 dtk ber-motion-blur (mbMin 4 sudah ada), bukan drift ekor. Fokus pull ayah→anak di T(50) "naik", 0,5. |
| 7 (19,42–22,28) | Skala +67% tapi karena kamera kabur naik di ekor (putar 22°/dtk); bidikan tidak jadi detail | Push ke bahu ayah sejajar tombak→ikan: `K(7)=[2.3,-2.55,3.2,-0.4,-1.7,-0.9,50]`, `M(L.T(60),[1.95,-2.4,2.7],[-0.55,-1.75,-1.0],47)` ("membidik" 20,62), drift arc 8° s.d. akhir kalimat. Naik ke perahu mulai T(65) "Orang" 22,28. Fokus: ayah→ikan hero di T(61) "ikan", pull 0,45 — satu-satunya pull ke benda bergerak, wajib fungsi `t=>heroFish.position`. |
| 8 (22,28–24,74) | Reaksi anak cuma 1,25 dtk lalu travel 4,0 m/s mencuri shot; skala −46% | Reaksi penuh: `K(8)=[1.95,1.7,2.95,0.55,1.3,0.15,50]`, push 8% ke wajah anak di "latihan" T(69): `M(L.T(69),[2.1,1.66,2.7],[0.58,1.42,0.18],48)`. Travel ke kampung HANYA di celah 24,74 + flash glint kacamata anak (G2): key kampung pertama `K(9)` tetap, lompatan tertutup flash k=1 pada 24,60–24,88, daftarkan cut. Fokus anak, `close`→`full` saat flash. |
| 9 (24,74–27,40) | Kampung tidak pernah wide (SZ: tempat dibuktikan wide dulu); balita kecil di tepi | Wide establishing sesudah flash: `K(9)=[6.4,2.6,4.6,11.5,0.9,-3.4,56]` (jetty+3 rumah+balita, `wide` DOF) → push turun ke balita `M(L.T(78),[8.9,1.5,1.6],[10.45,-0.35,-1.9],52)` ("bisa" 26,80). Fokus pull kampung→balita di T(76) "berenang", 0,6. |
| 10 (27,40–30,66) | Medium datar, peneliti di tepi frame diagram (sheet t29,03) | Arc masuk dari balita ke peneliti+alat: `K(10)=[9.7,2.2,0.9,11.9,1.9,-3.8,52]`, `M(L.T(81),[10.6,2.3,0.2],[12.2,2.05,-3.9],50)` ("menemukan" 28,48) alat menyala di tengah, bukan tepi. Fokus peneliti→alat di T(81), 0,5. |
| 11 (30,66–34,34) | Skala −31% mundur dari detail yang justru harus dibaca; papan memenuhi frame | Push-in detail alat→diagram: `K(11)=[11.3,2.35,0.1,12.9,2.3,-4.6,50]`, `M(L.T(95),[12.15,2.5,-0.7],[13.0,2.55,-4.7],48)` ("dipindai" 32,76) limpa kiri 30–40% tinggi frame, di atas band caption. Fokus alat→limpa kiri di T(93) "limpa", 0,55, `close`. |
| 12 (34,34–37,10) | Twist terbaca tapi limpa kiri terpotong tepi kiri (sheet t35,72), kamera pan kanan mendorongnya keluar; cut 37,17 di ekor | Target geser kiri + mundur sedikit supaya DUA siluet utuh 10–90%: `K(12)=[12.7,2.6,2.2,13.15,2.6,-4.75,54]`, push pelan `M(L.T(103),[13.1,2.62,1.75],[13.2,2.62,-4.75],52)` ("lima" 35,68, limpa membesar di kata itu). Hapus key TLE(12) (G1). Fokus limpa kiri, `close`, tahan ≥1 dtk sesudah "persen" 36,58. |
| 13 (37,22–39,54) | Datang via cut 15 m/s; warga menutupi limpa (sheet t38,38) | Geser kanan BERTAHAP mulai "lebih" 36,58: `M(L.T(106),[13.9,2.55,1.35],[13.75,2.6,-4.75],52)` → `M(L.T(109),[14.7,2.45,0.9],[14.35,2.55,-4.75],50)` ("besar" 37,42) warga kanan frame, limpa kanan terlihat di sampingnya bukan di belakang kepala. Kecepatan span ±1,3 m/s. Fokus pull limpa kiri→limpa kanan/warga di T(108) "Lebih", 0,5. |
| 14 (39,54–42,32) | Skala +2% nyaris diam 2,8 dtk; satu papan ≤2/9 sel gagal | Pull-back bukti: warga+peneliti+diagram satu frame: `K(14)=[14.9,2.7,2.9,13.9,2.35,-4.6,54]`, drift arc kiri `M(L.T(122),[14.2,2.75,3.2],[13.7,2.4,-4.65],54)` ("limpanya" 41,40). Langit/rumah/rak ikan masuk frame (grid terisi). Fokus `full`, warga. |
| 15 (42,32–45,06) | Push +30% benar arah, tapi berakhir cut telanjang; titik merah kecil | Push detail limpa + titik merah membesar foreground: `K(15)=[13.0,2.7,1.6,13.25,2.8,-4.75,50]`, `M(L.T(130),[13.35,2.72,0.9],[13.3,2.82,-4.75],47)` ("merah" 43,74). Dip-to-dark 0,6 dtk mulai "kaya" 44,26, gelap penuh 45,06 (G2), tension 0,9 di key ini. Fokus limpa `close`→gelap. |
| 16 (45,06–48,10) | Cut terdaftar tapi telanjang; ekor naik 3,17 m/s mencuri "tangki cadangan" | Muncul dari gelap di karang (framing sama kal4 supaya loop terbaca): `K(16)=[2.6,-2.7,3.5,-0.35,-1.65,-0.8,52]`, push ke torso+titik merah `M(L.T(136),[2.25,-2.55,2.95],[-0.4,-1.7,-0.7],49)` ("memerasnya" 46,42). Naik sore mulai T(140) "Sore" 48,10, bukan sebelumnya. Fokus ayah→titik merah di T(135) "limpa", 0,45. |
| 17 (48,10–51,06) | Naik sore benar, tapi tidak ada wide payoff tempat; ikan menutupi wajah (sheet t49,58) | Rise+pull-back wide sore lalu push: `M(L.T(143),[3.4,1.6,4.9],[0.1,1.0,0],54)` ("naik" 49,22, perahu+laut+langit sore, `wide`) → `M(L.T(145),[2.2,1.85,3.6],[-0.1,1.35,0],50)` ("membawa" 49,54) ikan di samping wajah, bukan di depan. Fokus ayah+ikan, pull di T(146) "ikan" 0,45. |
| 18 (51,06–53,34) | Push 16% lambat (0,20 m/s), kacamata diangkat tidak jadi detail (SZ payoff prop ≥¼ frame, terbaca ponsel) | Push detail kacamata: `K(18)=[1.5,1.85,3.5,-0.25,1.45,0,50]`, `M(L.T(150),[1.05,1.95,2.75],[0.0,1.95,0.25],46)` ("kacamata" 51,74) kacamata 25–35% tinggi frame di atas band caption, glint kecil di lensa. Fokus pull wajah→kacamata di T(149) "mengangkat", 0,45, `close`. |
| 19 (53,34–56,96) | Drift 0,12 m/s = dead-hold warn terkuat; akhir tidak mirror frame0 persis; gerak berhenti sebelum kata terakhir | Pull-back pelan ke komposisi frame0 BARU (wide kal1) sambil serah terima: `M(L.T(159),[1.9,2.0,4.4],[0.05,1.3,0],52)` ("Rahasianya" kedua 55,20) → `[L.DUR,2.3,2.15,5.6,-0.2,1.25,0,54]` = key frame0 persis (loop). Skala −35% dalam 3,6 dtk ≈10%/dtk, gerak sampai akhir +1,35 dtk sesudah kata terakhir bila DUR diperpanjang. Fokus pull kacamata→wajah anak di T(161) "bersamanya", 0,6, `close`→`full`. |

## Whip / dissolve — keputusan

- **Dissolve: tidak dipakai.** Zip melarang antar-aransemen; SZ asli tidak
  terlihat memakainya. Jangan tambahkan.
- **Whip: hanya 2, keduanya termotivasi + motion blur:** tilt-turun kal6→7
  (anak permukaan → ayah bawah, 0,5 dtk, mulai "Ayahnya") dan tidak ada whip
  lateral. Travel tempat (kal8→9, kal15→16) ditutup flash/dark, bukan whip
  telanjang 4–15 m/s seperti sekarang.
- Semua gerak lain: fly-in/push/arc/rise satu arah per kalimat (G3).

## Kriteria bukti (ronde berikutnya, Colab oleh parent)

1. `render.mjs --camcheck s=.5`: standing none; hard cuts HANYA 24,74 +
   45,06 dan keduanya listed; turn speed maks <60°/dtk di luar whip kal7;
   frame-barely-changes kosong (terutama kal12–14, 18, 19); DOF on 100%.
2. Still side-by-side vs reference-sz (bukan Banjir/Ramen): t0 wide, t1,74
   detail kacamata, t13,64 tombak diagonal, t20,62 bidikan, t23,51 reaksi
   anak utuh, t26,80 kampung wide+balita, t35,72 dua siluet utuh 10–90%,
   t43,74 limpa detail, t49,54 payoff wide, t51,74 kacamata ≥25% frame,
   t56,96 = komposisi t0. Kepala ≤18% kecuali detail; tidak ada kepala/
   prop kunci di band caption 62–76% atau terpotong tepi.
3. Strip 6 fps di 4 sambungan: 10,4–11,7 (turun), 21,8–22,6 (whip-tilt),
   24,4–25,1 (flash), 36,4–37,8 (geser diagram), 44,8–45,4 (dip dark) —
   tidak ada lompatan posisi antar-frame di luar frame tertutup.
4. Push hook terukur still t0 vs t1,74: skala subjek ≥1,15× (target ±1,5×),
   dan jarak kamera-target monoton turun 0→1,74, tidak naik lagi s.d. 3,2.
5. Fokus terbaca di still: foreground/latar lembut, subjek kalimat tajam di
   tiap still kriteria 2; pull tidak mendahului kata kuncinya (cek strip
   ±0,3 dtk di T(5), T(40), T(61), T(93), T(149)).

Belum terbukti setara: semua nilai key di atas usulan terhitung dari spline
sekarang + still sheet, wajib dibuktikan still/camcheck Colab + mata Omar.
