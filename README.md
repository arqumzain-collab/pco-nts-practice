# PCO NTS Practice

Next.js 14 CBT practice site for Police Communication Officer candidates. Four Markdown banks in `mcqs-data/` are parsed into `lib/questions.ts`, ten unique 120-question tests, and a Supabase seed file.

## Setup

1. Install Node.js 20+ and run `npm install`.
2. Create a Supabase project in the Singapore region (`sin1` deployment target), then copy `.env.example` to `.env.local` and add the project URL and anon key. The service-role key is optional and is only needed for server-side admin question uploads; never expose it in a `NEXT_PUBLIC_` variable.
3. Apply every SQL file in `supabase/migrations/` in filename order using the Supabase SQL editor, then run `supabase/seed.sql`.
4. Enable email/password authentication in Supabase Auth. Create an account, then promote an administrator in SQL if needed:

   ```sql
   update public.profiles
   set role = 'admin'
   where id = (select id from auth.users where email = 'admin@example.com');
   ```

5. Start the site with `npm run dev`. Use `npm run build` to create the production build.

MCQ prompts are loaded from local client data for fast navigation; correct answers remain server-side. The authenticated `/api/submit` route validates submissions, rate-limits each user, calculates marks, and inserts into `public.results` using the anon key and the user's access token. Row-level security restricts result access to each owner. MCQ selections and test start times are saved in the browser.

Candidates can create an account at `/register` or sign in at `/login`. Test and result pages redirect unauthenticated visitors to sign in, and saved results are associated with the authenticated user's ID.

Wrong-answer reviews are available from the dashboard and result page at `/review`. Apply migration `202612100009_store_review_answers.sql` so new attempts save answer selections; attempts submitted before that migration do not contain the answers needed for a review.

## Parse and generate tests

Keep all four 250-question Markdown files in `mcqs-data/` and run:

```sh
npm run parse:bank
```

The parser validates all four files, removes exact duplicate MCQs using normalized question text and options, creates `lib/questions.ts`, writes eight stable test manifests to `lib/test-definitions.ts`, and refreshes `supabase/seed.sql`. Current sources contain 1,000 MCQs with no exact duplicates; 960 are assigned once across the eight tests and the remaining 40 are retained as backup.

Each question includes an ID, question, four-option array, zero-based correct-answer index, explanation, and subject. Results show score, correct/wrong totals, and elapsed time. The review page reveals answer keys and explanations only after submission and has a wrong-only filter.

MCQs score one mark each, for a total of 120. The PDF button downloads a result-slip PDF. The application and API functions target the Singapore `sin1` region.
