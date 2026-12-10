create table if not exists public.results (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  test_name text not null,
  mcq_marks integer not null check (mcq_marks between 0 and 120),
  typing_marks integer not null check (typing_marks between 0 and 30),
  total_marks integer not null check (total_marks between 0 and 150),
  created_at timestamptz not null default now()
);

alter table public.results enable row level security;

grant insert on public.results to anon, authenticated;

do $$
begin
  if not exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'results'
      and policyname = 'Allow result submissions'
  ) then
    execute 'create policy "Allow result submissions"
      on public.results for insert to anon, authenticated
      with check (true)';
  end if;
end;
$$;

create or replace function public.submit_test_result(
  p_test_id integer,
  p_answers jsonb,
  p_mcq_time_taken_seconds integer,
  p_typed_text text,
  p_typing_time_taken_seconds integer
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_question_count integer;
  v_duration_minutes integer;
  v_mapping_count integer;
  v_mcq_score integer;
  v_correct_words integer;
  v_typing_wpm integer;
  v_typing_score integer;
  v_total_score integer;
  v_result public.test_results%rowtype;
  v_target_text text;
begin
  if v_user_id is null then
    raise exception 'Sign in is required to submit a result.';
  end if;
  if jsonb_typeof(p_answers) is distinct from 'object' then
    raise exception 'Answer data must be an object.';
  end if;
  if exists (
    select 1
    from jsonb_each(p_answers) as answer(key, value)
    where jsonb_typeof(answer.value) <> 'number'
      or answer.value #>> '{}' !~ '^[0-3]$'
  ) then
    raise exception 'Answer data must contain option indexes from 0 to 3.';
  end if;
  if p_typed_text is null or length(p_typed_text) > 12000 then
    raise exception 'Invalid typing test submission.';
  end if;

  select tests.question_count, tests.duration_minutes
  into v_question_count, v_duration_minutes
  from public.tests as tests
  where tests.id = p_test_id and tests.is_active;
  if not found then
    raise exception 'Test not found.';
  end if;
  if p_mcq_time_taken_seconds is null or p_mcq_time_taken_seconds < 0
    or p_mcq_time_taken_seconds > v_duration_minutes * 60 then
    raise exception 'Invalid MCQ test duration.';
  end if;
  if p_typing_time_taken_seconds is null or p_typing_time_taken_seconds < 1
    or p_typing_time_taken_seconds > 600 then
    raise exception 'Invalid typing test duration.';
  end if;

  select count(*)
  into v_mapping_count
  from public.test_questions as mapping
  where mapping.test_id = p_test_id;
  if v_mapping_count <> v_question_count then
    raise exception 'This test is not fully configured in the database.';
  end if;
  if exists (
    select 1
    from jsonb_each(p_answers) as answer(key, value)
    where not exists (
      select 1
      from public.test_questions as mapping
      where mapping.test_id = p_test_id
        and mapping.question_id::text = answer.key
    )
  ) then
    raise exception 'Answer data contains a question outside this test.';
  end if;

  select count(*) filter (
    where answer.value #>> '{}' = question.correct_answer::text
  )
  into v_mcq_score
  from public.test_questions as mapping
  join public.questions_pool as question on question.id = mapping.question_id
  left join jsonb_each(p_answers) as answer(key, value)
    on answer.key = mapping.question_id::text
  where mapping.test_id = p_test_id;

  select paragraph.body
  into v_target_text
  from public.typing_paragraphs as paragraph
  where paragraph.id = p_test_id and paragraph.is_active;
  if not found then
    raise exception 'Typing text not found.';
  end if;

  select count(*)
  into v_correct_words
  from regexp_split_to_table(btrim(p_typed_text), '\s+')
    with ordinality as typed(word, word_index)
  join regexp_split_to_table(btrim(v_target_text), '\s+')
    with ordinality as target(word, word_index)
    using (word_index)
  where typed.word <> ''
    and target.word <> ''
    and lower(regexp_replace(typed.word, '[^a-z0-9'']', '', 'g'))
      = lower(regexp_replace(target.word, '[^a-z0-9'']', '', 'g'));

  v_typing_wpm := floor((v_correct_words * 60.0) / p_typing_time_taken_seconds);
  v_typing_score := least(30, v_typing_wpm);
  v_total_score := v_mcq_score + v_typing_score;

  insert into public.test_results (
    user_id,
    test_id,
    mcq_score,
    typing_wpm,
    typing_score,
    total_score,
    correct_count,
    wrong_count,
    mcq_time_taken_seconds,
    typing_time_taken_seconds,
    time_taken_seconds,
    passed,
    answers
  )
  values (
    v_user_id,
    p_test_id,
    v_mcq_score,
    v_typing_wpm,
    v_typing_score,
    v_total_score,
    v_mcq_score,
    v_question_count - v_mcq_score,
    p_mcq_time_taken_seconds,
    p_typing_time_taken_seconds,
    p_mcq_time_taken_seconds + p_typing_time_taken_seconds,
    v_total_score >= ceil((v_question_count + 30) / 2.0),
    p_answers
  )
  on conflict (user_id, test_id) do nothing
  returning * into v_result;

  if not found then
    raise exception 'This test has already been submitted for your account.'
      using errcode = '23505';
  end if;

  return to_jsonb(v_result);
end;
$$;

create or replace function public.get_test_result_review(p_result_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_result public.test_results%rowtype;
  v_questions jsonb;
begin
  if v_user_id is null then
    raise exception 'Sign in is required to view a result.';
  end if;

  select *
  into v_result
  from public.test_results as result
  where result.id = p_result_id and result.user_id = v_user_id;
  if not found then
    return null;
  end if;

  select coalesce(
    jsonb_agg(
      jsonb_build_object(
        'id', question.id,
        'order', mapping.question_order,
        'question', question.question,
        'options', question.options,
        'correctAnswer', question.correct_answer,
        'userAnswer', answer.user_answer,
        'isCorrect', coalesce(answer.user_answer = question.correct_answer, false),
        'explanation', question.explanation,
        'subject', question.subject
      )
      order by mapping.question_order
    ),
    '[]'::jsonb
  )
  into v_questions
  from public.test_questions as mapping
  join public.questions_pool as question on question.id = mapping.question_id
  left join lateral (
    select case
      when (v_result.answers ->> question.id::text) ~ '^[0-3]$'
        then (v_result.answers ->> question.id::text)::integer
      else null
    end as user_answer
  ) as answer on true
  where mapping.test_id = v_result.test_id;

  return jsonb_build_object(
    'result', jsonb_build_object(
      'id', v_result.id,
      'test_id', v_result.test_id,
      'mcq_score', v_result.mcq_score,
      'typing_wpm', v_result.typing_wpm,
      'typing_score', v_result.typing_score,
      'total_score', v_result.total_score,
      'correct_count', v_result.correct_count,
      'wrong_count', v_result.wrong_count,
      'mcq_time_taken_seconds', v_result.mcq_time_taken_seconds,
      'typing_time_taken_seconds', v_result.typing_time_taken_seconds,
      'time_taken_seconds', v_result.time_taken_seconds,
      'passed', v_result.passed,
      'created_at', v_result.created_at
    ),
    'questions', v_questions
  );
end;
$$;

revoke all on function public.submit_test_result(integer, jsonb, integer, text, integer)
  from public, anon, authenticated;
grant execute on function public.submit_test_result(integer, jsonb, integer, text, integer)
  to authenticated;

revoke all on function public.get_test_result_review(uuid)
  from public, anon, authenticated;
grant execute on function public.get_test_result_review(uuid)
  to authenticated;
