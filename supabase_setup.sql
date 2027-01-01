create table if not exists public.obs_store (
  kind text not null,
  id text not null,
  payload jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (kind, id)
);

alter table public.obs_store enable row level security;

create policy "anon_read_obs_store" on public.obs_store
  for select to anon using (true);

create policy "anon_insert_obs_store" on public.obs_store
  for insert to anon with check (true);

create policy "anon_update_obs_store" on public.obs_store
  for update to anon using (true) with check (true);

create policy "anon_delete_obs_store" on public.obs_store
  for delete to anon using (true);
