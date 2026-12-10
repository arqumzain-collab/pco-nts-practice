import { NextRequest, NextResponse } from "next/server";
import { apiErrorResponse, ApiError } from "@/lib/api-error";
import { requireAdmin, requireUser } from "@/lib/server-auth";

export const dynamic = "force-dynamic";
export const preferredRegion = "sin1";

type UploadQuestion = {
  id: number;
  question: string;
  options: [string, string, string, string];
  correctAnswer: number;
  explanation?: string;
  subject: string;
};

function isUploadQuestion(value: unknown): value is UploadQuestion {
  if (!value || typeof value !== "object") return false;
  const question = value as Partial<UploadQuestion>;
  return (
    Number.isInteger(question.id) &&
    (question.id ?? 0) > 0 &&
    typeof question.question === "string" &&
    Array.isArray(question.options) &&
    question.options.length === 4 &&
    question.options.every((option) => typeof option === "string") &&
    Number.isInteger(question.correctAnswer) &&
    (question.correctAnswer ?? -1) >= 0 &&
    (question.correctAnswer ?? 4) <= 3 &&
    (question.explanation === undefined || typeof question.explanation === "string") &&
    typeof question.subject === "string"
  );
}

export async function POST(request: NextRequest) {
  try {
    const user = await requireUser(request);
    const admin = await requireAdmin(user.id);
    const payload: unknown = await request.json();
    const questions =
      Array.isArray(payload)
        ? payload
        : payload && typeof payload === "object" && "questions" in payload
          ? payload.questions
          : null;
    if (
      !Array.isArray(questions) ||
      questions.length < 1 ||
      questions.length > 1000 ||
      !questions.every(isUploadQuestion)
    ) {
      throw new ApiError("Upload an array or object with 1 to 1,000 valid questions.", 400);
    }

    const rows = questions.map((question) => ({
      id: question.id,
      source_set: Math.min(4, Math.max(1, Math.ceil(question.id / 250))),
      question: question.question,
      options: question.options,
      correct_answer: question.correctAnswer,
      explanation: question.explanation ?? "",
      subject: question.subject,
      is_backup: true,
    }));
    const { data, error } = await admin
      .from("questions_pool")
      .upsert(rows, { onConflict: "id" })
      .select("id");
    if (error) throw error;
    return NextResponse.json({ uploaded: data.length });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
