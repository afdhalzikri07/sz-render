# Camera plan — Bajo (camera stop Omar)

Satu ide kamera: **kamera mengikuti napas** — turun menembus permukaan bersama
ayah, tinggal di bawah saat anak naik, pindah ke kampung/diagram, kembali ke
karang, naik sore hari ke komposisi frame 0. Satu spline kontinu; satu cut
terdeklarasi (kalimat 16, kampung→karang). DOF di semua shot (focusTrack),
caption engine 1–2 kata y≈70%. Durasi 57,17 dtk, 19 kalimat, 19 shot-beat
(beat median ±3,0 dtk — lebih rapat dari Banjir 4,5, dekat Ramen yang rapat).

Perintah Omar 21:38: tiap shot dibandingkan side-by-side frame-by-frame dengan
referensi. Kolom terakhir = still pembanding + angka REFERENCE_BIBLE yang dituju.

| Kal | Waktu | Kamera → subjek (kepala %) | Event kata kunci | Fokus | Referensi pembanding + angka dituju |
|---|---|---|---|---|---|
| 1 | 0,00–5,66 | Medium perahu, push-in cepat 1 dtk pertama → ayah+kacamata kayu (kepala ±14%) | menoleh, kacamata terbaca di "kacamata kayu" 1,74 | ayah | stills_banjir/t0.jpg + t0.5.jpg — hero ±51% frame, benda kalimat 1, push ≥1,15×/1dtk, caption y68–71% |
| 2 | 5,66–8,72 | Geser kanan dekat → tangan ayah + kepala anak | ikatan dikencangkan di "mengikat" | anak | stills_banjir/t6.jpg — dua figur utuh 10–90%, kepala ≤18% |
| 3 | 8,72–11,62 | Ikut turun menembus permukaan (sea_day→sea_under) | tendangan pertama di "turun" | ayah→bawah | stills_ramen/t8.jpg — gerak tiap frame, MAD median 7–16, 0 diam |
| 4 | 11,70–14,38 | Lebar bawah air, dua tokoh + tombak, karang 3 lapis | tombak terangkat di "tombak kayu" | ayah | look_pack/film_06_ship_deck.jpg — figur di dunia 3D, langit/laut jenuh, sat 0,38–0,55 |
| 5 | 14,38–16,72 | Medium ayah diam di karang, ikan foreground lewat | ikan melintas di "ikan lewat" | ayah | stills_banjir/t12.jpg — foreground lembut, aksi tengah, latar jauh |
| 6 | 16,86–19,28 | Tarik naik mengikuti anak, ayah tetap bawah | anak menembus permukaan di "naik lebih dulu" | anak | stills_banjir/t17.8.jpg — whip/gerak terarah, bukan cut |
| 7 | 19,42–22,28 | Medium ayah membidik, ikan hero lewat | ujung tombak sejajar ikan di "membidik" | ayah | stills_ramen/t20.jpg — wajah di luar band caption 62–76% |
| 8 | 22,28–24,74 | Naik ke perahu, anak menatap air | geleng kecil di "latihan" | anak | stills_banjir/t22.jpg — beat 3–4,5 dtk, ekspresi terbaca ponsel |
| 9 | 24,74–27,40 | Travel ke kampung, balita berenang samping jetty | balita mengapung di "sebelum bisa berjalan" | balita | stills_banjir/t26.jpg — dunia 3 lapis, grid 3×3 tanpa sel kosong |
| 10 | 27,40–30,66 | Medium peneliti + alat pindai menyala | alat menyala di "menemukan" | peneliti | stills_ramen/t26.jpg — subjek 10–90%, kepala 12–15% |
| 11 | 30,66–34,34 | Dekat alat pindai + diagram mulai terlihat | layar limpa di "dipindai" | diagram | stills_ramen/t32.jpg — detail twist 24–60% frame, terbaca ≥1 dtk |
| 12 | 34,34–37,10 | Diagram dua siluet, push-in pelan | limpa kiri membesar 1,5× di "lima puluh persen" 35,68 | limpa (close) | stills_banjir/t32.jpg + t38.jpg — twist di ±65%, detail di atas band caption |
| 13 | 37,22–39,54 | Geser kanan: siluet tetangga + warga | penggaris berhenti di "lebih besar" | warga | stills_banjir/t38.jpg — perbandingan terbaca mute |
| 14 | 39,54–42,32 | Lebar warga + diagram sama frame | limpa tetap besar di "tetap besar" | warga | stills_banjir/t44.jpg — satu material ≤2/9 sel grid |
| 15 | 42,32–45,06 | Diagram dekat, titik merah berdenyut | denyut di "kaya oksigen" | limpa (close) | stills_ramen/t44.jpg — DOF on, foreground lembut |
| 16 | 45,06–48,10 | CUT terdeklarasi → bawah air ayah, titik merah mengalir di tubuh | limpa memeras di "tangki cadangan" | ayah | stills_banjir/t46.2.jpg — cut terdaftar alasan, MAD p90 <30 di luar cut |
| 17 | 48,10–51,06 | Naik sore (sea_dawn), ayah naik bawa ikan, anak menyambut | ikan terangkat di "membawa ikan" | ayah+ikan | stills_banjir/t50.jpg — payoff hero ≥25% frame |
| 18 | 51,06–53,34 | Komposisi frame 0, push-in | kacamata diangkat di "mengangkat" | ayah | stills_banjir/t50.jpg + t0.jpg — loop benda sama, hero ≥¼ frame |
| 19 | 53,34–56,96 | Drift pelan, kacamata diserahkan ke anak | serah terima di kata terakhir | ayah+anak | stills_banjir/t53.jpg — ≤5 dtk sesudah payoff, gerak sampai akhir |

Cuts: 1 — kalimat 16 (45,06) kampung→karang, alasan di film.js.
noDof: tidak ada.

## 3 still fokus camera stop + look frame (dirender parent di Colab T4)
1. Hook/look frame t=0,5 (ayah+kacamata, perahu, laut) — fokus ayah.
2. Twist t=36,0 (diagram limpa membesar di "persen") — fokus limpa close.
3. Payoff t=52,0 (kacamata diangkat, komposisi frame 0) — fokus ayah.
Perintah persis (di Colab, folder channel hasil bundle episode):
```
CHROME_PATH=/usr/bin/google-chrome node tools/render.mjs episodes/bajo/index.html --q "s=1" --stills "0,0.5,1,36,52" --dir qc/bajo/camera-stop
node tools/grid.mjs qc/bajo/camera-stop/*.jpg
node tools/sheet.mjs qc/bajo/camera-stop/side_by_side.jpg qc/bajo/camera-stop/t0.50.jpg ../reference/stills_banjir/t0.5.jpg qc/bajo/camera-stop/t36.00.jpg ../reference/stills_banjir/t38.jpg qc/bajo/camera-stop/t52.00.jpg ../reference/stills_banjir/t50.jpg
node tools/lookcheck.mjs qc/bajo/camera-stop/t0.50.jpg qc/bajo/camera-stop/t36.00.jpg qc/bajo/camera-stop/t52.00.jpg --ref episodes/bajo/refs/film_06_ship_deck.jpg
```
(path referensi disesuaikan lokasi bundle di Colab; still t=0 dan t=1 untuk ukur push-in ≥1,15×.)

## Risiko visual jujur
1. Gate zip belum lolos: style anchor provisional pack-only, belum approval
   Omar (gate.mjs gagal 2 baris itu saja). Tanpa target gambar episode,
   kampung/diagram bisa kurang setia look — ronde catatan hook mungkin lebih.
2. sets/harbour.js tidak dipasang utuh: galangan kapal 1930-an salah dunia
   untuk kampung Bajo; jetty+rumah panggung dibangun modul episode, dressing
   harbour_life (camar) + sail_kit (crate) dipakai. Kepadatan kampung harus
   dinilai di still, risiko sel grid kosong di langit/laut.
3. Pose renang dari rig stand+lean: kaki/tangan kayuh prosedural, belum
   terbukti terbaca sebagai menyelam di still; kacamata ditempel perkiraan
   posisi kepala, kontak tangan-kacamata belum terukur (contacts kosong).
4. Diagram siluet tembus pandang + papan kayu: risiko terbaca papan penjelasan
   datar, bukan benda di dalam dunia; mute test twist wajib di animatic.
5. Transisi cahaya sea_day→sea_under→sea_dawn berganti state di batas kalimat;
   risiko lompatan warna terlihat, dinilai strip 6 fps.
6. Font caption Montserrat.ttf di VM adalah pengganti Noto Sans Bold (temuan
   agen visual); di Colab bundle sama — bentuk huruf beda sedikit dari asli.
7. Beat median ±3,0 dtk lebih rapat dari Banjir 4,5; risiko terasa buru-buru,
   pembandingnya Ramen yang memang rapat.

## Hasil cek VM 18 Des (side-by-side frame-by-frame)
- Still cek s=0.5 t=0.5/36/52 dirender VM, disandingkan satu gambar dengan
  stills_banjir t0.5/t38/t50: qc/bajo/r3/side_by_side.jpg (r1 gagal: tug
  harbour_life 18 m menutupi perahu — diperbaiki camar saja; r2 ikan tangkapan
  menutupi wajah + diagram terlalu dekat — diperbaiki r3).
- Penilaian sendiri vs Banjir: hook terbaca (ayah+kacamata+anak+perahu+laut,
  caption y~70%), hero ±35% frame (Banjir ±51%, lebih kecil), kepala ±11-14%
  (target 12-15% lolos), langit awan besar lolos. Twist: dua siluet+limpa
  merah terbaca tapi papan gelap membelakangi cahaya, siluet kecil, atap rumah
  kuning segitiga janggal — cacat terbuka untuk camera stop. Payoff: kacamata
  diangkat terbaca, komposisi mirip frame 0, hero ±38% (≥25% lolos).
- FRAMECHECK: pass (162 sampel, 205 cek subjek kunci) setelah 6 ronde perbaikan
  kamera/subjek. Foot slide tidak terukur (plant kosong).
- CAMCHECK VM timeout 280 dtk saat sampling DOF; temuan parsial sebelum timeout:
  standing 19.4-22.27, 39.53-48.1 dan cut tak terdaftar di batas key tahan —
  transisi sudah dibuat gradual sesudahnya, WAJIB camcheck ulang di Colab.
- LOOKCHECK vs stills_banjir/t0.5: FAIL tipis local contrast 0.045 (target
  ≥0.046), median 0.466 vs ref 0.390, sat 0.497 vs 0.569. Vs anchor pack:
  FAIL median+local. Belum setara, jangan klaim.
- GATE: closed, 2 baris: style anchor belum approved Omar, character check
  belum pass tertulis. Keduanya keputusan Omar di camera stop.
