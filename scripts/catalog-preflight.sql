-- Read-only. Expect postgres, two available extensions, two protected base tables.
select current_user as editor_role,
 (select jsonb_object_agg(name,default_version) from pg_available_extensions
  where name in ('pg_cron','pg_net')) as extensions_available,
 (select jsonb_object_agg(relname,relrowsecurity
    and not has_table_privilege('anon',oid,'SELECT,INSERT,UPDATE,DELETE')
    and not has_table_privilege('authenticated',oid,'SELECT,INSERT,UPDATE,DELETE'))
  from pg_class where oid in ('public.catalog_requests'::regclass,'public.catalog_limits'::regclass)) as tables_protected,
 (select count(*) from public.catalog_requests) as requests_before,
 (select count(notified_at) from public.catalog_requests) as notified_before;
