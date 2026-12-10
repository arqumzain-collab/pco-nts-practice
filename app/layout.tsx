import type { Metadata } from "next";
import Link from "next/link";
import { AuthNav } from "@/components/auth-nav";
import "./globals.css";

export const metadata: Metadata = {
  title: "PCO NTS Practice",
  description: "Practice for the NTS Police Communication Officer computer-based test.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header className="no-print bg-navy text-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
            <Link href="/" className="flex items-center gap-3 font-bold tracking-tight">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-action text-white shadow-sm">
                <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="5" y="4" width="14" height="11" rx="1.5" />
                  <path d="M3 19h18l-1.5-4h-15L3 19Z" />
                </svg>
              </span>
              <span>Practice Test</span>
            </Link>
            <nav className="flex items-center gap-3 text-sm sm:gap-6">
              <AuthNav />
            </nav>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
