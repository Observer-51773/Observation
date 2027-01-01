Observation v8-sync-v5 (Clean Reset Edition):
1. All localStorage keys bumped to v10 so old cached accounts/sessions are cleared automatically (opens as Guest).
2. Guests can browse and read all synced articles without signing in.
3. supabase_reset.sql drops and recreates public.obs_store with open anon + authenticated RLS policies so EVERY account sees EVERY article.
