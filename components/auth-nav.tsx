"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabaseBrowserClient } from "@/lib/supabase";

function getDisplayName(user: { email?: string; user_metadata?: Record<string, unknown> }) {
  const fullName = user.user_metadata?.full_name;
  return typeof fullName === "string" && fullName.trim()
    ? fullName.trim()
    : user.email ?? "Account";
}

export function AuthNav() {
  const router = useRouter();
  const [displayName, setDisplayName] = useState("");
  const [logoutError, setLogoutError] = useState("");

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    void supabase.auth.getSession().then(({ data }) => {
      if (data.session) setDisplayName(getDisplayName(data.session.user));
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setDisplayName(session ? getDisplayName(session.user) : "");
    });

    return () => subscription.unsubscribe();
  }, []);

  async function signOut() {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    setLogoutError("");
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        setLogoutError(error.message);
        return;
      }
      router.replace("/");
      router.refresh();
    } catch (cause) {
      setLogoutError(cause instanceof Error ? cause.message : "Unable to log out.");
    }
  }

  return (
    <>
      <Link className="hover:text-action" href="/dashboard">Dashboard</Link>
      {displayName ? (
        <>
          <span className="hidden max-w-40 truncate sm:inline" title={displayName}>{displayName}</span>
          <button
            className="rounded-md border border-white/40 px-3 py-2 font-semibold hover:bg-white/10"
            onClick={() => void signOut()}
            type="button"
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <Link className="hover:text-action" href="/login">Login</Link>
          <Link
            className="rounded-md bg-sky-gradient px-4 py-2 font-bold text-white shadow-md hover:bg-action-hover hover:bg-none"
            href="/register"
          >
            Register
          </Link>
        </>
      )}
      {logoutError && <span className="text-xs text-red-200" role="alert">{logoutError}</span>}
    </>
  );
}
