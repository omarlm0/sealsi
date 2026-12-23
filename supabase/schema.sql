/*
  Supabase schema and RLS hardening for SEALSI.
  Safe to run again on an existing project in the Supabase SQL editor.

  Security model:
  - anon can ONLY insert a new request. The table/trigger force status = 'new',
    note = '', created_at = now() and validate the payload (allowed keys, types,
    lengths, carton range, audience, reference format).
  - authenticated can SELECT requests and UPDATE only status/note. A trigger
    records every status/note change in public.request_events.
  - No API role can DELETE requests. Use the service-role/admin dashboard for
    retention cleanup.
  - RLS is enabled on requests and request_events.

  After running this file:
  1. Authentication > Users: create the employer account(s) with Auto Confirm
     User, and keep public sign-ups disabled.
  2. Authentication > Sign In / Providers: enable leaked-password protection.
  3. Authentication > URL Configuration: restrict Site URL / redirects to the
     production domain.
*/

-- ---------------------------------------------------------------------------
-- Requests table
-- ---------------------------------------------------------------------------

create table if not exists public.requests (
  reference text primary key,
  kind text not null,
  created_at timestamptz not null default now(),
  status text not null default 'new',
  note text not null default '',
  details jsonb not null
);

-- Replace any legacy auto-named constraints with the hardened set.
alter table public.requests drop constraint if exists requests_reference_check;
alter table public.requests drop constraint if exists requests_kind_check;
alter table public.requests drop constraint if exists requests_status_check;
alter table public.requests drop constraint if exists requests_note_check;
alter table public.requests drop constraint if exists requests_details_check;

alter table public.requests
  add constraint requests_reference_check
    check (reference ~ '^SLS-[0-9]{8}-[A-Z0-9]{4}$'),
  add constraint requests_kind_check
    check (kind in ('order', 'info')),
  add constraint requests_status_check
    check (status in ('new', 'confirmed', 'cancelled')),
  add constraint requests_note_check
    check (char_length(note) <= 2000),
  add constraint requests_details_check
    check (jsonb_typeof(details) = 'object');

create index if not exists requests_created_at_idx
  on public.requests (created_at desc);

create index if not exists requests_status_idx
  on public.requests (status);

-- ---------------------------------------------------------------------------
-- Server-side payload validation and server-controlled fields (INSERT)
-- ---------------------------------------------------------------------------

create or replace function public.requests_before_insert()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  allowed text[];
  key_name text;
  value jsonb;
  max_length integer;
  cartons_number numeric;
begin
  -- Never trust client-provided workflow/timestamp metadata.
  new.created_at := now();
  new.status := 'new';
  new.note := '';

  if jsonb_typeof(new.details) is distinct from 'object' then
    raise exception 'Request details must be a JSON object' using errcode = '22023';
  end if;
  if octet_length(new.details::text) > 20000 then
    raise exception 'Request payload is too large' using errcode = '22023';
  end if;

  if new.kind = 'order' then
    allowed := array[
      'reference', 'createdAt', 'product', 'cartons', 'bottles', 'litres',
      'type', 'name', 'company', 'phone', 'address', 'city', 'email', 'message'
    ];
  elsif new.kind = 'info' then
    allowed := array[
      'reference', 'createdAt', 'audience', 'company', 'name', 'email',
      'phone', 'address', 'city'
    ];
  else
    raise exception 'Unsupported request kind' using errcode = '22023';
  end if;

  -- Reject unexpected keys instead of storing arbitrary data.
  if (new.details - allowed) <> '{}'::jsonb then
    raise exception 'Unexpected field in request payload' using errcode = '22023';
  end if;

  if new.details ->> 'reference' is distinct from new.reference then
    raise exception 'Request reference mismatch' using errcode = '22023';
  end if;

  foreach key_name in array allowed loop
    value := new.details -> key_name;
    if value is not null then
      if key_name in ('cartons', 'bottles', 'litres') then
        if jsonb_typeof(value) <> 'number' then
          raise exception 'Invalid numeric field: %', key_name using errcode = '22023';
        end if;
      else
        if jsonb_typeof(value) <> 'string' then
          raise exception 'Invalid text field: %', key_name using errcode = '22023';
        end if;
        max_length := case key_name
          when 'email' then 254
          when 'message' then 2000
          when 'phone' then 40
          when 'reference' then 64
          else 300
        end;
        if char_length(value #>> '{}') > max_length then
          raise exception 'Field too long: %', key_name using errcode = '22023';
        end if;
      end if;
    end if;
  end loop;

  if new.kind = 'order' then
    if jsonb_typeof(new.details -> 'cartons') is distinct from 'number' then
      raise exception 'Order requests require a carton count' using errcode = '22023';
    end if;
    cartons_number := (new.details ->> 'cartons')::numeric;
    if cartons_number <> trunc(cartons_number)
      or cartons_number < 1
      or cartons_number > 999 then
      raise exception 'Invalid carton count' using errcode = '22023';
    end if;
  else
    if coalesce(new.details ->> 'audience', '') not in ('professional', 'reseller') then
      raise exception 'Invalid information-request audience' using errcode = '22023';
    end if;
  end if;

  return new;
end;
$$;

-- Trigger functions are not RPC endpoints.
revoke all on function public.requests_before_insert() from public, anon, authenticated;

drop trigger if exists requests_before_insert_trigger on public.requests;
create trigger requests_before_insert_trigger
  before insert on public.requests
  for each row execute function public.requests_before_insert();

-- ---------------------------------------------------------------------------
-- Audit trail for status/note updates
-- ---------------------------------------------------------------------------

create table if not exists public.request_events (
  id bigint generated always as identity primary key,
  reference text not null,
  actor_id uuid,
  actor_email text,
  changed_at timestamptz not null default now(),
  old_status text,
  new_status text,
  old_note text,
  new_note text
);

create index if not exists request_events_reference_idx
  on public.request_events (reference, changed_at desc);

alter table public.request_events enable row level security;

create or replace function public.requests_audit_update()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.status is distinct from old.status or new.note is distinct from old.note then
    insert into public.request_events (
      reference, actor_id, actor_email, old_status, new_status, old_note, new_note
    ) values (
      new.reference,
      auth.uid(),
      nullif(auth.jwt() ->> 'email', ''),
      old.status,
      new.status,
      old.note,
      new.note
    );
  end if;
  return new;
end;
$$;

revoke all on function public.requests_audit_update() from public, anon, authenticated;

drop trigger if exists requests_audit_update_trigger on public.requests;
create trigger requests_audit_update_trigger
  after update on public.requests
  for each row execute function public.requests_audit_update();

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

alter table public.requests enable row level security;

drop policy if exists "Public can submit requests" on public.requests;
create policy "Public can submit requests"
  on public.requests
  for insert
  to anon
  with check (
    status = 'new'
    and note = ''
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
    and char_length(note) <= 2000
  );

drop policy if exists "Authenticated team can read request history" on public.request_events;
create policy "Authenticated team can read request history"
  on public.request_events
  for select
  to authenticated
  using (true);

-- ---------------------------------------------------------------------------
-- Explicit least-privilege grants
-- ---------------------------------------------------------------------------

revoke all on table public.requests from public, anon, authenticated;
grant insert on table public.requests to anon;
grant select on table public.requests to authenticated;
-- Only the workflow fields can be patched by the team API.
grant update (status, note) on table public.requests to authenticated;

revoke all on table public.request_events from public, anon, authenticated;
grant select on table public.request_events to authenticated;
