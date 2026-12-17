"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { getTestSlug, testsById } from "@/lib/test-definitions";
import type { TypingParagraph } from "@/lib/types";

function formatTime(seconds: number) {
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

function normalizedWord(word: string) {
  return word.toLowerCase().replace(/[^a-z0-9']/g, "");
}

function countCorrectWords(typedText: string, targetText: string) {
  const typed = typedText.trim().split(/\s+/).filter(Boolean);
  const target = targetText.trim().split(/\s+/).filter(Boolean);
  return typed.reduce(
    (count, word, index) =>
      count + Number(index < target.length && normalizedWord(word) === normalizedWord(target[index])),
    0,
  );
}

export function TypingTest({ testId }: { testId: number }) {
  const router = useRouter();
  const test = testsById.get(testId);
  const durationMinutes = 5;
  const durationSeconds = durationMinutes * 60;
  const attemptId = testId <= 2 ? `easy-${testId}` : String(testId - 2);
  const [paragraph, setParagraph] = useState<TypingParagraph | null>(null);
  const [typedText, setTypedText] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(durationSeconds);
  const [isFinished, setIsFinished] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [retryVisible, setRetryVisible] = useState(false);
  const submitted = useRef(false);
  const completed = useRef(false);
  const finished = useRef(false);
  const startedAtRef = useRef<number | null>(null);
  const submissionSequence = useRef(0);
  const submissionTime = useRef<number | null>(null);

  useEffect(() => {
    if (localStorage.getItem(`pco-answers-${attemptId}`) === null) {
      router.replace(`/test/${testId}`);
      return;
    }
    setTypedText(localStorage.getItem(`pco-typing-${attemptId}`) ?? "");
    const storedStart = Number(localStorage.getItem(`pco-typing-start-${attemptId}`));
    const startedAt = Number.isFinite(storedStart) && storedStart > 0 ? storedStart : Date.now();
    startedAtRef.current = startedAt;
    localStorage.setItem(`pco-typing-start-${attemptId}`, String(startedAt));
    setSecondsLeft(Math.max(0, durationSeconds - Math.floor((Date.now() - startedAt) / 1000)));

    let active = true;
    async function loadParagraph() {
      try {
        if (!supabase) throw new Error("Supabase is not configured. Configure it before taking a test.");
        const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
        if (sessionError) throw sessionError;
        if (!sessionData.session) throw new Error("Sign in to load the typing test.");

        const response = await fetch(`/api/typing/${testId}`, {
          headers: { Authorization: `Bearer ${sessionData.session.access_token}` },
        });
        const payload = (await response.json()) as TypingParagraph | { error: string };
        if (!response.ok) throw new Error("error" in payload ? payload.error : "Unable to load typing text.");
        if (active) setParagraph(payload as TypingParagraph);
      } catch (cause) {
        if (active) setError(cause instanceof Error ? cause.message : "Unable to load typing text.");
      }
    }

    void loadParagraph();

    return () => {
      active = false;
    };
  }, [attemptId, durationSeconds, router, testId]);

  const submitResult = useCallback(async (typingTimeTakenSeconds: number, isRetry = false) => {
    if (completed.current || !paragraph || (submitted.current && !isRetry)) return;
    if (!supabase) {
      setError("Supabase is not configured. Configure it before saving a result.");
      return;
    }
    const { data: sessionData } = await supabase.auth.getSession();
    if (!sessionData.session) {
      setError("Sign in to save your result. Your MCQ answers and typing text are still saved in this browser.");
      return;
    }

    let answers: Record<string, number>;
    try {
      const saved = localStorage.getItem(`pco-answers-${attemptId}`);
      if (saved === null) throw new Error("MCQ answers are missing. Return to the test and try again.");
      const parsed: unknown = JSON.parse(saved);
      if (
        !parsed ||
        typeof parsed !== "object" ||
        Array.isArray(parsed) ||
        Object.entries(parsed).some(
          ([id, answer]) =>
            !Number.isInteger(Number(id)) ||
            !Number.isInteger(answer) ||
            Number(answer) < 0 ||
            Number(answer) > 3,
        )
      ) {
        throw new Error("Saved MCQ answers are invalid.");
      }
      answers = parsed as Record<string, number>;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Saved MCQ answers could not be read.");
      return;
    }
    const test = testsById.get(testId);
    if (!test) {
      setError("Test not found.");
      return;
    }
    if (Object.keys(answers).some((id) => !test.questionIds.includes(Number(id)))) {
      setError("Saved answers contain a question outside this test.");
      return;
    }

    submitted.current = true;
    submissionTime.current ??= typingTimeTakenSeconds;
    const timeTakenSeconds = submissionTime.current;
    const requestSequence = ++submissionSequence.current;
    const isCurrentRequest = () => requestSequence === submissionSequence.current;
    setBusy(true);
    setRetryVisible(false);
    setError("");
    const timeoutId = window.setTimeout(() => {
      if (!completed.current && isCurrentRequest()) {
        setBusy(false);
        setRetryVisible(true);
        setError("Submission is taking longer than 5 seconds. Retry your submission.");
      }
    }, 5000);

    try {
      const mcqTimeTakenSeconds = Number(
        localStorage.getItem(`pco-mcq-time-${attemptId}`),
      );
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${sessionData.session.access_token}`,
        },
        body: JSON.stringify({
          test_id: getTestSlug(test),
          answers,
          mcq_time_taken_seconds: mcqTimeTakenSeconds,
          typed_text: typedText,
          typing_time_taken_seconds: timeTakenSeconds,
        }),
      });
      const payload = (await response.json()) as
        | { result: { id: string } }
        | { error: string };
      if (!response.ok || !("result" in payload)) {
        throw new Error("error" in payload ? payload.error : "Unable to submit your result.");
      }

      if (completed.current) return;
      completed.current = true;

      for (const key of [
        `pco-answers-${attemptId}`,
        `pco-answers-${attemptId}-orders`,
        `pco-start-${attemptId}`,
        `pco-mcq-time-${attemptId}`,
        `pco-typing-${attemptId}`,
        `pco-typing-start-${attemptId}`,
        `pco-result-id-${attemptId}`,
      ]) {
        localStorage.removeItem(key);
      }
      router.replace(`/result/${payload.result.id}`);
    } catch (cause) {
      if (isCurrentRequest() && !completed.current) {
        setError(cause instanceof Error ? cause.message : "Unable to submit your result.");
        setBusy(false);
        setRetryVisible(true);
      }
    } finally {
      window.clearTimeout(timeoutId);
      if (isCurrentRequest() && !completed.current) setBusy(false);
    }
  }, [attemptId, paragraph, router, testId, typedText]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (finished.current) {
        window.clearInterval(timer);
        return;
      }

      const startedAt = startedAtRef.current;
      if (startedAt === null) return;
      const elapsedSeconds = Math.floor((Date.now() - startedAt) / 1000);
      const remaining = Math.max(0, durationSeconds - elapsedSeconds);
      setSecondsLeft(remaining);
      if (remaining === 0) window.clearInterval(timer);
    }, 200);
    return () => window.clearInterval(timer);
  }, [durationSeconds]);

  const finishTest = useCallback((timeTakenSeconds: number) => {
    if (finished.current) return;
    const elapsed = Math.min(durationSeconds, Math.max(1, timeTakenSeconds));
    finished.current = true;
    setIsFinished(true);
    setSecondsLeft(durationSeconds - elapsed);
    void submitResult(elapsed);
  }, [durationSeconds, submitResult]);

  useEffect(() => {
    if (secondsLeft === 0 && paragraph) finishTest(durationSeconds);
  }, [durationSeconds, finishTest, paragraph, secondsLeft]);

  useEffect(() => {
    if (!paragraph || finished.current || typedText.trim() !== paragraph.body.trim()) return;
    const startedAt = startedAtRef.current;
    if (startedAt === null) return;
    const elapsed = Math.min(
      durationSeconds,
      Math.max(1, Math.floor((Date.now() - startedAt) / 1000)),
    );
    finishTest(elapsed);
  }, [durationSeconds, finishTest, paragraph, typedText]);

  const elapsed = durationSeconds - secondsLeft;
  const correctWords = paragraph ? countCorrectWords(typedText, paragraph.body) : 0;
  const wpm = elapsed > 0 ? Math.floor((correctWords * 60) / elapsed) : 0;
  const typingScore = Math.min(30, wpm);
  const typedWords = typedText.match(/\S+/g) ?? [];
  const activeWordIndex =
    typedWords.length > 0 && !/\s$/.test(typedText) ? typedWords.length - 1 : -1;
  const completedWordCount = typedWords.length - Number(activeWordIndex >= 0);
  let paragraphWordIndex = 0;
  const paragraphTokens = paragraph?.body.match(/\S+|\s+/g)?.map((token) => {
    if (/^\s+$/.test(token)) return { text: token, className: undefined };

    const wordIndex = paragraphWordIndex++;
    let className = "text-slate-400";
    if (wordIndex < completedWordCount) {
      className =
        normalizedWord(typedWords[wordIndex]) === normalizedWord(token)
          ? "font-semibold text-green-700"
          : "font-semibold text-red-700";
    } else if (wordIndex === activeWordIndex) {
      className = "font-semibold text-slate-900 underline decoration-2 underline-offset-4";
    }

    return { text: token, className };
  }) ?? [];

  function updateText(value: string) {
    setTypedText(value);
    localStorage.setItem(`pco-typing-${attemptId}`, value);
  }

  function confirmSubmission() {
    if (secondsLeft === 0) {
      finishTest(durationSeconds);
      return;
    }

    if (!window.confirm(`Are you sure? You still have ${formatTime(secondsLeft)} left.`)) {
      return;
    }

    const startedAt = startedAtRef.current;
    const elapsed = startedAt === null ? durationSeconds : Math.floor((Date.now() - startedAt) / 1000);
    finishTest(elapsed);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <p className="text-sm font-bold uppercase tracking-wide text-navy">Stage 2 of 2</p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-navy">Typing Test</h1>
          <p className="mt-2 text-sm text-slate-600">{durationMinutes} minutes · 1 WPM = 1 mark · maximum 30 marks</p>
        </div>
        <div className={`rounded-xl px-5 py-3 font-mono text-2xl font-bold ${secondsLeft < 30 ? "bg-red-100 text-fail" : "bg-white shadow-sm"}`} aria-live="polite">
          {formatTime(secondsLeft)}
        </div>
      </div>

      <section className="mt-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        {paragraph ? (
          <>
            <h2 className="font-bold text-slate-800">{paragraph.title}</h2>
            <p className="mt-3 rounded-xl bg-action-soft p-4 text-base leading-7 text-slate-700">
              {paragraphTokens.map((token, index) => (
                <span className={token.className} key={index}>{token.text}</span>
              ))}
            </p>
            <label className="mt-6 block text-sm font-semibold text-slate-700" htmlFor="typing-input">Type the text here</label>
            <textarea
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              className="mt-2 min-h-48 w-full resize-y rounded-xl border border-slate-300 p-4 leading-7 focus:border-action"
              disabled={isFinished || secondsLeft === 0 || busy}
              id="typing-input"
              onChange={(event) => updateText(event.target.value)}
              onContextMenu={(event) => event.preventDefault()}
              onCopy={(event) => event.preventDefault()}
              onCut={(event) => event.preventDefault()}
              onKeyDown={(event) => {
                if ((event.ctrlKey || event.metaKey) && ["v", "c", "x"].includes(event.key.toLowerCase())) {
                  event.preventDefault();
                }
              }}
              onPaste={(event) => event.preventDefault()}
              spellCheck={false}
              value={typedText}
            />
            <div className="mt-4 flex flex-wrap gap-5 rounded-lg bg-action-soft p-4 text-sm">
              <span>Correct words: <strong>{correctWords}</strong></span>
              <span>Current WPM: <strong>{wpm}</strong></span>
              <span>Typing marks: <strong>{typingScore}/30</strong></span>
            </div>
          </>
        ) : (
          <p className="text-slate-500">Loading typing text...</p>
        )}
        {error && (
          <div role="alert" className="mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700">
            {error}
            {error.startsWith("Sign in") && (
              <>{" "}<Link className="font-bold underline" href={`/login?next=/test/${testId}/typing`}>Sign in</Link></>
            )}
          </div>
        )}
        {paragraph && (
          <button
            className="mt-5 rounded-lg bg-sky-gradient px-5 py-3 font-bold text-white shadow-md hover:bg-action-hover hover:bg-none disabled:cursor-not-allowed disabled:opacity-50"
            disabled={busy}
            onClick={() => {
              if (retryVisible) {
                void submitResult(submissionTime.current ?? durationSeconds, true);
              } else {
                confirmSubmission();
              }
            }}
            type="button"
          >
            {busy ? "Submitting..." : retryVisible ? "Retry submission" : "Submit Typing Test"}
          </button>
        )}
        {busy && <p className="mt-5 text-sm font-semibold text-slate-600">Submitting your result...</p>}
      </section>
      <p className="mt-4 text-xs text-slate-500">Copy, cut, paste, and the context menu are disabled in the typing area.</p>
    </div>
  );
}
