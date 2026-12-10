"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase";
import { getTestSlug, tests } from "@/lib/test-definitions";

type ResultSummary = {
  id: string | number;
  test_name: string;
  mcq_marks: number;
  total_marks: number;
};

export function Dashboard() {
  const [results, setResults] = useState<ResultSummary[]>([]);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("Checking your account...");

  useEffect(() => {
    let active = true;
    async function load() {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        setMessage("Supabase is not configured. Add your project keys to .env.local to sign in and save results.");
        return;
      }
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      if (authError) {
        setMessage(`Could not verify your account: ${authError.message}`);
        return;
      }
      if (!user) {
        setMessage("Sign in to view your saved results and take a test.");
        return;
      }
      setEmail(user.email ?? "");
      const { data, error } = await supabase
        .from("results")
        .select("id, test_name, mcq_marks, total_marks")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });
      if (!active) return;
      if (error) {
        setMessage(`Could not load results: ${error.message}`);
        return;
      }
      setResults(data ?? []);
      setMessage("");
    }
    void load().catch((cause: unknown) => {
      if (active) {
        setMessage(cause instanceof Error ? `Could not load results: ${cause.message}` : "Could not load results.");
      }
    });
    return () => {
      active = false;
    };
  }, []);

  async function signOut() {
    const supabase = getSupabaseBrowserClient();
    if (supabase) await supabase.auth.signOut();
    window.location.href = "/login";
  }

  const completed = new Set(results.map((result) => result.test_name));
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-navy">Candidate dashboard</p>
          <h1 className="mt-2 text-3xl font-bold text-navy">Your practice tests</h1>
          {email && <p className="mt-1 text-slate-600">{email}</p>}
        </div>
        {email && (
          <button onClick={signOut} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-white">
            Sign out
          </button>
        )}
      </div>
      {message && (
        <div className="mb-6 rounded-xl border border-action/40 bg-action-soft p-4 text-sm text-navy">
          {message} {!email && <Link className="font-bold underline" href="/login">Sign in</Link>}
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tests.map((test) => {
          const result = results.find((item) => item.test_name === test.title);
          const passed = result
            ? result.total_marks >= Math.ceil((test.questionCount + 30) / 2)
            : false;
          return (
            <article key={test.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-xl font-bold">{test.title}</h2>
                {result && (
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${passed ? "bg-green-100 text-pass" : "bg-red-100 text-fail"}`}>
                    {passed ? "Passed" : "Not passed"}
                  </span>
                )}
              </div>
              <p className="mt-3 text-sm text-slate-600">120 MCQs - 150 Marks - 150 Minutes</p>
              {result ? (
                <p className="mt-4 font-semibold text-slate-800">
                  Score: {result.total_marks}/{test.questionCount + 30} · MCQ {result.mcq_marks}/{test.questionCount} · Typing {result.total_marks - result.mcq_marks}/30
                </p>
              ) : (
                <p className="mt-4 text-sm text-slate-500">Not attempted</p>
              )}
              <div className="mt-5 flex flex-wrap gap-2">
                <Link
                  className="inline-flex rounded-lg bg-sky-gradient px-4 py-2.5 text-sm font-bold text-white shadow-md hover:bg-action-hover hover:bg-none"
                  href={result ? `/result/${result.id}` : `/test/${test.id}?restart=1`}
                >
                  {completed.has(test.title) ? "View result" : "Start test"}
                </Link>
                {result && (
                  <Link
                    className="inline-flex rounded-lg border border-red-300 bg-red-50 px-4 py-2.5 text-sm font-bold text-red-700 hover:bg-red-100"
                    href={`/review?test=${encodeURIComponent(getTestSlug(test))}&attempt=${encodeURIComponent(String(result.id))}`}
                  >
                    Review Wrong Answers
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <div className="mt-10 rounded-xl bg-action-soft p-4 text-sm text-slate-600">
        Each test has a 150-minute MCQ stage followed by a 10-minute typing test. Your saved results are visible only to your account.
      </div>
    </div>
  );
}
