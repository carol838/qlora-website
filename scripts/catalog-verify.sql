-- Read-only, run in SQL Editor at least two minutes after installing the worker.
select
 (select jsonb_object_agg(extname,extversion) from pg_extension
  where extname in ('pg_cron','pg_net')) as installed,
 (select count(*) from pg_class where relrowsecurity and oid in (
  'catalog_private.outbox'::regclass,'catalog_private.submissions'::regclass,
  'public.catalog_requests'::regclass,'public.catalog_limits'::regclass)) as rls_tables,
 (select bool_and(not has_schema_privilege(oid,'catalog_private','USAGE')
   and has_function_privilege(oid,'public.enqueue_catalog(uuid,jsonb,text)','EXECUTE')=(rolname='service_role')
   and not has_function_privilege(oid,'catalog_private.retry_failed(uuid)','EXECUTE')
   and not has_function_privilege(oid,'catalog_private.process_notifications()','EXECUTE'))
  from pg_roles where rolname in ('anon','authenticated','service_role')) as permissions_ok,
 (select count(*) from cron.job where jobname='qlora-catalog-notifications' and active
  and schedule='* * * * *') as active_jobs,
 (select jsonb_agg(run.status order by run.start_time desc) from
   (select d.status,d.start_time from cron.job_run_details d join cron.job j on j.jobid=d.jobid
    where j.jobname='qlora-catalog-notifications' order by d.start_time desc limit 3) run) as recent_runs,
 (select count(*) from public.catalog_requests) as requests_now,
 (select count(notified_at) from public.catalog_requests) as notified_now,
 (select count(*) from catalog_private.outbox) as queued_total,
 (select count(*) from catalog_private.customer_requests where details->>'is_test'='true') as tests_counted_as_customers,
 (select jsonb_agg(test) from
   (select o.request_id,o.state,o.attempts,o.manual_retries,o.last_error,r.notified_at
    from catalog_private.outbox o join public.catalog_requests r on r.id=o.request_id
    where r.details->>'is_test'='true' order by r.created_at desc limit 5) test) as recent_tests;
