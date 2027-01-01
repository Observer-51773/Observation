create table if not exists public.obs_store (
  kind text not null,
  id text not null,
  payload jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (kind, id)
);

alter table public.obs_store enable row level security;

drop policy if exists "anon_read_obs_store" on public.obs_store;
drop policy if exists "anon_insert_obs_store" on public.obs_store;
drop policy if exists "anon_update_obs_store" on public.obs_store;
drop policy if exists "anon_delete_obs_store" on public.obs_store;

create policy "anon_read_obs_store" on public.obs_store
  for select to anon, authenticated using (true);

create policy "anon_insert_obs_store" on public.obs_store
  for insert to anon, authenticated with check (true);

create policy "anon_update_obs_store" on public.obs_store
  for update to anon, authenticated using (true) with check (true);

create policy "anon_delete_obs_store" on public.obs_store
  for delete to anon, authenticated using (true);
