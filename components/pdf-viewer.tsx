"use client";

import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

type PdfViewerProps = {
  file: string;
  title: string;
};

export function PdfViewer({ file, title }: PdfViewerProps) {
  const viewerRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(1);
  const [pageCount, setPageCount] = useState(0);
  const [pageWidth, setPageWidth] = useState(800);
  const [error, setError] = useState("");

  useEffect(() => {
    const element = viewerRef.current;
    if (!element) return;

    const resizeObserver = new ResizeObserver(([entry]) => {
      setPageWidth(Math.max(1, Math.min(entry.contentRect.width - 32, 900)));
    });
    resizeObserver.observe(element);
    return () => resizeObserver.disconnect();
  }, []);

  useEffect(() => {
    const blockShortcuts = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && ["s", "p", "u"].includes(event.key.toLowerCase())) {
        event.preventDefault();
        event.stopPropagation();
      }
    };

    window.addEventListener("keydown", blockShortcuts, true);
    return () => window.removeEventListener("keydown", blockShortcuts, true);
  }, []);

  function handleDocumentLoad({ numPages }: { numPages: number }) {
    setPageCount(numPages);
    setPage(1);
    setError("");
  }

  function handleDocumentError(cause: Error) {
    setError(`Could not load this document: ${cause.message}`);
  }

  return (
    <section aria-label={title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <header className="border-b border-slate-200 px-4 py-4 sm:px-6">
        <h1 className="text-xl font-bold text-navy sm:text-2xl">{title}</h1>
      </header>

      <div
        className="flex min-h-[60vh] justify-center overflow-auto bg-slate-100 p-4 [user-select:none] [-webkit-user-select:none]"
        onContextMenu={(event) => event.preventDefault()}
        ref={viewerRef}
      >
        {error ? (
          <p className="m-auto max-w-xl text-center text-sm text-red-700" role="alert">{error}</p>
        ) : (
          <Document
            file={file}
            loading={<p className="m-auto text-sm text-slate-600" role="status">Loading document…</p>}
            onLoadError={handleDocumentError}
            onLoadSuccess={handleDocumentLoad}
          >
            <Page
              pageNumber={page}
              renderAnnotationLayer={false}
              renderTextLayer={false}
              width={pageWidth}
            />
          </Document>
        )}
      </div>

      <footer className="flex items-center justify-center gap-4 border-t border-slate-200 px-4 py-4">
        <button
          className="min-h-11 rounded-lg border border-slate-300 bg-white px-4 py-2 font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={page <= 1 || pageCount === 0}
          onClick={() => setPage((current) => Math.max(1, current - 1))}
          type="button"
        >
          Previous
        </button>
        <span aria-live="polite" className="min-w-24 text-center text-sm font-medium text-slate-700">
          {pageCount ? `Page ${page} of ${pageCount}` : "Page —"}
        </span>
        <button
          className="min-h-11 rounded-lg border border-slate-300 bg-white px-4 py-2 font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={pageCount === 0 || page >= pageCount}
          onClick={() => setPage((current) => Math.min(pageCount, current + 1))}
          type="button"
        >
          Next
        </button>
      </footer>
    </section>
  );
}
