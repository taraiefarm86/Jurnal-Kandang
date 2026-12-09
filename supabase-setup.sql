-- Jurnal Kandang Tarai Efarm: tabel dan aturan akses.
-- Jalankan sekali di Supabase: SQL Editor > New query > tempel > Run.

create table if not exists public.jurnal_records (
  kind text not null,                 -- pop, pakan, kas, atau meta
  id text not null,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by uuid default auth.uid(),
  primary key (kind, id)
);

alter table public.jurnal_records enable row level security;

-- Hanya pengguna yang sudah masuk (akun yang Anda daftarkan) yang boleh membaca dan menulis.
create policy "baca data" on public.jurnal_records
  for select to authenticated using (true);
create policy "tambah data" on public.jurnal_records
  for insert to authenticated with check (true);
create policy "ubah data" on public.jurnal_records
  for update to authenticated using (true) with check (true);
create policy "hapus data" on public.jurnal_records
  for delete to authenticated using (true);

-- Sinkronisasi langsung antar perangkat.
alter publication supabase_realtime add table public.jurnal_records;
