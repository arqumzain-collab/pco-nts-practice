import type { Metadata } from "next";
import Script from "next/script";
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
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-XLQKM8327B"></Script>
        <Script id="google-analytics">
          {`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-XLQKM8327B');
`}
        </Script>
        <header className="no-print bg-navy text-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
            <nav aria-label="Main navigation">
              <AuthNav />
            </nav>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
