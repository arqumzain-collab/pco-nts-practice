import { Suspense } from "react";
import { AuthForm } from "@/components/auth-form";

export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-sm font-bold uppercase tracking-wide text-navy">Candidate access</p>
        <h1 className="mt-2 text-3xl font-bold text-navy">Create your account</h1>
        <p className="mt-2 text-sm text-slate-600">Register to save your results and track your practice tests.</p>
        <div className="mt-7">
          <Suspense fallback={<p className="text-sm text-slate-500">Loading form...</p>}>
            <AuthForm mode="signup" />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
