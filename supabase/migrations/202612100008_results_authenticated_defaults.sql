alter table public.results
  add column if not exists test_id text;

alter table public.results
  drop constraint if exists results_test_id_validation_check;

update public.results as result
set test_id = regexp_replace(
  regexp_replace(lower(test.title), '[^a-z0-9]+', '-', 'g'),
  '(^-|-$)',
  '',
  'g'
)
from public.tests as test
where result.test_name = test.title;

alter table public.results
  add constraint results_test_id_validation_check
  check (
    test_id is not null
    and length(test_id) <= 80
    and test_id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'
  )
  not valid;

alter table public.results
  add column if not exists user_id uuid references auth.users(id) on delete cascade;

alter table public.results
  alter column user_id set default auth.uid();

alter table public.results
  alter column created_at set default now();

do $$
declare
  existing_policy record;
  results_id_sequence text;
begin
  for existing_policy in
    select policyname
    from pg_policies
    where schemaname = 'public'
      and tablename = 'results'
  loop
    execute format('drop policy %I on public.results', existing_policy.policyname);
  end loop;

  if exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'results'
      and column_name = 'rate_window_start'
  ) then
    alter table public.results
      alter column rate_window_start drop default;
  end if;

  results_id_sequence := pg_get_serial_sequence('public.results', 'id');
  if results_id_sequence is not null then
    execute format('grant usage, select on sequence %s to authenticated', results_id_sequence);
  end if;
end;
$$;

alter table public.results enable row level security;

create policy "Users can insert their own results"
  on public.results
  for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Users can select their own results"
  on public.results
  for select
  to authenticated
  using (auth.uid() = user_id);

revoke all on public.results from public, anon, authenticated;
grant select, insert on public.results to authenticated;

notify pgrst, 'reload schema';
