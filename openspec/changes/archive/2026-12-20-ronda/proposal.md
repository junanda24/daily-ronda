# Proposal — RONDA! Jaga Kampung

## Apa
Game tower defense HTML5 canvas mobile-first: satu malam ronda (22.00–04.00),
10 gelombang penyusup (maling jemuran, maling motor, tuyul, begal, bos maling)
menyusuri gang kampung berbentuk S menuju rumah warga. Pemain membelanjakan
kas RT untuk memasang Warga Senter, Kentongan, Anjing Kampung, dan Mercon,
meng-upgrade/menjualnya, dan menjaga 20 nyawa rumah sampai fajar.

## Kenapa mengejutkan
Program ini belum pernah membuat tower defense; 60+ project sebelumnya
didominasi game juragan/time-management. RONDA! memindahkan genre TD ke
ritual paling Indonesia: pos ronda, kentongan, kas RT, tuyul yang cuma bisa
dilihat anjing & kentongan. Twist mekanik tuyul memaksa komposisi tower,
bukan asal spam tower termahal.

## Kenapa bentuk ini
- Game (rotasi: kemarin Dart package, sebelumnya npm/web) — genre baru.
- Frontend-only, tanpa backend: state satu sesi, tidak ada data bersama.
- Canvas portrait 9×12: pas jempol HP, tap untuk pasang tower.

## Pilar (game-designer)
1. Gang yang hidup — kampung malam digambar prosedural, bukan grid polos.
2. Komposisi > spam — tiap tower punya peran; tuyul mengunci pilihan.
3. Satu malam, satu cerita — jam 22.00→04.00, fajar = menang.

Core loop 30 detik: lihat gelombang → pasang/upgrade tower → pencet
"Mulai Ronda" → tower bekerja, kas masuk → belanja lagi.
Lose-loop: rumah bocor mengurangi nyawa; kalah memberi gelar + skor dan
tombol main lagi langsung (tanpa hukuman selain cerita).

## Anti-slop / IP
Copy Bahasa Indonesia natural, tanpa emoji sebagai ikon UI. Semua visual
digambar prosedural via canvas — nol aset pihak ketiga, nol sprite lisensi.
Ikut CODE_STANDARDS + ARCHITECTURE §5 (satu rAF loop delta-time, state
machine MENU/PLAYING/PAUSED/GAME_OVER/WIN).
