import { NextRequest, NextResponse } from "next/server";
import { apiErrorResponse, ApiError } from "@/lib/api-error";
import { getSupabaseUserClient } from "@/lib/server-supabase";
import { questionsById } from "@/lib/question-bank";
import { getTypingParagraph } from "@/lib/typing-paragraphs";
import { getTestSlug, testsById } from "@/lib/test-definitions";

export const dynamic = "force-dynamic";
export const preferredRegion = "sin1";

const rateWindowMs = 60_000;
const maxSubmissionsPerWindow = 5;
const recentSubmissionsByUser = new Map<string, number[]>();

function isAnswerMap(value: unknown): value is Record<string, number> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  return Object.values(value).every(
    (answer) => Number.isInteger(answer) && answer >= 0 && answer <= 3,
  );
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

function consumeRateLimit(userId: string, now: number) {
  const cutoff = now - rateWindowMs;
  const recent = (recentSubmissionsByUser.get(userId) ?? []).filter(
    (timestamp) => timestamp > cutoff,
  );
  if (recent.length >= maxSubmissionsPerWindow) {
    recentSubmissionsByUser.set(userId, recent);
    return Math.max(1, Math.ceil((recent[0] + rateWindowMs - now) / 1000));
  }

  recent.push(now);
  recentSubmissionsByUser.set(userId, recent);
  if (recentSubmissionsByUser.size > 2000) {
    for (const [key, timestamps] of recentSubmissionsByUser) {
      if (!timestamps.some((timestamp) => timestamp > cutoff)) {
        recentSubmissionsByUser.delete(key);
      }
    }
  }
  return 0;
}

function rateLimitedResponse(retryAfterSeconds: number) {
  return NextResponse.json(
    { error: "Submission limit reached. Try again after one minute." },
    { status: 429, headers: { "Retry-After": String(retryAfterSeconds) } },
  );
}

export async function POST(request: NextRequest) {
  try {
    const accessToken = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
    if (!accessToken) throw new ApiError("Sign in is required to continue.", 401);
    const supabase = getSupabaseUserClient(accessToken);
    const {
      data: { user: authenticatedUser },
      error: authError,
    } = await supabase.auth.getUser(accessToken);
    if (authError || !authenticatedUser) {
      throw new ApiError("Your session has expired. Sign in again.", 401);
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      throw new ApiError("Request body must be valid JSON.", 400);
    }
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      throw new ApiError("Invalid submission.", 400);
    }

    const submission = body as {
      test_id?: unknown;
      answers?: unknown;
      mcq_time_taken_seconds?: unknown;
      typed_text?: unknown;
      typing_time_taken_seconds?: unknown;
    };
    const testId = submission.test_id;
    const typedText = submission.typed_text;
    const mcqTimeTakenSeconds = submission.mcq_time_taken_seconds;
    const typingTimeTakenSeconds = submission.typing_time_taken_seconds;

    if (typeof testId !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(testId)) {
      throw new ApiError("Test ID must be a valid test slug.", 400);
    }
    const test = [...testsById.values()].find((candidate) => getTestSlug(candidate) === testId);
    if (!test) throw new ApiError("Test not found.", 400);
    if (!isAnswerMap(submission.answers)) {
      throw new ApiError("Answer data must contain option indexes from 0 to 3.", 400);
    }
    const answers = submission.answers;
    if (
      Object.keys(answers).some(
        (id) =>
          !test.questionIds.includes(Number(id)) ||
          String(Number(id)) !== id,
      )
    ) {
      throw new ApiError("Answer data contains a question outside this test.", 400);
    }
    if (
      typeof mcqTimeTakenSeconds !== "number" ||
      !Number.isInteger(mcqTimeTakenSeconds) ||
      mcqTimeTakenSeconds < 0 ||
      mcqTimeTakenSeconds > test.durationMinutes * 60
    ) {
      throw new ApiError("Invalid MCQ test duration.", 400);
    }
    if (
      typeof typedText !== "string" ||
      typedText.length > 12000 ||
      typeof typingTimeTakenSeconds !== "number" ||
      !Number.isInteger(typingTimeTakenSeconds) ||
      typingTimeTakenSeconds < 1 ||
      typingTimeTakenSeconds > test.typingDurationMinutes * 60
    ) {
      throw new ApiError("Invalid typing test submission.", 400);
    }

    const paragraph = getTypingParagraph(test.id);
    if (!paragraph) throw new ApiError("Typing text not found.", 503);
    const mcqMarks = test.questionIds.reduce((score, questionId) => {
      const question = questionsById.get(questionId);
      if (!question) throw new ApiError("An answer key is missing for this test.", 503);
      return score + Number(answers[String(questionId)] === question.correctAnswer);
    }, 0);
    const storedAnswers = test.questionIds.map((questionId) => {
      const question = questionsById.get(questionId);
      if (!question) throw new ApiError("An answer key is missing for this test.", 503);
      return {
        question_id: questionId,
        selected: answers[String(questionId)] ?? null,
        correct: question.correctAnswer,
      };
    });
    const correctWords = countCorrectWords(typedText, paragraph.body);
    const typingMarks = Math.min(
      30,
      Math.floor((correctWords * 60) / typingTimeTakenSeconds),
    );
    const totalMarks = mcqMarks + typingMarks;

    if (
      !Number.isInteger(mcqMarks) ||
      mcqMarks < 0 ||
      mcqMarks > test.questionCount ||
      !Number.isInteger(typingMarks) ||
      typingMarks < 0 ||
      typingMarks > 30 ||
      !Number.isInteger(totalMarks) ||
      totalMarks < 0 ||
      totalMarks > 150
    ) {
      throw new ApiError("Calculated marks are outside the allowed range.", 400);
    }

    const metadataName = authenticatedUser.user_metadata.full_name;
    const userName =
      typeof metadataName === "string" && metadataName.trim()
        ? metadataName.trim()
        : authenticatedUser.email ?? "Candidate";
    if (!userName || userName.length > 120 || /[\u0000-\u001f\u007f]/.test(userName)) {
      throw new ApiError("Your account name must contain 1 to 120 valid characters.", 400);
    }

    const retryAfterSeconds = consumeRateLimit(authenticatedUser.id, Date.now());
    if (retryAfterSeconds) return rateLimitedResponse(retryAfterSeconds);

    const { data: result, error: insertError } = await supabase
      .from("results")
      .insert({
        user_id: authenticatedUser.id,
        test_id: getTestSlug(test),
        test_name: test.title,
        name: userName,
        mcq_marks: mcqMarks,
        total_marks: totalMarks,
        answers: storedAnswers,
      })
      .select("id")
      .single();
    if (insertError) {
      return NextResponse.json(
        { error: `${insertError.message} (${insertError.code})` },
        { status: 500 },
      );
    }
    if (!result) throw new ApiError("Result insert returned no row.", 502);

    return NextResponse.json({ result: { id: String(result.id) } }, { status: 201 });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
