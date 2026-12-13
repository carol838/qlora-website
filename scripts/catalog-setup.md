# Water Dispenser 2027 release

Use a dedicated Supabase project. Run catalog.sql once in the SQL editor. Keep RLS enabled and grant no public access. Confirm requests cannot be read or written with an anonymous key. The RPC limits a network identifier to five attempts per 15 minutes. Expired counters are cleared by subsequent requests.

Create a **private** Storage bucket named `catalogs`. Upload `QLORA_Water_Dispenser_Catalog_2027_Final.pdf` at the bucket root (8,356,423 bytes, SHA-256 D88D0E6CBBEFA94C1EC4B454E20DBFC27D705353814583551C2C4083AF5E1D84). Set cache control to zero. Check that the public object URL fails and the signed URL allows browser fetch from https://www.qloratech.com. Do not commit the PDF.

In Vercel set server-only SUPABASE_URL (project HTTPS origin without trailing slash) and SUPABASE_SERVICE_ROLE_KEY (service_role JWT). Never prefix either with VITE_. Use Node 22 or later. The API restricts POST Origin to https://www.qloratech.com. For isolated staging, test with this Origin header via a local HTTP client. Ensure the platform supplies a trusted x-vercel-forwarded-for value.

Before merging, test POST /api/catalog with a random UUID id, contact, company, country, email, businessType (Importer), source (/water-dispensers) and website (empty). Label test data QLORA TEST. Confirm one catalog_requests row, notified_at, and delivery to carol.qloratech@gmail.com via FormSubmit. Provider acceptance alone does not confirm delivery. Check failed notifications via rows with null notified_at. A retry using the same ID and payload after 45 seconds can reclaim an interrupted notification. Review pending rows manually if the provider accepted mail but acknowledgment failed.

Verify the signed link returns the correct file, fails after 900 seconds and can be reused before expiry. Confirm request and download events with analytics debug tools. Review retention and the inline catalog privacy notice before release. After production deployment repeat the test from the three entry points and confirm the old 2026 dispenser URL returns 404.
