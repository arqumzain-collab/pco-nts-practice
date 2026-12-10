import { AuthGuard } from "@/components/auth-guard";
import { ResultSlip } from "@/components/result-slip";

export default function ResultPage({ params }: { params: { resultId: string } }) {
  return (
    <AuthGuard>
      <ResultSlip resultId={params.resultId} />
    </AuthGuard>
  );
}
