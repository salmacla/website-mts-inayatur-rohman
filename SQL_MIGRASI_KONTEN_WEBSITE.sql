-- MIGRASI TERSESUAIKAN - MTs UNGGULAN INAYATUR ROHMAN
-- Disusun berdasarkan hasil pemeriksaan database:
-- profiles: id uuid, full_name, role, username, grade; saat ini hanya ada 1 role admin.
-- page_contents: id bigint, page_name, title, content, image_url, is_published, updated_at.
-- assessments: tabel sudah ada dengan id bigint; struktur yang ada dipertahankan.
-- PENTING: backup database terlebih dahulu. Jalankan satu kali di Supabase SQL Editor.
-- Script ini TIDAK mengubah materials, assignments, task_submissions, bucket E-Learning,
-- bucket foto-madrasah, maupun konfigurasi autentikasi yang sudah ada.

begin;

create extension if not exists pgcrypto;

-- Fungsi pemeriksaan peran. Tidak mengubah akun yang sudah ada.
create or replace function public.is_current_user_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and lower(role) = 'admin'
  );
$$;

create or replace function public.is_current_user_staff()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and lower(role) in ('admin','guru')
  );
$$;

revoke all on function public.is_current_user_admin() from public;
revoke all on function public.is_current_user_staff() from public;
grant execute on function public.is_current_user_admin() to authenticated;
grant execute on function public.is_current_user_staff() to authenticated;

-- page_contents SUDAH ADA dan id-nya bigint. Jangan dibuat ulang atau diganti tipenya.
alter table public.page_contents add column if not exists title text;
alter table public.page_contents add column if not exists content text;
alter table public.page_contents add column if not exists image_url text;
alter table public.page_contents add column if not exists is_published boolean default true;
alter table public.page_contents add column if not exists updated_at timestamptz default now();

-- Upsert website menggunakan page_name sebagai conflict target.
-- Migrasi berhenti dengan pesan jelas jika ternyata ada page_name duplikat.
do $$
begin
  if exists (
    select page_name from public.page_contents
    group by page_name having count(*) > 1
  ) then
    raise exception 'Migrasi dihentikan: ditemukan page_name duplikat pada page_contents. Periksa dan rapikan data duplikat terlebih dahulu.';
  end if;
  if not exists (
    select 1 from pg_indexes
    where schemaname='public' and tablename='page_contents'
      and indexdef ilike '%unique%' and indexdef ilike '%(page_name)%'
  ) then
    create unique index page_contents_page_name_uidx on public.page_contents(page_name);
  end if;
end $$;

-- Tabel konten tambahan untuk beranda dan halaman informasi.
create table if not exists public.site_settings (
  setting_key text primary key,
  setting_value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
create table if not exists public.school_statistics (
  id uuid primary key default gen_random_uuid(),
  stat_key text not null unique,
  label text not null,
  value text not null default '0',
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);
create table if not exists public.news_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  summary text,
  body text,
  image_url text,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  image_url text not null,
  created_at timestamptz not null default now()
);
create table if not exists public.spmb_info (
  id integer primary key,
  title text not null,
  description text,
  registration_period text,
  requirements text,
  contact text,
  is_open boolean not null default false,
  updated_at timestamptz not null default now()
);
create table if not exists public.homepage_slides (
  id uuid primary key default gen_random_uuid(),
  kicker text,
  title text not null,
  description text,
  image_url text not null,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.pkkm_documents (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  file_name text,
  storage_path text,
  is_published boolean not null default false,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- assessments SUDAH ADA dan id-nya bigint. Kolom tambahan saja yang ditambahkan.
alter table public.assessments add column if not exists description text;
alter table public.assessments add column if not exists file_name text;
alter table public.assessments add column if not exists storage_path text;
alter table public.assessments add column if not exists is_published boolean default false;
alter table public.assessments add column if not exists created_by uuid references auth.users(id) on delete set null;

-- Aktifkan RLS untuk tabel konten yang dikelola paket ini.
alter table public.page_contents enable row level security;
alter table public.site_settings enable row level security;
alter table public.school_statistics enable row level security;
alter table public.news_posts enable row level security;
alter table public.gallery_items enable row level security;
alter table public.spmb_info enable row level security;
alter table public.homepage_slides enable row level security;
alter table public.pkkm_documents enable row level security;
alter table public.assessments enable row level security;

-- Kebijakan konten publik dan pengelolaan oleh admin/guru.
do $$
begin
  if not exists(select 1 from pg_policies where schemaname='public' and tablename='page_contents' and policyname='Public read published pages') then
    create policy "Public read published pages" on public.page_contents for select to anon, authenticated using (is_published is true);
  end if;
  if not exists(select 1 from pg_policies where schemaname='public' and tablename='page_contents' and policyname='Admin manage pages') then
    create policy "Admin manage pages" on public.page_contents for all to authenticated using (public.is_current_user_admin()) with check (public.is_current_user_admin());
  end if;

  if not exists(select 1 from pg_policies where schemaname='public' and tablename='site_settings' and policyname='Public read site settings') then
    create policy "Public read site settings" on public.site_settings for select to anon, authenticated using (true);
  end if;
  if not exists(select 1 from pg_policies where schemaname='public' and tablename='site_settings' and policyname='Staff manage site settings') then
    create policy "Staff manage site settings" on public.site_settings for all to authenticated using (public.is_current_user_staff()) with check (public.is_current_user_staff());
  end if;

  if not exists(select 1 from pg_policies where schemaname='public' and tablename='school_statistics' and policyname='Public read school statistics') then
    create policy "Public read school statistics" on public.school_statistics for select to anon, authenticated using (true);
  end if;
  if not exists(select 1 from pg_policies where schemaname='public' and tablename='school_statistics' and policyname='Staff manage school statistics') then
    create policy "Staff manage school statistics" on public.school_statistics for all to authenticated using (public.is_current_user_staff()) with check (public.is_current_user_staff());
  end if;

  if not exists(select 1 from pg_policies where schemaname='public' and tablename='news_posts' and policyname='Public read published news') then
    create policy "Public read published news" on public.news_posts for select to anon, authenticated using (is_published is true);
  end if;
  if not exists(select 1 from pg_policies where schemaname='public' and tablename='news_posts' and policyname='Staff manage news') then
    create policy "Staff manage news" on public.news_posts for all to authenticated using (public.is_current_user_staff()) with check (public.is_current_user_staff());
  end if;

  if not exists(select 1 from pg_policies where schemaname='public' and tablename='gallery_items' and policyname='Public read gallery') then
    create policy "Public read gallery" on public.gallery_items for select to anon, authenticated using (true);
  end if;
  if not exists(select 1 from pg_policies where schemaname='public' and tablename='gallery_items' and policyname='Staff manage gallery') then
    create policy "Staff manage gallery" on public.gallery_items for all to authenticated using (public.is_current_user_staff()) with check (public.is_current_user_staff());
  end if;

  if not exists(select 1 from pg_policies where schemaname='public' and tablename='spmb_info' and policyname='Public read SPMB') then
    create policy "Public read SPMB" on public.spmb_info for select to anon, authenticated using (true);
  end if;
  if not exists(select 1 from pg_policies where schemaname='public' and tablename='spmb_info' and policyname='Staff manage SPMB') then
    create policy "Staff manage SPMB" on public.spmb_info for all to authenticated using (public.is_current_user_staff()) with check (public.is_current_user_staff());
  end if;

  if not exists(select 1 from pg_policies where schemaname='public' and tablename='homepage_slides' and policyname='Public read published slides') then
    create policy "Public read published slides" on public.homepage_slides for select to anon, authenticated using (is_published is true);
  end if;
  if not exists(select 1 from pg_policies where schemaname='public' and tablename='homepage_slides' and policyname='Staff manage slides') then
    create policy "Staff manage slides" on public.homepage_slides for all to authenticated using (public.is_current_user_staff()) with check (public.is_current_user_staff());
  end if;

  if not exists(select 1 from pg_policies where schemaname='public' and tablename='pkkm_documents' and policyname='Public read published PKKM metadata') then
    create policy "Public read published PKKM metadata" on public.pkkm_documents for select to anon, authenticated using (is_published is true);
  end if;
  if not exists(select 1 from pg_policies where schemaname='public' and tablename='pkkm_documents' and policyname='Staff manage PKKM') then
    create policy "Staff manage PKKM" on public.pkkm_documents for all to authenticated using (public.is_current_user_staff()) with check (public.is_current_user_staff());
  end if;

  if not exists(select 1 from pg_policies where schemaname='public' and tablename='assessments' and policyname='Public read published assessments') then
    create policy "Public read published assessments" on public.assessments for select to anon, authenticated using (is_published is true);
  end if;
  if not exists(select 1 from pg_policies where schemaname='public' and tablename='assessments' and policyname='Staff manage assessments') then
    create policy "Staff manage assessments" on public.assessments for all to authenticated using (public.is_current_user_staff()) with check (public.is_current_user_staff());
  end if;
end $$;

-- Tugas: publik hanya diberi izin membaca kolom informasi tugas yang dipakai situs.
-- Tidak memberi akses anon ke tabel task_submissions atau jawaban siswa.
do $$
begin
  if to_regclass('public.school_tasks') is not null then
    if not exists(select 1 from pg_policies where schemaname='public' and tablename='school_tasks' and policyname='Public read task notice fields') then
      create policy "Public read task notice fields" on public.school_tasks for select to anon using (true);
    end if;
    execute 'revoke select on public.school_tasks from anon';
    execute 'grant select (id, title, subject, grade, deadline, description, created_at) on public.school_tasks to anon';
  end if;
end $$;

-- Hak akses tabel untuk situs. RLS tetap menentukan baris yang boleh dibaca/diubah.
grant select on public.page_contents, public.site_settings, public.school_statistics,
  public.news_posts, public.gallery_items, public.spmb_info, public.homepage_slides,
  public.pkkm_documents, public.assessments to anon, authenticated;
grant insert, update, delete on public.page_contents, public.site_settings,
  public.school_statistics, public.news_posts, public.gallery_items, public.spmb_info,
  public.homepage_slides, public.pkkm_documents, public.assessments to authenticated;

-- Bucket dokumen harus PRIVATE. Bucket E-Learning/foto-madrasah tidak disentuh.
insert into storage.buckets(id, name, public)
values ('dokumen-asesmen','dokumen-asesmen',false), ('dokumen-pkkm','dokumen-pkkm',false)
on conflict (id) do update set public = false;

-- Tidak menghapus kebijakan Storage yang sudah ada.
-- Kebijakan akses di bawah ditambahkan hanya jika belum tersedia.

-- Staff boleh mengunggah, membaca, memperbarui, dan menghapus dokumen.
-- Pengunjung hanya boleh membuat signed URL untuk file yang metadata-nya sudah diterbitkan.
do $$
begin
  if not exists(select 1 from pg_policies where schemaname='storage' and tablename='objects' and policyname='Staff read assessment documents') then
    create policy "Staff read assessment documents" on storage.objects for select to authenticated using (bucket_id='dokumen-asesmen' and public.is_current_user_staff());
  end if;
  if not exists(select 1 from pg_policies where schemaname='storage' and tablename='objects' and policyname='Staff manage assessment files') then
    create policy "Staff manage assessment files" on storage.objects for all to authenticated using (bucket_id='dokumen-asesmen' and public.is_current_user_staff()) with check (bucket_id='dokumen-asesmen' and public.is_current_user_staff());
  end if;
  if not exists(select 1 from pg_policies where schemaname='storage' and tablename='objects' and policyname='Public read published assessment files') then
    create policy "Public read published assessment files" on storage.objects for select to anon, authenticated using (
      bucket_id='dokumen-asesmen' and exists (
        select 1 from public.assessments a where a.storage_path = storage.objects.name and a.is_published is true
      )
    );
  end if;

  if not exists(select 1 from pg_policies where schemaname='storage' and tablename='objects' and policyname='Staff read PKKM documents') then
    create policy "Staff read PKKM documents" on storage.objects for select to authenticated using (bucket_id='dokumen-pkkm' and public.is_current_user_staff());
  end if;
  if not exists(select 1 from pg_policies where schemaname='storage' and tablename='objects' and policyname='Staff manage PKKM files') then
    create policy "Staff manage PKKM files" on storage.objects for all to authenticated using (bucket_id='dokumen-pkkm' and public.is_current_user_staff()) with check (bucket_id='dokumen-pkkm' and public.is_current_user_staff());
  end if;
  if not exists(select 1 from pg_policies where schemaname='storage' and tablename='objects' and policyname='Public read published PKKM files') then
    create policy "Public read published PKKM files" on storage.objects for select to anon, authenticated using (
      bucket_id='dokumen-pkkm' and exists (
        select 1 from public.pkkm_documents p where p.storage_path = storage.objects.name and p.is_published is true
      )
    );
  end if;
end $$;

insert into public.school_statistics(stat_key,label,value,sort_order) values
  ('students','Jumlah Siswa','0',0),
  ('teachers','Guru dan Tenaga Kependidikan','0',1),
  ('classes','Rombongan Belajar','0',2),
  ('graduates','Jumlah Lulusan','0',3)
on conflict(stat_key) do nothing;

insert into public.spmb_info(id,title,is_open)
values(1,'Sistem Penerimaan Murid Baru',false)
on conflict(id) do nothing;

commit;

-- CATATAN AKUN:
-- Database saat pemeriksaan hanya memiliki satu profil admin.
-- Buat akun Ermawati (guru), Muhammad Iqbal Affandi (siswa VIII), Fitri Yani (siswa VIII),
-- dan Haikal Fikrian Syah (siswa VIII) melalui Dashboard > Kelola Akun setelah Edge Function
-- admin-create-user aktif. Jangan memasukkan password ke SQL atau membagikannya melalui chat.
