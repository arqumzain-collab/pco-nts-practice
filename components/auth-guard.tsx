"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { getSupabaseBrowserClient } from "@/lib/supabase";

export function AuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    setAuthorized(false);
    let active = true;
    let initialCheckComplete = false;
    const supabase = getSupabaseBrowserClient();
    const redirectToLogin = () => {
      const returnPath = `${window.location.pathname}${window.location.search}`;
      router.replace(`/login?next=${encodeURIComponent(returnPath)}`);
    };

    if (!supabase) {
      redirectToLogin();
      return;
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!initialCheckComplete) return;
      if (!session) {
        setAuthorized(false);
        redirectToLogin();
      }
    });

    void supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      initialCheckComplete = true;
      if (error || !data.session) {
        setAuthorized(false);
        redirectToLogin();
      } else {
        setAuthorized(true);
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [router]);

  if (!authorized) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 text-center text-slate-500" role="status">
        Checking your sign-in...
      </div>
    );
  }
  return children;
}
