"use client";

import { use } from "react";
import { CheckCircle2 } from "lucide-react";
import type { StreamMetric } from "./data";

export function UseHookClient({
  metricPromise,
  accentClass,
}: {
  metricPromise: Promise<StreamMetric>;
  accentClass: string;
}) {
  // React 19 use() suspends until the server-created promise resolves.
  const metric = use(metricPromise);

  return (
    <article className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className={`text-xs font-semibold uppercase tracking-wider ${accentClass}`}>
          {metric.label}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="w-3 h-3" />
          {metric.resolvedInMs}ms
        </span>
      </div>
      <div className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 tabular-nums">
        {metric.value}
      </div>
      <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
        {metric.detail}
      </p>
    </article>
  );
}
