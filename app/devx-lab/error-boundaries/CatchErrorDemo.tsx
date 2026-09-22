"use client";

import { useState } from "react";
import { catchError, type ErrorInfo } from "next/error";
import { AlertCircle, RotateCcw, ShieldAlert } from "lucide-react";

interface BoundaryProps {
  label: string;
  onRecovered?: () => void;
}

function CatchErrorFallback(props: BoundaryProps, errorInfo: ErrorInfo) {
  return (
    <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-5 flex flex-col gap-3">
      <div className="inline-flex items-center gap-2 text-sm font-semibold text-amber-600 dark:text-amber-400">
        <AlertCircle className="w-4 h-4" />
        Caught by catchError ({props.label})
      </div>
      <p className="text-xs text-zinc-600 dark:text-zinc-400">
        {errorInfo.error instanceof Error ? errorInfo.error.message : "Component error caught."}
      </p>
      <button
        type="button"
        onClick={() => {
          props.onRecovered?.();
          errorInfo.retry();
        }}
        className="self-start inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-medium text-black hover:bg-amber-400 transition-colors"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        Retry with catchError
      </button>
    </div>
  );
}

const WidgetBoundary = catchError<BoundaryProps>(CatchErrorFallback);

function CrashableWidget({ shouldFail }: { shouldFail: boolean }) {
  if (shouldFail) {
    throw new Error("Widget-level crash isolated via next/error catchError().");
  }
  return (
    <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 text-xs text-emerald-700 dark:text-emerald-300">
      Widget is healthy. Sibling content outside this boundary keeps running even when this widget throws.
    </div>
  );
}

export function CatchErrorDemo() {
  const [fail, setFail] = useState(false);

  return (
    <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 inline-flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-500" />
            Component-Level <code className="font-mono text-sm">catchError()</code> (Next.js 16.3+)
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Unlike segment-wide <code className="font-mono">error.tsx</code>,{" "}
            <code className="font-mono">catchError()</code> isolates failures to a single widget subtree.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setFail(true)}
          disabled={fail}
          className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-700 dark:text-amber-300 hover:bg-amber-500/20 disabled:opacity-50 transition-colors"
        >
          Crash Widget Only
        </button>
      </div>

      <WidgetBoundary label="Widget A" onRecovered={() => setFail(false)}>
        <CrashableWidget shouldFail={fail} />
      </WidgetBoundary>
    </section>
  );
}
