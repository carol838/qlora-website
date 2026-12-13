-- Run once in the same Supabase project as the private PDF.
create table public.catalog_requests (
  id uuid primary key,
  created_at timestamptz not null default now(),
  details jsonb not null,
  sending_until timestamptz not null,
  notified_at timestamptz
);
create table public.catalog_limits (bucket text primary key, starts timestamptz, attempts int);
alter table public.catalog_requests enable row level security;
alter table public.catalog_limits enable row level security;
revoke all on public.catalog_requests, public.catalog_limits from anon, authenticated;
grant select, insert, update, delete on public.catalog_requests, public.catalog_limits to service_role;

create function public.request_catalog(request_id uuid, details jsonb, bucket text)
returns jsonb language plpgsql set search_path = public as $$
declare
  hits int;
  lead catalog_requests;
begin
  delete from catalog_limits where starts < now() - interval '15 minutes';
  insert into catalog_limits values ($3, now(), 1)
    on conflict on constraint catalog_limits_pkey do update set attempts = catalog_limits.attempts + 1
    returning attempts into hits;
  if hits > 5 then return jsonb_build_object('status','limited'); end if;
  insert into catalog_requests(id,details,sending_until) values ($1,$2,now()+interval '45 seconds')
    on conflict (id) do nothing returning * into lead;
  if not found then
    select * into lead from catalog_requests where id=$1 for update;
    if lead.details <> $2 or lead.created_at < now()-interval '15 minutes' then
      return jsonb_build_object('status','invalid');
    end if;
    if lead.notified_at is not null then return jsonb_build_object('status','sent'); end if;
    if lead.sending_until > now() then return jsonb_build_object('status','busy'); end if;
    update catalog_requests set sending_until=now()+interval '45 seconds' where id=$1;
  end if;
  return jsonb_build_object('status','notify','created_at',lead.created_at);
end $$;

create function public.catalog_notified(request_id uuid) returns boolean
language sql set search_path = public as $$
  update catalog_requests set notified_at=now() where id=$1 returning true
$$;
revoke execute on function public.request_catalog(uuid,jsonb,text), public.catalog_notified(uuid) from public, anon, authenticated;
grant execute on function public.request_catalog(uuid,jsonb,text), public.catalog_notified(uuid) to service_role;
