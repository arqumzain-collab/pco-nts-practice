import { notFound } from "next/navigation";
import { AuthGuard } from "@/components/auth-guard";
import { TypingTest } from "@/components/typing-test";
import { tests } from "@/lib/test-definitions";

export const revalidate = 3600;

export function generateStaticParams() {
  return tests.map((test) => ({ testId: String(test.id) }));
}

export default function TypingPage({ params }: { params: { testId: string } }) {
  const testId = Number(params.testId);
  if (!tests.some((test) => test.id === testId)) notFound();
  return (
    <AuthGuard>
      <TypingTest testId={testId} />
    </AuthGuard>
  );
}
