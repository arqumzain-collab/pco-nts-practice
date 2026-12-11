"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";
import { getTestSlug, tests } from "@/lib/test-definitions";
import type { ReviewedQuestion, TestResult } from "@/lib/types";

function formatDuration(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}m ${String(remainingSeconds).padStart(2, "0")}s`;
}

function answerLabel(question: ReviewedQuestion, answer: number | null) {
  if (answer === null) return "Not answered";
  const option = question.options[answer];
  return `${String.fromCharCode(65 + answer)}) ${option}`;
}

export function ResultSlip({ resultId }: { resultId: string }) {
  const [result, setResult] = useState<TestResult | null>(null);
  const [questions, setQuestions] = useState<ReviewedQuestion[]>([]);
  const [candidateName, setCandidateName] = useState("");
  const [error, setError] = useState("");
  const [summaryOnly, setSummaryOnly] = useState(false);
  const [showWrongOnly, setShowWrongOnly] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        if (!supabase) {
          if (active) setError("Supabase is not configured.");
          return;
        }
        const { data: authData, error: authError } = await supabase.auth.getUser();
        if (authError || !authData.user) {
          if (active) setError(authError?.message ?? "Sign in to view this result.");
          return;
        }
        const metadataName = authData.user.user_metadata.full_name;
        const loggedInName =
          typeof metadataName === "string" && metadataName.trim()
            ? metadataName.trim()
            : authData.user.email ?? "Candidate";
        const { data: summary, error: loadError } = await supabase
          .from("results")
          .select("id, test_name, mcq_marks, total_marks")
          .eq("id", resultId)
          .eq("user_id", authData.user.id)
          .single();
        if (loadError) {
          if (active) setError(loadError.message);
          return;
        }
        const test = tests.find((item) => item.title === summary.test_name);
        if (!test) {
          if (active) setError("Test not found for this result.");
          return;
        }
        const loadedResult: TestResult = {
          id: String(summary.id),
          test_id: test.id,
          mcq_score: summary.mcq_marks,
          typing_wpm: 0,
          typing_score: summary.total_marks - summary.mcq_marks,
          total_score: summary.total_marks,
          correct_count: summary.mcq_marks,
          wrong_count: test.questionCount - summary.mcq_marks,
          mcq_time_taken_seconds: 0,
          typing_time_taken_seconds: 0,
          time_taken_seconds: 0,
          passed: summary.total_marks >= Math.ceil((test.questionCount + 30) / 2),
          created_at: "",
        };
        if (active) {
          setCandidateName(loggedInName);
          setResult(loadedResult);
          setQuestions([]);
          setSummaryOnly(true);
        }
      } catch (cause) {
        if (active) {
          setError(cause instanceof Error ? cause.message : "Unable to load this result.");
        }
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, [resultId]);

  const displayedQuestions = useMemo(
    () => (showWrongOnly ? questions.filter((question) => !question.isCorrect) : questions),
    [questions, showWrongOnly],
  );
  const test = tests.find((item) => item.id === result?.test_id);
  const questionCount = test?.questionCount ?? 120;
  const totalMaximum = questionCount + 30;
  const passingThreshold = Math.ceil(totalMaximum / 2);
  const passed = result ? result.total_score >= passingThreshold : false;

  async function downloadPdf() {
    if (!result) return;
    const { jsPDF } = await import("jspdf");
    const pdf = new jsPDF();
    pdf.setFontSize(18);
    pdf.text("PCO NTS PRACTICE - RESULT SLIP", 18, 22);
    pdf.setFontSize(12);
    pdf.text(`Candidate reference: ${result.id.slice(0, 8).toUpperCase()}`, 18, 38);
    pdf.text(`Test: ${test?.title ?? `Test ${result.test_id}`}`, 18, 48);
    pdf.text(`MCQ score: ${result.mcq_score}/${questionCount}`, 18, 62);
    pdf.text(`Typing score: ${result.typing_score}/30 (${result.typing_wpm} WPM)`, 18, 72);
    pdf.text(`Total score: ${result.total_score}/${totalMaximum}`, 18, 82);
    pdf.text(`Correct: ${result.correct_count}    Wrong: ${result.wrong_count}`, 18, 92);
    pdf.text(`MCQ time: ${formatDuration(result.mcq_time_taken_seconds)}`, 18, 102);
    pdf.text(`Typing time: ${formatDuration(result.typing_time_taken_seconds)}`, 18, 112);
    pdf.text(`Status: ${passed ? "PASS" : "FAIL"}`, 18, 122);
    pdf.text(`Date: ${new Date(result.created_at).toLocaleString()}`, 18, 132);
    pdf.save(`PCO-NTS-Result-${result.test_id}.pdf`);
  }

  if (error) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <div role="alert" className="rounded-xl bg-red-50 p-5 text-red-800">
          {error}{" "}
          <Link className="font-bold underline" href={`/login?next=/result/${resultId}`}>Sign in</Link>
        </div>
      </div>
    );
  }
  if (!result) return <div className="mx-auto max-w-2xl px-4 py-12 text-slate-500">Loading result review...</div>;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="no-print mb-5 flex flex-wrap justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <Link className="inline-flex min-h-11 items-center rounded-lg border border-slate-300 bg-white px-4 py-2 font-semibold" href="/dashboard">← Dashboard</Link>
          {test && (
            <Link
              className="inline-flex min-h-11 items-center rounded-lg border border-red-300 bg-red-50 px-4 py-2 font-semibold text-red-700 hover:bg-red-100"
              href={`/review?test=${encodeURIComponent(getTestSlug(test))}&attempt=${encodeURIComponent(result.id)}`}
            >
              Review Wrong Answers
            </Link>
          )}
        </div>
        {!summaryOnly && (
          <button className="min-h-11 rounded-lg bg-sky-gradient px-4 py-2 font-bold text-white shadow-md hover:bg-action-hover hover:bg-none" onClick={() => void downloadPdf()}>
            Download PDF
          </button>
        )}
      </div>

      <section className="print-card rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="border-b border-slate-200 pb-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">PCO NTS Practice</p>
            <h1 className="mt-2 text-3xl font-extrabold text-navy">{summaryOnly ? "Result Summary" : "Result / Review"}</h1>
            <p className="mt-1 text-slate-600">{tests.find((item) => item.id === result.test_id)?.title}</p>
            <p className="mt-1 text-sm text-slate-600">Candidate: <strong className="text-navy">{candidateName}</strong></p>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full table-fixed text-center">
            <thead className="bg-orange-400 text-black">
              <tr>
                <th className="px-2 py-4 text-sm font-extrabold sm:px-4 sm:text-base">MCQs (120)</th>
                <th className="px-2 py-4 text-sm font-extrabold sm:px-4 sm:text-base">Typing (30)</th>
                <th className="px-2 py-4 text-sm font-extrabold sm:px-4 sm:text-base">Total (150)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="divide-x divide-slate-200">
                <td className="px-2 py-5 text-2xl font-bold text-navy sm:px-4">{result.mcq_score}</td>
                <td className="px-2 py-5 text-2xl font-bold text-navy sm:px-4">{result.typing_score}</td>
                <td className="px-2 py-5 text-2xl font-bold text-navy sm:px-4">{result.total_score}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={`mt-4 rounded-xl p-4 text-center ${passed ? "bg-green-50" : "bg-red-50"}`}>
          <p className={`text-xl font-extrabold ${passed ? "text-pass" : "text-fail"}`}>{passed ? "PASS" : "FAIL"}</p>
          <p className="mt-1 text-sm text-slate-600">Based on total marks. Passing score: {passingThreshold}/{totalMaximum}.</p>
        </div>

        {!summaryOnly && <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-green-50 p-4">
            <p className="text-sm text-slate-600">Correct</p>
            <p className="mt-1 text-2xl font-bold text-pass">{result.correct_count}</p>
          </div>
          <div className="rounded-xl bg-red-50 p-4">
            <p className="text-sm text-slate-600">Wrong / unanswered</p>
            <p className="mt-1 text-2xl font-bold text-fail">{result.wrong_count}</p>
          </div>
          <div className="rounded-xl bg-action-soft p-4">
            <p className="text-sm text-slate-600">Total time</p>
            <p className="mt-1 text-2xl font-bold text-navy">{formatDuration(result.time_taken_seconds)}</p>
          </div>
        </div>}

        {!summaryOnly && <div className="mt-5 flex flex-wrap justify-between gap-2 text-sm">
          <span>MCQ time: <strong>{formatDuration(result.mcq_time_taken_seconds)}</strong></span>
          <span>Typing time: <strong>{formatDuration(result.typing_time_taken_seconds)}</strong></span>
        </div>}
        <p className="mt-4 text-xs text-slate-500">Practice result only; not an official NTS document.</p>
      </section>

      {!summaryOnly && <section className="mt-9">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-navy">Answer key and explanations</p>
            <h2 className="mt-1 text-2xl font-bold text-navy">Review all {questions.length} questions</h2>
          </div>
          <button
            aria-pressed={showWrongOnly}
            className={`no-print min-h-11 rounded-lg border px-4 py-2 text-sm font-semibold ${
              showWrongOnly ? "border-red-300 bg-red-50 text-fail" : "border-slate-300 bg-white text-slate-700 hover:bg-action-soft"
            }`}
            onClick={() => setShowWrongOnly((value) => !value)}
            type="button"
          >
            {showWrongOnly ? "Show All Questions" : "Show Wrong Only"}
          </button>
        </div>

        <div className="space-y-4">
          {displayedQuestions.map((item) => (
            <article
              key={item.id}
              className={`rounded-2xl border p-5 shadow-sm ${
                item.isCorrect ? "border-green-200 bg-green-50/60" : "border-red-200 bg-red-50/60"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wide text-slate-500">Question {item.order} · {item.subject}</span>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${item.isCorrect ? "bg-green-100 text-pass" : "bg-red-100 text-fail"}`}>
                  {item.isCorrect ? "Correct" : "Wrong"}
                </span>
              </div>
              <h3 className="mt-3 font-semibold leading-7 text-navy">{item.question}</h3>
              <ol className="mt-3 space-y-1 text-sm text-slate-700">
                {item.options.map((option, index) => (
                  <li key={`${item.id}-${index}`}>
                    <span className="font-semibold">{String.fromCharCode(65 + index)})</span> {option}
                  </li>
                ))}
              </ol>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <p className="rounded-lg bg-white/80 p-3 text-sm">
                  <span className="font-bold">Your answer: </span>{answerLabel(item, item.userAnswer)}
                </p>
                <p className="rounded-lg bg-white/80 p-3 text-sm">
                  <span className="font-bold">Correct answer: </span>{answerLabel(item, item.correctAnswer)}
                </p>
              </div>
              <div className="mt-3 rounded-lg bg-white/80 p-3 text-sm leading-6">
                <span className="font-bold">Explanation: </span>{item.explanation || "No explanation was provided for this question."}
              </div>
            </article>
          ))}
          {displayedQuestions.length === 0 && (
            <p className="rounded-xl border border-slate-200 bg-white p-6 text-slate-600">
              No wrong answers. Great work!
            </p>
          )}
        </div>
      </section>}
    </div>
  );
}
