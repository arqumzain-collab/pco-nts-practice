"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase";
import { getTestSlug, tests } from "@/lib/test-definitions";
import { RollNumberSlipNotification } from "@/components/landing-notification";

type StoredAnswer = {
  question_id: number;
  selected: number | null;
  correct: number;
};

type ResultSummary = {
  id: string | number;
  test_id: string;
  test_name: string;
  mcq_marks: number;
  total_marks: number;
  created_at: string;
  answers: unknown;
};

type SubjectScore = {
  earned: number;
  possible: number;
};

type SubjectQuestion = { subject: string } | null;
type GetSubjectQuestion = (testId: number, order: number) => SubjectQuestion;

const subjects = [
  "Information Technology & Telecom",
  "Basic Computer Knowledge & MS Office",
  "English",
  "Artificial Intelligence",
  "Data Sciences",
  "General Knowledge",
];

const demoScores = [112, 98, 124, 106, 120, 88, 133, 117, 101, 128];

function isStoredAnswer(value: unknown): value is StoredAnswer {
  if (!value || typeof value !== "object") return false;
  const answer = value as Record<string, unknown>;
  return (
    Number.isInteger(answer.question_id) &&
    (answer.selected === null ||
      (Number.isInteger(answer.selected) && Number(answer.selected) >= 0 && Number(answer.selected) <= 3)) &&
    Number.isInteger(answer.correct) &&
    Number(answer.correct) >= 0 &&
    Number(answer.correct) <= 3
  );
}

function getResultTest(result: ResultSummary) {
  return tests.find((test) => test.title === result.test_name)
    ?? tests.find((test) => getTestSlug(test) === result.test_id);
}

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Date unavailable"
    : new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(date);
}

function calculateSubjectScores(results: ResultSummary[], getQuestion: GetSubjectQuestion) {
  const totals = new Map(subjects.map((subject) => [subject, { earned: 0, possible: 0 }]));

  for (const result of results) {
    const test = getResultTest(result);
    if (!test || !Array.isArray(result.answers)) continue;

    for (const value of result.answers) {
      if (!isStoredAnswer(value)) continue;
      const questionOrder = test.questionIds.indexOf(value.question_id);
      if (questionOrder < 0) continue;

      const question = getQuestion(test.id, questionOrder + 1);
      const subjectScore = question ? totals.get(question.subject) : undefined;
      if (!subjectScore) continue;

      subjectScore.possible += 1;
      if (value.selected === value.correct) subjectScore.earned += 1;
    }
  }

  return subjects.map((name) => ({ name, ...totals.get(name)! }));
}

function emptySubjectScores() {
  return subjects.map((name) => ({ name, earned: 0, possible: 0 }));
}

export function Dashboard() {
  const [results, setResults] = useState<ResultSummary[]>([]);
  const [name, setName] = useState("");
  const [subjectScores, setSubjectScores] = useState(emptySubjectScores);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const supabase = getSupabaseBrowserClient();
        if (!supabase) {
          setMessage("Supabase is not configured. Add your project keys to .env.local to sign in and save results.");
          return;
        }

        const { data: { user }, error: authError } = await supabase.auth.getUser();
        if (authError) throw new Error(`Could not verify your account: ${authError.message}`);
        if (!user) {
          setMessage("Sign in to view your saved results and take a test.");
          return;
        }

        setEmail(user.email ?? "");
        const fullName = user.user_metadata?.full_name;
        setName(typeof fullName === "string" && fullName.trim() ? fullName.trim() : "Candidate");
        const { data, error } = await supabase
          .from("results")
          .select("id, test_id, test_name, mcq_marks, total_marks, created_at, answers")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });
        if (error) throw new Error(`Could not load results: ${error.message}`);
        const loadedResults = data ?? [];
        if (active) setResults(loadedResults);

        const hasStoredAnswers = loadedResults.some(
          (result) => Array.isArray(result.answers) && result.answers.some(isStoredAnswer),
        );
        if (active && hasStoredAnswers) {
          const { getLocalQuestion } = await import("@/lib/client-test-questions");
          if (active) setSubjectScores(calculateSubjectScores(loadedResults, getLocalQuestion));
        } else if (active) {
          setSubjectScores(emptySubjectScores());
        }
      } catch (cause) {
        if (active) {
          setMessage(cause instanceof Error ? cause.message : "Could not load dashboard data.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void load();
    return () => {
      active = false;
    };
  }, []);

  async function signOut() {
    const supabase = getSupabaseBrowserClient();
    if (supabase) await supabase.auth.signOut();
    window.location.href = "/login";
  }

  const totalMarks = results.reduce((sum, result) => sum + result.total_marks, 0);
  const averageScore = results.length ? Math.round(totalMarks / results.length) : 0;
  const bestResult = results.reduce<ResultSummary | null>(
    (best, result) => !best || result.total_marks > best.total_marks ? result : best,
    null,
  );
  const bestTestNumber = bestResult
    ? getResultTest(bestResult)?.id ?? bestResult.test_id.match(/\d+/)?.[0]
    : undefined;
  const latestResultsByTest = useMemo(() => {
    const latest = new Map<number, ResultSummary>();
    for (const result of results) {
      const test = getResultTest(result);
      if (test && !latest.has(test.id)) latest.set(test.id, result);
    }
    return latest;
  }, [results]);
  const chartScores = results.length
    ? tests.map((test) => latestResultsByTest.get(test.id)?.total_marks ?? null)
    : demoScores;

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-[#f0f7ff] to-white">
      <RollNumberSlipNotification sessionKey="slipPopupDashboard" />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700">Candidate overview</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              {loading ? "Your dashboard" : `Welcome, ${name}`}
            </h1>
            <p className="mt-2 text-sm text-slate-600">A clear view of your practice, progress, and next steps.</p>
            {email && <p className="mt-2 text-sm font-medium text-slate-500">{email}</p>}
          </div>
          {email && (
            <button
              className="min-h-11 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
              onClick={() => void signOut()}
              type="button"
            >
              Sign out
            </button>
          )}
        </header>

        {message && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sky-200 bg-white p-4 text-sm text-slate-700 shadow-sm" role="status">
            <span>{message}</span>
            {!email && message.includes("Sign in") && (
              <Link className="font-bold text-sky-700 underline underline-offset-2" href="/login">Sign in</Link>
            )}
          </div>
        )}

        <section aria-label="Study resources" className="mb-7 grid gap-3 sm:grid-cols-2">
          <Link
            className="inline-flex min-h-14 items-center justify-center rounded-xl bg-sky-700 px-5 py-3 text-center font-bold text-white shadow-sm transition hover:bg-sky-800"
            href="/notes?file=psca"
          >
            📘 PSCA Complete Knowledge Book
          </Link>
          <Link
            className="inline-flex min-h-14 items-center justify-center rounded-xl bg-emerald-700 px-5 py-3 text-center font-bold text-white shadow-sm transition hover:bg-emerald-800"
            href="/notes?file=pco500"
          >
            📗 PCO NTS Practice MCQs
          </Link>
        </section>

        <section aria-label="Practice summary" className="grid grid-cols-2 gap-4 xl:grid-cols-4">
          {[
            {
              label: "Total tests given",
              value: loading ? "—" : String(results.length),
              detail: "Completed attempts",
              accent: "bg-sky-500",
            },
            {
              label: "Total marks",
              value: loading ? "—" : totalMarks.toLocaleString(),
              detail: "Combined across attempts",
              accent: "bg-violet-500",
            },
            {
              label: "Average score",
              value: loading ? "—" : `${averageScore} / 150`,
              detail: results.length ? `${Math.round((averageScore / 150) * 100)}% average` : "Across completed tests",
              accent: "bg-emerald-500",
            },
            {
              label: "Best test",
              value: loading ? "—" : bestResult ? `Test ${bestTestNumber ?? "—"}` : "—",
              detail: bestResult ? `${bestResult.total_marks} / 150 marks` : "No score yet",
              accent: "bg-amber-500",
            },
          ].map((stat) => (
            <article className="relative overflow-hidden rounded-2xl border border-white bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.06)] sm:p-6" key={stat.label}>
              <span aria-hidden="true" className={`absolute left-0 top-0 h-full w-1 ${stat.accent}`} />
              <p className="text-sm font-semibold text-slate-500">{stat.label}</p>
              <p className={`mt-3 ${stat.label === "Best test" ? "text-lg sm:text-2xl" : "text-2xl"} font-extrabold text-navy`}>{stat.value}</p>
              <p className="mt-1 text-xs text-slate-500">{stat.detail}</p>
            </article>
          ))}
        </section>

        <section className="mt-7 rounded-3xl border border-white bg-white p-5 shadow-[0_12px_40px_rgba(15,23,42,0.07)] sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-700">Performance</p>
              <h2 className="mt-1 text-xl font-bold text-navy sm:text-2xl">Test score overview</h2>
              <p className="mt-1 text-sm text-slate-500">Latest score for each test, out of 150 marks.</p>
            </div>
            {results.length === 0 && (
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800">
                Sample graph{loading ? " while loading" : " · no saved tests yet"}
              </span>
            )}
          </div>
          <div aria-label="Bar graph of marks for Test 1 through Test 10" className="mt-6 overflow-x-auto">
            <svg className="h-auto min-w-[700px] w-full" role="img" viewBox="0 0 760 290">
              <defs>
                <linearGradient id="score-bar" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#2563eb" />
                </linearGradient>
              </defs>
              {[0, 50, 100, 150].map((mark) => {
                const y = 240 - (mark / 150) * 200;
                return (
                  <g key={mark}>
                    <line stroke="#e2e8f0" strokeDasharray={mark === 0 ? undefined : "4 6"} x1="48" x2="742" y1={y} y2={y} />
                    <text fill="#94a3b8" fontSize="11" textAnchor="end" x="38" y={y + 4}>{mark}</text>
                  </g>
                );
              })}
              {tests.map((test, index) => {
                const score = chartScores[index];
                const barHeight = score === null ? 0 : (score / 150) * 200;
                const x = 78 + index * 67;
                const barY = 240 - barHeight;
                return (
                  <g key={test.id}>
                    {barHeight > 0 && (
                      <rect fill="url(#score-bar)" height={barHeight} rx="7" width="36" x={x - 18} y={barY} />
                    )}
                    <text fill="#334155" fontSize="11" fontWeight="600" textAnchor="middle" x={x} y={Math.max(28, barY - 8)}>
                      {score === null ? "—" : score}
                    </text>
                    <text fill="#64748b" fontSize="10" textAnchor="middle" x={x} y="265">Test {test.id}</text>
                  </g>
                );
              })}
            </svg>
          </div>
        </section>

        <section className="mt-7 rounded-3xl border border-white bg-white p-5 shadow-[0_12px_40px_rgba(15,23,42,0.07)] sm:p-7">
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-700">Practice library</p>
            <h2 className="mt-1 text-xl font-bold text-navy sm:text-2xl">Choose a test</h2>
            <p className="mt-1 text-sm text-slate-500">Start or continue one of the ten practice tests.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
            {tests.map((test) => (
              <Link
                className="group flex min-w-0 items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5 transition hover:border-sky-300 hover:bg-sky-50 hover:shadow-sm sm:gap-3 sm:p-3 xl:p-4"
                href={`/test/${test.id}?restart=1`}
                key={test.id}
              >
                <span className="min-w-0">
                  <span className="block text-sm font-bold text-navy sm:text-base">Test {test.id}</span>
                  <span className="mt-1 block break-words text-[11px] leading-4 text-slate-500 sm:text-xs">{test.title.split(" - ")[1]}</span>
                </span>
                <span aria-hidden="true" className="shrink-0 text-lg font-semibold text-sky-600 transition group-hover:translate-x-0.5">→</span>
              </Link>
            ))}
          </div>
        </section>

        <div className="mt-7 grid gap-7 lg:grid-cols-[1.05fr_0.95fr]">
          <section className="rounded-3xl border border-white bg-white p-5 shadow-[0_12px_40px_rgba(15,23,42,0.07)] sm:p-7">
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-700">Subject insights</p>
              <h2 className="mt-1 text-xl font-bold text-navy sm:text-2xl">Weak subjects</h2>
              <p className="mt-1 text-sm text-slate-500">Accuracy across your saved answers.</p>
            </div>
            <div className="space-y-5">
              {subjectScores.map(({ name, earned, possible }) => {
                const percentage = possible ? Math.round((earned / possible) * 100) : 0;
                const color = possible
                  ? percentage >= 60
                    ? { bar: "bg-emerald-500", text: "text-emerald-700", track: "bg-emerald-100" }
                    : { bar: "bg-rose-500", text: "text-rose-700", track: "bg-rose-100" }
                  : { bar: "bg-slate-300", text: "text-slate-400", track: "bg-slate-100" };
                return (
                  <div key={name}>
                    <div className="mb-2 flex items-start justify-between gap-3">
                      <p className="text-sm font-semibold leading-5 text-slate-700">{name}</p>
                      <p className={`shrink-0 text-sm font-bold ${color.text}`}>
                        {possible ? `${earned}/${possible} · ${percentage}%` : "No data yet"}
                      </p>
                    </div>
                    <div
                      aria-label={`${name}: ${possible ? `${percentage}% accuracy` : "no data yet"}`}
                      aria-valuemax={100}
                      aria-valuemin={0}
                      aria-valuenow={percentage}
                      className={`h-2.5 overflow-hidden rounded-full ${color.track}`}
                      role="progressbar"
                    >
                      <div className={`h-full rounded-full transition-all ${color.bar}`} style={{ width: `${percentage}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
            {results.length === 0 && (
              <p className="mt-6 rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-500">
                Complete a test to see your marks and identify which subjects need more practice.
              </p>
            )}
          </section>

          <section className="rounded-3xl border border-white bg-white p-5 shadow-[0_12px_40px_rgba(15,23,42,0.07)] sm:p-7">
            <div className="mb-5 flex items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-700">Your activity</p>
                <h2 className="mt-1 text-xl font-bold text-navy sm:text-2xl">Recent tests</h2>
              </div>
              <span className="text-xs font-medium text-slate-400">Latest 5</span>
            </div>
            {results.length ? (
              <div className="divide-y divide-slate-100">
                {results.slice(0, 5).map((result) => {
                  const test = getResultTest(result);
                  const passed = result.total_marks >= Math.ceil(((test?.questionCount ?? 120) + 30) / 2);
                  return (
                    <Link
                      className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-1 last:pb-1 hover:bg-slate-50"
                      href={`/result/${result.id}`}
                      key={result.id}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-slate-800">{test?.title ?? result.test_name}</p>
                        <p className="mt-1 text-xs text-slate-500">{formatDate(result.created_at)}</p>
                      </div>
                      <div className="ml-auto flex items-center gap-3">
                        <span className="text-sm font-extrabold text-navy">{result.total_marks}/150</span>
                        <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${passed ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
                          {passed ? "Pass" : "Fail"}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-10 text-center">
                <p className="font-semibold text-slate-700">No recent tests</p>
                <p className="mt-1 text-sm text-slate-500">Your completed tests and scores will appear here.</p>
                <Link className="mt-4 flex w-full items-center justify-center rounded-lg bg-sky-gradient px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-action-hover hover:bg-none" href="/test/1?restart=1">
                  Start Test 1
                </Link>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
