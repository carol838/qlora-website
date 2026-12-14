# Water Dispenser 2027 release

Use a dedicated Supabase project. Run catalog.sql once in the SQL editor. Keep RLS enabled and grant no public access. Confirm requests cannot be read or written with an anonymous key. The RPC limits a network identifier to five attempts per 15 minutes. Expired counters are cleared by subsequent requests.

Target private object: `catalogs/QLORA_Water_Dispenser_Catalog.pdf` (15 pages, 4,638,809 bytes, SHA-256 `4C47B7B0EF4CE917CCFB1274CB5D5FB24F6ED02DB9ED51E2028FFA18F6DB8E35`). Use the exact underscore-separated object name in Storage and HTTP paths. The shared fileName in src/data/dispenserCatalog.json controls signing, streaming and browser downloads. Never commit the PDF.

For the existing initialized project, skip database creation. After release approval, upload the new object alongside the prior one in the private catalogs bucket with cacheControl 0 and upsert disabled. If already present, verify its hash before use. Keep the previous object for rollback. Verify anonymous access is denied, signed download bytes match, the proxy returns private, no-store, max-age=0 and authorization expires after 900 seconds before switching traffic. Previously issued tokens are path-bound and may require a fresh request after cutover. Roll back by restoring the previous release. Keep SUPABASE_URL at its existing HTTPS origin without a trailing slash. In Vercel Production, set SUPABASE_SECRET_KEY as a sensitive server variable using the Secret key (prefix `sb_secret_`) from the same project's API Keys settings. The catalog requires no publishable key. Remove the legacy catalog variable once other consumers have been checked.

Keep real values out of .env.example, source control, logs and browser code. Never prefix either variable with VITE_. For local verification use an ignored .env.local loaded into the Node server process. Use Node 22.12 or later. The handler calls the Data and Storage APIs directly with the apikey header. It rejects redirects and returns 503 for missing credentials. The API restricts POST Origin to https://www.qloratech.com. For isolated staging, test with this Origin header via a local HTTP client. Ensure the platform supplies a trusted x-vercel-forwarded-for value.

## Outbox migration

Run catalog-preflight.sql as postgres. Require both extension versions and two true table protection flags. Save the baseline counts. After migration, run catalog-verify.sql after two full minutes. Expect four RLS tables, permissions_ok=true, active_jobs=1, recent_runs containing succeeded, zero tests_counted_as_customers and unchanged historical counts before new submissions. Check that catalog_private is absent from exposed Data API schemas.

Each migration has its own transaction. On an error roll back the failed transaction and stop. To pause a completed installation use catalog-pause.sql as postgres. It unschedules only the named worker and disables the new RPC for service_role. Already dispatched requests may still arrive. Check pending tickets and inbox history before resuming. Reapply catalog-outbox.sql followed by catalog-worker.sql as the same owner to resume. Avoid dropping extensions or truncating any table.

Use the project SQL editor as database owner. On an initialized database skip catalog.sql. Apply catalog-outbox.sql, then catalog-worker.sql after approval for activation. The latter enables pg_cron and pg_net and registers a once-per-minute job. Verify both extensions are available first. No historical requests are queued. Do not deploy the new API before the migration is verified.

POST /api/catalog requires a browser UUID id, contact, company, country, email, businessType and source. Use company QLORA TEST and email catalog-qa@example.invalid for synthetic checks. Report customer totals from catalog_private.customer_requests. Block analytics transport in test browsers. Confirm duplicate submissions return the same requestId within 15 minutes. A request and its outbox row commit together. GET /api/catalog-file uses the returned short-lived bearer token, streams the fixed PDF and sets private, no-store, max-age=0. Keep tokens out of logs.

## Operations

Check cron.job_run_details and the queue in the SQL editor. Sent means FormSubmit accepted the notification. Verify inbox delivery separately by request ID. A confirmed rejection for throttling or a pre-dispatch queue error permits two retries after 2 and 10 minutes. A missing response, timeout or ambiguous result needs inbox review. Never replay a delivered notification.

```sql
select request_id, state, attempts, manual_retries, dispatched_at, last_error
from catalog_private.outbox where state <> 'Sent' order by next_attempt;
```

Only after confirming non-delivery, replace the UUID in the following call. A false result means no failed item was queued.

```sql
select catalog_private.retry_failed('<request UUID>'::uuid);
```

If an email arrived after a timeout, reconcile its verified request ID instead of resending:

```sql
with delivered as (
  update catalog_private.outbox set state='Sent', sent_at=now(), last_error=null
  where request_id='<verified request UUID>'::uuid and state='Failed'
  returning request_id
)
update public.catalog_requests r set notified_at=now()
from delivered d where d.request_id=r.id and r.notified_at is null;
```

Verify active scheduling, PDF integrity, 900-second expiry, private access, test isolation and receipt of one marked notification before promotion.
