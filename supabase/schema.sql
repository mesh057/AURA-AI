-- TechPulse database schema for Supabase (PostgreSQL)
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'reader' check (role in ('reader','editor','admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text not null,
  content text not null,
  category text not null,
  image_url text,
  status text not null default 'draft' check (status in ('draft','published')),
  author_id uuid references public.profiles(id) on delete set null,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists articles_published_idx on public.articles(status,published_at desc);

create table if not exists public.bookmarks (
  user_id uuid not null references public.profiles(id) on delete cascade,
  article_id text not null,
  created_at timestamptz not null default now(),
  primary key(user_id,article_id)
);

create table if not exists public.reading_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  article_id text not null,
  read_at timestamptz not null default now()
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  topics text[] not null default '{}',
  status text not null default 'active' check(status in ('active','unsubscribed')),
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles(id,full_name)
  values(new.id, coalesce(new.raw_user_meta_data->>'full_name',''))
  on conflict(id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.articles enable row level security;
alter table public.bookmarks enable row level security;
alter table public.reading_history enable row level security;
alter table public.newsletter_subscribers enable row level security;

create policy "Profiles can be read by owner" on public.profiles for select to authenticated using (auth.uid()=id);
create policy "Profiles can be updated by owner" on public.profiles for update to authenticated using (auth.uid()=id) with check (auth.uid()=id);

create policy "Published articles are public" on public.articles for select using (status='published' or exists(select 1 from public.profiles p where p.id=auth.uid() and p.role in ('admin','editor')));
create policy "Editors can insert articles" on public.articles for insert to authenticated with check (exists(select 1 from public.profiles p where p.id=auth.uid() and p.role in ('admin','editor')));
create policy "Editors can update articles" on public.articles for update to authenticated using (exists(select 1 from public.profiles p where p.id=auth.uid() and p.role in ('admin','editor'))) with check (exists(select 1 from public.profiles p where p.id=auth.uid() and p.role in ('admin','editor')));
create policy "Admins can delete articles" on public.articles for delete to authenticated using (exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='admin'));

create policy "Users manage own bookmarks" on public.bookmarks for all to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "Users manage own reading history" on public.reading_history for all to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);

-- Newsletter subscriptions are written through the server route using a service role or a
-- separately secured insert policy. Do not expose the Supabase service-role key in a browser.
-- Add a server-only service-role implementation or an abuse-protected public signup policy.
