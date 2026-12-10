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

notify pgrst, 'reload schema';
