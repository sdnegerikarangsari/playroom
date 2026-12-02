-- Jalankan SEKALI di Supabase -> SQL Editor.
-- Memperbaiki error: new row for relation "rooms" violates check constraint "rooms_game_check"
-- (Tebak Kata sudah dihapus; room lama bergame 'hangman' dialihkan ke Ular Tangga.)
update public.rooms set game='snake' where game not in ('snake','ttt','c4','memory','guess','perang');
alter table public.rooms drop constraint if exists rooms_game_check;
alter table public.rooms add constraint rooms_game_check
  check (game in ('snake','ttt','c4','memory','guess','perang'));
