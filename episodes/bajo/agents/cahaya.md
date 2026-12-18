# CAHAYA / WARNA / GRADE — Bajo vs Segment Zero (look_pack)

Tanggal: 19 Des 2026. Agen kategori cahaya. **Tidak ada kode diubah di ronde ini** —
dokumen ini resep nilai persis untuk ronde perbaikan berikutnya.

## Patokan sah dan bukti yang dipakai

- Patokan: `channel/look_pack/film_01..06` (still film Segment Zero asli) +
  `light_01_moods` / `light_02_skies` (papan mood/langit) + aturan engine zip.
  Video Segment Zero asli belum ada (STATUS.md 19 Des 01:00), jadi **tidak ada
  angka gerak/transisi Segment Zero yang diklaim**; transisi dinilai dari aturan
  engine (blend langit/laut tersedia) + logika cahaya.
- `reference-sz/viral_*.mp4` ada di VM tapi belum terverifikasi sebagai Segment
  Zero asli → **tidak dipakai** sebagai patokan di dokumen ini.
- `qa-sidebyside/sheet_bajo_metrics.json` = ronde 1 vs Banjir/Ramen (bukan
  Segment Zero, koreksi Omar 01:00) → angkanya **tidak dipakai**, kecuali sebagai
  catatan sejarah. Angka di bawah diukur ulang dari still R2 Colab
  (`qa-sidebyside/bajo_r2/r2-colab/t*.jpg`, 22 still) dengan
  `channel/tools/lookcheck.mjs` (skala 270×480, sama seperti gate engine).
- Visual: `qa-sidebyside/sheet_bajo_r2_ours.jpg` dibaca frame-by-frame per state.

## Ukuran terukur (lookcheck, mean per state)

| kelompok | median | sat | local | p95 | clipped |
|---|---:|---:|---:|---:|---:|
| **film_01–06 Segment Zero** | **0,464** | **0,369** | **0,053** | **0,758** | **0,15%** |
| Bajo pagi perahu kal1–2,8 (sea_day) | 0,550 | 0,471 | 0,058 | 0,953 | 1,50% |
| Bajo bawah air kal3–7,16 (sea_under) | 0,441 | 0,405 | 0,047 | 0,815 | 0,35% |
| Bajo kampung/diagram kal9–15 (sea_day) | 0,440 | **0,621** | 0,050 | 0,667 | 0,51% |
| Bajo sore kal17–19 (sea_dawn) | 0,411 | 0,408 | 0,058 | 0,933 | 1,77% |

Per still ekstrem: t0.00 median 0,644; t23.51 median 0,627 sat 0,462;
t26.07 sat 0,697; t35.72 sat 0,624 p95 0,584; t55.15 clipped 1,9%.
Mean semua still Bajo lolos gate longgar lookcheck (sat 0,492 local 0,053),
tapi itu gate anti-flat, bukan kesetaraan: **sat mean kita +33% di atas
film_01–06, p95 pagi/sore 0,93–0,95 vs maks film 0,86, clipped 10× lipat.**

Target sesudah perbaikan (per state, bukan mean campuran):
median 0,42–0,50 · sat 0,38–0,46 · local ≥0,052 (bawah air/diagram ≥0,055) ·
p95 0,72–0,86 · clipped ≤0,5%.

---

## GAP 1 (terbesar) — Bawah air: langit badai abu-abu + split permanen = akuarium

Bukti visual sheet R2 t10.17–t20.85, t46.58: sepertiga atas frame abu-abu
berawan seperti langit mendung dilihat dari dalam akuarium, garis permukaan
keras memotong frame, kolom titik cahaya vertikal teratur, pasir pucat
kekuningan mendominasi bawah, air tengah teal jenuh. Karakter terbaca tapi
dunianya tidak menyatu: tiga pita warna bertumpuk (abu / teal / pasir).

Akar masalah di kode (bukan selera):
1. `world/sky_sea.js`: `SKIES.under = { ...SKIES.storm, deep: ... }` — langit
   di atas permukaan saat bawah air adalah preset **storm** (zen .035/.05/.10,
   layer .8, rain .6). Itu sumber abu-abu. Padahal ceritanya pagi cerah.
2. `film.js setLight()`: `W.sea.set({ state: name, split: name === 'sea_under' ? 1 : 0 })`
   — split waterline **menyala sepanjang** bawah air. Di `sets/sea.js` split
   membuang fragmen di bawah garis permukaan layar (discard), jadi permukaan
   selalu jadi garis keras di tengah frame walau kamera sudah 2 m di bawah.
   Split hanya benar saat kamera menembus permukaan.
3. `POST_SEA_UNDER`: `uwDen .026` terlalu lemah (di 4 m hanya ±10% haze,
   8 m ±19%) → tidak ada pemisahan kedalaman; `caust 1.6` terlalu kuat →
   pola zebra terang di pasir; `contrast .8` (di bawah 1 = melembutkan kurva)
   + `sat 1.2` → pasir pucat tapi teal tetap jenuh. `env .9` + sun I 3.6 dari
   atas membuat pasir jadi bidang paling terang di frame (p95 0,80–0,83
   hampir semua dari pasir/permukaan, bukan aktor).
4. Light shafts `sets/sea.js updRays`: 40 strip di sel 10 m, faktor akhir
   `k * .7`, `exp(-d/16)` → kolom vertikal teratur seperti tirai titik.
   Ditambah bubble sprite grid, hasilnya pola mekanis, bukan cahaya air.

Perbaikan persis:
- Preset langit bawah air baru (episode-local, jangan warisi storm). Di
  `film.js` sesudah `SEA.world(...)`, timpa `W.sky.SKIES.under` **sebelum**
  bake ulang `sea_under` (urutan bake di bawah), nilai:
  `zen c3(.02,.32,.52) mid c3(.03,.44,.58) hor c3(.12,.56,.62)
  glow c3(1.3,1.35,1.15) glowAmt .45 disc 0 lit c3(1.15,1.30,1.25)
  sh c3(.10,.34,.44) rim c3(.5,.7,.7) base c3(.2,.5,.55) baseAmt .3
  cover .34 haze .35 rows 1 layer .22 lLit c3(1.05,1.2,1.15)
  lSh c3(.12,.36,.46) lH 1.4 lS .55 lSoft .2 e0 8 e1 26 lHaze .55
  rain 0 rainCol c3(.2,.4,.45) L2 0 seaFar c3(.02,.30,.38) deep c3(.01,.16,.20)`
  (salin field lain dari `day`). Jendela Snell jadi biru-teal terang, bukan abu.
- Split hanya di dekat permukaan: `split = Math.abs(camY) < 0.55 ? 1 : 0`
  dievaluasi tiap frame dari `camAt(ts)[1]`, bukan dari nama state.
  Di kal3 (turun) dan kal6–7/17 (naik) garis muncul lalu hilang; di karang
  (camY −1,7…−2,3) split mati, permukaan jadi bidang terang lembut di atas.
- State `bajo_under` (klon `sea_under`): sun `D(0.28,0.92,-0.18)` (miring dari
  kanan-depan, bukan tegak lurus → bayangan karang berarah), col `[.55,.88,.98]`,
  `I 4.4`, `env .55` (turun dari .9, pasir tidak meledak), fog `['#1d6f7d', .0012]`,
  puppet `key [.72,.92,1.0] amb [.45,.68,.82]` (karakter ikut teal, sekarang
  puppet hampir sama terangnya dengan di darat sehingga melayang di atas air).
- Post under: `expo .94, sat 1.08, contrast 1.06, bloom .30, thr 1.9,
  aoRad .60, aoStr .70, fogMax .35, uwDen .055, uwCol [.015,.20,.24],
  caust .85, vig .30, split .65, shTint [.88,.97,1.06], hiTint [.96,1.02,1.0],
  sharp .55`. uwDen .055 = haze 20% di 4 m, 36% di 8 m: karang belakang
  mundur, aktor depan tetap jernih.
- Shafts: faktor akhir `.7 → .30`, `exp(-d/16) → exp(-d/9)`, lebar strip
  `w = 1.8 + hsh*5.5` (lebih lebar, lebih jarang terasa). Ini edit
  `episodes/bajo/sets/sea.js` (salinan episode, engine pusat tidak disentuh);
  kalau parent melarang edit selain film.js, cukup `uwCol` lebih gelap di atas
  sudah menurunkan shaft ±35% karena warnanya dari `uUwCol*2.2`.
- Pasir/karang (material, koordinasi agen bawah air): pasir jangan bidang
  krem polos — target median bawah frame turun; cukup dari sisi cahaya:
  `env .55` + `expo .94` + caust .85 diperkirakan p95 under 0,815 → ±0,74.

Bukti lolos: still t13.04/t15.55/t20.85/t46.58 tanpa pita abu, tanpa garis
split, sat 0,38–0,44, local ≥0,055, p95 ≤0,82.

## GAP 2 — Kampung/diagram: saturasi listrik 0,62, satu state untuk dua dunia

Bukti: sat kampung mean 0,621 (t26.07 0,697) vs film 0,369 — langit biru
elektrik rata, air di bawah jetty cyan menyala, papan diagram krem datar
mengisi frame (p95 kal12/15 hanya 0,584: tidak ada highlight hidup, papan
emissive rata). Rumah sudah didesaturasi di R2 tapi yang mendominasi frame
adalah langit + air, bukan rumah.

Akar masalah:
1. Kampung memakai state yang sama dengan perahu pagi: `sea_day` =
   `POST_SEA_HARBOUR` (`sat 1.36, contrast 1.3, split .8, vig .28`) — grade
   pelabuhan paling keras di library, dipakai untuk semua kal1–15 kecuali
   bawah air. Tidak ada state kampung.
2. Langit `day`: `zen (.025,.14,.80) mid (.09,.33,1.08) hor (.46,.74,1.28)`,
   awan `lit 1.95` → biru jenuh + awan clip (p95 pagi 0,953, clipped 1,5%).
   Di film_06 langit juga biru jenuh, tapi hanya ±15% frame; di Bajo langit
   + air cyan bisa 60% frame, jadi saturasi total meledak.
3. Air dangkal `shallow .65` + `body (.012,.125,.155)` + `sss (.03,.27,.24)`
   di bawah jetty terbaca cyan neon karena sun I 9.4 + sat 1.36.
4. Papan diagram `emissive #a08c5e × .72` + siluet emissive .22: bidang rata
   tanpa gradasi cahaya; AO tidak bekerja di bidang datar menghadap kamera,
   DOF focus hanya di kal12. Local diagram 0,045–0,050, terendah bersama
   bawah air.

Perbaikan persis — pisah state per dunia (semua klon di film.js, lihat
"Urutan implementasi"):
- `bajo_boat` (kal1–2, 8; dari sea_day): sun tetap `D(.90,.407,-.159)`,
  `I 8.6` (dari 9.4), `env .30`, post `expo .93, sat 1.14, contrast 1.10,
  bloom .22, thr 2.2, rays .14, vig .24, split .70, aoRad .50, aoStr .78,
  fogMax .20, sharp .5, shTint [.94,.97,1.07], hiTint [1.06,1.0,.92]`.
  Target: median ±0,50, sat ±0,44, p95 ±0,86, clipped ≤0,6%.
- `bajo_village` (kal9–15): sun `D(.82,.52,-.24)` (lebih tinggi, bayangan
  jetty tidak menelan frame bawah), col `[1.0,.92,.78]`, `I 8.0`, `env .38`,
  fog `['#bcd6ea', .0016, '#ffe2b8']` (aerial tipis: rumah belakang mundur
  dari langit), post `expo .95, sat 1.00, contrast 1.02, bloom .18, thr 2.4,
  rays 0, vig .22, split .55, aoRad .45, aoStr .72, fogMax .26, fogH .006,
  sharp .55, shTint [.95,.98,1.05], hiTint [1.04,1.0,.94]`.
  Sat post 1.36→1.00 memotong kroma dunia ±26%: sat terukur diperkirakan
  0,62 → ±0,46. Sisanya dari langit/air di bawah.
- Langit day diturunkan highlight-nya (timpa `W.sky.SKIES.day` sebelum bake):
  `hor (.40,.66,1.08), lit (1.55,1.52,1.45), lLit (1.5,1.47,1.4),
  cover .44, haze .26`. Zenith/mid tetap — biru Segment Zero memang jenuh,
  yang dibuang clip awan dan horizon menyala.
- Air kampung: `W.sea.set` tidak punya override warna per state selain
  SEA_STATES; pakai blend state laut `['day','grey',.18]` selama kal9–15
  (body/sss/env turun sedikit, shallow .65→±.53) — atau klon
  `SEA_STATES.village = {...day, shallow:.38, sss:C(.02,.20,.19), env:.68,
  sparkle:.45}` di salinan episode `sets/sea.js`. Pilih klon: bersih,
  tidak menggeser gelombang (Hs/lp sama dengan day).
- Diagram: emissive papan `.72 → .38`, warna papan `#f3e7c8 → #e9dcbc`,
  siluet emissive `.22 → .12`, limpa emissive `.85 → .55`, halo basic
  `#ffd94e` tetap (itu aksen). Papan lalu menerima cahaya matahari + AO
  bingkai, tidak lagi bidang menyala rata; p95 diagram naik dari highlight
  bingkai/langit, bukan dari papan. (Edit `props/bajo_kit.js`, koordinasi
  agen diagram; dari sisi cahaya ini wajib, grade saja tidak bisa
  menciptakan gradasi di bidang emissive.)
- DOF kampung (lihat GAP 4): focus pull ke diagram sejak kal10, bukan kal12.

Bukti lolos: t26.07/t29.03/t35.72/t43.69 sat ≤0,47, p95 0,70–0,85,
local ≥0,055, langit tidak lagi bidang biru rata (awan + haze horizon terbaca).

## GAP 3 — Sore (sea_dawn) bukan sore: abu-abu pucat, matahari di belakang kamera

Bukti sheet t49.58–t55.15: langit abu-merah muda pucat, laut cokelat-abu,
tidak ada pita emas, tidak ada rim hangat; tapi p95 0,933 clipped 1,77%
(awan/horizon clip) dan median turun ke 0,41. Bandingkan `light_01_moods`
kanan-bawah + `light_02_skies` tengah-atas/kanan-bawah: sore Segment Zero =
pita emas di horizon, zenith biru-violet, bayangan biru, rim hangat di subjek.
Kita dapat versi mendungnya.

Akar masalah:
1. Sun `sea_dawn D(0.82,0.21,0.40)` = dari kanan-**belakang** kamera
   (kamera menghadap −Z, sun z +0.40). Glow langit (`hor 2.0/1.45/.9`,
   `glowAmt .65`) ada di belakang kamera, frame melihat sisi berlawanan yang
   abu-biru. State ini dirancang untuk kapal dilihat dari sisi lain
   (demo sea_dawn kamera di x+520 menghadap −x), bukan untuk kamera Bajo.
2. `POST_SEA_DAWN expo 1.06` + hor 2.0 → horizon/awan clip walau frame
   keseluruhan gelap; `env .60` mengisi bayangan jadi abu, membunuh
   kontras biru-violet vs emas; `sat 1.18` tidak cukup karena sumber
   warnanya tidak masuk frame.
3. Shadow `SH_SEA_SHIP half 150, dist 600` (juga sea_under): texel
   300 m/8192 = 36,6 mm vs sea_day 60/8192 = 7,3 mm → bayangan perahu/aktor
   5× lebih kasar/lembut tak berarah di sore dan bawah air. Plus setiap
   `setState` me-reset pusat shadow ke (0,0) dan menimpa
   `setShadow({center:[6,-2],half:26,sunDist:120})` dari film.js — pusat
   yang dimaksud tidak pernah berlaku sesudah switch pertama.

Perbaikan persis — `bajo_dawn` (klon sea_dawn):
- Sun `D(0.68,0.18,-0.62)`: rendah ±11°, dari kanan-**depan**, pita emas +
  sun path masuk frame kanan, kontinuitas arah dengan pagi (sun dari kanan),
  aktor dapat rim kanan. col `[1.0,.76,.50]`, `I 8.4`, `env .40`.
- Sky preset `dawn` ditimpa sebelum bake: `zen (.06,.10,.28) mid (.22,.28,.52)
  hor (1.55,1.02,.58) glow (1.9,1.25,.62) glowAmt .60 disc 26
  lit (1.05,.78,.55) sh (.13,.16,.30) rim (2.0,1.45,.85) base (1.5,.85,.55)
  baseAmt .55 cover .42 haze .34 layer .48 lLit (.55,.45,.42) lSh (.08,.10,.18)
  seaFar (.10,.20,.38) deep (.02,.18,.24)`.
- Post: `expo .96, sat 1.12, contrast 1.10, bloom .30, thr 1.8, rays .18,
  vig .32, split .95, aoRad .50, aoStr .75, fogMax .30, fogH .005,
  shTint [.88,.92,1.12], hiTint [1.12,1.0,.82], sharp .5`.
  Split toning diperkuat: bayangan biru-violet, highlight emas — ini tanda
  tangan light_01.
- Fog `['#8fa0bd', .0009, '#f7c489']`, puppet `key [1.0,.86,.68]
  amb [.66,.72,.98]`.
- Shadow semua state Bajo diseragamkan `SH_SEA_NEAR` versi kecil:
  `{ half: 22, cx: 6, cz: -3, near: 8, far: 180, dist: 120, bias: -.0003,
  normalBias: .025 }` untuk boat/village/dawn; under `{ half: 16, cx: 0,
  cz: -1, near: 6, far: 120, dist: 80, bias: -.0003, normalBias: .02 }`.
  Kampung di x 8–20, perahu di 0: half 22 pusat x6 menutup x −16…28.
  Texel 44/8192 = 5,4 mm, bayangan aktor tajam berarah di semua state.

Bukti lolos: t49.58/t52.20/t55.15 pita emas terbaca di horizon kanan,
zenith biru-violet, median 0,42–0,48, sat 0,40–0,46, p95 ≤0,88,
clipped ≤0,6%, bayangan perahu panjang ke kiri-depan.

## GAP 4 — Transisi cahaya lompat seketika; DOF/bloom/AO tidak diarahkan

Bukti kode `film.js setLight()`: state berganti **instan** di batas kalimat —
kal3 t=8,72 (kamera masih di atas air y≈0,75: dunia jadi teal sebelum
menyelam), kal8 t=22,28 (kamera masih bawah air: dunia jadi siang sebelum
muncul), kal16 t=45,06 (cut terdeklarasi, boleh), kal17 t=48,10 (dawn
instan saat masih naik). Engine sebenarnya mendukung blend penuh:
`W.sky.blend(a,b,u)`, `W.sea.set({state:[a,b,u]})`, post tinggal di-lerp —
film.js tidak memakainya sama sekali. Ini pembeda terbesar dari film
Segment Zero yang kameranya kontinu: cahaya kita berkedip ganti dunia,
kamera mereka mengalir.

Resep transisi (jendela dari timeline.json; u = ss(seg(t,a,b))):
| transisi | jendela | dari → ke | catatan |
|---|---|---|---|
| pagi → bawah air | 9,40–11,00 (kal3) | bajo_boat → bajo_under | mulai saat kamera y≈0,3, selesai sebelum kal4; split on hanya \|camY\|<0,55 |
| bawah air → perahu | 20,90–22,60 (kal7 akhir–kal8) | bajo_under → bajo_boat | anak sudah di perahu, ayah masih bawah: cahaya permukaan dulu, state penuh saat kamera di atas |
| perahu → kampung | 24,20–25,60 (kal8 akhir–kal9) | bajo_boat → bajo_village | grade saja yang bergeser, langit sama: tidak terasa sebagai cut |
| kampung → bawah air | cut kal16 t=45,06 | bajo_village → bajo_under | cut terdeklarasi: instan benar, tapi 0,25 dtk pertama expo .80→.94 (mata menyesuaikan) |
| bawah air → sore | 46,90–48,90 (kal16 akhir–kal17) | bajo_under → bajo_dawn | emas masuk selagi masih di bawah permukaan, penuh saat ayah muncul bawa ikan |

Implementasi blend di film.js (satu fungsi, dipakai semua jendela):
lerp sun dir (normalize), sun col/I, `scene.environmentIntensity`,
fog col/sun/den, semua field numerik post + shTint/hiTint/uwCol,
`W.sky.blend(presetA, presetB, u)`, `W.sea.set({state:[seaA,seaB,u]})`.
Environment PMREM tidak bisa di-lerp: tukar `scene.environment` ke bake
tujuan di u=0,5 (env intensity rendah di semua state baru, lompatan kecil),
atau bake ulang tidak perlu. Di luar jendela: state murni seperti sekarang.
Puppet key/amb juga di-lerp (simpan di definisi state klon).

DOF: focusTrack sekarang 8 key, preset `full` (max 3px, range maks(1.2, .3f),
farK 2.1, sky .3) → di f≈4 m zona tajam 2,8–5,2 m, latar 8–15 m baru blur
sebagian, langit blur 0,9px: hampir semua tajam, tidak ada pemisahan bidang
seperti film_01/04. Tidak ada key kal9, 11, 13–15, 18–19.
Resep key tambahan + preset per beat (field: max, rangeK, rangeMin, farK, nearK, sky):
- kal1 hook: target ayah, `{max:4.5, rangeK:.22, rangeMin:.7, farK:1.5, nearK:.45, sky:.55, pull:.5}` — laut/langit belakang lembut, kacamata tajam.
- kal4–7 bawah air: `{max:5, rangeK:.25, rangeMin:.8, farK:1.3, nearK:.4, sky:.6}` — karang belakang + permukaan blur, aktor lane tajam; ini juga menyembunyikan sisa pola shaft.
- kal9 kampung: `{look:'wide', max:2, rangeMin:2.5, farK:2.2, sky:.35, pull:.7}` establishing.
- kal10–11: focus peneliti→diagram `{max:4.5, rangeK:.2, rangeMin:.6, farK:1.4, sky:.5, pull:.6}` (sekarang baru kal12).
- kal12 twist: pertahankan close, `{max:5, rangeK:.18, rangeMin:.5, farK:1.2, sky:.55}`.
- kal13–15: focus warga/diagram bergantian tiap kalimat `{max:4, rangeK:.22, rangeMin:.6, farK:1.5, sky:.5, pull:.5}`.
- kal17–19 sore: `{max:4.5, rangeK:.22, rangeMin:.7, farK:1.4, nearK:.45, sky:.6, pull:.7}` — horizon emas lembut, payoff kacamata tajam.
Catatan: puppet ikut DOF dari depth-nya (post tidak mengecualikan puppet di
pass DOF), jadi rangeMin jangan <0,5 atau wajah aktor sendiri melunak saat
kamera drift.

Bloom: `thr` default post 3.0 dan tidak ada state sea yang mengaturnya →
bloom .28–.40 praktis hanya kena disc matahari/spekular; emissive diagram
dan halo tidak pernah bloom. Nilai thr per state sudah di resep di atas
(1.8–2.4) + bloom diturunkan .18–.30: highlight hidup tanpa menambah clip.
AO: `aoRad .9 / aoStr .95` di semua state sea terlalu besar untuk skala
perahu/karang (radius 0,9 m) → hitam pekat di bawah jetty/perahu (sheet
t26.07 bawah frame). Nilai baru .45–.60 / .70–.78 per state di atas.
Fog: fogDen day .0005 = 0,7% di 15 m, tidak ada aerial perspective di
kampung; village .0016 + fogMax .26 memberi ±3% di 20 m, ±15% di horizon.

## Urutan implementasi (film.js saja, kecuali 2 edit salinan episode)

1. Di `build()`, **sebelum** `SEA.world(...)`: `await import('./world/states_sea.js')`
   lalu definisikan klon `ctx.L.STATES.bajo_boat/village/under/dawn` dari
   sea_day/sea_day/sea_under/sea_dawn dengan nilai di atas (post = objek baru,
   shadow = objek baru, puppet baru). `SEA.world(ctx,'bajo_boat',...)` —
   skyPreset klon tetap 'day'/'under'/'dawn' supaya bake benar.
   Hati-hati: `states_sea.js` hanya menambah state yang belum ada, klon aman.
2. Timpa `W.sky.SKIES.day/dawn/under` dengan nilai GAP 1–3, lalu bake ulang
   ketiga state (`ctx.setState(s,false,true); W.sky.set(preset); W.sky.bake(s)`)
   seperti pola yang sudah ada di film.js untuk sea_under/sea_dawn, tambah
   bajo_village (preset day, bake terpisah karena env .38).
3. Ganti `setLight(t)` biner dengan tabel jendela transisi GAP 4 + split dari
   camY. State murni di luar jendela.
4. FocusTrack: tambah key/preset GAP 4.
5. Edit salinan episode (bukan engine pusat): `sets/sea.js` klon
   SEA_STATES.village + shaft .30/exp(-d/9); `props/bajo_kit.js` emissive
   diagram. Kalau parent mau film.js murni, dua ini bisa ditunda — tapi
   sat kampung dan papan datar tidak akan tuntas tanpa mereka.

## Bukti lookcheck yang wajib sesudah perbaikan

Still Colab s=1 22 beat yang sama, lalu:
```
node tools/lookcheck.mjs qc/bajo/r3/t*.jpg --ref look_pack/film_06_ship_deck.jpg
```
plus mean per state dihitung seperti tabel di atas (bukan mean campuran).
Lolos cahaya = tiap state di rentang target (median .42–.50, sat .38–.46,
local ≥.052, p95 .72–.86, clipped ≤.5%) **dan** mata: tidak ada pita abu
bawah air, pita emas sore masuk frame, tidak ada kedip state di
t=8,72 / 22,28 / 48,10 (cek still t8.5, t9.2, t10.0, t11.2 dan
t47.5, t48.3, t49.2). Angka saja tidak cukup — sheet side-by-side vs
film_06 + light_01 tetap penentu, penilaian akhir mata Omar.

## Yang tidak diklaim

- Belum setara Segment Zero: resep ini menutup gap cahaya terukur terhadap
  look_pack; tanpa video Segment Zero asli, ritme transisi cahaya mereka
  tidak bisa diverifikasi frame-by-frame.
- Perkiraan hasil (sat 0,62→±0,46 dst) adalah estimasi dari hubungan
  post→terukur, wajib dibuktikan still R3, bukan janji.
