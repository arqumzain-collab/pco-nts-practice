import Link from "next/link";
import Image from "next/image";
import { tests } from "@/lib/test-definitions";

export const revalidate = 3600;

const categorySummary = [
  "Information Technology & Telecom",
  "Basic Computer Knowledge & MS Office",
  "English",
  "Artificial Intelligence",
  "Data Sciences",
  "General Knowledge",
];

const socialLinks = [
  {
    name: "WhatsApp",
    href: "https://wa.me/923226376756",
    hoverColor: "hover:text-action",
    icon: (
      <path d="M20.52 3.48A11.83 11.83 0 0 0 12.08 0C5.5 0 .15 5.34.15 11.92c0 2.1.55 4.15 1.6 5.96L.05 24l6.27-1.64a11.91 11.91 0 0 0 5.76 1.47h.01c6.58 0 11.93-5.35 11.93-11.92 0-3.19-1.24-6.19-3.5-8.43ZM12.09 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.87 9.87 0 0 1-1.52-5.27c0-5.46 4.45-9.91 9.91-9.91a9.84 9.84 0 0 1 7.01 2.91 9.84 9.84 0 0 1 2.9 7c0 5.46-4.45 9.9-9.93 9.9Zm5.44-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.67-2.07-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.21 5.08 4.5.71.3 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z" />
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com/arqumzain",
    hoverColor: "hover:text-action",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="18" cy="6" r="1.25" />
      </>
    ),
  },
  {
    name: "Facebook",
    href: "https://facebook.com/61550538746723",
    hoverColor: "hover:text-action",
    icon: (
      <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.1H7.5V13h2.8v8h3.2Z" />
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/hafiz-arqum-zain-20b703336",
    hoverColor: "hover:text-action",
    icon: (
      <path d="M5.2 8.4a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM3.7 10h3v10h-3V10Zm5 0h2.9v1.4h.1c.4-.8 1.4-1.7 2.9-1.7 3.1 0 3.7 2 3.7 4.6V20h-3v-5c0-1.2 0-2.7-1.7-2.7s-2 1.3-2 2.6V20h-3V10Z" />
    ),
  },
];

export default function HomePage() {
  return (
    <>
      <section className="bg-white text-navy">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-24">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-navy">POLICE COMMUNICATION OFFICER • NTS</p>
            <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight sm:text-5xl">
              Test Yourself for PCO Exam
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
              Ten practice tests, one question at a time, with detailed answer reviews to help you track your readiness.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className="rounded-lg bg-sky-gradient px-5 py-3 font-bold text-white shadow-md hover:bg-action-hover hover:bg-none" href="/dashboard">Go to dashboard</Link>
              <Link className="rounded-lg border border-slate-300 px-5 py-3 font-semibold hover:bg-white" href="/login">Login / Register</Link>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-semibold text-navy">Each practice test</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                ["120", "MCQs"],
                ["150 min", "MCQ timer"],
                ["10 min", "Typing timer"],
                ["150", "Total marks"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-xl bg-action-soft p-4">
                  <p className="text-2xl font-extrabold">{value}</p>
                  <p className="mt-1 text-sm text-slate-600">{label}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm leading-6 text-slate-600">
              Each test includes 120 MCQs, a 150-minute MCQ timer, and 30 typing marks for 150 total marks.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-navy">Practice sets</p>
            <h2 className="mt-2 text-3xl font-bold text-navy">Choose a test</h2>
          </div>
          <p className="text-sm text-slate-500">Every test includes 120 MCQs, a typing test, and a full review.</p>
        </div>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tests.map((test) => (
            <article key={test.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-action font-extrabold text-white shadow-sm">{String(test.id).padStart(2, "0")}</span>
                <span className="rounded-full bg-action-soft px-3 py-1 text-xs font-bold text-navy">{test.questionCount + 30} Marks</span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-navy">{test.title}</h3>
              <p className="mt-2 text-sm text-slate-600">120 MCQs - 150 Marks - 150 Minutes</p>
              <Link className="mt-5 inline-flex w-full justify-center rounded-lg bg-sky-gradient px-4 py-3 font-bold text-white shadow-md hover:bg-action-hover hover:bg-none" href={`/test/${test.id}?restart=1`}>
                Open test
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[0.7fr_1.3fr] md:items-center">
          <div>
            <h2 className="text-2xl font-bold text-navy">Balanced coverage</h2>
            <p className="mt-2 text-slate-600">Questions are distributed across the requested topic groups.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categorySummary.map((category) => (
              <span key={category} className="rounded-full border border-slate-200 bg-action-soft px-4 py-2 text-sm font-medium text-slate-700">{category}</span>
            ))}
          </div>
        </div>
      </section>
      <footer className="bg-navy px-4 py-8 text-white sm:px-6 sm:py-10" id="about">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <Image
              src="/profile.jpg"
              alt="Hafiz Arqum Zain"
              width={80}
              height={80}
              className="h-16 w-16 shrink-0 -scale-x-100 rounded-full object-cover ring-2 ring-white/20 sm:h-20 sm:w-20"
            />
            <div>
              <h2 className="text-lg font-bold">Hafiz Arqum Zain</h2>
              <p className="mt-0.5 text-sm text-slate-300">Police Communication Officer</p>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
                This platform offers free MCQs and typing practice for PCO and NTS aspirants.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-3 md:justify-end">
            {socialLinks.map(({ name, href, hoverColor, icon }) => {
              const iconContent = (
                <svg aria-hidden="true" className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="currentColor">
                  {icon}
                </svg>
              );
              const className = `grid h-10 w-10 place-items-center rounded-full bg-white/10 text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:bg-white/20 ${hoverColor} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300`;

              return href ? (
                <a
                  key={name}
                  aria-label={name}
                  className={className}
                  href={href}
                  rel="noreferrer"
                  target="_blank"
                >
                  {iconContent}
                </a>
              ) : (
                <span key={name} aria-label={name} className={className} role="img">
                  {iconContent}
                </span>
              );
            })}
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-7xl border-t border-slate-700 pt-4">
          <p className="text-xs text-slate-300">© {new Date().getFullYear()} Hafiz Arqum Zain. All Rights Reserved.</p>
        </div>
      </footer>
    </>
  );
}
