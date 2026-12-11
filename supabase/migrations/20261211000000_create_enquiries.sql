create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text,
  state text,
  service text,
  message text,
  system_spec text,
  source text,
  status text not null default 'new'
    check (status in ('new', 'contacted', 'closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.enquiries enable row level security;
revoke all on table public.enquiries from public, anon, authenticated;
grant all on table public.enquiries to service_role;

create or replace function public.set_enquiry_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $function$
begin
  new.updated_at = pg_catalog.now();
  return new;
end;
$function$;

drop trigger if exists enquiries_set_updated_at on public.enquiries;
create trigger enquiries_set_updated_at
before update on public.enquiries
for each row execute function public.set_enquiry_updated_at();

create table if not exists public.enquiry_rate_limits (
  client_hash text primary key
    check (client_hash ~ '^[0-9a-f]{64}$'),
  window_started_at timestamptz not null,
  request_count integer not null check (request_count > 0)
);

alter table public.enquiry_rate_limits enable row level security;
revoke all on table public.enquiry_rate_limits from public, anon, authenticated, service_role;

create or replace function public.consume_enquiry_rate_limit(p_client_hash text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $function$
declare
  attempts integer;
begin
  if p_client_hash is null or p_client_hash !~ '^[0-9a-f]{64}$' then
    raise exception 'Invalid enquiry rate-limit key';
  end if;

  delete from public.enquiry_rate_limits
  where window_started_at < pg_catalog.now() - interval '1 day';

  insert into public.enquiry_rate_limits (client_hash, window_started_at, request_count)
  values (p_client_hash, pg_catalog.now(), 1)
  on conflict (client_hash) do update
  set window_started_at = case
        when public.enquiry_rate_limits.window_started_at <= pg_catalog.now() - interval '1 hour'
          then pg_catalog.now()
        else public.enquiry_rate_limits.window_started_at
      end,
      request_count = case
        when public.enquiry_rate_limits.window_started_at <= pg_catalog.now() - interval '1 hour'
          then 1
        else public.enquiry_rate_limits.request_count + 1
      end
  returning request_count into attempts;

  return attempts <= 5;
end;
$function$;

revoke all on function public.consume_enquiry_rate_limit(text) from public, anon, authenticated;
grant execute on function public.consume_enquiry_rate_limit(text) to service_role;
