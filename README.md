# PLAYROOM Multiplayer — Update 17

- **Mode papan Ular Tangga**: ⚡ Cepat (40 kotak), 🚶 Sedang (75 kotak), 🏁 Penuh (100 kotak, default). Dipilih host di pengaturan room. Jumlah tangga/ular, kotak soal/tantangan, dan finis menyesuaikan ukuran papan.
- **Refresh tidak lagi memutus permainan**: sesi pemain disimpan di browser dan otomatis tersambung kembali ke room. Status host dibaca dari database.

---
# PLAYROOM Multiplayer — Update 16

- **Dadu lebih beranimasi** (Ular Tangga): dadu melambung, berputar 3D, memantul tiga kali dengan bayangan, angkanya berganti-ganti cepat selama ±1,2 detik, lalu mendarat dengan efek "pop" dan baru pion berjalan. Suara kocokan dadu diperpanjang. Animasi tampil di semua pemain.
- **Giliran pertama**: di pengaturan room (host) ada pilihan "🎲 Acak saat game dimulai" atau menentukan pemain yang jalan duluan. Berlaku untuk semua game, dan hasilnya diumumkan ke semua pemain saat game dimulai.

---
# PLAYROOM Multiplayer — Update 15

- **Kartu Memori mode 21+**: gambar kartu berganti ke emoji bertema menggoda (🍆🍑🍒💋😈🥵🔥💦…), punggung kartu 🌹. Tetap sugestif, tidak eksplisit. Mode biasa memakai gambar hewan/makanan seperti semula.
- Ular Tangga dan Tic Tac Toe tidak diubah aturannya.

---
# PLAYROOM Multiplayer — Update 14

- **Tebak Kata dihapus** (kode, gaya, dan bank kata). Room lama yang memakainya otomatis jatuh ke Ular Tangga.
- **Tantangan 21+ dan pasangan kini ada di semua game** saat Mode 21+ menyala (mode pasangan memakai kartu pasangan/LDR):
  - Empat Berderet: pemain yang kalah menerima tantangan.
  - Kartu Memori: pemain dengan skor terendah (acak jika seri di posisi bawah) menerima tantangan; tidak ada jika semua sama.
  - Tebak Angka: pemain yang bergiliran tepat sebelum penebak benar menerima tantangan.
  - Ronde berikutnya baru bisa dimulai setelah tantangan dijalankan atau dilewati (tanpa penalti).
- `update_games.sql` diperbarui (tanpa 'hangman'); jalankan sekali di Supabase SQL Editor.

---
# PLAYROOM Multiplayer — Update 13

- **Themesong 🎵**: musik latar dibuat langsung di browser (tanpa file audio), nadanya mengikuti tema: Cerah (ceria), Senja (hangat), Malam (santai), Sensual (pelan, jazzy). Tombol 🎵 dan slider volume ada di pojok kanan atas; pilihan disimpan. Musik mulai setelah klik/sentuh pertama (aturan browser) dan berhenti saat tab disembunyikan.
- **Tombol "Mulai" kini otomatis menerapkan pengaturan** yang belum disimpan (mis. jenis game yang baru dipilih tetapi belum menekan "Terapkan pengaturan"), dan labelnya menampilkan game yang akan dimulai, misalnya "▶ Mulai Tebak Kata".
- Tetap disarankan menjalankan `update_games.sql` sekali di Supabase SQL Editor untuk menghilangkan peringatan database.

---
# PLAYROOM Multiplayer — Update 12

## Pembaruan
- **Karakter bertumpuk diperbaiki.** Penyebabnya: daftar emoji berisi gabungan palsu seperti "🧑‍🎮" yang tampil sebagai dua gambar. Gabungan tidak valid dibuang, duplikat dihapus, dan aplikasi menyaring otomatis emoji yang di perangkat pemain tampil lebih dari satu gambar.
- **Tema Sensual 🌹** (merah anggur, rose, emas hangat). Bisa dipilih di beranda saat membuat room dan di pengaturan room. Otomatis disarankan saat Mode pasangan 21+ dinyalakan.
- **Tata letak lebar untuk laptop/desktop:** papan di kiri, panel giliran/dadu/kartu/skor di kanan, ukuran papan menyesuaikan tinggi layar. Lobi pengaturan & profil kini berdampingan. Di HP tetap satu kolom.
- **Error `rooms_game_check` diperbaiki.** Jalankan `update_games.sql` sekali di Supabase SQL Editor. Jika belum dijalankan, aplikasi tetap bekerja (jenis game disimpan di state) dan menampilkan pengingat di pengaturan host.
- **3 game baru:** 🔴 Empat Berderet (2 pemain), 🃏 Kartu Memori (2–6), 🔢 Tebak Angka (2–6). Semua dengan ronde berulang dan skor tersimpan.
- Perbaikan CSS: beberapa warna latar kartu sebelumnya tidak valid (`var(--card)7d6`) dan sudah dibetulkan.

## Wajib
Jalankan `update_games.sql` (menggantikan `update_hangman.sql`).

---
## Update 7 dan sebelumnya

## Pembaruan utama
- **Tampilan dikreasikan ulang**: skala huruf dan ukuran elemen dibuat konsisten, papan permainan tidak lagi terlalu besar, dan pemilih karakter berupa ubin yang jelas di desktop maupun HP.
- **Ikon web (favicon)** berupa dadu di tab browser, plus ikon untuk layar utama HP.
- **Hentikan game**: tombol 🛑 di layar room (khusus host) menghentikan permainan dan mengembalikan semua pemain ke menu room. Posisi dan kartu direset; layout papan dibuat ulang saat game dimulai lagi.
- **Efek suara**: dadu, langkah pion, jawaban benar/salah, kartu soal/tantangan, tangga, ular, menang, dan seri. Suara dibuat langsung di browser (tanpa file audio). Tombol 🔊/🔇 di pojok kanan atas untuk mematikan suara; pilihan disimpan di browser.

Catatan: browser memblokir suara sampai pengguna berinteraksi dengan halaman sekali (klik/sentuh).

## Update 11
- **Game baru: Tebak Kata** (2–6 pemain). Pemain bergiliran menebak huruf dari kata Indonesia dengan petunjuk. Nyawa dipakai bersama (6). Setiap huruf benar memberi poin sesuai jumlah kemunculannya. Kata yang terbongkar atau nyawa yang habis mengakhiri ronde, dan host bisa lanjut ke ronde berikutnya dengan skor yang tetap tersimpan.
- **Wajib menjalankan `update_hangman.sql`** di Supabase SQL Editor sekali, agar tabel `rooms` menerima game baru ini.

## Update 10
- **Pemilih karakter** diperbaiki: ubin berukuran seragam dan area scroll yang jelas di desktop maupun HP.
- **Tema tampilan** dapat dipilih host di pengaturan room: Cerah, Senja (hangat), atau Malam (gelap). Tema berlaku untuk semua pemain di room.

## Update 9
- **Tampilan dirapikan** untuk desktop dan HP: kartu pemain, papan (nomor, ikon, dan pion tidak lagi saling menimpa), kartu soal, dan Tic Tac Toe memakai gaya yang sama.
- **Dadu** kini menampilkan hasil lemparan sampai pion selesai bergerak. Hasilnya ikut tersimpan di room sehingga semua pemain melihat angka yang sama. Dadu digambar dengan CSS.
- **Tic Tac Toe: maksimal 3 tanda per pemain.** Jika belum ada yang menang dan pemain memasang tanda keempat, tanda tertua (yang paling lama dipasang) akan terganti. Tanda tertua ditandai dengan coretan di papan.

## Update 8
- Tantangan 21+ dibuat lebih sensual dan romantis, tetap tidak eksplisit dan selalu sukarela.
- Mode pasangan 21+ kini juga berisi tantangan khusus pasangan LDR (video call, voice note, pesan). Kartu LDR diberi awalan "LDR:".

## Sebelumnya (Update 6)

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
