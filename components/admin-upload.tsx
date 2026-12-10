"use client";

import { useState } from "react";
import Link from "next/link";
import { getSupabaseBrowserClient } from "@/lib/supabase";

export function AdminUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function upload() {
    setMessage("");
    setError("");
    if (!file) {
      setError("Choose a question-bank JSON file first.");
      return;
    }
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setError("Supabase is not configured.");
      return;
    }
    const { data } = await supabase.auth.getSession();
    if (!data.session) {
      setError("Sign in with an administrator account to upload questions.");
      return;
    }
    setBusy(true);
    try {
      const payload: unknown = JSON.parse(await file.text());
      const response = await fetch("/api/admin/upload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${data.session.access_token}`,
        },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { uploaded?: number; error?: string };
      if (!response.ok) throw new Error(result.error ?? "Upload failed.");
      setMessage(`Imported ${result.uploaded ?? 0} question records.`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to upload the file.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link className="text-sm font-semibold text-navy hover:underline" href="/dashboard">← Dashboard</Link>
      <h1 className="mt-3 text-3xl font-bold text-navy">Admin question upload</h1>
      <p className="mt-2 text-slate-600">Import the generated question-bank JSON array. Only administrator profiles can upload.</p>
      <section className="mt-7 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <label className="block text-sm font-semibold" htmlFor="bank-file">Question bank JSON</label>
        <input
          accept="application/json,.json"
          className="mt-3 block w-full rounded-lg border border-slate-300 p-3 text-sm"
          id="bank-file"
          onChange={(event) => setFile(event.target.files?.[0] ?? null)}
          type="file"
        />
        <button
          className="mt-5 rounded-lg bg-sky-gradient px-5 py-3 font-bold text-white shadow-md hover:bg-action-hover hover:bg-none disabled:opacity-50"
          disabled={busy}
          onClick={() => void upload()}
          type="button"
        >
          {busy ? "Uploading..." : "Upload question bank"}
        </button>
        {message && <p role="status" className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-800">{message}</p>}
        {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      </section>
    </div>
  );
}
