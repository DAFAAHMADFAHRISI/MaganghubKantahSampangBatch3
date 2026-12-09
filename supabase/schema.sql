-- =========================================================
-- Supabase Schema untuk Website MagangHub Batch 3
-- Jalankan script ini di Supabase Dashboard -> SQL Editor
-- =========================================================

-- 1. Tabel Kegiatan
create table if not exists public.activities (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  date text not null,
  location text not null,
  short_description text not null,
  full_description text not null,
  highlights text[] not null default '{}',
  image_url text not null,
  participants_count integer not null default 1,
  created_at timestamptz not null default now()
);

-- 2. Tabel Dokumentasi
create table if not exists public.documentation (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  date text not null,
  caption text not null,
  image_url text not null,
  aspect text not null default 'landscape',
  created_at timestamptz not null default now()
);

-- 3. Aktifkan Row Level Security (RLS)
alter table public.activities enable row level security;
alter table public.documentation enable row level security;

-- Policy baca publik untuk semua pengunjung
drop policy if exists "Public read activities" on public.activities;
create policy "Public read activities"
  on public.activities for select
  to anon, authenticated
  using (true);

drop policy if exists "Public read documentation" on public.documentation;
create policy "Public read documentation"
  on public.documentation for select
  to anon, authenticated
  using (true);

-- Policy tulis hanya untuk admin yang sudah login
drop policy if exists "Authenticated insert activities" on public.activities;
create policy "Authenticated insert activities"
  on public.activities for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated update activities" on public.activities;
create policy "Authenticated update activities"
  on public.activities for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated delete activities" on public.activities;
create policy "Authenticated delete activities"
  on public.activities for delete
  to authenticated
  using (true);

drop policy if exists "Authenticated insert documentation" on public.documentation;
create policy "Authenticated insert documentation"
  on public.documentation for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated update documentation" on public.documentation;
create policy "Authenticated update documentation"
  on public.documentation for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated delete documentation" on public.documentation;
create policy "Authenticated delete documentation"
  on public.documentation for delete
  to authenticated
  using (true);

-- 4. Storage Bucket untuk foto kegiatan & dokumentasi
insert into storage.buckets (id, name, public)
values ('magang-media', 'magang-media', true)
on conflict (id) do nothing;

drop policy if exists "Public read magang-media" on storage.objects;
create policy "Public read magang-media"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'magang-media');

drop policy if exists "Authenticated upload magang-media" on storage.objects;
create policy "Authenticated upload magang-media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'magang-media');

drop policy if exists "Authenticated update magang-media" on storage.objects;
create policy "Authenticated update magang-media"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'magang-media');

drop policy if exists "Authenticated delete magang-media" on storage.objects;
create policy "Authenticated delete magang-media"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'magang-media');
