# Design — RONDA!

## Stack
Web artifact static single-file: HTML + CSS + vanilla JS canvas 2D.
Tanpa backend, tanpa aset eksternal, tanpa font eksternal (system stack
dengan display weight berat). Suara WebAudio prosedural (ketuk kentongan,
gonggong pendek, ledak mercon) — dibuat saat interaksi pertama.

## Arsitektur (ARCHITECTURE.md §1 + §5)
- Satu objek state `S`; data tower/musuh/gelombang sebagai konstanta.
- Satu rAF loop delta-time; `step(dt)` murni logika (dipakai rAF dan
  harness tes), `draw()` murni render canvas.
- State machine eksplisit: menu/playing/paused/gameover/win.
- Entity: enemies[], towers[], projectiles[], particles[] dengan
  update di dalam step; partikel dibatasi (pool sederhana, cap 300).
- State buckets: semua lokal sesi (bucket 1); tidak ada server/URL/form.
  High score sesi ditampilkan di layar akhir (artifact statis tidak
  menyimpan persisten — dinyatakan jujur di README).

## Visual (local-impeccable, mode Experience)
Kampung malam: latar biru-tinta pekat (#0d1526), gang tanah pucat,
rumah-rumah siluet dengan jendela kuning menyala di sel non-jalur,
lampu jalan berpendar, bulan + bintang, kunang-kunang. Aksen kuning
lampu (#ffc94d) dan merah kentongan (#e5484d). HUD atas: kas, nyawa,
gelombang, jam malam. Dock tower bawah: 4 kartu tower besar (target
sentuh ≥56px) dengan biaya + peran; tombol "Mulai Ronda" menonjol.
Delight: ring range saat tower dipilih, partikel saat musuh tertangkap,
screen-shake kecil saat rumah bocor, teks melayang "+9" kas, langit
berangsur terang mendekati fajar di gelombang akhir.

## Balance (game-balance-designer)
Intent terukur: build masuk akal (campuran 4 tower, upgrade bertahap)
MENANG dengan nyawa tersisa >0; tanpa tower KALAH sebelum gelombang 5;
spam satu jenis tower saja bocor lebih banyak dari campuran.
Angka di spec.md; diverifikasi simulasi bot di tests/verify.js
(kampanye penuh via step(), bukan klaim).
Sumber kas: awal 220 + hadiah + bonus gelombang. Sink: tower/upgrade.
