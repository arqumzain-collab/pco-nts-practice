alter table public.results
  add column if not exists answers jsonb;

notify pgrst, 'reload schema';
