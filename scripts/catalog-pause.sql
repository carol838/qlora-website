-- Emergency pause only. Leaves all data, extensions and historical records intact.
begin;
do $$
declare job_id bigint;
begin
  if to_regclass('cron.job') is not null then
    for job_id in select jobid from cron.job where jobname='qlora-catalog-notifications'
      and username=current_user and command='select catalog_private.process_notifications()'
    loop
      perform cron.unschedule(job_id);
    end loop;
  end if;
  if to_regprocedure('public.enqueue_catalog(uuid,jsonb,text)') is not null then
    revoke execute on function public.enqueue_catalog(uuid,jsonb,text) from service_role;
  end if;
end $$;
notify pgrst, 'reload schema';
commit;
