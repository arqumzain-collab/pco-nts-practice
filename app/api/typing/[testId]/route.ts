import { NextResponse } from "next/server";
import { apiErrorResponse, ApiError } from "@/lib/api-error";
import { testsById } from "@/lib/test-definitions";
import { getTypingParagraph } from "@/lib/typing-paragraphs";
import { getSupabaseAdminClient, isSupabaseConfigured } from "@/lib/server-supabase";

export const dynamic = "force-dynamic";
export const preferredRegion = "sin1";

export async function GET(
  _request: Request,
  { params }: { params: { testId: string } },
) {
  try {
    const testId = Number(params.testId);
    if (!testsById.has(testId)) throw new ApiError("Test not found.", 404);

    if (isSupabaseConfigured()) {
      const admin = getSupabaseAdminClient();
      const { data, error } = await admin
        .from("typing_paragraphs")
        .select("id, title, body")
        .eq("id", testId)
        .eq("is_active", true)
        .single();
      if (error) throw error;
      return NextResponse.json(data);
    }

    const paragraph = getTypingParagraph(testId);
    if (!paragraph) throw new ApiError("Typing text not found.", 404);
    return NextResponse.json(paragraph);
  } catch (error) {
    return apiErrorResponse(error);
  }
}
