alter table public.results
  add column if not exists user_id uuid references auth.users(id) on delete cascade;

alter table public.results
  add column if not exists test_id text;

alter table public.results
  add column if not exists created_at timestamptz not null default now();

alter table public.results
  add column if not exists rate_window_start timestamptz;

alter table public.results
  add column if not exists rate_slot smallint;

alter table public.results
  alter column rate_window_start set default to_timestamp(
    floor(extract(epoch from now()) / 60) * 60
  );

update public.results as result
set test_id = regexp_replace(
  regexp_replace(lower(test.title), '[^a-z0-9]+', '-', 'g'),
  '(^-|-$)',
  '',
  'g'
)
from public.tests as test
where result.test_id is null
  and result.test_name = test.title;

alter table public.results enable row level security;

do $$
declare
  existing_policy record;
begin
  for existing_policy in
    select policyname
    from pg_policies
    where schemaname = 'public'
      and tablename = 'results'
  loop
    execute format('drop policy %I on public.results', existing_policy.policyname);
  end loop;

  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.results'::regclass
      and conname = 'results_name_validation_check'
  ) then
    alter table public.results
      add constraint results_name_validation_check
      check (
        name is not null
        and length(btrim(name)) between 1 and 120
        and name !~ '[[:cntrl:]]'
      )
      not valid;
  end if;

  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.results'::regclass
      and conname = 'results_test_id_validation_check'
  ) then
    alter table public.results
      add constraint results_test_id_validation_check
      check (
        test_id is not null
        and length(test_id) <= 80
        and test_id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'
      )
      not valid;
  end if;

  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.results'::regclass
      and conname = 'results_mcq_marks_validation_check'
  ) then
    alter table public.results
      add constraint results_mcq_marks_validation_check
      check (mcq_marks between 0 and 120)
      not valid;
  end if;

  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.results'::regclass
      and conname = 'results_typing_marks_validation_check'
  ) then
    alter table public.results
      add constraint results_typing_marks_validation_check
      check (typing_marks between 0 and 30)
      not valid;
  end if;

  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.results'::regclass
      and conname = 'results_total_marks_validation_check'
  ) then
    alter table public.results
      add constraint results_total_marks_validation_check
      check (total_marks between 0 and 150 and total_marks = mcq_marks + typing_marks)
      not valid;
  end if;

  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.results'::regclass
      and conname = 'results_rate_slot_validation_check'
  ) then
    alter table public.results
      add constraint results_rate_slot_validation_check
      check (
        (rate_window_start is null and rate_slot is null)
        or (
          rate_window_start is not null
          and rate_slot is not null
          and rate_slot between 1 and 5
        )
      )
      not valid;
  end if;
end;
$$;

create unique index if not exists results_user_rate_slot_unique
  on public.results (user_id, rate_window_start, rate_slot)
  where rate_window_start is not null and rate_slot is not null;

create policy "Users can insert their own results"
  on public.results
  for insert
  to authenticated
  with check (
    auth.uid() = user_id
    and rate_window_start = to_timestamp(
      floor(extract(epoch from now()) / 60) * 60
    )
    and rate_slot between 1 and 5
  );

create policy "Users can select their own results"
  on public.results
  for select
  to authenticated
  using (auth.uid() = user_id);

revoke all on public.results from public, anon, authenticated;
grant select, insert on public.results to authenticated;

do $$
begin
  if to_regprocedure('public.submit_test_result(integer,jsonb,integer,text,integer)') is not null then
    execute 'revoke all on function public.submit_test_result(integer,jsonb,integer,text,integer) from public, anon, authenticated';
  end if;
  if to_regprocedure('public.get_test_result_review(uuid)') is not null then
    execute 'revoke all on function public.get_test_result_review(uuid) from public, anon, authenticated';
  end if;
end;
$$;
