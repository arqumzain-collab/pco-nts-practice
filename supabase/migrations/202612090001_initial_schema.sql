create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'student' check (role in ('student', 'admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.questions_pool (
  id integer primary key,
  source_set integer not null check (source_set between 1 and 4),
  question text not null,
  options jsonb not null check (jsonb_typeof(options) = 'array' and jsonb_array_length(options) = 4),
  correct_answer integer not null check (correct_answer between 0 and 3),
  explanation text not null default '',
  subject text not null,
  is_backup boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.tests (
  id integer primary key check (id between 1 and 8),
  title text not null,
  duration_minutes integer not null default 150 check (duration_minutes = 150),
  question_count integer not null default 120 check (question_count = 120),
  is_active boolean not null default true
);

create table if not exists public.test_questions (
  test_id integer not null references public.tests(id) on delete cascade,
  question_id integer not null unique references public.questions_pool(id) on delete cascade,
  question_order integer not null check (question_order between 1 and 120),
  primary key (test_id, question_id),
  unique (test_id, question_order)
);

create table if not exists public.typing_paragraphs (
  id integer primary key check (id between 1 and 8),
  title text not null,
  body text not null,
  is_active boolean not null default true
);

create table if not exists public.test_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  test_id integer not null references public.tests(id),
  mcq_score integer not null check (mcq_score between 0 and 120),
  typing_wpm integer not null check (typing_wpm >= 0),
  typing_score integer not null check (typing_score between 0 and 30),
  total_score integer not null check (total_score between 0 and 150),
  correct_count integer not null check (correct_count between 0 and 120),
  wrong_count integer not null check (wrong_count between 0 and 120),
  mcq_time_taken_seconds integer not null check (mcq_time_taken_seconds between 0 and 9000),
  typing_time_taken_seconds integer not null check (typing_time_taken_seconds between 0 and 180),
  time_taken_seconds integer not null check (time_taken_seconds between 0 and 9180),
  passed boolean not null,
  answers jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  unique (user_id, test_id),
  check (mcq_score = correct_count),
  check (total_score = mcq_score + typing_score),
  check (correct_count + wrong_count = 120)
);

create index if not exists questions_pool_backup_idx on public.questions_pool (is_backup);
create index if not exists questions_pool_subject_idx on public.questions_pool (subject);
create index if not exists tests_active_idx on public.tests (is_active);
create index if not exists test_questions_test_order_idx on public.test_questions (test_id, question_order);
create index if not exists test_results_user_created_idx on public.test_results (user_id, created_at desc);
create index if not exists test_results_test_idx on public.test_results (test_id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.questions_pool enable row level security;
alter table public.tests enable row level security;
alter table public.test_questions enable row level security;
alter table public.typing_paragraphs enable row level security;
alter table public.test_results enable row level security;

create policy "Profiles are visible to their owner"
  on public.profiles for select to authenticated
  using (auth.uid() = id);

create policy "Active tests are readable"
  on public.tests for select to anon, authenticated
  using (is_active);

create policy "Active typing paragraphs are readable"
  on public.typing_paragraphs for select to anon, authenticated
  using (is_active);

create policy "Users can read their own results"
  on public.test_results for select to authenticated
  using (auth.uid() = user_id);

revoke all on public.profiles, public.questions_pool, public.tests, public.test_questions,
  public.typing_paragraphs, public.test_results from anon, authenticated;
grant select on public.profiles to authenticated;
grant select on public.tests, public.typing_paragraphs to anon, authenticated;
grant select on public.test_results to authenticated;
