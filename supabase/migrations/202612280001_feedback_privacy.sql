-- Run once in the Supabase SQL editor. Safe for an empty project or the existing table.
begin;
create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  role text,
  message text not null,
  avatar_url text,
  published boolean not null default false,
  featured boolean not null default false,
  priority integer not null default 0,
  submitted_ip text
);

-- Only the Next.js server and the project owner need access to these rows.
alter table public.feedback enable row level security;
revoke all on public.feedback from public, anon, authenticated;
revoke all (id, created_at, name, email, role, message, avatar_url, published,
  featured, priority, submitted_ip) on public.feedback from public, anon, authenticated;
grant select, insert on public.feedback to service_role;
commit;
