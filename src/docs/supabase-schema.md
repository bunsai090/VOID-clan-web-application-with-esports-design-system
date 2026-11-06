# VOID — Supabase schema & migration guide

The prototype stores data in the browser via `utils/clanApi.ts`. Every page reads and writes **only** through that file, so going live means re-implementing its functions with `@supabase/supabase-js` — no page changes.

> Never put the `service_role` key in frontend code. The frontend uses only the public **anon** key; Row Level Security does the protecting.

## 1. Tables

```sql
create type clan_position as enum ('leader','co_leader','officer','moderator','member');
create type player_status as enum ('active','inactive');
create type squad_status as enum ('active','recruiting','inactive');
create type achievement_category as enum ('victory','tournament','championship','mvp','individual','recognition');
create type history_event_type as enum ('founding','battle','milestone','growth');
create type gallery_category as enum ('gameplay','group','tournament','matches','highlights');
create type application_status as enum ('pending','reviewing','approved','rejected');

create table profiles (
  id uuid primary key references auth.users on delete cascade,
  username text not null,
  role text not null default 'viewer' check (role in ('viewer','admin')),
  avatar_url text
);

create table squads (
  id uuid primary key default gen_random_uuid(),
  squad_name text not null unique,
  description text not null default '',
  squad_leader_id uuid,              -- FK added after members exists
  image_url text,
  status squad_status not null default 'active',
  created_at timestamptz not null default now()
);

create table members (
  id uuid primary key default gen_random_uuid(),
  ign text not null,
  real_name text,
  biography text not null default '',
  profile_image text,
  clan_position clan_position not null default 'member',
  squad_id uuid references squads(id) on delete set null,
  join_date date not null default current_date,
  player_status player_status not null default 'active',
  favorite_weapon text,
  playstyle text,
  responsibilities text[] not null default '{}',
  social_links jsonb not null default '{}',
  stats jsonb not null default '[]',      -- [{ "label": "...", "value": "..." }] supplied by admins only
  featured boolean not null default false,
  created_at timestamptz not null default now()
);
create unique index members_ign_unique on members (lower(ign));
create index members_squad_idx on members (squad_id);
create index members_status_idx on members (player_status);
-- Only one clan leader
create unique index one_leader on members (clan_position) where clan_position = 'leader';

alter table squads add constraint squads_leader_fk
  foreign key (squad_leader_id) references members(id) on delete set null;

create table achievements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  achievement_date date not null,
  image_url text,
  member_id uuid references members(id) on delete set null,
  category achievement_category not null
);
create index achievements_date_idx on achievements (achievement_date desc);

create table clan_history (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  event_date date not null,
  image_url text,
  event_type history_event_type not null default 'milestone'
);

create table gallery (
  id uuid primary key default gen_random_uuid(),
  image_url text not null,
  caption text not null,
  category gallery_category not null,
  upload_date date not null default current_date
);

create table applications (
  id uuid primary key default gen_random_uuid(),
  ign text not null check (char_length(ign) between 2 and 24),
  age int check (age between 10 and 99),
  previous_clan text,
  experience text not null,
  reason text not null,
  contact text not null,
  application_status application_status not null default 'pending',
  submitted_at timestamptz not null default now()
);
create index applications_status_idx on applications (application_status);

create table clan_settings (
  id int primary key default 1 check (id = 1),   -- single row
  clan_name text not null,
  clan_tag text not null,
  slogan text not null,
  description text not null,
  logo_url text,
  social_links jsonb not null default '{}',
  content jsonb not null default '{}'            -- tagline, background, mission, vision, founders, rules…
);
```

## 2. Row Level Security

```sql
create or replace function is_admin() returns boolean
language sql stable security definer as $$
  select exists (select 1 from profiles where id = auth.uid() and role = 'admin');
$$;

-- Enable RLS everywhere
alter table profiles enable row level security;
alter table members enable row level security;
alter table squads enable row level security;
alter table achievements enable row level security;
alter table clan_history enable row level security;
alter table gallery enable row level security;
alter table applications enable row level security;
alter table clan_settings enable row level security;

-- Public read on public tables
create policy "public read" on members       for select using (true);
create policy "public read" on squads        for select using (true);
create policy "public read" on achievements  for select using (true);
create policy "public read" on clan_history  for select using (true);
create policy "public read" on gallery       for select using (true);
create policy "public read" on clan_settings for select using (true);

-- Admin write on public tables (repeat per table)
create policy "admin write" on members for all using (is_admin()) with check (is_admin());
create policy "admin write" on squads for all using (is_admin()) with check (is_admin());
create policy "admin write" on achievements for all using (is_admin()) with check (is_admin());
create policy "admin write" on clan_history for all using (is_admin()) with check (is_admin());
create policy "admin write" on gallery for all using (is_admin()) with check (is_admin());
create policy "admin write" on clan_settings for all using (is_admin()) with check (is_admin());

-- Applications: anyone may submit (always as 'pending'), only admins may read/update/delete
create policy "anyone can apply" on applications for insert
  with check (application_status = 'pending');
create policy "admin manage" on applications for select using (is_admin());
create policy "admin update" on applications for update using (is_admin()) with check (is_admin());
create policy "admin delete" on applications for delete using (is_admin());

-- Profiles: users read their own; admins read all
create policy "own profile" on profiles for select using (id = auth.uid() or is_admin());
```

## 3. Storage buckets

| Bucket         | Public read | Write          |
|----------------|-------------|----------------|
| `avatars`      | yes         | admins only    |
| `gallery`      | yes         | admins only    |
| `achievements` | yes         | admins only    |
| `branding`     | yes         | admins only    |

```sql
create policy "admin upload" on storage.objects for insert
  with check (bucket_id in ('avatars','gallery','achievements','branding') and is_admin());
create policy "admin delete" on storage.objects for delete
  using (bucket_id in ('avatars','gallery','achievements','branding') and is_admin());
```

## 4. Swapping the data layer

1. Add `@supabase/supabase-js` to `package.json`; create the client with `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
2. Re-implement in `utils/clanApi.ts`:
   - `fetchDatabase` → parallel `select` from each table, mapped to the camelCase types in `types/clan.ts`.
   - `upsertRecord` / `deleteRecord` → `upsert` / `delete` on the matching table (FK `on delete set null` replaces the manual cascade).
   - `submitApplication` → `insert` into `applications`.
   - `signIn` / `signOut` / `getSession` → `supabase.auth.signInWithPassword`, `signOut`, `getSession`; confirm `profiles.role = 'admin'`.
3. Replace `utils/image.ts` with an upload to the relevant Storage bucket returning the public URL.
4. Remove the sample data files in `data/` once real records are imported.
