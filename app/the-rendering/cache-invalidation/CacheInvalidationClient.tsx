"use client";

import { useState, useTransition } from "react";
import { RefreshCw, CheckCircle2, Layers, Activity } from "lucide-react";
import { invalidateCacheTag } from "./actions";

export function CacheInvalidationClient() {
  const [isPending, startTransition] = useTransition();
  const [lastAction, setLastAction] = useState<{
    invalidated: string;
    at: string;
  } | null>(null);

  const handleInvalidate = (tag: "metrics" | "catalog" | "all") => {
    startTransition(async () => {
      const result = await invalidateCacheTag(tag);
      setLastAction(result);
    });
  };

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            On-Demand Tag Controls
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Trigger <code className="font-mono">revalidateTag()</code> for a single cached boundary without purging unrelated data.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={isPending}
            onClick={() => handleInvalidate("metrics")}
            className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20 disabled:opacity-50 transition-colors"
          >
            <Activity className="w-3.5 h-3.5" />
            Revalidate Metrics
          </button>
          <button
            type="button"
            disabled={isPending}
            onClick={() => handleInvalidate("catalog")}
            className="inline-flex items-center gap-2 rounded-lg border border-purple-500/30 bg-purple-500/10 px-3 py-2 text-xs font-medium text-purple-700 dark:text-purple-300 hover:bg-purple-500/20 disabled:opacity-50 transition-colors"
          >
            <Layers className="w-3.5 h-3.5" />
            Revalidate Catalog
          </button>
          <button
            type="button"
            disabled={isPending}
            onClick={() => handleInvalidate("all")}
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 dark:bg-zinc-100 px-3 py-2 text-xs font-medium text-white dark:text-zinc-900 hover:opacity-90 disabled:opacity-50 transition-opacity"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isPending ? "animate-spin" : ""}`} />
            Purge Both Tags
          </button>
        </div>
      </div>

      {lastAction && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-3 py-2 text-xs text-emerald-700 dark:text-emerald-300">
          <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
          <span>
            Invalidated tag <strong className="font-mono">{lastAction.invalidated}</strong> at{" "}
            <span className="font-mono">{new Date(lastAction.at).toLocaleTimeString()}</span>.
          </span>
        </div>
      )}
    </div>
  );
}
