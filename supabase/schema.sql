-- SEALSI — Supabase schema for shared requests and the employer dashboard.
--
-- Run this once in the Supabase SQL editor (or `supabase db push` if you use
-- the CLI). Afterward:
--   1. Authentication > Users: create the employer account (email + password).
--   2. Authentication > Sign In / Providers: disable public sign-ups.
--   3. Copy the project URL + public anon key into `.env.local` and your host.
--
-- Security model:
--   * anon can ONLY insert new requests (status must be "new", note empty).
--   * authenticated can select and update requests, and nothing else.
--   * no delete access is granted.
--   * RLS is enabled on the table.

create table if not exists public.requests (
  reference text primary key check (length(reference) > 0),
  kind text not null check (kind in ('order', 'info')),
  created_at timestamptz not null default now(),
  status text not null default 'new' check (status in ('new', 'confirmed', 'cancelled')),
  note text not null default '',
  details jsonb not null check (jsonb_typeof(details) = 'object')
);

create index if not exists requests_created_at_idx
  on public.requests (created_at desc);

create index if not exists requests_status_idx
  on public.requests (status);

alter table public.requests enable row level security;

drop policy if exists "Public can submit requests" on public.requests;
create policy "Public can submit requests"
  on public.requests
  for insert
  to anon
  with check (
    status = 'new'
    and note = ''
    and length(reference) > 0
    and jsonb_typeof(details) = 'object'
  );

drop policy if exists "Authenticated team can read requests" on public.requests;
create policy "Authenticated team can read requests"
  on public.requests
  for select
  to authenticated
  using (true);

drop policy if exists "Authenticated team can update requests" on public.requests;
create policy "Authenticated team can update requests"
  on public.requests
  for update
  to authenticated
  using (true)
  with check (
    kind in ('order', 'info')
    and status in ('new', 'confirmed', 'cancelled')
  );

-- Explicit table grants so the API roles only get what RLS allows.
revoke all on table public.requests from anon, authenticated;
grant insert on table public.requests to anon;
grant select, update on table public.requests to authenticated;
