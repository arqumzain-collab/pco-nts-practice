import { NextRequest, NextResponse } from "next/server";
import { apiErrorResponse, ApiError } from "@/lib/api-error";
import { getStaticQuestion } from "@/lib/question-bank";
import { requireTestContentUser } from "@/lib/server-auth";
import { testsById } from "@/lib/test-definitions";
import { getSupabaseAdminClient, isSupabaseConfigured } from "@/lib/server-supabase";

export const dynamic = "force-dynamic";
export const preferredRegion = "sin1";

export async function GET(
  request: NextRequest,
  { params }: { params: { testId: string } },
) {
  try {
    await requireTestContentUser(request);
    const testId = Number(params.testId);
    const questionParam = request.nextUrl.searchParams.get("question");
    const order = questionParam === null ? null : Number(questionParam);
    if (!Number.isInteger(testId)) {
      throw new ApiError("A valid test and question number are required.", 400);
    }

    const test = testsById.get(testId);
    if (!test) throw new ApiError("Test not found.", 404);
    if (
      questionParam !== null &&
      (order === null || !Number.isInteger(order) || order < 1 || order > test.questionCount)
    ) {
      throw new ApiError("A valid test and question number are required.", 400);
    }

    if (isSupabaseConfigured()) {
      const admin = getSupabaseAdminClient();
      if (order === null) {
        const { data: mappings, error: mappingError } = await admin
          .from("test_questions")
          .select("question_id, question_order")
          .eq("test_id", testId)
          .order("question_order", { ascending: true });
        if (mappingError) throw mappingError;
        if (!mappings || mappings.length !== test.questionCount) {
          throw new ApiError("Questions are not fully configured for this test.", 503);
        }

        const { data: questions, error: questionError } = await admin
          .from("questions_pool")
          .select("id, question, options, subject")
          .in("id", mappings.map((mapping) => mapping.question_id));
        if (questionError) throw questionError;
        const questionsById = new Map((questions ?? []).map((question) => [question.id, question]));
        const orderedQuestions = mappings.map((mapping) => {
          const question = questionsById.get(mapping.question_id);
          if (!question) throw new ApiError("A question is missing from this test.", 503);
          return {
            id: question.id,
            question: question.question,
            options: question.options,
            subject: question.subject,
            order: mapping.question_order,
          };
        });

        return NextResponse.json({
          test: { id: test.id, title: test.title, durationMinutes: test.durationMinutes },
          questions: orderedQuestions,
        });
      }

      const { data: mapping, error: mappingError } = await admin
        .from("test_questions")
        .select("question_id, question_order")
        .eq("test_id", testId)
        .eq("question_order", order)
        .maybeSingle();
      if (mappingError) throw mappingError;
      if (!mapping) throw new ApiError("Question not found for this test.", 404);

      const { data: question, error: questionError } = await admin
        .from("questions_pool")
        .select("id, question, options, subject")
        .eq("id", mapping.question_id)
        .single();
      if (questionError) throw questionError;
      return NextResponse.json({
        test: { id: test.id, title: test.title, durationMinutes: test.durationMinutes },
        question: {
          id: question.id,
          question: question.question,
          options: question.options,
          subject: question.subject,
          order: mapping.question_order,
        },
      });
    }

    if (order === null) {
      const questions = Array.from({ length: test.questionCount }, (_, index) => {
        const data = getStaticQuestion(testId, index + 1);
        if (!data) throw new ApiError(`Question ${index + 1} is not available for this test.`, 503);
        return {
          id: data.question.id,
          question: data.question.question,
          options: data.question.options,
          subject: data.question.subject,
          order: data.order,
        };
      });
      return NextResponse.json({
        test: { id: test.id, title: test.title, durationMinutes: test.durationMinutes },
        questions,
      });
    }

    const data = getStaticQuestion(testId, order);
    if (!data) throw new ApiError("Question not found for this test.", 404);
    const { question } = data;
    return NextResponse.json({
      test: { id: test.id, title: test.title, durationMinutes: test.durationMinutes },
      question: {
        id: question.id,
        question: question.question,
        options: question.options,
        subject: question.subject,
        order: data.order,
      },
    });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
