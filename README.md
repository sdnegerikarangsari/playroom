# PLAYROOM Multiplayer — Update 2

## Perubahan
- Papan ular tangga 10x10 dengan susunan nomor zig-zag klasik (1 di kiri bawah, 100 di kiri atas).
- Menu sebelum membuat room memungkinkan pemilihan karakter, game, simbol Tic Tac Toe, serta mode tantangan 21+.
- Mode tantangan pasangan: centang mode pasangan; otomatis mengaktifkan checkbox 21+ dan memilih dek tantangan pasangan yang romantis/non-eksplisit.
- Bank quiz diperluas; dek tantangan umum dan pasangan ditambahkan.

## Cara update
1. Ekstrak ZIP ini.
2. Pertahankan URL dan public key Supabase yang telah Anda masukkan di app.js lama; pindahkan ke app.js paket ini. Jangan gunakan service_role/secret key.
3. Upload/commit semua file ke repository GitHub dan branch deployment Cloudflare Pages.
4. Pastikan Cloudflare deployment berhasil, lalu refresh paksa browser (Ctrl+F5).
5. SQL tidak perlu diulang jika kolom character sudah tersedia.

Mode tantangan pasangan adalah aktivitas sukarela; gunakan hanya bila semua pemain dewasa dan menyetujuinya. Semua kartu dapat dilewati.

Prototype ini masih memakai validasi permainan di sisi klien dan belum hardened untuk penggunaan publik.

## Update 3
- Tiap pertanyaan/tantangan mengambil kartu dari deck acak bersama yang tidak mengulang sampai deck habis; setelah deck habis, pengacakan menghindari kartu yang baru saja keluar.
- Player dapat mengedit nickname dan karakter di lobby setelah bergabung, sebelum host memulai game. Perubahan tersimpan ke Supabase dan tersinkron ke player lain.
- Pilihan karakter diperluas menjadi lebih dari 100 emoji.
