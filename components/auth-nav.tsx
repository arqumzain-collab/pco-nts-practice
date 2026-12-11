"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabaseBrowserClient } from "@/lib/supabase";
import { syncServerSessionCookie } from "@/lib/session-cookie";

const testCategories = [
  { name: "Easy Test", testIds: [1, 2, 3] },
  { name: "Medium Test", testIds: [4, 5, 6, 7] },
  { name: "Hard Test", testIds: [8, 9, 10] },
];

function getDisplayName(user: { email?: string; user_metadata?: Record<string, unknown> }) {
  const fullName = user.user_metadata?.full_name;
  return typeof fullName === "string" && fullName.trim()
    ? fullName.trim()
    : user.email ?? "Account";
}

export function AuthNav() {
  const router = useRouter();
  const [user, setUser] = useState<{ displayName: string; email: string } | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [logoutError, setLogoutError] = useState("");
  const [sessionCookieError, setSessionCookieError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setAuthLoading(false);
      return;
    }

    let initialSessionChecked = false;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session
        ? { displayName: getDisplayName(session.user), email: session.user.email ?? "" }
        : null);
      setAuthLoading(false);
      if (initialSessionChecked) {
        void syncServerSessionCookie(session?.access_token ?? null).then(
          () => setSessionCookieError(""),
          () => setSessionCookieError("Unable to update the server-side sign-in session. Please sign in again."),
        );
      }
    });

    void supabase.auth.getSession().then(({ data, error }) => {
      initialSessionChecked = true;
      if (error) {
        setSessionCookieError("Unable to verify your sign-in session. Please sign in again.");
        return;
      }
      const sessionUser = data.session?.user;
      setUser(sessionUser
        ? { displayName: getDisplayName(sessionUser), email: sessionUser.email ?? "" }
        : null);
      setAuthLoading(false);
      void syncServerSessionCookie(data.session?.access_token ?? null).then(
        () => setSessionCookieError(""),
        () => setSessionCookieError("Unable to update the server-side sign-in session. Please sign in again."),
      );
    }).catch(() => {
      setSessionCookieError("Unable to verify your sign-in session. Please sign in again.");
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
      await syncServerSessionCookie(null);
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
        className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-action text-white shadow-sm hover:bg-action-hover"
        onClick={() => setSidebarOpen(true)}
        type="button"
      >
        <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      {user ? (
        <>
          <Link className="flex items-center gap-2 hover:text-action" href="/dashboard">
            <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="8" height="8" rx="1.5" />
              <rect x="13" y="3" width="8" height="5" rx="1.5" />
              <rect x="13" y="10" width="8" height="11" rx="1.5" />
              <rect x="3" y="13" width="8" height="8" rx="1.5" />
            </svg>
            Dashboard
          </Link>
          <span className="hidden max-w-40 truncate sm:inline" title={user.displayName}>{user.displayName}</span>
          <button
            className="min-h-11 rounded-md border border-white/40 px-3 py-2 font-semibold hover:bg-white/10"
            onClick={() => void signOut()}
            type="button"
          >
            Logout
          </button>
        </>
      ) : !authLoading ? (
        <>
          <Link className="inline-flex min-h-11 items-center hover:text-action" href="/login">Login</Link>
          <Link
            className="inline-flex min-h-11 items-center rounded-md bg-sky-gradient px-4 py-2 font-bold text-white shadow-md hover:bg-action-hover hover:bg-none"
            href="/register"
          >
            Register
          </Link>
        </>
      ) : null}
      {logoutError && <span className="text-xs text-red-200" role="alert">{logoutError}</span>}
      {sessionCookieError && <span className="text-xs text-red-200" role="alert">{sessionCookieError}</span>}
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
                className="grid min-h-11 min-w-11 place-items-center rounded-md p-2 text-slate-600 hover:bg-slate-100"
                onClick={() => setSidebarOpen(false)}
                type="button"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <hr className="my-5 border-slate-200" />
            <nav aria-label="Sidebar" className="flex flex-col gap-1">
              <Link className="flex min-h-11 items-center rounded-lg px-3 py-2 font-semibold hover:bg-action-soft" href="/dashboard" onClick={() => setSidebarOpen(false)}>
                Dashboard
              </Link>
              <hr className="my-3 border-slate-200" />
              <p className="px-3 py-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
                TEST CATEGORIES
              </p>
              {testCategories.map(({ name, testIds }) => {
                const expanded = expandedCategory === name;
                const categoryId = `sidebar-${name.toLowerCase().replace(/ /g, "-")}`;
                return (
                  <div key={name}>
                    <button
                      aria-controls={categoryId}
                      aria-expanded={expanded}
                      className="flex min-h-11 w-full items-center justify-between rounded-lg px-3 py-2 text-left font-semibold hover:bg-action-soft"
                      onClick={() => setExpandedCategory(expanded ? null : name)}
                      type="button"
                    >
                      {name}
                      <span aria-hidden="true">{expanded ? "−" : "+"}</span>
                    </button>
                    {expanded && (
                      <div className="flex flex-col gap-1 pl-3" id={categoryId}>
                        {testIds.map((testId) => (
                          <Link
                            className="flex min-h-11 w-full items-center rounded-lg px-3 py-2 hover:bg-action-soft"
                            href={`/test/${testId}?restart=1`}
                            key={testId}
                            onClick={() => setSidebarOpen(false)}
                          >
                            Test {testId}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
            <hr className="my-5 border-slate-200" />
            <Link
              className="flex min-h-11 items-center rounded-lg px-3 py-2 font-semibold hover:bg-action-soft"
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

export function LandingAuthActions() {
  const router = useRouter();
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [logoutError, setLogoutError] = useState("");

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setSignedIn(false);
      return;
    }

    let active = true;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active) setSignedIn(Boolean(session));
    });
    void supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) {
        setLogoutError(error.message);
        setSignedIn(false);
        return;
      }
      setSignedIn(Boolean(data.session));
    }).catch((cause: unknown) => {
      if (active) {
        setLogoutError(cause instanceof Error ? cause.message : "Unable to check your sign-in status.");
        setSignedIn(false);
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  async function signOut() {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setLogoutError("Supabase is not configured.");
      return;
    }

    setLogoutError("");
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        setLogoutError(error.message);
        return;
      }
      await syncServerSessionCookie(null);
      setSignedIn(false);
      router.refresh();
    } catch (cause) {
      setLogoutError(cause instanceof Error ? cause.message : "Unable to log out.");
    }
  }

  if (signedIn === null) {
    return <div aria-label="Checking sign-in status" className="mt-8 min-h-12" role="status" />;
  }

  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {signedIn ? (
        <>
          <Link
            className="rounded-lg bg-sky-gradient px-5 py-3 font-bold text-white shadow-md hover:bg-action-hover hover:bg-none"
            data-scroll-reveal
            href="/dashboard"
          >
            Go to Dashboard
          </Link>
          <button
            className="rounded-lg border border-white bg-white px-5 py-3 font-bold text-navy hover:bg-slate-100"
            data-scroll-reveal
            onClick={() => void signOut()}
            style={{ transitionDelay: "55ms" }}
            type="button"
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <Link
            className="rounded-lg bg-sky-gradient px-5 py-3 font-bold text-white shadow-md hover:bg-action-hover hover:bg-none"
            data-scroll-reveal
            href="/login"
          >
            Login
          </Link>
          <Link
            className="rounded-lg border border-white bg-white px-5 py-3 font-semibold text-navy hover:bg-slate-100"
            data-scroll-reveal
            href="/register"
            style={{ transitionDelay: "55ms" }}
          >
            Register
          </Link>
        </>
      )}
      {logoutError && <p className="w-full text-sm font-medium text-red-700" role="alert">{logoutError}</p>}
    </div>
  );
}
