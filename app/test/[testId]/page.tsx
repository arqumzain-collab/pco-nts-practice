import { notFound } from "next/navigation";
import { AuthGuard } from "@/components/auth-guard";
import { McqTest } from "@/components/mcq-test";
import { tests } from "@/lib/test-definitions";

export const revalidate = 3600;

export function generateStaticParams() {
  return tests.map((test) => ({ testId: String(test.id) }));
}

export default function TestPage({
  params,
  searchParams,
}: {
  params: { testId: string };
  searchParams: { restart?: string };
}) {
  const testId = Number(params.testId);
  if (!tests.some((test) => test.id === testId)) notFound();
  return (
    <AuthGuard>
      <McqTest testId={testId} startFresh={searchParams.restart === "1"} />
    </AuthGuard>
  );
}
