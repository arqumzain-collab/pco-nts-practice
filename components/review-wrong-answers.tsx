"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase";

type WrongAnswer = {
  question_id: number;
  order: number;
  subject: string;
  question: string;
  options: [string, string, string, string];
  your_answer: number | null;
  correct_answer: number;
  explanation: string;
};

type ReviewData = {
  test_name: string;
  total_wrong: number;
  wrong_answers: WrongAnswer[];
};

function answerText(options: string[], answer: number | null) {
  if (answer === null) return "Not answered";
  return `${String.fromCharCode(65 + answer)}) ${options[answer]}`;
}

export function ReviewWrongAnswers({
  testSlug,
  attemptId,
}: {
  testSlug: string;
  attemptId: string;
}) {
  const [review, setReview] = useState<ReviewData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        setError("Supabase is not configured.");
        return;
      }
      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      if (sessionError || !sessionData.session) {
        setError(sessionError?.message ?? "Sign in to review this attempt.");
        return;
      }

      const query = new URLSearchParams({ test: testSlug, attempt: attemptId });
      const response = await fetch(`/api/review?${query.toString()}`, {
        headers: {
          Authorization: `Bearer ${sessionData.session.access_token}`,
        },
      });
      const payload = (await response.json()) as ReviewData | { error: string };
      if (!response.ok || !("wrong_answers" in payload)) {
        throw new Error("error" in payload ? payload.error : "Unable to load wrong answers.");
      }
      if (active) setReview(payload);
    }

    void load().catch((cause: unknown) => {
      if (active) {
        setError(cause instanceof Error ? cause.message : "Unable to load wrong answers.");
      }
    });
    return () => {
      active = false;
    };
  }, [attemptId, testSlug]);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-navy">Answer review</p>
          <h1 className="mt-1 text-3xl font-extrabold text-navy">
            {review?.test_name ?? "Review Wrong Answers"}
          </h1>
        </div>
        <Link
          className="inline-flex min-h-11 items-center rounded-lg border border-slate-300 bg-white px-4 py-2 font-semibold text-navy hover:bg-action-soft"
          href="/dashboard"
        >
          Back to Dashboard
        </Link>
      </div>

      {error ? (
        <div role="alert" className="rounded-xl bg-red-50 p-5 text-red-800">
          {error}
        </div>
      ) : !review ? (
        <p className="rounded-xl border border-slate-200 bg-white p-5 text-slate-600" role="status">
          Loading wrong answers...
        </p>
      ) : (
        <>
          <p className="mb-6 rounded-xl border border-action/40 bg-action-soft p-4 text-lg font-bold text-navy">
            Total Wrong: {review.total_wrong}
          </p>
          {review.total_wrong === 0 ? (
            <p className="rounded-xl border border-green-200 bg-green-50 p-6 font-semibold text-green-800">
              No wrong answers. Great work!
            </p>
          ) : (
            <div className="space-y-5">
              {review.wrong_answers.map((item) => (
                <article
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
                  key={item.question_id}
                >
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Question {item.order} · {item.subject}
                  </p>
                  <h2 className="mt-3 text-lg font-bold leading-7 text-navy">{item.question}</h2>
                  <p className="mt-4 rounded-lg bg-red-50 p-3 text-red-800">
                    <strong>Your Answer: </strong>
                    {answerText(item.options, item.your_answer)}
                  </p>
                  <p className="mt-3 rounded-lg bg-green-50 p-3 text-green-800">
                    <strong>Correct Answer: </strong>
                    {answerText(item.options, item.correct_answer)}
                  </p>
                  <p className="mt-3 rounded-lg bg-slate-50 p-3 leading-6 text-slate-700">
                    <strong>Explanation: </strong>
                    {item.explanation}
                  </p>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </main>
  );
}
