"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { testsById } from "@/lib/test-definitions";
import type { PublicQuestion } from "@/lib/types";

const storagePrefix = "pco-answers-";
const startPrefix = "pco-start-";

function formatTime(seconds: number) {
  const safe = Math.max(0, seconds);
  return `${String(Math.floor(safe / 3600)).padStart(2, "0")}:${String(
    Math.floor((safe % 3600) / 60),
  ).padStart(2, "0")}:${String(safe % 60).padStart(2, "0")}`;
}

function isPublicQuestion(value: unknown): value is PublicQuestion {
  if (!value || typeof value !== "object") return false;
  const question = value as Record<string, unknown>;
  return (
    Number.isInteger(question.id) &&
    typeof question.question === "string" &&
    Array.isArray(question.options) &&
    question.options.length === 4 &&
    question.options.every((option) => typeof option === "string") &&
    typeof question.subject === "string" &&
    Number.isInteger(question.order)
  );
}

export function McqTest({ testId, startFresh = false }: { testId: number; startFresh?: boolean }) {
  const router = useRouter();
  const test = testsById.get(testId);
  const questionCount = test?.questionCount ?? 120;
  const durationMinutes = test?.durationMinutes ?? 90;
  const durationSeconds = durationMinutes * 60;
  const attemptId = testId <= 2 ? `easy-${testId}` : String(testId - 2);
  const [order, setOrder] = useState(1);
  const [testQuestions, setTestQuestions] = useState<PublicQuestion[]>([]);
  const [questionsLoading, setQuestionsLoading] = useState(true);
  const question = testQuestions[order - 1] ?? null;
  const title = test?.title ?? `Practice Test ${testId}`;
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [answeredOrders, setAnsweredOrders] = useState<number[]>([]);
  const [secondsLeft, setSecondsLeft] = useState(durationSeconds);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const submitted = useRef(false);

  useEffect(() => {
    const answerKey = `${storagePrefix}${attemptId}`;
    const startKey = `${startPrefix}${attemptId}`;
    if (startFresh) {
      for (const key of [
        answerKey,
        `${answerKey}-orders`,
        startKey,
        `pco-mcq-time-${attemptId}`,
        `pco-typing-${attemptId}`,
        `pco-typing-start-${attemptId}`,
      ]) {
        localStorage.removeItem(key);
      }
      router.replace(`/test/${testId}`, { scroll: false });
    }

    try {
      const saved = localStorage.getItem(answerKey);
      setAnswers(saved ? (JSON.parse(saved) as Record<string, number>) : {});
      const savedOrders = localStorage.getItem(`${answerKey}-orders`);
      setAnsweredOrders(savedOrders ? (JSON.parse(savedOrders) as number[]) : []);
    } catch {
      localStorage.removeItem(answerKey);
      localStorage.removeItem(`${answerKey}-orders`);
    }

    const storedStart = Number(localStorage.getItem(startKey));
    const startedAt = Number.isFinite(storedStart) && storedStart > 0 ? storedStart : Date.now();
    localStorage.setItem(startKey, String(startedAt));
    setSecondsLeft(Math.max(0, durationSeconds - Math.floor((Date.now() - startedAt) / 1000)));
  }, [attemptId, durationSeconds, router, startFresh, testId]);

  useEffect(() => {
    let active = true;
    setQuestionsLoading(true);
    setTestQuestions([]);
    setError("");

    async function loadQuestions() {
      try {
        if (!supabase) throw new Error("Supabase is not configured. Configure it before taking a test.");
        const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
        if (sessionError) throw sessionError;
        if (!sessionData.session) throw new Error("Sign in to load test questions.");

        const response = await fetch(`/api/tests/${testId}`, {
          headers: { Authorization: `Bearer ${sessionData.session.access_token}` },
        });
        const payload: unknown = await response.json();
        if (!payload || typeof payload !== "object") {
          throw new Error("Unable to load test questions.");
        }
        const data = payload as { questions?: unknown; error?: unknown };
        if (!response.ok) {
          throw new Error(typeof data.error === "string" ? data.error : "Unable to load test questions.");
        }
        if (!Array.isArray(data.questions) || !data.questions.every(isPublicQuestion)) {
          throw new Error("The test questions could not be read.");
        }
        if (data.questions.length !== questionCount) {
          throw new Error("The test does not contain the expected number of questions.");
        }
        if (active) setTestQuestions(data.questions);
      } catch (cause) {
        if (active) setError(cause instanceof Error ? cause.message : "Unable to load test questions.");
      } finally {
        if (active) setQuestionsLoading(false);
      }
    }

    void loadQuestions();

    return () => {
      active = false;
    };
  }, [questionCount, testId]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((remaining) => Math.max(0, remaining - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const submitMcqs = useCallback(() => {
    if (submitted.current) return;
    submitted.current = true;
    setSubmitting(true);
    setError("");
    const storedStart = Number(localStorage.getItem(`${startPrefix}${attemptId}`));
    const startedAt = Number.isFinite(storedStart) && storedStart > 0 ? storedStart : Date.now();
    const timeTakenSeconds = Math.min(
      durationSeconds,
      Math.max(0, Math.floor((Date.now() - startedAt) / 1000)),
    );
    localStorage.setItem(`pco-mcq-time-${attemptId}`, String(timeTakenSeconds));
    router.push(`/test/${testId}/typing`);
  }, [attemptId, durationSeconds, router, testId]);

  useEffect(() => {
    if (secondsLeft === 0) submitMcqs();
  }, [secondsLeft, submitMcqs]);

  const answeredCount = useMemo(() => Object.keys(answers).length, [answers]);
  const answeredOrderSet = useMemo(() => new Set(answeredOrders), [answeredOrders]);

  function chooseAnswer(value: number) {
    if (!question) return;
    const updated = { ...answers, [question.id]: value };
    setAnswers(updated);
    localStorage.setItem(`${storagePrefix}${attemptId}`, JSON.stringify(updated));
    const updatedOrders = Array.from(new Set([...answeredOrders, order]));
    setAnsweredOrders(updatedOrders);
    localStorage.setItem(`${storagePrefix}${attemptId}-orders`, JSON.stringify(updatedOrders));
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link className="text-sm font-semibold text-navy hover:underline" href="/dashboard">← Dashboard</Link>
          <h1 className="mt-2 text-2xl font-bold text-navy">{title}</h1>
          <p className="text-sm text-slate-500">Question {order} of {questionCount} · {answeredCount} answered · {durationMinutes}-minute limit</p>
        </div>
        <div className={`rounded-xl px-4 py-3 font-mono text-lg font-bold ${secondsLeft < 300 ? "bg-red-100 text-fail" : "bg-white text-navy shadow-sm"}`} aria-live="polite">
          {formatTime(secondsLeft)}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_290px]">
        <section className="min-h-[400px] rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          {error && (
            <p role="alert" className="rounded-lg bg-red-50 p-4 text-red-700">
              {error}
              {error.startsWith("Sign in") && (
                <>{" "}<Link className="font-bold underline" href={`/login?next=/test/${testId}`}>Sign in</Link></>
              )}
            </p>
          )}
          {questionsLoading && !question && (
            <p className="rounded-lg bg-action-soft p-4 text-sm text-navy" role="status">
              Loading test questions...
            </p>
          )}
          {question && (
            <>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-action-soft px-3 py-1 text-xs font-bold text-navy">{question.subject}</span>
                <span className="text-sm text-slate-500">Question {order}</span>
              </div>
              <h2 className="text-lg font-semibold leading-8 text-navy">{question.question}</h2>
              <div className="mt-7 space-y-3">
                {question.options.map((option, index) => (
                  <button
                    key={`${question.id}-${index}`}
                    aria-pressed={answers[question.id] === index}
                    className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left transition ${
                      answers[question.id] === index
                        ? "border-action bg-action-soft ring-1 ring-action"
                        : "border-slate-200 hover:border-action hover:bg-action-soft"
                    }`}
                    onClick={() => chooseAnswer(index)}
                    type="button"
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-action-soft text-sm font-bold">{String.fromCharCode(65 + index)}</span>
                    <span className="pt-0.5">{option}</span>
                  </button>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap justify-between gap-3">
                <button
                  className="min-h-11 rounded-lg border border-slate-300 px-4 py-2 font-semibold disabled:opacity-40"
                  disabled={order === 1 || submitting}
                  onClick={() => setOrder((value) => value - 1)}
                  type="button"
                >
                  Previous
                </button>
                <div className="flex gap-3">
                  <button
                    className="min-h-11 rounded-lg bg-red-600 px-5 py-2 font-bold text-white shadow-md hover:bg-red-700 disabled:opacity-50"
                    disabled={submitting}
                    onClick={() => setConfirmSubmitOpen(true)}
                    type="button"
                  >
                    {submitting ? "Opening typing test..." : "Submit MCQs"}
                  </button>
                  <button
                    className="min-h-11 rounded-lg border border-slate-300 px-4 py-2 font-semibold disabled:opacity-40"
                    disabled={order === questionCount || submitting}
                    onClick={() => setOrder((value) => value + 1)}
                    type="button"
                  >
                    Next
                  </button>
                </div>
              </div>
            </>
          )}
          {!questionsLoading && !question && !error && (
            <p role="alert" className="rounded-lg bg-red-50 p-4 text-red-700">
              This question is not available in the local test data.
            </p>
          )}
        </section>

        <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-bold text-navy">Question palette</h2>
          <p className="mt-1 text-xs text-slate-500">Sky blue = answered · White = unanswered</p>
          <div className="mt-4 grid grid-cols-5 gap-2 sm:grid-cols-6">
            {Array.from({ length: questionCount }, (_, index) => {
              const number = index + 1;
              const answered = answeredOrderSet.has(number);
              return (
                <button
                  key={number}
                  aria-label={`Go to question ${number}`}
                  aria-current={number === order ? "step" : undefined}
                  className={`h-11 rounded-md text-xs font-semibold ${
                    number === order
                      ? "bg-navy text-white"
                      : answered
                        ? "bg-action text-white"
                        : "bg-action-soft text-slate-700 hover:bg-sky-100"
                  }`}
                  onClick={() => setOrder(number)}
                  type="button"
                >
                  {number}
                </button>
              );
            })}
          </div>
          <div className="mt-5 border-t border-slate-100 pt-4 text-sm text-slate-600">
            Total: <strong>{questionCount} MCQs</strong>
            <br />Duration: <strong>{durationMinutes} minutes</strong>
          </div>
        </aside>
      </div>
      {confirmSubmitOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 p-4">
          <section
            aria-labelledby="confirm-submit-title"
            aria-modal="true"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            role="dialog"
          >
            <h2 className="text-xl font-bold text-navy" id="confirm-submit-title">
              Are you sure to submit test?
            </h2>
            <p className="mt-2 text-slate-600">Next move on Typing Test</p>
            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                className="min-h-11 rounded-lg border border-slate-300 px-4 py-2 font-bold text-slate-700 hover:bg-slate-100"
                onClick={() => {
                  setConfirmSubmitOpen(false);
                  if (order < questionCount) setOrder((value) => value + 1);
                }}
                type="button"
              >
                NO, NEXT
              </button>
              <button
                className="min-h-11 rounded-lg bg-red-600 px-4 py-2 font-bold text-white shadow-sm hover:bg-red-700"
                onClick={() => {
                  setConfirmSubmitOpen(false);
                  submitMcqs();
                }}
                type="button"
              >
                YES, SUBMIT
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
