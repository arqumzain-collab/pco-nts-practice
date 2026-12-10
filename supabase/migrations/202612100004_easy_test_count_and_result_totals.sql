update public.questions_pool
set is_backup = true
where id in (
  select question_id
  from public.test_questions
  where test_id in (1, 2)
    and question_order > 120
);

delete from public.test_questions
where test_id in (1, 2)
  and question_order > 120;

update public.tests
set question_count = 120
where id in (1, 2);

alter table public.tests
  drop constraint if exists tests_question_count_check;

alter table public.tests
  add constraint tests_question_count_check
  check (question_count = 120);

alter table public.test_questions
  drop constraint if exists test_questions_question_order_check;

alter table public.test_questions
  add constraint test_questions_question_order_check
  check (question_order between 1 and 120);

alter table public.tests
  drop constraint if exists tests_duration_minutes_check;

update public.tests
set duration_minutes = 150;

alter table public.tests
  alter column duration_minutes set default 150;

alter table public.tests
  add constraint tests_duration_minutes_check
  check (duration_minutes = 150);

alter table public.test_results
  drop constraint if exists test_results_typing_time_taken_seconds_check;

alter table public.test_results
  drop constraint if exists test_results_typing_time_limit_check;

alter table public.test_results
  add constraint test_results_typing_time_limit_check
  check (typing_time_taken_seconds between 0 and 600)
  not valid;

alter table public.test_results
  drop constraint if exists test_results_mcq_time_limit_check;

alter table public.test_results
  add constraint test_results_mcq_time_limit_check
  check (mcq_time_taken_seconds between 0 and 9000)
  not valid;

alter table public.test_results
  drop constraint if exists test_results_total_time_limit_check;

alter table public.test_results
  drop constraint if exists test_results_time_taken_seconds_check;

alter table public.test_results
  add constraint test_results_total_time_limit_check
  check (time_taken_seconds between 0 and 9600)
  not valid;

alter table public.test_results
  drop constraint if exists test_results_total_score_check;

alter table public.test_results
  add constraint test_results_total_score_check
  check (total_score between 0 and 150)
  not valid;

alter table public.test_results
  drop constraint if exists test_results_total_matches_test_check;

alter table public.test_results
  add constraint test_results_total_matches_test_check
  check (total_score = mcq_score + typing_score)
  not valid;

alter table public.test_results
  add constraint test_results_mcq_score_limit_check
  check (mcq_score between 0 and 120)
  not valid;

alter table public.test_results
  add constraint test_results_correct_count_limit_check
  check (correct_count between 0 and 120)
  not valid;

alter table public.test_results
  add constraint test_results_wrong_count_limit_check
  check (wrong_count between 0 and 120)
  not valid;

alter table public.test_results
  add constraint test_results_question_count_limit_check
  check (correct_count + wrong_count = 120)
  not valid;
