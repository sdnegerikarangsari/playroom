# PLAYROOM Multiplayer — paket pembaruan visual

## Yang diperbarui
- Pilihan 8 karakter pion emoji sebelum masuk room.
- Dadu dengan animasi berputar dan hasil angka.
- Pion bergerak satu langkah per animasi; efek ular/tangga.
- Kotak quiz dan kotak tantangan 21+ (25 dan 75, hanya jika mode 21+ aktif).
- Tic Tac Toe dengan warna X emas dan O pink, quiz gate, dan garis kemenangan.
- Tantangan 21+ pada pemain kalah TTT jika mode tersebut aktif. Tantangan sukarela, bisa skip/ganti.
- Responsif untuk ponsel dan desktop.

## Cara memperbarui aplikasi yang sudah ada
1. Buat salinan/cadangan folder web app Anda.
2. Ganti `index.html`, `style.css`, `app.js`, dan `questions.js` dengan file dari paket ini. Pertahankan URL dan key Supabase yang telah Anda masukkan di `app.js`; paket yang disertakan menggunakan placeholder.
3. Di Supabase Dashboard → SQL Editor, jalankan perintah berikut (juga tersedia di akhir `supabase.sql`):
   ```sql
   alter table public.room_players add column if not exists character text default '🎮';
   ```
   Kolom ini menyimpan karakter pion setiap pemain.
4. Pastikan `SUPABASE_URL` dan `SUPABASE_ANON_KEY` di `app.js` tetap menggunakan milik proyek Anda.
5. Upload file baru ke tempat hosting Anda, atau jalankan kembali lokal.
6. Tes dalam dua browser/device berbeda: buat room, join, pilih game, mulai. Untuk Tic Tac Toe, gunakan dua pemain.

## Catatan
Ini masih prototipe. Supabase RLS pada starter bersifat permisif; jangan gunakan untuk data sensitif. Validasi giliran dan state game dilakukan pada klien, sehingga tidak tahan cheating. Mode 21+ hanyalah toggle, bukan verifikasi umur. Tantangan tidak mengharuskan tindakan, kontak, pengungkapan pribadi, atau hal yang tidak nyaman; skip selalu diperbolehkan.
