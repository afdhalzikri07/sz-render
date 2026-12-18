# ACTING & EKSPRESI — Bajo vs Segment Zero (audit agen acting, 19 Des 2026)

Sumber dibaca: `STATUS.md`, `story/script_bajo.md` + `design_bajo.md`,
`channel/episodes/bajo/film.js` (301 baris), `channel/engine/cast/acting.js`
(466 baris, sama dengan salinan episode), `cast/figure.js` (EX/exprTrack/stand),
`qa-sidebyside/sheet_bajo_r2_ours.jpg`, `channel/look_pack/char_01..07`
(terutama `char_03_hero_actions.jpg`).
`reference-sz/` ADA tapi isinya `viral_NzyQaEz083Q.mp4` + `viral_t62JpTmUGNs.mp4`
yang menurut STATUS 19 Des 01:00 **belum terverifikasi sebagai Segment Zero asli**
(kandidat di VM ternyata RicksClips/render sendiri) → TIDAK dipakai sebagai
patokan. Patokan acting = look_pack char_* (still SZ asli): tiap pose satu
siluet gestur terbaca (tangan di pinggang + prop terangkat, shrug dua telapak,
berlutut membaca, memikul di bahu, lentera diangkat sambil menatapnya, memberi
surat sambil condong, topi diangkat sambil tertawa), kepala miring, ekspresi
spesifik, prop DI TANGAN. Itu standar yang gagal dicapai film.js sekarang.

## Vonis

Acting Bajo sekarang = **boneka berdiri/berenang di tempat dengan wajah
berganti per kalimat**, bukan aktor. Bukti paling keras:

1. **`cast/acting.js` di-import (`film.js:9`) tapi NOL fungsi dipakai.**
   Semua pose = `R6.stand()` + override tangan konstan, atau `swimPose()`
   buatan sendiri. Library yang menganggur: `over, point, react, nod, give,
   take, handoff, inHand, hold, wave, armsUp, hips, laugh, stance, stepInto,
   tipHat, salute, strike, hop, shake` (+ dari figure: `exprTrack, mixE,
   kneel, sit, mixS`). Contoh pemakaian benar ada di
   `engine/examples/golden-spike/film.js:141-185` — ikuti pola itu.
2. **Ekspresi tidak pernah berubah DI DALAM shot** (syarat ≥1×/shot gagal
   18/19 beat). `fExpr`/`sExpr` = satu nama per rentang kalimat, ganti keras
   di batas kalimat tanpa transisi. Satu-satunya perubahan intra-shot: anak
   kal.8 `think→surprise` di `lineU<.55` — itu pun pop tanpa `exprTrack`.
   Ayah `grin` utuh kal.1–2, anak `smile` utuh kal.3–6 & 9–16, peneliti
   `smile` kal.8–17 kecuali `surprise` kal.12, warga `grin` kecuali kal.13,
   balita `grin` SELAMANYA. `exprTrack` (brow dulu → mulut → mata saat blink
   + head pop, durasi 0,2 dtk) tidak dipakai sama sekali.
3. **Tangan = target konstan sepanjang kalimat, pop di batas kalimat.**
   Tidak ada anticipation/settle/`mix`. Contoh terburuk: tangan peneliti
   `grip [.6,.3,.25]/[.75,.2,.1]` diam **kal.8–17 (±25 dtk)**; warga diam
   kal.8–12 lalu `open` diam kal.13–15; ayah kal.2 dua tangan `p` tetap
   3 dtk penuh (tidak ada gerakan mengikat); kal.18 tangan kanan
   `a:[.45,.25,1.05]` — komponen ketiga positif = KE BAWAH (REST
   `[.07,.17,-1.05]`), jadi tangan ayah di paha sementara kacamata melayang
   naik sendiri ke `[0.15,2.75,0.35]` (sheet t52.20: kacamata melayang di
   atas kepala, tangan tidak menyentuh tali).
4. **Prop tidak pernah di tangan.** `inHand()` tidak dipakai; kacamata =
   `headOf()` perkiraan, tombak = offset+rotasi tetap dari posisi ayah,
   scanner melayang statis di `[12.35,2.2,-3.55]`, ikan tangkapan terbang
   sendiri ke depan wajah ayah. Akibat di sheet: tombak menyilang wajah anak
   (t13.04, t15.55), grip tangan tidak di batang tombak, kal.19 kacamata
   melayang di antara ayah–anak dan anak tidak mengambilnya (t55.15, tangan
   anak menggantung). `contacts()` mengembalikan `[]` (`film.js:299`) —
   framecheck tidak bisa memeriksa kontak tangan↔prop sama sekali.
5. **Arah hadap tidak mengikuti fungsi.** Konvensi rig: `F=(cos yaw,0,sin
   yaw)`, kamera di +Z, yaw π/2 = menghadap kamera, yaw 0 = +X.
   Ayah di perahu yaw 1,35 & anak 1,5 = dua-duanya menghadap kamera, bukan
   saling menghadap saat mengikat kacamata (kal.2). Anak kal.8 menggeleng
   menghadap kamera, bukan menatap air/ayah di bawah. `lookAt` semua aktor
   = titik palsu tetap relatif posisi (`[pos.x+2,pos.y+1.4,pos.z+3]` ayah,
   `[pos.x+1,+1.2,+3]` anak) — tidak pernah menatap ikan, tombak, kacamata,
   scanner, atau lawan main. Kepala tidak pernah mengikuti subjek kalimat.
6. **`swimPose` salah secara anatomi & sama untuk semua.** `lean:.78`
   (45°) = badan duduk miring, bukan horizontal berenang (sheet t13–t20:
   ayah–anak seperti duduk di kursi tak terlihat). Kaki di `pos.x-.55`
   (sumbu dunia −X, mengabaikan yaw) → kaki tidak di belakang sumbu badan.
   Tangan dua-duanya mengayuh simetris `sin(t*3.4)*.25`, kaki `sin(t*7)*.16`
   — ayah, anak, balita identik kecuali amplitudo kick. Tidak ada roll,
   twist, spine, head pitch, fase stroke, beda turun/diam/naik, atau napas.
   Transisi stand→swim di TL(3) dan swim→stand kal.6/17 = pop posisi+pose.
7. **Beat kampung kal.9–15 aktornya figuran beku.** Anak berdiri `smile`
   di dermaga kal.9–17 tanpa satu gestur; balita `swimPose` dewasa di
   y=−1,05 (tenggelam di bawah dermaga, bukan mengapung di permukaan,
   sheet t26.07) sepanjang kal.8–17; peneliti tidak memindai siapa pun
   (warga di x=14,55, scanner di x=12,35, diagram di antaranya — tidak ada
   yang menyentuh siapa pun); tidak ada `point`/`react` saat twist kal.12.
   Warga memakai `farmer_sweater` (topi musim dingin + sweater Nordik) —
   identitas visual salah untuk warga Bajo/tetangga darat, dan satu aktor
   yang sama dipakai ambigu untuk "tetangga darat" kal.13 dan "Bajo tidak
   menyelam" kal.14 tanpa pembeda acting.

## Kontrak perbaikan global (berlaku semua beat, sebelum tabel)

- **Ekspresi:** ganti ternary `fExpr/sExpr` dengan `R6.exprTrack(keys, seed)`
  per aktor; kunci di waktu kata (timeline.json), durasi 0,18–0,25 dtk.
  Minimal 1 perubahan bermakna per beat per aktor yang terlihat (tabel).
  Blink tetap dari exprTrack; hapus `blink` manual di helper `E()`.
- **Gestur:** semua override tangan lewat `A.over(S, gestur)` dengan envelope
  `env(u,a,b)=ss(seg(...))*(1-ss(seg(...)))` (pola `acting.js`), bukan target
  konstan. Tiap gestur: anticipation 0,15–0,3 dtk → aksi pada kata kunci →
  settle. Tidak ada pop antar-kalimat: pose akhir kalimat N = pose awal N+1
  atau di-`mix` 0,25 dtk (`hands:{mix:[A,B,u]}` / `R6.mixS`).
- **Gaze:** `lookAt` = titik subjek kalimat yang sebenarnya (wajah lawan,
  ikan hero, ujung tombak, layar scanner, limpa diagram, kacamata di tangan).
  Kepala mengikuti; badan yaw mengikuti fungsi (nilai per beat di tabel).
- **Prop di tangan:** kacamata/tombak/scanner/ikan dipegang via `A.inHand()`
  sesudah `draw()`, atau tangan `grip` dengan `bar` = sumbu prop (pola
  `strike`). Isi `contacts()` dengan pasangan tangan↔prop aktif per beat
  (format contoh golden-spike:129) supaya framecheck memeriksa kontak.
  Origin prop sudah benar: tombak origin di grip, kacamata origin tengah.
- **`swimPose` v2** (ganti total): parameter `{lean, kickHz, kickAmp, stroke,
  rollAmp, headPitch}`; kaki di belakang sumbu badan `pos − F(yaw)*.55 ±
  L(yaw)*.14`, `ank` langsung (bukan `p` yang di-solve sebagai pijakan);
  `lean` turun 1,35 / jelajah 1,2 / diam membidik 1,05 / naik 0,55→0,25;
  roll `sin(t*kickHz*π)*.06`, twist berlawanan tangan; tangan ayah: kanan
  grip tombak tetap, kiri stroke lambat; anak: dua tangan breaststroke
  (buka–tutup) + kick cepat; balita: dog-paddle tegak `lean:.35`, kepala
  di atas air. Dada napas: `bob` + `crouch` berdenyut hanya di permukaan.
- **Reaksi berantai:** tiap event (ikan lewat, twist, ikan terangkat) aktor
  lain `A.react(S,kind,t,t0+{1,2,3}/30,{k})` beda jenis & beda delay —
  persis aturan golden-spike. Jangan semua aktor bereaksi sama/serentak.

## Tabel per kalimat: sekarang → target → perbaikan persis

Waktu = kata kunci dari timeline.json. `u` = `lineU(t,n)`.

| Kal. (kata kunci) | Acting sekarang | Target setara SZ | Perbaikan fungsi/nilai persis |
|---|---|---|---|
| 1. "kacamata kayu" 1,74–2,66; "di bawah air" 5,18–5,66 | Ayah+anak stand yaw 1,35/1,5 menghadap kamera, tangan menggantung, `grin`+`smile` utuh 5,7 dtk. Kacamata sudah di dahi, tidak disentuh. | Hook aktor: ayah menatap kamera → menyentuh kacamata pada kata "kacamata" → menunduk ke air pada "di bawah air"; anak menatap ayah kagum. Satu siluet: tangan di kacamata. | Ayah yaw 1,25; `over(S,A.tipHat(env(u,.28,.62),{side:'R',brim:.5}))` diadaptasi menyentuh rim kacamata (head target `[1.0,.3,.35]`), lalu `head:{pitch:-.38}` + `lookAt:[0.2,-0.6,1.2]` (air) mulai 5,18. Ekspresi ayah `proud→calm` @5,18; anak yaw 2,75 (menghadap ayah), `lookAt` wajah ayah, `smile→surprise` @3,9 ("lima jam"), tangan `chest:[.22,.1,-.15] open` terangkat kecil. |
| 2. "mengikat" 6,52–6,84; "kepala anaknya" 7,94–8,72 | Tangan ayah `p:[0.62,1.62,0.28]/[0.95,1.66,0.05]` BEKU 3 dtk; dua-duanya menghadap kamera; kacamata anak muncul di kepala sejak TL(2). Sheet t7.19: tangan dekat kepala anak tapi kacamata di dahi, tidak ada ikatan. | Ayah condong ke anak, dua tangan bekerja mengikat tali (tarik–silang–kencangkan pada "mengikat"), anak diam menunduk percaya lalu mendongak. Kontak tangan↔tali terlihat. | Ayah yaw 0,35, `lean:.32`, anak yaw 2,8 `head:{pitch:-.3}`. Tangan ayah target `p` beranimasi mengelilingi kepala anak (pusat ≈`[0.62,1.78,0.3]`): fase tarik u .1–.35 tangan melebar ±.16, silang u .35–.6 (L/R bertukar z), kencang u .6–.8 `kind:'grip'` + `nod(u,{n:1,amp:.1})` ayah. Kacamata anak baru turun dari dahi ke mata u .55–.8 mengikuti tangan. Ekspresi ayah `calm→smile` @7,94; anak `worry→grin` @8,22. `contacts`: tangan ayah↔tali kacamata anak. |
| 3. "menarik napas" 9,22–10,0; "turun" 11,22–11,62 | Tidak ada tarik napas; pop stand→swimPose di TL(3), ayah–anak turun serentak pose sama, `smile` utuh. | Anak menarik napas besar (dada naik, pipi kembung) → ayah turun dulu → anak menyusul ragu lalu berani. Kontras napas ditanam di sini. | Kal.3a (9,22–10,0) anak tetap di perahu: `crouch:.972→1.0`, `bob:+.03`, tangan `chest:[.18,.16,-.3] open` naik, ekspresi `puff` (mopen .34) → tahan `calm` @10,12. Ayah turun u .35–1, anak mulai u .55 (delay .5 dtk) via `mixS(stand,swimV2,ss)` 0,4 dtk, `lean` 0,3→1,35. Kick anak pertama besar pada "turun" 11,22: `kickAmp:.22` 2 tendangan lalu `.16`. Ekspresi anak `calm→effort` @11,22; ayah `smile→calm`. `lookAt` anak = punggung ayah. |
| 4. "tabung" 11,92; "sirip" 12,8; "tombak kayu" 13,64–14,38 | Dua-duanya swimPose identik; tombak menyilang wajah anak; tidak ada gestur daftar alat; `smile` utuh. | Daftar alat dibaca tubuh: ayah menepuk punggung kosong (tanpa tabung) → menendang kaki polos (tanpa sirip) → mengangkat tombak (hanya ini). Anak meniru menepuk punggungnya. | Ayah tangan kiri `chest:[-.05,.28,-.1] open` menepuk bahu/punggung @11,92 (env .1–.3), kick diperbesar 1× @12,8, tangan kanan angkat tombak `a:[.9,.2,-.55] grip` @13,64 + `lookAt` ujung tombak. Tombak via `inHand(father,'R',spear,S,{tilt:-.5})`, sumbu menjauhi anak (z −.35 dari ayah). Anak meniru tepuk @12,1 (delay 3 frame, `react` manual), ekspresi anak `surprise→grin` @13,64; ayah `calm→proud` @14,02. |
| 5. "diam menunggu" 15,54–16,18; "ikan lewat" 16,18–16,72 | Ayah kick .25 tetap bergerak, tangan kiri `open` beku, `calm` utuh; ikan lewat tanpa dilirik; anak mengayuh `smile` di samping. | Diam yang hidup: ayah membeku terarah (hanya mata/kepala mengikuti ikan), anak belajar diam meniru. Ketegangan sebelum kal.7. | Ayah `kickAmp:.04, kickHz:2.2`, tangan kiri menahan karang `grip p` di batu (kontak!), `lookAt`=posisi heroFish tiap frame (kepala tracking), ekspresi `calm→{open:.45,squint:.35,browTilt:.4,smile:0}` @16,18 (fokus). Anak berhenti mengayuh u .3, tangan `chest` rapat, `lookAt` ikan lalu ayah, `smile→surprise` @16,4. Gelembung dari hidung ayah berhenti (napas ditahan). |
| 6. "naik lebih dulu" 17,16–17,9; "mencari udara" 18,44–19,28 | Anak naik pose swim sama, `puff` utuh, pop jadi stand di u≥.75; ayah di bawah `grin` (salah emosi); tidak ada gasp/pegangan perahu. | Anak panik naik, menembus permukaan, megap-megap pegangan tepi perahu; ayah tetap tenang di bawah — kontras napas = inti cerita. | Anak `lean:1,2→0,3`, stroke cepat `kickHz:4.2,kickAmp:.2`, tangan bergantian meraih ke atas `a:[.7,.3,-1.1] open`; di permukaan (u≈.68) `react(S,'gasp',t,tSurf,{k:1})` + tangan `grip bar` tepi perahu, dada heave `bob:sin(t*7)*.025` meluruh, ekspresi `effort→puff→tired` @18,44/@18,9. Ayah `calm` (bukan grin), `lookAt` anak naik, `nod` kecil @17,9, kick tetap .04. |
| 7. "membidik ikan" 20,62–21,34 | Ayah `effort` utuh, tangan kanan beku, tombak offset tetap tidak sejajar ikan; anak di perahu `surprise` menatap kamera. | Membidik = proses: tombak ditarik ke belakang (anticipation), badan memutar mengikuti ikan, tahan napas, ujung tombak sejajar ikan pada "membidik". Belum menusuk (ikan untuk kal.17). | Ayah yaw 2,35 (menghadap −X arah ikan), `twist:.35→.1`, tangan kanan menarik tombak `a:[.55,.35,-.2]→[1.0,.15,-.35] grip` u .15–.7, tangan kiri menunjuk arah `A.point(heroFish.pos,{side:'L',k:env})`, `lookAt`=ikan, ekspresi `calm→effort` @20,62, tahan (kick .03). Tombak `inHand` + rotasi sumbu ke ikan. Anak di perahu condong `lean:.4` menatap air `lookAt:[−0.5,−2.3,−0.5]`, tangan grip tepi perahu, `surprise→worry` @21,34. |
| 8. "mengira" 22,56; "latihan" 23,7–24,16 | Anak geleng yaw ±.14 menghadap kamera, tangan `open` rendah beku, `think→surprise` pop. Ayah hilang (benar, tapi anak tidak menatap air). | Dugaan penonton dimainkan anak: menatap air kagum → menggeleng "pasti latihan" → menepuk dadanya sendiri membandingkan. | Anak yaw 1,9 condong ke air `lean:.38`, `lookAt` titik ayah di bawah; geleng = `head:{yaw:sin((t−22.56)*6)*.22*env}` @22,56–23,7; tangan kanan menepuk dada `chest:[.2,.05,-.25] open` 2× @23,7; ekspresi via exprTrack `surprise→think` @22,92 → `smile` @24,16. Tangan kiri tetap grip tepi perahu (kontinuitas kal.7). |
| 9. "berenang" 26,1–26,48; "sebelum bisa berjalan" 26,48–27,4 | Balita swimPose dewasa tenggelam y=−1,05 `grin`; anak berdiri beku di dermaga; peneliti+warga sudah berdiri beku di latar. | Balita mengapung di permukaan ditopang tangan warga/ibu, kaki menendang, lalu diangkat berdiri goyah (belum bisa jalan) — lelucon visual terbaca bisu. | Balita pos y=−0,32 (kepala+dada di atas air), `lean:.35`, dog-paddle `kickHz:5,kickAmp:.1`, ekspresi `grin→laugh` @26,1 (`A.laugh(t,{k:env})` tanpa belly). Warga berlutut di dermaga `R6.kneel(G,pos,1.9,k)` tangan menopang balita `p` di ketiak balita (kontak), `lookAt` balita, `smile→grin`. Anak (di dermaga) `A.wave(t,{side:'R',low:true})` ke balita + `react 'cheer' k:.5` @26,48. Peneliti BELUM masuk frame/berdiri di belakang rumah (jangan beku 25 dtk). |
| 10. "peneliti menemukan" 28,16–28,86; "tidak bisa dilatih" 29,54–30,66 | Peneliti `smile` beku tangan grip kosong; scanner melayang; tidak ada momen "menemukan". | Peneliti masuk membawa scanner, menyalakannya pada "menemukan", menatap layar → kaget; warga menoleh. | Peneliti `A.walk` masuk 2 langkah dari x=10,6→11,9 kal.10a (`stepInto` ke `A.stance`), scanner `A.hold({side:'R',at:[.3,.05,-.2]})`+`inHand`. @28,48 tekan tombol: tangan kiri `point` ke scanner, kepala menunduk `lookAt` layar, ekspresi `smile→surprise` @28,86; @29,54 geleng kecil + `A.nod` terbalik (head yaw ±.15) "tidak bisa dilatih", `surprise→think`. Warga `react 'lean'` @28,86+2/30 menatap scanner. |
| 11. "dipindai satu per satu" 32,76–34,34 | Scanner statis, peneliti+warga beku, anak beku; tidak ada sapuan pindai, tidak ada antrean. | Sapuan scanner di perut warga (2 sapuan = "satu per satu"), warga menahan baju/napas, anak berikutnya maju antre. | Peneliti yaw 0,5 menghadap warga, scanner di tangan kanan menyapu `p` busur di depan perut warga: sapuan 1 @32,76–33,46, sapuan 2 @33,86–34,34 (target warga lalu anak yang maju `stepInto` ke x=13,6). Warga tangan mengangkat ujung baju `chest:[.15,.2,-.05] grip`, `lookAt` scanner, ekspresi `grin→worry→grin`. Peneliti `lookAt` layar tiap sapuan, `calm→smile`. Kontak: scanner↔perut (jarak .12 m, daftarkan di contacts). |
| 12. "lima puluh persen" 35,68–36,58; "lebih besar" 36,58–37,1 | Peneliti `surprise` utuh beku; warga `grin`; anak `smile`; diagram membesar tanpa ditunjuk siapa pun. TWIST tanpa reaksi aktor = gagal terbesar beat ini. | Twist dimainkan: peneliti menunjuk limpa yang membesar, warga gasp pegang perutnya, anak melompat kagum. Tiga reaksi beda, berantai 1–3 frame. | @35,68 peneliti `A.point(diagramLimpa,{side:'R'})` + `react 'lean' k:.8`, ekspresi `surprise→grin` @36,58. Warga `react 'gasp' t0=35.68+2/30`, tangan ke perut sendiri `chest:[.2,.12,-.3] open`, `grin→surprise`. Anak `react 'jump' t0=35.68+3/30` + `armsUp(env)` , `surprise→laugh`. Semua `lookAt` limpa diagram. |
| 13. "tetangga darat" 37,96–38,62; "tidak menyelam" 38,78–39,54 | Warga (yang sama) `surprise` tangan `open` beku; peneliti `smile` beku. | Tetangga darat = aktor/pose beda: berdiri di tanah kering, tangan di pinggang bangga → bingung limpa kecil → menggeleng tidak menyelam. | Pakai aktor warga kedua ATAU warga sama tapi ganti pose total + posisi sisi diagram kanan: `A.hips()` @37,96 `proud`, lalu `react 'flinch' k:.6` @38,32 saat garis ukur berhenti, tangan `open` shrug (pola char_03 pose 3: `chest:[.1,.42,-.55] open` dua tangan) @38,78, geleng `head yaw ±.2` @39,02, ekspresi `proud→worry`. Peneliti `point` limpa kecil, `smile→calm`. Anak menatap tetangga, `think`. |
| 14. "tidak menyelam pun" 40,44–41,22; "tetap besar" 41,76–42,32 | Warga `grin` tangan `open` beku (pose sama kal.13); tidak ada penegasan "pun". | Warga Bajo non-penyelam: duduk santai di dermaga (jelas tidak menyelam), peneliti memindai → tetap besar → warga mengangkat bahu bangga. | Warga `R6.sit(G,pos,.45)` di tepi dermaga kaki menggantung menendang pelan, tangan `hips`→ scanner sapuan peneliti @40,64; @41,76 warga `armsUp(env(u,.55,.9))` kecil + `laugh`, ekspresi `calm→grin→laugh`. Peneliti `surprise→nod(u,{n:2,amp:.14})` @41,4. Anak `react 'cheer' k:.6` @42,02. Pose duduk vs berdiri kal.13 = pembeda "tidak menyelam" terbaca. |
| 15. "menyimpan sel darah merah" 42,88–44,08; "kaya oksigen" 44,26–45,06 | Semua beku (`grin/smile`), diagram berdenyut sendiri. Kalimat mekanisme tanpa aktor = papan gelap (keluhan STATUS). | Peneliti menjelaskan dengan tangan: menangkup "menyimpan", titik merah mengalir mengikuti jarinya; warga bernapas dalam meniru. | Peneliti dua tangan menangkup di depan dada `chest:[.3,.12,-.2] open` @42,88 → `point` mengikuti titik merah diagram @43,74–44,58 (target bergerak), ekspresi `calm→smile`. Warga tangan di dada bernapas `bob:sin(t*2.4)*.02`, `puff→calm` @44,58. Anak meniru menangkup delay 3 frame. `lookAt` semua ke diagram. |
| 16. "memerasnya" 46,42–47,0; "tangki cadangan" 47,2–48,1 | Ayah `puff` (salah: harus tenang), titik merah mengorbit torso, tangan grip tombak beku, tidak menyentuh sisi tubuh. | Mekanisme di tubuh ayah: tangan kiri menekan sisi perut (limpa memeras) pada "memerasnya", lalu ayah rileks meluncur — tangki bekerja, napas tenang. | Ayah `calm` utuh→`smile` @47,74; tangan kiri `chest:[.12,.24,-.38] open` menekan sisi kiri @46,42 (env .3–.65, tekan 2× mengikuti squeeze diagram), badan `roll:.08` + `twist:.12` saat menekan, lalu luncur `lean:1,2`, kick pelan kuat `kickHz:2.6,kickAmp:.18`. Titik merah mengalir dari titik tekan tangan ke dada (bukan orbit). Tombak tetap grip kanan `inHand`. |
| 17. "naik membawa ikan" 49,22–50,22; "keluarganya" 50,4–51,06 | Ayah pop stand di perahu `grin`, ikan terbang ke wajahnya, tangan `grip/fist` ke bawah; anak `grin` beku tidak menyambut. | Ayah muncul dari air mengangkat ikan tinggi (siluet char_03 pose 2), anak bersorak meraih ikan, ayah menyerahkan ke anak. | Ayah muncul `mixS(swimV2 lean .4, stand, ss)` u .1–.45, ikan `inHand(father,'L',catchFish)` terangkat `a:[.5,.3,-1.15] grip` @49,88, ekspresi `effort→grin`, `react` shake air: `head tilt sin(t*18)*.06` meluruh u .45–.65. Anak `react 'cheer' t0=49.88+2/30` + `wave`→ dua tangan meraih `chest:[.4,.15,-.6] open`, `surprise→laugh`. @50,4 ayah `A.give(u2,{to:A.handoff(F_BOAT,S_BOAT,{h:1.35}),side:'L'})`, anak `A.take(u2,{to:sama,side:'R'})` — ikan berpindah tangan, kontak terdaftar. |
| 18. "mengangkat kacamata" 51,3–52,14; "dari wajahnya" 52,82–53,34 | Tangan kanan ke bawah, kacamata melayang naik sendiri ke atas kepala, `proud` utuh, anak beku. Payoff benda tanpa kontak tangan. | Tangan benar-benar mengangkat kacamata dari wajah ke dahi/atas kepala, mata ayah terpejam lega lalu terbuka menatap anak. | Ayah tangan kanan `head:[1.05,.35,.1] grip` menyentuh rim @51,3 → angkat mengikuti kacamata `inHand` fase ini (kacamata origin di grip tangan, bukan headOf) ke `head:[.55,.3,1.15]` @52,14 → tahan. Ekspresi `grin→{squint:.8,smile:.7}` @51,74 (lega) → `proud` @52,82, `head:{pitch:.18→-.05}`. Anak `lookAt` kacamata, `smile→surprise` @52,14, tangan terangkat separuh. Komposisi = frame 0 (loop). |
| 19. "bukan di kacamata" 54,08–55,04; "lahir bersamanya" 55,98–56,96 | Ayah `proud` beku, tangan `p` ke dada anak, kacamata melayang ke kepala anak, anak tangan menggantung `grin`. | Penutup dua klausa dua gestur: geleng + kacamata diturunkan "bukan di sini" → tangan ayah ke dada anak / serahkan kacamata "lahir bersamanya", anak menerima + mengangguk. | Klausa 1: ayah geleng `head yaw sin* .18` @54,08, kacamata di tangan kanan diturunkan `chest:[.35,.1,-.3] grip`, ekspresi `proud→calm`. Klausa 2: `A.give(seg(t,55.2,56.6),{to:A.handoff(F_BOAT,S_BOAT,{h:1.45}),side:'R'})` + tangan kiri ayah ke dada anak `p:[0.5,1.35,0.3] open` @55,98; anak `A.take(seg sama,{side:'L'})` lalu pasang kacamata ke dahinya sendiri (tangan `head:[1.0,.3,.6]`), `nod(u,{n:1,amp:.16})` @56,44, ekspresi anak `surprise→grin`, ayah `calm→smile`. Frame akhir ≈ frame 0 tapi kacamata di anak = loop bermakna. |

## Library: yang wajib dipakai vs jangan dipaksa

- **Wajib masuk:** `over` (semua gestur), `point` (kal.7,10,12,13,15),
  `react` gasp/lean/jump/cheer/flinch (kal.6,9,10,12,13,14,17), `give/take/
  handoff/inHand/hold` (ikan kal.17, kacamata kal.18–19, scanner kal.10–11,
  tombak kal.4–7,16), `nod` (kal.2,14,19), `wave`+`armsUp` (kal.9,12,14,17),
  `hips` (kal.13), `laugh` (kal.9,14,17), `tipHat`→adaptasi kacamata
  (kal.1,18), `stance/stepInto/walk` (peneliti masuk kal.10, antre kal.11),
  `exprTrack/mixE/kneel/sit/mixS` dari figure (kal.9 kneel, kal.14 sit).
- **Jangan dipaksa:** `run, climb, hopOn, load, leanOut, slipHang, yankBack,
  salute, yell, drink, toast, pocket, strike` (strike hanya pola fase
  anticipation→action→settle untuk bidikan kal.7, bukan fungsi utuh),
  `talkE` (VO narator, aktor tidak bicara). Memakai semua fungsi bukan
  tujuan; memakai fungsi yang tepat per kata kunci adalah tujuannya.

## Urutan pengerjaan (dampak terbesar dulu)

1. `exprTrack` + gaze `lookAt` subjek + envelope gestur (menghidupkan 19/19
   beat sekaligus; tanpa ini perbaikan lain tetap terlihat beku).
2. Kontak prop: `inHand` tombak/kacamata/scanner/ikan + isi `contacts()`
   (payoff kal.2,17,18,19 dan bidikan kal.7 bergantung ini).
3. `swimPose` v2 + transisi `mixS` (kal.3–7,16; siluet bawah air sekarang
   salah anatomi).
4. Reaksi berantai kampung kal.9–15 (twist kal.12 tanpa reaksi = momen
   terbesar film terbuang).

Verifikasi tiap langkah: still per kata kunci di tabel (bukan tengah
kalimat) + framecheck contacts hijau + cek 3 still/shot (awal–kata kunci–
akhir) menunjukkan ekspresi berubah ≥1× dan tangan menyentuh prop.
