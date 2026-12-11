import { notFound } from "next/navigation";
import { AuthGuard } from "@/components/auth-guard";
import { McqTest } from "@/components/mcq-test";
import { requirePageUser } from "@/lib/server-page-auth";
import { tests } from "@/lib/test-definitions";

export const dynamic = "force-dynamic";

export default async function TestPage({
  params,
  searchParams,
}: {
  params: { testId: string };
  searchParams: { restart?: string };
}) {
  const testId = Number(params.testId);
  if (!tests.some((test) => test.id === testId)) notFound();
  await requirePageUser(`/test/${testId}`);
  return (
    <AuthGuard>
      <McqTest testId={testId} startFresh={searchParams.restart === "1"} />
    </AuthGuard>
  );
}
