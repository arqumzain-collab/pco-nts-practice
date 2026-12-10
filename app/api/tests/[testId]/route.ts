import { NextRequest, NextResponse } from "next/server";
import { apiErrorResponse, ApiError } from "@/lib/api-error";
import { getStaticQuestion } from "@/lib/question-bank";
import { testsById } from "@/lib/test-definitions";
import { getSupabaseAdminClient, isSupabaseConfigured } from "@/lib/server-supabase";

export const dynamic = "force-dynamic";
export const preferredRegion = "sin1";

export async function GET(
  request: NextRequest,
  { params }: { params: { testId: string } },
) {
  try {
    const testId = Number(params.testId);
    const order = Number(request.nextUrl.searchParams.get("question"));
    if (!Number.isInteger(testId)) {
      throw new ApiError("A valid test and question number are required.", 400);
    }

    const test = testsById.get(testId);
    if (!test) throw new ApiError("Test not found.", 404);
    if (!Number.isInteger(order) || order < 1 || order > test.questionCount) {
      throw new ApiError("A valid test and question number are required.", 400);
    }

    if (isSupabaseConfigured()) {
      const admin = getSupabaseAdminClient();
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
