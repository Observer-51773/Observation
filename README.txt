Observation v8-sync-v4:
- index.html: full cross-account/cross-device sync for ALL articles (limit=5000, normalized kind/email, delete tombstones, auto-push local drafts, 15s polling + focus sync, #obs_sync= device link).
- supabase_setup.sql: idempotent table creation + RLS policies allowing BOTH anon and authenticated roles to read/write/update/delete all rows so every account sees every article.
