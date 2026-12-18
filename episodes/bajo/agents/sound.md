# SOUND DESIGN & MIX PLAN — Bajo (57,17 dtk)

VO terkunci: `episodes/bajo/audio/vo_bajo_turbo_trim.mp3` (57,17 dtk, kata
terakhir berakhir 56,96) + `vo_timeline_final.json` (162 kata, 19 kalimat).
Semua waktu cue di bawah = `T(i)+dt` dari timeline kata itu, bukan tebakan
detik. `db` = relatif terhadap VO. `hit/whoosh` disejajarkan puncaknya ke
waktu kata; `bed` mulai di waktu itu (aturan sz-sound/references/sfx.md).

## Patokan terukur: audio Segment Zero asli (`reference-sz/`, 19 Des)

| file | durasi | integrated | true peak | LRA |
|---|---|---|---|---|
| viral_NzyQaEz083Q.mp4 | 68,27 dtk | **−14,1 LUFS** | −2,1 dBFS | 1,9 LU |
| viral_t62JpTmUGNs.mp4 | 61,73 dtk | **−14,0 LUFS** | −1,4 dBFS | 1,5 LU |
| VO Bajo saja (belum mix) | 57,17 dtk | −17,6 LUFS | −1,5 dBFS | 2,3 LU |

- Target skill −14 LUFS terbukti persis di file asli. TP asli −1,4…−2,1:
  target kita ≤−2 dBTP sedikit lebih aman, jangan dilonggarkan.
- LRA asli cuma 1,5–1,9 LU = sangat padat/terkompres, bed tidak pernah
  kosong: tidak ada hening ≥0,35 dtk di bawah −38 dB di kedua file.
  Artinya ambience+musik jalan terus di bawah VO, termasuk di "hole"
  twist (hole = musik turun −18 dB, bukan senyap total).
- VO kita −17,6 LUFS → master butuh naik ±+3,6 dB; semua level cue di
  bawah dihitung relatif VO sebelum master.

## 1. Musik — dipotong mengikuti cerita (bukan loop rata)

Satu identitas musik sepanjang episode: pad hangat + pluck pentatonik
pelan (rasa laut pagi), tempo tetap, dibangun 2 seksi A/B seperti
references/music.md. Bukan Am–F–C–G 2 dtk/akor rata dari mix.py sekarang
(itu tidak punya downbeat, hole, dip, final hit — lihat Gap).

| bagian | waktu | perlakuan |
|---|---|---|
| Hook (seksi A) | 0,00–11,22 | Mulai di seksi penuh, bukan intro pelan. Bass hit 0,58 ("menyelam", ≤1,8 dtk ✓), downbeat kuat 1,74 ("kacamata" — kata kunci hook). Level hook +2 dB dari level dasar. |
| Bawah air 1 | 11,22–22,28 | Dip −10 dB + lowpass ±800 Hz (musik ikut tenggelam bersama kamera). Pluck hilang, tinggal pad + denyut jantung pelan kal.5–7. |
| Dugaan salah | 22,28–27,40 | Musik naik lagi ke permukaan (full), nada ringan — penonton diajak percaya "cuma latihan". |
| Peneliti | 27,40–34,34 | Dip bertahap −6 dB, pluck jadi tick jarum pindai; tegang pelan menuju twist. |
| **Hole twist** | **34,34–35,68** | **Musik −18 dB ±2 selama 1,34 dtk** (dari "Limpa" kal.12 sampai "lima" 35,68), diisi riser yang puncaknya jatuh tepat 35,68. Ambience kampung tetap jalan (hole bukan senyap). |
| Penjelasan | 35,68–45,06 | Seksi B masuk penuh di 35,68 bersama boom reveal. Ini downbeat terbesar episode. |
| Mekanisme | 45,06–48,10 | Dip −8 dB + lowpass lagi (cut ke bawah air kal.16), denyut limpa jadi ritme. |
| Sore/payoff | 48,10–56,96 | Seksi A kembali, lebih hangat (akor mayor), motif kacamata kal.1 kembali 51,74. Dip −10 dB di 53,34 ("Rahasianya bukan…"), naik penuh 55,20. |
| Final hit + ekor | 56,96–58,31 | Final hit jatuh di **akhir** kata terakhir (56,96), lalu ekor 1,35 dtk end card + signature sound. Panjang mix total **58,31 dtk**. |

Level: musik 13–15 LU di bawah VO sepanjang film (mulai −16 dB, ukur,
sesuaikan). Ducking musik di bawah VO **maks 3 dB** (sidechain dari RMS
VO) — bukan duck seluruh bed seperti mix.py sekarang.

## 2. Ambience per tempat (bed, crossfade 0,4–0,5 dtk tiap pindah)

| bed | waktu | isi | db |
|---|---|---|---|
| Perahu pagi | 0,00–11,22 | Ombak kecil menepuk lambung cadik, kayu berderit pelan, tali, camar jauh 2× | −22 |
| Bawah air | 11,22–22,28 | Semua ter-lowpass: gelembung, tendangan kaki teredam, dengung air, ikan lewat. Tanpa suara regulator (memang tanpa tabung) | −20 |
| Permukaan→kampung | 22,28–45,06 | Ombak permukaan kembali; 24,74 warna bergeser kampung: air di bawah rumah panggung, langkah kayu jetty, gumam warga jauh; 30,66 lapisan alat pindai (hum pelan) masuk | −22 |
| Bawah air (cut) | 45,06–48,10 | Sama bed bawah air, lebih dalam: denyut jantung + aliran darah jadi lapisan utama | −20 |
| Perahu sore | 48,10–58,31 | Ombak lebih tenang dari pagi, camar kembali (motif loop), kayu perahu, tetes air | −22 |

## 3. Cue list lengkap (72 cue ≈ 1,26 cue/dtk; target skill 60–75)

Sumber semua cue: sintesis lokal (numpy/ffmpeg, resep di kolom sumber) —
tanpa unduhan, tanpa lisensi bermasalah. Kelemahannya dibanding rekaman
asli dibahas jujur di Gap. `char` = suara tokoh (napas/usaha/tawa).

### Kal.1 (0,00–5,66) hook — 5 detik pertama wajib terdengar jelas
| # | t | i/kata | cue terlihat | kind | db | sumber sintesis |
|---|---|---|---|---|---|---|
| 1 | 0,00 | 0 Nelayan | ombak tepuk lambung + derit kayu (frame 0 hidup) | bed+hit | −14 | noise lowpass ber-LFO + creak |
| 2 | 0,58 | 2 menyelam | **bass hit** + ciprat kecil | hit | −9 | tone drop 110 Hz + noise ciprat |
| 3 | 1,74 | 5 kacamata | ketuk kayu kacamata (motif benda, kembali kal.18) | hit | −10 | knock kayu (sine 800 Hz decay cepat) |
| 4 | 2,66 | 7 dan | tali/kayu berderit saat menoleh | hit | −16 | creak pitch-bend pelan |
| 5 | 3,90 | 11 lima | swell ombak + bass ringan ("lima jam") | hit | −11 | bass drop + noise swell |
| 6 | 5,18 | 15 bawah | whoosh turun menembus permukaan (preview bawah air) | whoosh | −13 | noise bandpass sweep turun |

### Kal.2 (5,66–8,72) mengikat kacamata ke anak
| 7 | 5,66 | 17 Pagi | camar jauh | hit | −18 | chirp sine turun |
| 8 | 6,52 | 20 mengikat | gesekan tali diikat | hit | −13 | noise gesek pendek |
| 9 | 7,94 | 25 kepala | tali dikencangkan, pop pelan | hit | −12 | pop + gesek |
| 10 | 8,22 | 26 anaknya | napas anak (char) | char | −15 | noise napas terfilter |

### Kal.3 (8,72–11,62) turun
| 11 | 9,22 | 29 menarik | tarik napas dalam anak (char) | char | −12 | inhale noise naik |
| 12 | 10,44 | 32 mengikuti | tendangan kaki ciprat | hit | −12 | splash noise |
| 13 | 11,22 | 34 turun | terjun: whoosh + gelembung meledak, bed ganti bawah air | whoosh | −10 | plunge + bubble burst |

### Kal.4 (11,70–14,38) tanpa tabung/sirip, tombak kayu
| 14 | 11,70 | 35 Tanpa | thump teredam (ketiadaan alat terasa: tidak ada bunyi tabung) | hit | −14 | low thump lowpass |
| 15 | 12,60 | 37 tanpa | kayuh kaki tanpa sirip | whoosh | −14 | whoosh teredam |
| 16 | 13,64 | 40 tombak | tombak kayu terangkat, gesek air | whoosh | −12 | whoosh kayu + air |

### Kal.5 (14,38–16,72) diam di karang
| 17 | 14,56 | 43 karang | gelembung karang, ikan kecil | bed-shift | −18 | bubble pops acak |
| 18 | 15,54 | 45 diam | denyut jantung pelan mulai | char | −16 | heartbeat sine 55 Hz |
| 19 | 16,18 | 47 ikan | ikan hero melintas kiri→kanan | whoosh | −13 | swish stereo pan |

### Kal.6 (16,86–19,28) anak naik lebih dulu
| 20 | 16,86 | 49 Anaknya | tendangan naik | whoosh | −13 | kick teredam |
| 21 | 17,90 | 53 dadanya | kepala menembus permukaan, ciprat | hit | −11 | surface breach splash |
| 22 | 18,44 | 54 mencari | megap anak (char) | char | −11 | gasp noise |
| 23 | 18,90 | 55 udara | tarik napas lega (char) | char | −12 | inhale |

### Kal.7 (19,42–22,28) ayah membidik
| 24 | 19,42 | 56 Ayahnya | kamera turun lagi: whoosh masuk air | whoosh | −14 | plunge kecil |
| 25 | 20,16 | 59 bawah | denyut jantung ayah, lebih lambat dari anak | char | −16 | heartbeat |
| 26 | 20,62 | 60 membidik | kayu tombak tegang + riser sangat pelan | hit | −13 | creak + riser |
| 27 | 20,98 | 61 ikan | ikan melintas sejajar ujung tombak | whoosh | −13 | swish pan |

### Kal.8 (22,28–24,74) dugaan: cuma latihan
| 28 | 22,28 | 65 Orang | naik ke perahu, whoosh permukaan | whoosh | −13 | surface whoosh |
| 29 | 22,92 | 67 rahasianya | geleng anak: kain/rambut | char | −17 | cloth noise |
| 30 | 23,70 | 69 latihan | ciprat latihan anak | hit | −13 | splash kecil |

### Kal.9 (24,74–27,40) balita berenang
| 31 | 24,74 | 72 Sebagian | travel ke kampung: whoosh + bed bergeser | whoosh | −14 | whoosh lembut |
| 32 | 25,40 | 74 Bajo | gumam warga kampung masuk | bed-shift | −20 | murmur noise terfilter |
| 33 | 26,10 | 76 berenang | balita mengapung, ciprat kecil | hit | −12 | baby splash |
| 34 | 26,98 | 79 berjalan | langkah kayu jetty (kontras "berjalan") | hit | −14 | step kayu |

### Kal.10 (27,40–30,66) peneliti menemukan
| 35 | 27,40 | 80 Tapi | musik dip + whoosh ke peneliti | whoosh | −13 | whoosh + dip |
| 36 | 28,16 | 81 peneliti | langkah peneliti di jetty | hit | −15 | step kayu |
| 37 | 28,48 | 82 menemukan | alat pindai menyala: beep naik | hit | −11 | beep sine 880→1320 |
| 38 | 30,18 | 87 dilatih | buzz penolakan pelan ("tidak bisa dilatih") | hit | −14 | buzz 180 Hz pendek |

### Kal.11 (30,66–34,34) limpa dipindai satu per satu
| 39 | 30,86 | 89 kampung | bed kampung penuh + hum alat | bed-shift | −20 | hum + ambience |
| 40 | 32,30 | 93 limpa | probe menyentuh kulit (squelch gel) | hit | −14 | squelch noise basah |
| 41 | 32,76 | 95 dipindai | ping ultrasound | hit | −12 | ping 1560 Hz decay |
| 42 | 33,46 | 96 satu | beep pindai 1 | hit | −12 | beep |
| 43 | 34,07 | 98 satu | beep pindai 2, nada lebih tinggi (menuju twist) | hit | −11 | beep naik |

### Kal.12 (34,34–37,10) TWIST — hole + reveal
| 44 | 34,34 | 99 Limpa | **hole musik −18 dB mulai + riser** | whoosh | −13 | riser 1,34 dtk |
| 45 | 35,68 | 103 lima | **boom + bass reveal, seksi B masuk** ("lima puluh persen") | hit | −8 | boom 75 Hz + noise |
| 46 | 36,08 | 105 persen | limpa membesar: swell naik | whoosh | −12 | swell pitch naik |
| 47 | 36,78 | 107 besar | hit penegas | hit | −10 | hit drop |

### Kal.13 (37,22–39,54) lebih besar dari tetangga darat
| 48 | 37,42 | 109 besar | penggaris/diagram tick | hit | −13 | tick |
| 49 | 38,32 | 112 darat | langkah kering tetangga darat | hit | −14 | step kering |
| 50 | 39,02 | 115 tidak→menyelam | ciprat kontras (yang menyelam vs tidak) | hit | −13 | splash |

### Kal.14 (39,54–42,32) bahkan yang tidak menyelam
| 51 | 39,54 | 116 Bahkan | aksen musik + hit kecil | hit | −12 | hit |
| 52 | 41,40 | 122 limpanya | denyut diagram limpa | hit | −14 | pulse sine |
| 53 | 41,76 | 123 tetap | nada bertahan (limpa tetap besar) | hit | −13 | sustained tone |
| 54 | 42,02 | 124 besar | hit penegas kecil | hit | −11 | hit |

### Kal.15 (42,32–45,06) sel darah kaya oksigen
| 55 | 42,32 | 125 Limpa | denyut jantung masuk lagi | char | −15 | heartbeat |
| 56 | 43,24 | 127 sel | aliran sel darah: whoosh halus | whoosh | −14 | flow whoosh |
| 57 | 44,26 | 131 kaya | shimmer oksigen | hit | −13 | shimmer sine tinggi |

### Kal.16 (45,06–48,10) limpa memeras — CUT terdeklarasi
| 58 | 45,06 | 133 Saat | **cut kampung→karang: whoosh bawah air** (satu-satunya cut) | whoosh | −11 | plunge whoosh |
| 59 | 46,42 | 136 memerasnya | denyut bass memeras limpa | hit | −10 | squeeze bass pulse |
| 60 | 47,20 | 138 tangki | lepas cadangan: aliran menyembur | whoosh | −11 | release whoosh |

### Kal.17 (48,10–51,06) sore, naik membawa ikan
| 61 | 48,10 | 140 Sore | bed sore masuk + camar | bed+hit | −15 | ambience + chirp |
| 62 | 49,22 | 143 naik | ayah menembus permukaan | hit | −11 | breach splash |
| 63 | 49,88 | 145 ikan | ikan terangkat, menggelepar | hit | −11 | fish flop + splash |
| 64 | 50,40 | 147 keluarganya | tawa/sorak kecil anak (char) | char | −13 | laugh synth (lihat Gap) |

### Kal.18 (51,06–53,34) kacamata diangkat (payoff benda)
| 65 | 51,30 | 149 mengangkat | tali kacamata dilonggarkan | hit | −13 | gesek tali |
| 66 | 51,74 | 150 kacamata | **ketuk kayu motif kal.1 kembali** | hit | −10 | knock kayu sama |
| 67 | 52,44 | 152 itu | tetes air dari kacamata | hit | −15 | droplet ping |

### Kal.19 (53,34–56,96) rahasianya lahir bersamanya
| 68 | 53,34 | 155 Rahasianya | musik dip −10 dB, bed sore saja | whoosh | −15 | dip |
| 69 | 54,56 | 158 kacamata | kacamata diletakkan: ketuk kayu terakhir | hit | −12 | knock pelan |
| 70 | 55,98 | 160 lahir | denyut jantung + akor hangat | char | −13 | heartbeat + chord |
| 71 | 56,44 | 161 bersamanya | riser pendek ke final hit | whoosh | −13 | riser |
| 72 | 56,96 | akhir kata | **final hit + signature**, ekor 1,35 dtk | hit | −9 | final hit + motif |

Total 72 cue / 57,17 dtk = **1,26 cue/dtk** (di dalam target 60–75).
Cue 0–5,5 dtk: 6 cue + bed — stem SFX 0–5,5 dtk wajib terukur
±5–6 LU di bawah VO (VO −17,6 → stem ≈ −23 LUFS sebelum master),
bukan tenggelam. Tidak ada cue yang puncaknya melebihi p99 VO
(cek startle wajib di laporan mix).

## 4. Rencana mix (urutan kerja)

1. Tulis cue list di atas jadi `audio/events.json` format skill
   `{i, dt, sfx, db, kind, event}` (+ `dur/fade` untuk bed). Waktu dari
   `T(i)`, tidak pernah detik lepas.
2. Bangun kit sintesis `audio/sfx/` + `kit.json`: tiap cue file sendiri
   (tidak ada file dipakai dua kali kecuali motif kacamata #3/#66/#69
   yang memang sengaja sama — catat sebagai pengecualian motif, bukan
   duplikat; cek hash tetap jalan untuk sisanya).
3. Bed musik 2 seksi dengan envelope: hook +2 dB, dip bawah air −10 dB
   + lowpass, hole 34,34–35,68 −18 dB, dip 53,34 −10 dB, final hit
   56,96, ekor sampai 58,31.
4. Ambience 5 bed crossfade 0,4–0,5 dtk; bawah air semua lapisan
   (musik+SFX) ikut lowpass, VO tidak.
5. Ducking: musik saja, sidechain RMS VO, maks −3 dB, attack 5 ms,
   release 250 ms. SFX/char/ambience tidak di-duck.
6. Master dua tahap: ukur loudnorm → gain → limiter true-peak →
   ukur ulang iteratif sampai **−14 LUFS ±0,5, TP ≤−2 dBTP**,
   WAV stereo 48 kHz, panjang 58,31 dtk.
7. Cek keras (gagal = perbaiki, bukan lolos): LUFS/TP; musik 13–15 LU
   di bawah VO; stem SFX 0–5,5 dtk 5–6 LU di bawah VO; cue/dtk ≥0,8;
   duplikat hash 0 (selain motif); startle ≤ p99 VO; tiap cue ≤30 ms
   dari kata; bass ≤1,8 dtk ✓ (0,58); hole −18±2 dB terukur di stem
   musik; transkrip mix ≥0,98 vs naskah; dengar sebagai penonton.
8. `qc/sfx_sheet.jpg`: still di tiap waktu cue + nama cue, dibaca satu
   per satu — tiap bunyi harus cocok dengan yang terlihat (terutama
   kal.8 yang still-nya pernah kosong: cue #28–30 hanya sah kalau anak
   benar terlihat di perahu).

## 5. Gap vs Segment Zero asli (jujur, urutan terbesar)

1. **Musik sintesis ≠ trek asli yang dipotong ke cerita.** Skill:
   trek Epidemic/CC0 pilihan dengan stem, downbeat terukur, final hit
   asli. Pad+pluck sintesis kita bisa meniru struktur (hole/dip/final
   hit di atas) tapi timbre-nya tipis dan generik; di file asli LRA
   1,5–1,9 LU dengan bed penuh terus — pad sintesis akan terdengar
   kosong di antara cue. Ini gap terbesar. Naik kelas butuh: trek
   CC0/YouTube Audio Library terverifikasi lisensinya atau Epidemic
   milik Omar + izin unduh (satu pertanyaan per episode menurut skill).
2. **Ambience & SFX sintesis ≠ rekaman asli per tempat.** Skill:
   rekaman asli dulu, generated hanya mengisi celah dengan izin Omar,
   tidak pernah untuk signature. Noise terfilter untuk ombak/kampung/
   gumam warga dan tawa anak sintesis (#64) adalah titik paling
   berisiko terdengar palsu. Perahu cadik, balita ciprat, probe gel,
   ikan menggelepar — semua butuh rekaman CC0 terverifikasi sumber+
   lisensi per file di KIT.md agar setara.
3. **Signature sound belum ada.** Skill: file yang sama di tiap video
   di frame end card, dan generated dilarang untuk ini. Cue #72 masih
   placeholder motif; butuh keputusan Omar soal bunyi tanda channel.
4. **`sound/mix.py` sekarang belum bisa menjalankan rencana ini.**
   Terbukti pipeline-nya jalan (test −14,09 LUFS/TP −2,42), tapi:
   musik Am–F–C–G rata tanpa seksi/hole/dip/final hit; satu ambience
   untuk semua tempat; hanya 8 jenis SFX mono diduplikat L=R; format
   events `{t,type}` bukan `{i,dt,sfx,db,kind}`; ducking seluruh bed
   (SFX ikut tenggelam) bukan musik saja maks 3 dB; tidak ada peak
   alignment, cek startle/alignment/duplikat/hole, sfx_sheet; ekor
   1,0 dtk bukan 1,35. Perlu ditulis ulang mengikuti
   sz-sound/references/mix.md sebelum mix Bajo pertama.
5. **Belum ada yang terdengar.** Rencana ini belum di-render/didengar;
   angka cue dan level adalah target dari skill + pengukuran file
   asli, bukan bukti hasil. Gate B menurut skill dinilai dengan musik+
   suara hook — hook mix 0–11,62 dtk harus dibuat dan didengar Omar
   sebelum mix penuh diklaim setara.
6. Era/jenis bunyi sudah dijaga (tanpa regulator, tanpa bunyi modern
   di perahu; beep hanya di alat peneliti) — tapi tanpa rekaman asli,
   risiko "bunyi plastik di benda kayu" tetap ada di ketuk kacamata
   dan langkah jetty.

## Yang tidak dikerjakan di tugas ini
Tidak generate VO, tidak SSH/API key/upload, tidak unduh musik/SFX.
Langkah berikut yang butuh kata Omar: (a) sumber musik/SFX asli
(CC0/Epidemic + izin unduh) atau tetap sintesis penuh, (b) signature
sound, (c) hook mix dulu untuk Gate B.
