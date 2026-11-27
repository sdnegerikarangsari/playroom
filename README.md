# PLAYROOM — Multiplayer Mini Games (Prototype)

Isi: Ular Tangga 2–4 pemain, Tic Tac Toe 2 pemain, Quiz gate, quiz squares, kartu challenge, mode challenge dewasa opsional, room-code, realtime.

## 1. Buat proyek Supabase
1. Buka https://supabase.com dan buat project baru.
2. Simpan Project URL dan anon/public key (Settings > API).
3. SQL Editor > New query. Salin isi `supabase.sql`, lalu Run.
4. Pastikan tabel `rooms` dan `room_players` dibuat dan Realtime diaktifkan.

## 2. Konfigurasi
1. Buka `app.js`.
2. Ganti `PASTE_SUPABASE_URL_HERE` dengan URL proyek.
3. Ganti `PASTE_SUPABASE_ANON_KEY_HERE` dengan anon/public key.
4. Simpan.

## 3. Jalankan lokal
Cara sederhana: buka `index.html` di browser (Chrome/Edge). Bila browser membatasi clipboard atau script, gunakan server lokal:
- VS Code: pasang extension Live Server lalu klik kanan index.html > Open with Live Server.
- Alternatif Python: `python -m http.server 8000` di folder lalu buka http://localhost:8000

## 4. Deploy gratis
### GitHub Pages
1. Buat repository baru (mis. playroom).
2. Upload semua file proyek.
3. Repository Settings > Pages > Deploy from branch, pilih main/root.
4. Tunggu URL Pages tersedia.

### Cloudflare Pages
1. Buat repository GitHub dan upload files.
2. Cloudflare Dashboard > Workers & Pages > Create > Pages > Connect to Git.
3. Build command kosong; output directory root `/` (atau `.` sesuai dashboard).
4. Deploy.

## 5. Bermain
- Buka URL di beberapa perangkat/browser.
- Nickname, pilih game dan checkbox mode challenge dewasa.
- Host klik Buat Room, bagikan kode/link.
- Teman masukkan kode lalu Gabung.
- Host mulai game.

## 6. Batasan prototype (penting)
- Ini starter prototype, bukan produksi. Client-side state dan permissive RLS policies membuat room dapat dimanipulasi oleh klien; anon policies juga memungkinkan akses luas. Jangan gunakan untuk data pribadi.
- Host controls start; turn validation belum kuat di server; reconnect, timer, anti-cheat, lobby browsing, moderation, player kick, private room enforcement, dan lock-in game mode masih perlu pengembangan.
- Kode invitation dibuat pendek dan bukan mekanisme keamanan. Jangan menganggap checkbox 21+ sebagai verifikasi umur.
- Tantangan dewasa bersifat ringan, sukarela, dapat di-skip. Hindari tekanan, tindakan berbahaya, konten seksual eksplisit, doxxing, atau aktivitas tanpa persetujuan.
- Prototype game Tic Tac Toe memberi simbol X/O berdasar indeks giliran; pengujian multiplayer diperlukan dan beberapa edge case perlu dipoles.
