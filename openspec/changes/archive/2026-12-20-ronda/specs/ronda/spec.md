# Spec — RONDA!

## Requirement: Papan & jalur
Grid SHALL 9 kolom × 12 baris portrait. Jalur gang SHALL berbentuk S dengan
waypoint (koordinat sel): (-1,1.5)→(7.5,1.5)→(7.5,4.5)→(1.5,4.5)→
(1.5,7.5)→(7.5,7.5)→(7.5,10.5)→(9.5,10.5). Tower TIDAK BOLEH dipasang di
sel jalur atau sel yang sudah terisi.

WHEN pemain mengetuk sel jalur THEN pemasangan ditolak dan kas tidak berubah.

## Requirement: Tower
| id | nama | biaya | range (sel) | damage | rate/dtk | khusus |
|---|---|---|---|---|---|---|
| senter | Warga Senter | 50 | 2.6 | 9 | 2.0 | — |
| kentongan | Kentongan | 85 | 2.2 | 6 | 0.8 | AoE r=1.2, slow 35% 1.2 dtk, bisa kena tuyul |
| anjing | Anjing Kampung | 75 | 1.8 | 16 | 1.4 | damage ×2 ke tuyul, bisa kena tuyul |
| mercon | Mercon | 130 | 3.0 | 34 | 0.55 | AoE r=1.6 |

Upgrade SHALL maks level 3, biaya 70% harga dasar per level, damage +60%
per level, range +10% per level. Jual SHALL mengembalikan 70% total investasi.

## Requirement: Musuh
| id | nama | HP dasar | speed (sel/dtk) | hadiah kas | bocor |
|---|---|---|---|---|---|
| jemuran | Maling Jemuran | 34 | 1.15 | 6 | 1 |
| motor | Maling Motor | 55 | 1.9 | 9 | 1 |
| tuyul | Tuyul | 26 | 1.5 | 11 | 1 |
| begal | Begal | 320 | 0.75 | 28 | 3 |
| bos | Bos Maling | 1400 | 0.6 | 150 | 5 |

HP SHALL diskala ×(1 + (gelombang−1)×0.38). Tuyul SHALL tidak bisa
ditarget Senter/Mercon; hanya Kentongan & Anjing.

WHEN tuyul lewat di depan Senter saja THEN tuyul tidak menerima damage.

## Requirement: Ekonomi & gelombang
Kas awal SHALL 220, nyawa rumah 20. Ada 10 gelombang; komposisi tetap
(deterministik) per gelombang, bos muncul di gelombang 10. Selesai satu
gelombang SHALL memberi bonus kas 15 + gelombang×3. Memanggil gelombang
lebih awal (saat gelombang berjalan) SHALL memberi bonus +1 kas per detik
sisa jeda — atau tombol mulai hanya aktif antar-gelombang dengan bonus
panggil-cepat dari timer jeda 15 detik.

WHEN nyawa mencapai 0 THEN game over dengan skor + gelar.
WHEN gelombang 10 bersih dan nyawa > 0 THEN menang (fajar), skor + gelar.

## Requirement: Kontrol & state
State machine SHALL: menu → playing ⇄ paused → gameover/win → main lagi.
Kontrol SHALL: tap sel (pasang tower terpilih), tap tower (panel
upgrade/jual), tombol mulai gelombang, jeda, kecepatan ×1/×2, suara on/off.
Skor SHALL = kas tersisa + nyawa×50 + musuh tertangkap×10 (+500 menang).

## Requirement: Verifikasi
Game SHALL mengekspos `window.__RONDA__` {step(dt), startGame(),
placeTower(type,col,row), upgradeTower(col,row), sellTower(col,row),
startWave(), TOWERS, ENEMIES, WAVES} dan `window.S` (state) agar harness
jsdom bisa mensimulasikan kampanye penuh tanpa rAF.
