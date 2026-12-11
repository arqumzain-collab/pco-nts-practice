import { notFound } from "next/navigation";
import { AuthGuard } from "@/components/auth-guard";
import { TypingTest } from "@/components/typing-test";
import { requirePageUser } from "@/lib/server-page-auth";
import { tests } from "@/lib/test-definitions";

export const dynamic = "force-dynamic";

export default async function TypingPage({ params }: { params: { testId: string } }) {
  const testId = Number(params.testId);
  if (!tests.some((test) => test.id === testId)) notFound();
  await requirePageUser(`/test/${testId}/typing`);
  return (
    <AuthGuard>
      <TypingTest testId={testId} />
    </AuthGuard>
  );
}
