import Link from "next/link";
import { AuthGuard } from "@/components/auth-guard";
import { PdfViewer } from "@/components/pdf-viewer";

type NotesPageProps = {
  searchParams: {
    file?: string;
  };
};

const notes = {
  psca: {
    title: "PSCA Complete Knowledge Book",
    src: "/psca-book-x7k9.pdf",
  },
  pco500: {
    title: "PCO NTS Practice MCQs",
    src: "/pco-500-mcqs-a3m8.pdf",
  },
} as const;

export default function NotesPage({ searchParams }: NotesPageProps) {
  const note = searchParams.file === "psca" || searchParams.file === "pco500"
    ? notes[searchParams.file]
    : null;

  return (
    <AuthGuard>
      <div className="mx-auto min-h-[calc(100vh-4rem)] max-w-7xl px-4 py-8 sm:px-6">
        <Link className="mb-5 inline-flex font-semibold text-sky-700 hover:underline" href="/dashboard">
          ← Dashboard
        </Link>
        {note ? (
          <PdfViewer file={note.src} title={note.title} />
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <h1 className="text-xl font-bold text-navy">Select a study resource</h1>
            <p className="mt-2 text-slate-600">Open a book from the dashboard to view it here.</p>
            <Link className="mt-5 inline-flex rounded-lg bg-sky-700 px-4 py-2.5 font-semibold text-white hover:bg-sky-800" href="/dashboard">
              Go to Dashboard
            </Link>
          </div>
        )}
      </div>
    </AuthGuard>
  );
}
