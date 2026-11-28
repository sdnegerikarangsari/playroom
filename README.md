# PLAYROOM Multiplayer — Update 6

## Pembaruan utama
- **Persentase kotak soal & tantangan bisa diatur host** (30–70%, default 65%) dari menu pengaturan room. Sisa kotak dibagi: 28 kotak tangga/ular tetap, sisanya kotak biasa. Soal dan tantangan dibagi rata.
- **Layout papan dibuat acak setiap game dimulai** dan disimpan di state room, sehingga semua pemain melihat papan yang sama.
- **Host bisa mengubah dari menu room** (sebelum game dimulai): jenis game (Ular Tangga / Tic Tac Toe), mode 21+, mode pasangan 21+, persentase kotak, dan simbol host untuk Tic Tac Toe.
- Tic Tac Toe hanya bisa dipilih jika room berisi 2 pemain.

Sebelumnya (Update 5):
- **Kartu soal & tantangan tampil untuk semua pemain.** Kartu disimpan di state room (Supabase), sehingga setiap pemain melihat soal/tantangan yang sama secara realtime.
- **Hanya pemain yang sedang mendapat giliran yang bisa menjawab.** Pemain lain melihat kartu dengan status "Menunggu ... menjawab".
- **Kartu hanya tampil sekali.** Begitu dijawab (atau tantangan dilakukan/dilewati), kartu ditutup untuk semua pemain dan tidak muncul lagi. "Ganti kartu" hanya menukar kartu tanpa menutup giliran.
- **Papan Ular Tangga (Update 5, kini dapat diatur):** 66 dari 100 kotak adalah soal (🧠) atau tantangan (🎯/🔥/💞). 28 kotak sisanya untuk tangga 🪜 dan ular 🐍 (di luar 65%), 6 kotak biasa. Tantangan kini juga aktif tanpa mode 21+ (tantangan umum).
- **Tic Tac Toe:** soal gate tampil untuk semua pemain; hanya pemain giliran yang menjawab. Pemenang dan seri diumumkan ke semua pemain.
- **Tampilan baru:** tema cerah, kartu soal yang lebih jelas, papan dengan warna per jenis kotak, dan modal yang lebih rapi di HP.
- Host dapat melewati kartu jika pemain yang seharusnya menjawab keluar dari room.

## Database
Tidak perlu SQL tambahan. Perubahan disimpan di kolom `state` (jsonb) yang sudah ada pada tabel `rooms`.

## Cara update
1. Ekstrak ZIP.
2. Pastikan URL dan anon/public key Supabase di `app.js` sesuai project Anda. Jangan pernah memasukkan service-role key.
3. Upload seluruh file ke GitHub/deployment.
4. Refresh browser secara paksa (Ctrl+F5).

Catatan: mode dewasa hanya untuk orang dewasa yang menyetujui bersama; tantangan dapat dilewati. Prototype ini masih melakukan validasi jawaban di sisi client, jadi kunci jawaban ikut terbaca oleh browser. Untuk permainan publik, pindahkan validasi jawaban ke Supabase (RPC/Edge Function) dan batasi kebijakan RLS.
