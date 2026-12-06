-- =========================================================
-- HBV YBS Topluluğu - Supabase Veritabanı Şeması ve RLS
-- Bu dosyanın tamamını Supabase Dashboard -> SQL Editor'e
-- yapıştırıp "Run" butonuna basarak çalıştırabilirsiniz.
-- =========================================================

-- 1. Moderatör & Ana Yönetici Profilleri (Tik Bazlı Yetkiler)
create table if not exists public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  full_name text not null,
  is_super_admin boolean not null default false,
  can_manage_banner boolean not null default false,
  can_manage_alumni boolean not null default false,
  can_manage_projects boolean not null default false,
  can_manage_events boolean not null default false,
  can_manage_magazine boolean not null default false,
  can_manage_team boolean not null default false,
  can_manage_settings boolean not null default false,
  created_at timestamptz not null default now()
);

-- 2. Genel Site Ayarları (Tek Satır: id = 1)
create table if not exists public.site_settings (
  id int primary key default 1 check (id = 1),
  tagline text not null default 'HBV YBS Olarak Yönetim Bilişim Sistemleri Öğrencilerini Sektöre Hazırlıyoruz',
  address text not null default 'HBV Üniversitesi İİBF Fakültesi, Ankara',
  email text not null default 'hacibayramybs@gmail.com',
  join_link text not null default 'https://docs.google.com/forms/d/e/1FAIpQLSfJCumHifGX-lL1m51H9q8A9OpTKMf6LrQVaQQn90iiin6upw/viewform',
  instagram_url text not null default 'https://instagram.com/',
  linkedin_url text not null default 'https://www.linkedin.com/company/ankara-hac%C4%B1-bayram-veli-%C3%BCniversitesi-y%C3%B6netim-bili%C5%9Fim-sistemleri-toplulu%C4%9Fu/home/',
  whatsapp_url text not null default 'https://chat.whatsapp.com/ClT5yMIL9WXDwX09g6pxl5',
  youtube_url text not null default 'https://youtube.com/',
  about_story text not null default 'HBV Yönetim Bilişim Sistemleri Topluluğu, öğrencileri bilişim ve iş dünyasına hazırlamak amacıyla kurulmuştur.',
  about_vision text not null default 'Teknoloji ve yönetim bilimini birleştiren, sektöre yön veren YBS profesyonelleri yetiştirmek.',
  about_mission text not null default 'Zirveler, teknik atölyeler, projeler ve yayınlarla öğrencilerin gelişimini desteklemek.',
  updated_at timestamptz not null default now()
);

insert into public.site_settings (id) values (1) on conflict (id) do nothing;

-- 3. Giriş Afişi / Popup (Tek Satır: id = 1)
create table if not exists public.banner_popup (
  id int primary key default 1 check (id = 1),
  is_active boolean not null default false,
  title text not null default '',
  description text not null default '',
  image_url text not null default '',
  link_url text not null default '',
  link_text text not null default 'Detayları İncele',
  updated_at timestamptz not null default now()
);

insert into public.banner_popup (id) values (1) on conflict (id) do nothing;

-- 4. Biz Kimiz: Yönetim Kurulu ve Komite Üyeleri
create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  role text not null,
  committee text not null default 'Yönetim Kurulu',
  photo_url text default '',
  linkedin_url text default '',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 5. Faaliyetlerimiz (Etkinlikler)
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  event_date timestamptz not null,
  location text not null default 'HBV İİBF',
  image_url text default '',
  registration_url text default '',
  is_upcoming boolean not null default true,
  created_at timestamptz not null default now()
);

-- 6. Projeler (Moderatör Onaylı)
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  owner_name text not null,
  owner_email text default '',
  github_url text default '',
  demo_url text default '',
  image_url text default '',
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

-- 7. Dergi Sayıları
create table if not exists public.magazines (
  id uuid primary key default gen_random_uuid(),
  issue_number int not null,
  title text not null,
  slug text unique not null,
  pdf_url text not null,
  cover_url text default '',
  published_at date not null default current_date,
  created_at timestamptz not null default now()
);

-- 8. Mezunlar (Moderatör Onaylı)
create table if not exists public.alumni (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  company text not null,
  position text not null default 'YBS Mezunu',
  graduation_year text default '',
  email text default '',
  linkedin_url text default '',
  github_url text default '',
  photo_url text default '',
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

-- =========================================================
-- RLS (Row Level Security) Etkinleştirme
-- =========================================================
alter table public.admin_profiles enable row level security;
alter table public.site_settings enable row level security;
alter table public.banner_popup enable row level security;
alter table public.team_members enable row level security;
alter table public.events enable row level security;
alter table public.projects enable row level security;
alter table public.magazines enable row level security;
alter table public.alumni enable row level security;

-- Yardımcı Yetki Fonksiyonu
create or replace function public.has_admin_perm(perm_name text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  prof public.admin_profiles;
begin
  if auth.uid() is null then
    return false;
  end if;

  select * into prof from public.admin_profiles where id = auth.uid();
  if not found then
    return false;
  end if;

  if prof.is_super_admin then
    return true;
  end if;

  case perm_name
    when 'banner' then return prof.can_manage_banner;
    when 'alumni' then return prof.can_manage_alumni;
    when 'projects' then return prof.can_manage_projects;
    when 'events' then return prof.can_manage_events;
    when 'magazine' then return prof.can_manage_magazine;
    when 'team' then return prof.can_manage_team;
    when 'settings' then return prof.can_manage_settings;
    when 'super' then return prof.is_super_admin;
    else return false;
  end case;
end;
$$;

-- admin_profiles Politikaları
create policy "Kendi profilini okuyabilir" on public.admin_profiles
  for select using (auth.uid() = id or public.has_admin_perm('super'));

create policy "Sadece super admin profil ekler" on public.admin_profiles
  for insert with check (public.has_admin_perm('super'));

create policy "Sadece super admin profil günceller" on public.admin_profiles
  for update using (public.has_admin_perm('super'));

create policy "Sadece super admin profil siler" on public.admin_profiles
  for delete using (public.has_admin_perm('super'));

-- site_settings Politikaları
create policy "Herkes ayarları okuyabilir" on public.site_settings
  for select using (true);

create policy "Yetkili ayarları günceller" on public.site_settings
  for update using (public.has_admin_perm('settings'));

-- banner_popup Politikaları
create policy "Herkes afişi okuyabilir" on public.banner_popup
  for select using (true);

create policy "Yetkili afişi günceller" on public.banner_popup
  for update using (public.has_admin_perm('banner'));

-- team_members Politikaları
create policy "Herkes ekibi okuyabilir" on public.team_members
  for select using (true);

create policy "Yetkili ekip yönetir" on public.team_members
  for all using (public.has_admin_perm('team')) with check (public.has_admin_perm('team'));

-- events Politikaları
create policy "Herkes etkinlikleri okuyabilir" on public.events
  for select using (true);

create policy "Yetkili etkinlik yönetir" on public.events
  for all using (public.has_admin_perm('events')) with check (public.has_admin_perm('events'));

-- projects Politikaları
create policy "Herkes onaylı projeleri görür" on public.projects
  for select using (status = 'approved' or public.has_admin_perm('projects'));

create policy "Herkes proje başvurusu yapabilir" on public.projects
  for insert with check (status = 'pending');

create policy "Yetkili projeleri günceller" on public.projects
  for update using (public.has_admin_perm('projects'));

create policy "Yetkili projeleri siler" on public.projects
  for delete using (public.has_admin_perm('projects'));

-- magazines Politikaları
create policy "Herkes dergileri okuyabilir" on public.magazines
  for select using (true);

create policy "Yetkili dergi yönetir" on public.magazines
  for all using (public.has_admin_perm('magazine')) with check (public.has_admin_perm('magazine'));

-- alumni Politikaları
create policy "Herkes onaylı mezunları görür" on public.alumni
  for select using (status = 'approved' or public.has_admin_perm('alumni'));

create policy "Herkes mezun başvurusu yapabilir" on public.alumni
  for insert with check (status = 'pending');

create policy "Yetkili mezunları günceller" on public.alumni
  for update using (public.has_admin_perm('alumni'));

create policy "Yetkili mezunları siler" on public.alumni
  for delete using (public.has_admin_perm('alumni'));

-- =========================================================
-- Storage Bucket'ları (Görseller & Dergi PDF'leri)
-- =========================================================
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('magazines', 'magazines', true)
on conflict (id) do nothing;

create policy "Herkes media okuyabilir" on storage.objects
  for select using (bucket_id in ('media', 'magazines'));

create policy "Giriş yapmış yetkililer yükleyebilir" on storage.objects
  for insert with check (
    bucket_id in ('media', 'magazines')
    and auth.uid() is not null
  );

create policy "Giriş yapmış yetkililer silebilir" on storage.objects
  for delete using (
    bucket_id in ('media', 'magazines')
    and auth.uid() is not null
  );

-- =========================================================
-- Tablo Erişim İzinleri (GRANT)
-- =========================================================
grant usage on schema public to anon, authenticated, service_role;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
grant select on public.site_settings, public.banner_popup, public.team_members, public.events, public.magazines to anon, authenticated;
grant select, insert on public.projects, public.alumni to anon, authenticated;
grant select, insert, update, delete on public.admin_profiles, public.site_settings, public.banner_popup, public.team_members, public.events, public.projects, public.magazines, public.alumni to authenticated;

-- 9. Anasayfa Komite Kartları
create table if not exists public.committees (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  tag text not null default '',
  icon_name text not null default 'code',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table public.committees enable row level security;

create policy "Herkes komiteleri okuyabilir" on public.committees
  for select using (true);

create policy "Yetkili komite yönetir" on public.committees
  for all using (public.has_admin_perm('team')) with check (public.has_admin_perm('team'));

grant select on public.committees to anon, authenticated;
grant select, insert, update, delete on public.committees to authenticated;
grant all on public.committees to service_role;

insert into public.committees (title, description, tag, icon_name, sort_order) values
  ('Yazılım & Teknoloji', 'Web, veri analitiği ve yapay zeka alanlarında gerçek öğrenci projeleri geliştirir, teknik atölyeler düzenler.', 'Proje & Ar-Ge', 'code', 1),
  ('Organizasyon & Zirve', 'Sektör liderlerini kampüse taşıyan büyük YBS zirvelerini, söyleşileri ve kariyer günlerini planlar.', 'Etkinlik', 'megaphone', 2),
  ('Tasarım & Medya', 'Topluluğun görsel kimliğini, etkinlik afişlerini, sosyal medya içeriklerini ve YBS Dergi tasarımını üretir.', 'Kreatif', 'palette', 3),
  ('Kurumsal İletişim', 'Şirketlerle sponsorluk, staj iş birlikleri ve mezun ağı bağlantılarını kurarak öğrencilere fırsatlar yaratır.', 'Network & Kariyer', 'handshake', 4);

-- 10. İstek & Şikayetler
alter table public.admin_profiles
  add column if not exists can_manage_feedback boolean not null default false;

create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  type text not null default 'istek' check (type in ('istek', 'sikayet')),
  sender_name text default '',
  sender_email text default '',
  subject text not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.feedback enable row level security;

create policy "Herkes istek ve sikayet gonderebilir" on public.feedback
  for insert with check (true);

create policy "Yetkili istek ve sikayetleri okur" on public.feedback
  for select using (
    exists (
      select 1 from public.admin_profiles
      where id = auth.uid() and (is_super_admin = true or can_manage_feedback = true)
    )
  );

create policy "Yetkili istek ve sikayetleri gunceller" on public.feedback
  for update using (
    exists (
      select 1 from public.admin_profiles
      where id = auth.uid() and (is_super_admin = true or can_manage_feedback = true)
    )
  );

create policy "Yetkili istek ve sikayetleri siler" on public.feedback
  for delete using (
    exists (
      select 1 from public.admin_profiles
      where id = auth.uid() and (is_super_admin = true or can_manage_feedback = true)
    )
  );

grant insert on public.feedback to anon, authenticated;
grant select, update, delete on public.feedback to authenticated;
grant all on public.feedback to service_role;
