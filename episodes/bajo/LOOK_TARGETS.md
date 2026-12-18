# Look targets — Bajo (Step 1 sz-visual, sebelum bangun)

Tanggal: 18 Des 2026. Rute: **none (pack only, paint-overs skipped)** — Omar belum
memilih rute gambar A/B/C dan tidak ada API key gambar yang boleh dipakai di tes
ini (nb.mjs/Gemini dilarang parent). Konsekuensi jujur sesuai skill: tempat/prop
baru kurang setia ke look dibanding target gambar khusus episode, hook butuh
lebih banyak ronde catatan. Style anchor di bawah **provisional dari look pack**,
menunggu persetujuan Omar di camera stop; gate.mjs akan gagal sampai baris
approval itu ada — tidak dipalsukan.

## Style anchor provisional
`refs/film_06_ship_deck.jpg` — figur puppet datar outline tinta di dunia 3D
bermaterial nyata, langit biru jenuh + awan putih besar, laut di bawah, cahaya
siang keras dari samping. Ini komposisi acuan frame 0 Bajo: ayah medium shot di
perahu, kacamata kayu besar di wajah, laut + langit mengisi belakang.

## Target per elemen (ambil / jangan ambil)
| file | ambil | jangan ambil |
|---|---|---|
| refs/char_01_hero.jpg | konstruksi karakter: kepala putih bulat outline tebal, badan kostum datar, lengan/kaki stick tipis, wajah frontal digambar | kostum/identitas tokohnya |
| refs/film_06_ship_deck.jpg | cahaya siang laut, langit+awan, figur kecil-menengah di struktur kapal/perahu, saturasi | kapal besarnya; perahu Bajo kecil kayu |
| refs/world_04_steppe.jpg | langit biru jenuh awan cumulus besar dasar rata, horizon jauh | daratan stepanya |
| refs/light_02_skies.jpg | variasi langit sea_day (pagi) vs sea_dawn (sore pulang) | langit malam/storm |

## Side-by-side vs REFERENCE_BIBLE (angka yang mengikat)
- Frame 0: hero ±51% tinggi frame + benda kalimat pertama (kacamata kayu)
  terbaca; push-in ≥1,15× dalam 1 dtk pertama.
- Kepala shot normal 12–15% (batas 18%); payoff hero ≥25% di samping kacamata.
- Caption 1–2 kata, y 68–71%, putih bold outline hitam (engine captions.js).
- Dunia 3 lapis tiap shot: foreground lembut (tali perahu/karang dekat/ikan
  lewat), aksi tengah, latar jauh (horizon, kampung panggung, awan).
- Warna eksterior siang: bright mean 0,35–0,55, sat 0,38–0,55; bawah air teal
  jenuh tapi figur tetap terbaca (state sea_under).
- Gerak: MAD median 7–16, 0 frame diam, kamera tidak diam >0,5 dtk.
- Beat median 3,5–5,5 dtk; satu kamera kontinu mengikuti napas, cut hanya
  terdeklarasi bila perlu.

## Dunia katalog yang dipakai (CATALOG dulu)
sets/sea.js (sea_day/sea_under/sea_dawn, shallow turquoise), sets/harbour.js
(jetty di-dress jadi kampung panggung — hanya bagian jetty/shed yang dekat,
kota galangan jauh tidak difilmkan), props/harbour_life.js (camar),
props/sail_kit.js (crate/tali dressing), cast/costumes_civil.js (worker_big
ayah, kid anak, reporter peneliti, farmer_sweater warga).

## Bangun baru (modul episode props/bajo_kit.js)
Kacamata kayu hero (dua ukuran bentuk sama), tombak kayu, perahu kecil,
karang+ikan+gelembung, rumah panggung sederhana, alat pindai portabel,
diagram limpa dua siluet (limpa membesar 1,5×, titik merah, memeras).
Semua material kit/mat.js, skala meter nyata, prop hero 1,3–1,5×.

## Character check
Karakter digambar rig engine (keluarga char_01), bukan gambar generate;
cek konstruksi terhadap refs/char_01_hero.jpg di still camera stop.
