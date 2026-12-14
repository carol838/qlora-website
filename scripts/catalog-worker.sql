-- Install after catalog-outbox.sql as database owner.
begin;
do $$
begin
  if current_user <> 'postgres' or to_regclass('catalog_private.outbox') is null then
    raise exception 'Run catalog-outbox.sql first, as postgres';
  end if;
end $$;
create extension if not exists pg_net;
create extension if not exists pg_cron;

create or replace function catalog_private.process_notifications()
returns void language plpgsql set search_path=pg_catalog,catalog_private as $$
declare
  job record;
  result record;
  accepted boolean;
  retryable boolean;
  reason text;
  ticket bigint;
begin
  for job in
    select o.*, r.details, r.created_at from outbox o
    join public.catalog_requests r on r.id=o.request_id
    where o.state='Pending' and o.next_attempt<=now()
    order by o.next_attempt limit 25 for update of o skip locked
  loop
    retryable := false;
    if job.http_id is null then
      begin
        -- pg_net starts HTTP only after this transaction commits.
        ticket := net.http_post(
          url := 'https://formsubmit.co/ajax/carol.qloratech@gmail.com',
          headers := jsonb_build_object('Content-Type','application/json','Accept','application/json',
            'Referer','https://www.qloratech.com/'),
          body := job.details || jsonb_build_object('request_id',job.request_id,
            'submitted_at',job.created_at,'_subject',case when job.details->>'is_test'='true'
            then '[QLORA TEST] Catalog verification '||job.request_id
            else '[QLORA] New Water Dispenser Catalog Request' end),
          timeout_milliseconds := 180000);
        if ticket is null then raise exception 'No queue ticket'; end if;
        update outbox set http_id=ticket, dispatched_at=now(), attempts=attempts+1,
          next_attempt=now()+interval '30 seconds' where request_id=job.request_id;
        continue;
      exception when others then
        -- The subtransaction rolled back before any HTTP dispatch.
        job.attempts := job.attempts+1;
        reason := 'queue error '||sqlstate;
        retryable := true;
      end;
    else
      select status_code, timed_out, error_msg, content into result
        from net._http_response where id=job.http_id;
      if not found and job.dispatched_at>now()-interval '10 minutes' then
        update outbox set next_attempt=now()+interval '30 seconds' where request_id=job.request_id;
        continue;
      end if;
      accepted := false;
      if result.status_code between 200 and 299 and not coalesce(result.timed_out,false)
        and result.error_msg is null then
        begin
          accepted := (result.content::jsonb->>'success')='true';
        exception when invalid_text_representation then
          accepted := false;
        end;
      end if;
      if accepted then
        update outbox set state='Sent', sent_at=now(), last_error=null where request_id=job.request_id;
        update public.catalog_requests set notified_at=now() where id=job.request_id;
        continue;
      end if;
      -- A timeout can hide successful delivery. Require mailbox review before replay.
      retryable := result.status_code=429 and not coalesce(result.timed_out,false) and result.error_msg is null;
      reason := case when retryable then 'HTTP 429'
        else 'Unconfirmed delivery, check inbox. HTTP '||coalesce(result.status_code::text,'unknown') end;
    end if;

    update outbox set state=case when retryable and job.attempts<3 then 'Pending' else 'Failed' end,
      attempts=job.attempts, http_id=null, last_error=reason,
      next_attempt=now()+case when job.attempts=1 then interval '2 minutes' else interval '10 minutes' end
      where request_id=job.request_id;
  end loop;
end $$;
revoke execute on function catalog_private.process_notifications() from public,anon,authenticated;
do $$
begin
  if exists (select from cron.job where jobname='qlora-catalog-notifications'
    and (username<>current_user or command<>'select catalog_private.process_notifications()')) then
    raise exception 'Conflicting cron job. Inspect before proceeding';
  end if;
  perform cron.schedule('qlora-catalog-notifications','* * * * *','select catalog_private.process_notifications()');
  if (select count(*) from cron.job where jobname='qlora-catalog-notifications' and active) <> 1 then
    raise exception 'Expected one active catalog job';
  end if;
end $$;
commit;
