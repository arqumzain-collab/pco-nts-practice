import { AuthGuard } from "@/components/auth-guard";
import { ReviewWrongAnswers } from "@/components/review-wrong-answers";

export default function ReviewPage({
  searchParams,
}: {
  searchParams: { test?: string; attempt?: string };
}) {
  return (
    <AuthGuard>
      <ReviewWrongAnswers
        testSlug={searchParams.test ?? ""}
        attemptId={searchParams.attempt ?? ""}
      />
    </AuthGuard>
  );
}
