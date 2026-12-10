alter table public.tests drop constraint if exists tests_duration_minutes_check;

update public.tests
set duration_minutes = 90;

alter table public.tests
  alter column duration_minutes set default 90;

alter table public.tests
  add constraint tests_duration_minutes_check
  check (duration_minutes = 90);

alter table public.test_results
  drop constraint if exists test_results_typing_time_taken_seconds_check;

alter table public.test_results
  add constraint test_results_typing_time_limit_check
  check (typing_time_taken_seconds between 0 and 600)
  not valid;

alter table public.test_results
  add constraint test_results_mcq_time_limit_check
  check (mcq_time_taken_seconds between 0 and 5400)
  not valid;

alter table public.test_results
  add constraint test_results_total_time_limit_check
  check (time_taken_seconds between 0 and 6000)
  not valid;
