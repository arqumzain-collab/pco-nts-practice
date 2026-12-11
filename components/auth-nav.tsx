"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabaseBrowserClient } from "@/lib/supabase";
import { tests } from "@/lib/test-definitions";

function getDisplayName(user: { email?: string; user_metadata?: Record<string, unknown> }) {
  const fullName = user.user_metadata?.full_name;
  return typeof fullName === "string" && fullName.trim()
    ? fullName.trim()
    : user.email ?? "Account";
}

export function AuthNav() {
  const router = useRouter();
  const [user, setUser] = useState<{ displayName: string; email: string } | null>(null);
  const [logoutError, setLogoutError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    void supabase.auth.getSession().then(({ data }) => {
      const sessionUser = data.session?.user;
      setUser(sessionUser
        ? { displayName: getDisplayName(sessionUser), email: sessionUser.email ?? "" }
        : null);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session
        ? { displayName: getDisplayName(session.user), email: session.user.email ?? "" }
        : null);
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
      setUser(null);
      router.replace("/");
      router.refresh();
    } catch (cause) {
      setLogoutError(cause instanceof Error ? cause.message : "Unable to log out.");
    }
  }

  return (
    <div className="flex items-center gap-3 text-sm sm:gap-6">
      <button
        aria-controls="site-sidebar"
        aria-expanded={sidebarOpen}
        aria-label="Open menu"
        className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-action text-white shadow-sm hover:bg-action-hover"
        onClick={() => setSidebarOpen(true)}
        type="button"
      >
        <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      <Link className="flex items-center gap-2 hover:text-action" href="/">
        <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="m3 10 9-7 9 7" />
          <path d="M5 9v11h14V9M9 20v-6h6v6" />
        </svg>
        Home
      </Link>
      {user ? (
        <>
          <span className="hidden max-w-40 truncate sm:inline" title={user.displayName}>{user.displayName}</span>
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
      {sidebarOpen && (
        <div className="fixed inset-0 z-50" onClick={() => setSidebarOpen(false)}>
          <div aria-hidden="true" className="absolute inset-0 bg-slate-950/50" />
          <aside
            aria-label="Site menu"
            className="relative flex h-full w-72 max-w-[85vw] flex-col overflow-y-auto bg-white p-6 text-navy shadow-2xl"
            id="site-sidebar"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="truncate text-lg font-bold">{user?.displayName ?? "Guest"}</h2>
                <p className="mt-1 truncate text-sm text-slate-600">{user?.email || "Not signed in"}</p>
              </div>
              <button
                aria-label="Close menu"
                className="rounded-md p-2 text-slate-600 hover:bg-slate-100"
                onClick={() => setSidebarOpen(false)}
                type="button"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <hr className="my-5 border-slate-200" />
            <nav aria-label="Sidebar" className="flex flex-col gap-1">
              <Link className="rounded-lg px-3 py-2 font-semibold hover:bg-action-soft" href="/dashboard" onClick={() => setSidebarOpen(false)}>
                Dashboard
              </Link>
              {tests.map((test) => (
                <Link
                  className="block w-full rounded-lg px-3 py-2 font-semibold hover:bg-action-soft"
                  href={`/test/${test.id}?restart=1`}
                  key={test.id}
                  onClick={() => setSidebarOpen(false)}
                >
                  Test {test.id}
                </Link>
              ))}
            </nav>
            <hr className="my-5 border-slate-200" />
            <Link
              className="rounded-lg px-3 py-2 font-semibold hover:bg-action-soft"
              href="/#about"
              onClick={() => setSidebarOpen(false)}
            >
              About
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
