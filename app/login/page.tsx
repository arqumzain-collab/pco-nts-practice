import { Suspense } from "react";
import { AuthForm } from "@/components/auth-form";

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-sm font-bold uppercase tracking-wide text-navy">Candidate access</p>
        <h1 className="mt-2 text-3xl font-bold text-navy">Sign in</h1>
        <p className="mt-2 text-sm text-slate-600">Use your account to save one result for each practice test.</p>
        <div className="mt-7">
          <Suspense fallback={<p className="text-sm text-slate-500">Loading form...</p>}>
            <AuthForm mode="login" />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
