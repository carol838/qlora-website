-- Apply after catalog.sql. Existing requests are never queued retroactively.
begin;
do $$
begin
  if current_user <> 'postgres' then raise exception 'Run as postgres in SQL Editor'; end if;
  if (select count(*) from pg_available_extensions where name in ('pg_net','pg_cron')) <> 2 then
    raise exception 'Required extensions unavailable';
  end if;
  if to_regclass('public.catalog_requests') is null or to_regclass('public.catalog_limits') is null then
    raise exception 'Missing catalog base tables';
  end if;
  if exists (select from pg_namespace where nspname='catalog_private' and nspowner <> 'postgres'::regrole) then
    raise exception 'Unexpected private schema owner';
  end if;
end $$;
create schema if not exists catalog_private;
revoke all on schema catalog_private from public, anon, authenticated;
create table if not exists catalog_private.outbox (
  request_id uuid primary key references public.catalog_requests(id),
  state text not null default 'Pending' check (state in ('Pending','Sent','Failed')),
  attempts int not null default 0,
  next_attempt timestamptz not null default now(),
  http_id bigint unique,
  dispatched_at timestamptz,
  last_error text,
  sent_at timestamptz,
  manual_retries int not null default 0
);
create index if not exists catalog_pending on catalog_private.outbox(next_attempt) where state='Pending';
create table if not exists catalog_private.submissions (
  submission_id uuid primary key,
  request_id uuid not null references public.catalog_requests(id),
  fingerprint text not null,
  created_at timestamptz not null default now()
);
create index if not exists catalog_recent on catalog_private.submissions(fingerprint,created_at);
alter table catalog_private.outbox enable row level security;
alter table catalog_private.submissions enable row level security;

create or replace function public.enqueue_catalog(submission_id uuid, details jsonb, bucket text)
returns jsonb language plpgsql security definer set search_path = pg_catalog, catalog_private, pg_temp as $$
declare
  hits int;
  saved submissions;
  rid uuid;
  fingerprint_key text := encode(sha256(convert_to(details::text,'UTF8')),'hex');
begin
  delete from public.catalog_limits where starts < now()-interval '15 minutes';
  insert into public.catalog_limits values ($3,now(),1)
    on conflict on constraint catalog_limits_pkey do update set attempts=public.catalog_limits.attempts+1
    returning attempts into hits;
  if hits > 5 then return jsonb_build_object('status','limited'); end if;

  perform pg_advisory_xact_lock(hashtextextended($1::text,0));
  select * into saved from submissions s where s.submission_id=$1;
  if found then
    if saved.fingerprint<>fingerprint_key or saved.created_at<=now()-interval '15 minutes' then
      return jsonb_build_object('status','invalid');
    end if;
    rid := saved.request_id;
  else
    -- A refresh or a second tab can supply a different browser nonce.
    perform pg_advisory_xact_lock(hashtextextended(fingerprint_key,1));
    select s.request_id into rid from submissions s
      join public.catalog_requests r on r.id=s.request_id
      where s.fingerprint=fingerprint_key and r.created_at>now()-interval '15 minutes'
      limit 1;
    if rid is null then
      insert into public.catalog_requests(id,details,sending_until)
        values(gen_random_uuid(),$2,now()) returning id into rid;
      insert into outbox(request_id) values(rid);
    end if;
    insert into submissions(submission_id,request_id,fingerprint) values($1,rid,fingerprint_key);
  end if;
  return jsonb_build_object('status','saved','request_id',rid);
end $$;
revoke all on function public.enqueue_catalog(uuid,jsonb,text) from public,anon,authenticated;
grant execute on function public.enqueue_catalog(uuid,jsonb,text) to service_role;

create or replace view catalog_private.customer_requests as
  select * from public.catalog_requests
  where details->>'lead_source'='catalog_download' and details->>'is_test' is distinct from 'true';

create or replace function catalog_private.retry_failed(target uuid)
returns boolean language sql set search_path=pg_catalog,catalog_private as $$
  with changed as (
    update outbox set state='Pending', attempts=0, next_attempt=now(), http_id=null,
      dispatched_at=null, manual_retries=manual_retries+1
    where request_id=target and state='Failed' and sent_at is null returning 1
  ) select exists(select from changed)
$$;
revoke all on all tables in schema catalog_private from public,anon,authenticated;
revoke execute on all functions in schema catalog_private from public,anon,authenticated;
notify pgrst, 'reload schema';
commit;
