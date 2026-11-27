# PLAYROOM Multiplayer — Update 4

## Pembaruan utama
- Lobby baru dengan status siap/belum siap per pemain. Host mendapat konfirmasi sebelum memulai jika masih ada pemain belum siap.
- Nickname dan karakter pion dapat diubah setelah bergabung, selama game belum dimulai.
- Picker karakter dilengkapi pencarian emoji dan tombol acak. Pilihan karakter diperluas dengan lebih banyak hewan, profesi, benda, makanan, olahraga, kendaraan, dan fantasi.
- Kartu quiz dan challenge menggunakan deck acak bersama: tidak mengulang sampai deck habis; setelah reset deck, kartu yang baru keluar diprioritaskan untuk tidak muncul lagi.
- Tetap mempertahankan mode Ular Tangga, Tic Tac Toe, quiz, tantangan umum, dan mode pasangan 21+.

## Cara update
1. Ekstrak ZIP.
2. Pastikan URL dan anon/public key Supabase di `app.js` sesuai project Anda. Jangan pernah memasukkan service-role key.
3. Upload seluruh file ke GitHub/deployment.
4. Refresh browser secara paksa (Ctrl+F5).
5. Tidak memerlukan SQL tambahan.

Mode dewasa hanya untuk orang dewasa yang menyetujui bersama; tantangan dapat dilewati. Prototype ini masih melakukan sebagian validasi game di sisi client.
