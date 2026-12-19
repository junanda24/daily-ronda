# RONDA! — Jaga Kampung

Game tower defense satu malam di kampung Indonesia. Dari jam 22.00 sampai
04.00, 10 gelombang penyusup menyusuri gang berbentuk S menuju rumah warga:
maling jemuran, maling motor, tuyul, begal, dan Bos Maling di gelombang
terakhir. Kamu kepala ronda — belanjakan kas RT untuk memasang Warga
Senter, Kentongan, Anjing Kampung, dan Mercon, upgrade atau jual lagi,
dan jaga 20 nyawa rumah sampai fajar.

**Main:** artifact Muse slug `ronda-jaga-kampung` (rilis 2026-12-20).
**Repo:** https://github.com/junanda24/daily-ronda

## Kenapa ide ini
Program 1 Hari 1 Project belum pernah membuat tower defense — isinya
game juragan dan time-management. RONDA! memindahkan genre TD ke ritual
pos ronda: kentongan, kas RT, anjing kampung. Twist-nya tuyul: dia gaib,
tidak bisa ditarget Warga Senter dan Mercon — cuma Kentongan dan Anjing
Kampung yang bisa mengenainya. Jadi komposisi tower lebih penting
daripada asal spam tower termahal.

## Fitur
- Papan portrait 9×12, gang S, kampung malam digambar prosedural di
  canvas (rumah berjendela menyala, lampu jalan, bulan, kunang-kunang;
  langit berangsur fajar di gelombang akhir). Nol aset eksternal.
- 4 tower dengan peran beda: Senter (cepat), Kentongan (AoE + slow,
  anti-tuyul), Anjing (damage besar, ×2 ke tuyul), Mercon (ledakan area).
- 5 musuh, HP diskala ×(1 + (gelombang−1)×0,38), 10 gelombang
  deterministik ditutup Bos Maling.
- Ekonomi kas RT: hadiah per tangkapan + bonus selesai gelombang
  (15 + gelombang×3); upgrade maks level 3 (biaya 70% harga dasar,
  damage +60%/level, range +10%/level); jual kembali 70% investasi.
- Jam malam 22.00→04.00 di HUD, jeda, kecepatan ×1/×2, suara WebAudio
  prosedural (ketuk kentongan, gonggong, ledak mercon) dengan toggle.
- Skor = kas tersisa + nyawa×50 + tertangkap×10 (+500 menang), gelar
  5 tingkatan di layar akhir, tombol Main Lagi.
- API verifikasi `window.__RONDA__` + `window.S` untuk harness tes.

## Cara main
1. Pencet **Mulai Ronda**, baca legenda tower & penyusup.
2. Ketuk kartu tower di dock bawah, lalu ketuk petak kosong di samping
   gang untuk memasang. Tower tidak bisa dipasang di gang.
3. Pencet **Mulai Ronda / Gelombang Berikutnya** kalau sudah siap.
   Tower tetap bisa dipasang/di-upgrade saat gelombang berjalan.
4. Ketuk tower yang sudah terpasang untuk upgrade atau jual.
5. Ingat: tuyul cuma kena Kentongan dan Anjing. Bertahan 10 gelombang
   sampai fajar untuk menang; nyawa rumah habis = kalah.

Kontrol: sentuh/klik. Keyboard tidak diperlukan.

## Menjalankan dari source
Tidak ada build step dan tidak ada dependency:

```bash
# buka langsung di browser
open src/index.html
# atau serve lokal
python3 -m http.server -d src 8000
```

Verifikasi mandiri (butuh jsdom; sesuaikan path di tests/verify.js):

```bash
node tests/verify.js
```

Harness memuat `src/index.html` di jsdom (canvas di-stub, rAF dimatikan,
logika digerakkan `__RONDA__.step`), lalu mensimulasikan: angka spec,
penolakan pasang di gang/sel terisi, matematika upgrade/jual, kampanye
bot campuran 10 gelombang (harus menang), dan kampanye tanpa tower
(harus kalah). Hasil 2026-12-20: 32/32 hijau, 2 run stabil, 0 error.
Bot campuran: menang, nyawa tersisa 15, kas 719, tertangkap 257/258,
skor 4.539. Tanpa tower: kalah di gelombang 3.

## Tech stack
HTML + CSS + vanilla JS, canvas 2D, WebAudio. Satu file mandiri
(`src/index.html`, hasil export artifact), tanpa backend, tanpa request
eksternal. Satu rAF loop delta-time; `step(dt)` logika terpisah dari
`draw()`; state machine menu/playing/paused/gameover/win.

## Struktur
```
src/index.html        # game utuh (satu file)
tests/verify.js       # harness verifikasi jsdom + bot kampanye
openspec/changes/archive/2026-12-20-ronda/
  proposal.md         # apa & kenapa
  specs/ronda/spec.md # requirement + angka balance
  design.md           # pendekatan teknis & visual
  tasks.md            # checklist implementasi
```

## Catatan build
- Balance awal terlalu ramah: bot menang flawless nyawa 20, kas sisa
  2.251. Diketatkan sebelum rilis (scaling HP 0,22→0,38; hadiah musuh
  dan bonus gelombang diturunkan) sampai bot menang dengan nyawa 15.
- Skor/high score tidak disimpan persisten: artifact statis Muse
  mereset state saat reload. Skor sesi ditampilkan di layar akhir.
- Semua visual prosedural — tidak ada sprite/karakter berlisensi.
- Link publik/Vercel belum dibuat; keputusan deploy di tangan Junan.
