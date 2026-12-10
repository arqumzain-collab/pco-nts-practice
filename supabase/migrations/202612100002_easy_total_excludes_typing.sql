alter table public.test_results drop constraint if exists test_results_check1;

alter table public.test_results
  add constraint test_results_total_matches_test_check
  check (
    total_score = mcq_score +
      case when test_id in (1, 2) then 0 else typing_score end
  );
