import { NextRequest, NextResponse } from "next/server";
import { ApiError, apiErrorResponse } from "@/lib/api-error";
import { getSupabaseUserClient } from "@/lib/server-supabase";
import { getTestSlug, tests } from "@/lib/test-definitions";
import { questionsById } from "@/lib/question-bank";

export const dynamic = "force-dynamic";

type StoredAnswer = {
  question_id: number;
  selected: number | null;
  correct: number;
};

function isStoredAnswers(value: unknown): value is StoredAnswer[] {
  return Array.isArray(value) && value.every(
    (answer) =>
      answer !== null &&
      typeof answer === "object" &&
      Number.isInteger(answer.question_id) &&
      (answer.selected === null ||
        (Number.isInteger(answer.selected) && answer.selected >= 0 && answer.selected <= 3)) &&
      Number.isInteger(answer.correct) &&
      answer.correct >= 0 &&
      answer.correct <= 3,
  );
}

export async function GET(request: NextRequest) {
  try {
    const url = new URL(request.url);
    const testSlug = url.searchParams.get("test");
    const attemptId = url.searchParams.get("attempt");
    if (
      !testSlug ||
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(testSlug) ||
      !attemptId ||
      !/^[1-9]\d*$/.test(attemptId)
    ) {
      throw new ApiError("A valid test slug and attempt ID are required.", 400);
    }

    const test = tests.find((candidate) => getTestSlug(candidate) === testSlug);
    if (!test) throw new ApiError("Test not found.", 404);

    const accessToken = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
    if (!accessToken) throw new ApiError("Sign in is required to review this attempt.", 401);
    const supabase = getSupabaseUserClient(accessToken);
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser(accessToken);
    if (authError || !user) throw new ApiError("Your session has expired. Sign in again.", 401);

    const { data: attempt, error: attemptError } = await supabase
      .from("results")
      .select("answers, test_name")
      .eq("id", attemptId)
      .eq("user_id", user.id)
      .eq("test_id", testSlug)
      .maybeSingle();
    if (attemptError) throw new ApiError(attemptError.message, 500);
    if (!attempt || attempt.test_name !== test.title) {
      throw new ApiError("This attempt was not found for your account.", 404);
    }
    if (!isStoredAnswers(attempt.answers)) {
      throw new ApiError("Wrong-answer review is unavailable for this older attempt.", 409);
    }
    if (attempt.answers.length !== test.questionCount) {
      throw new ApiError("This attempt contains invalid answer data.", 500);
    }
    const answersByQuestionId = new Map(
      attempt.answers.map((answer) => [answer.question_id, answer]),
    );
    if (
      answersByQuestionId.size !== test.questionCount ||
      test.questionIds.some((questionId) => !answersByQuestionId.has(questionId))
    ) {
      throw new ApiError("This attempt contains invalid answer data.", 500);
    }

    const wrongAnswers = test.questionIds.flatMap((questionId, index) => {
      const question = questionsById.get(questionId);
      if (!question) throw new ApiError("A question is missing from the question bank.", 503);
      const storedAnswer = answersByQuestionId.get(questionId);
      if (!storedAnswer) throw new ApiError("This attempt contains invalid answer data.", 500);
      const yourAnswer = storedAnswer.selected;
      if (yourAnswer === storedAnswer.correct) return [];
      const explanation = question.explanation.trim();
      if (!explanation) {
        throw new ApiError(`Explanation is missing for question ${questionId}.`, 503);
      }
      return [{
        question_id: questionId,
        order: index + 1,
        subject: question.subject,
        question: question.question,
        options: question.options,
        your_answer: yourAnswer,
        correct_answer: storedAnswer.correct,
        explanation,
      }];
    });

    return NextResponse.json({
      test_name: test.title,
      total_wrong: wrongAnswers.length,
      wrong_answers: wrongAnswers,
    });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
