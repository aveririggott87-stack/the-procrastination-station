-- Run once in the Supabase SQL editor. Auth user UUID, not email text, is the isolation boundary.
create table if not exists public.station_state (
 user_id uuid primary key references auth.users(id) on delete cascade,
 state jsonb not null,
 revision bigint not null default 1 check (revision > 0)
);
alter table public.station_state enable row level security;
revoke all on public.station_state from anon;
grant select,insert,update,delete on public.station_state to authenticated;
create policy "read own station" on public.station_state for select to authenticated using ((select auth.uid()) = user_id);
create policy "insert own station" on public.station_state for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "update own station" on public.station_state for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "delete own station" on public.station_state for delete to authenticated using ((select auth.uid()) = user_id);
