"use client";

import { useEffect, useState } from "react";

export function RollNumberSlipNotification({ sessionKey }: { sessionKey: string }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(sessionKey)) return;
    sessionStorage.setItem(sessionKey, "true");
    setIsOpen(true);
  }, [sessionKey]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
      <section
        aria-labelledby="landing-notification-title"
        aria-modal="true"
        className="notification-fade-in relative max-h-[calc(100vh-2rem)] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-800 shadow-2xl sm:p-8"
        role="dialog"
      >
        <button
          aria-label="Close notification"
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-2xl leading-none text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          onClick={() => setIsOpen(false)}
          type="button"
        >
          <span aria-hidden="true">&times;</span>
        </button>

        <p className="pr-10 text-sm font-bold uppercase tracking-wide text-blue-700">
          🔔 Important Notification
        </p>
        <h2
          className="mt-3 pr-7 text-2xl font-extrabold leading-tight text-slate-900 sm:text-3xl"
          id="landing-notification-title"
        >
          Roll Number Slips Are Now Available!
        </h2>
        <p className="mt-4 text-base leading-7 text-slate-600">
          The Roll Number Slips for PCO (NTS) candidates have been officially issued. Please click the button below to
          download your Roll Number Slip from the official NTS website.
        </p>

        <a
          className="mt-6 flex min-h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-emerald-600 to-blue-700 px-5 py-3 text-center font-bold text-white shadow-md transition hover:from-emerald-700 hover:to-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          href="https://nts.org.pk/new/candidates.php"
          rel="noopener noreferrer"
          target="_blank"
        >
          Download Roll Number Slip
        </a>
        <div className="mt-4 border-t border-slate-200 pt-3 text-center">
          <h3 className="text-[15px] font-semibold leading-[1.5] text-slate-900">Your PCO Test Pattern</h3>
          <div className="mt-1 space-y-1 text-[13px] leading-[1.5] text-slate-600">
            <p>
              Total Marks: <strong className="font-semibold">150</strong>
            </p>
            <p>
              <strong className="font-semibold">120</strong> Marks — MCQs
            </p>
            <p>
              <strong className="font-semibold">30</strong> Marks — Typing Test
            </p>
            <p>
              <strong className="font-semibold">75</strong> marks to pass the test.
            </p>
            <p>
              <strong className="font-semibold">110+</strong> marks to get shortlisted.
            </p>
          </div>
          <p className="mt-2 text-[13px] font-medium leading-[1.5] text-blue-700">
            Aim high. Don&apos;t just pass, get shortlisted.
          </p>
        </div>
        <div className="mt-4 flex justify-center">
          <button
            className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            onClick={() => setIsOpen(false)}
            type="button"
          >
            Close
          </button>
        </div>
      </section>
    </div>
  );
}
