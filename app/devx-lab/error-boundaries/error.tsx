"use client";

import Link from "next/link";
import { AlertTriangle, RotateCcw, ArrowLeft } from "lucide-react";

export default function ErrorBoundariesFallback({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-20">
      <div className="w-full max-w-lg rounded-2xl border border-rose-500/30 bg-rose-500/5 p-8 flex flex-col gap-5 text-center items-center">
        <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Caught by segment <code className="font-mono text-xl">error.tsx</code>
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            {error.message || "An unexpected error occurred in this route segment."}
          </p>
          {error.digest && (
            <p className="text-xs font-mono text-zinc-500">digest: {error.digest}</p>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 dark:bg-zinc-100 px-4 py-2 text-sm font-medium text-white dark:text-zinc-900 hover:opacity-90 transition-opacity"
          >
            <RotateCcw className="w-4 h-4" />
            Recover with reset()
          </button>
          <Link
            href="/devx-lab"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to DevX Lab
          </Link>
        </div>
      </div>
    </div>
  );
}
