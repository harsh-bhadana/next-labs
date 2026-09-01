"use client";

import { useState } from "react";
import { Bomb, ShieldCheck } from "lucide-react";

export function ErrorTriggerClient() {
  const [shouldCrash, setShouldCrash] = useState(false);

  if (shouldCrash) {
    throw new Error("Simulated render crash triggered inside error-boundaries segment.");
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="rounded-2xl border border-emerald-500/20 bg-white dark:bg-zinc-900/50 p-6 flex flex-col gap-3">
        <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
          <ShieldCheck className="w-4 h-4" />
          Healthy State
        </div>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          The route segment and global header are currently rendering normally. Triggering an error below isolates the crash to this segment&apos;s <code className="font-mono text-xs">error.tsx</code> boundary.
        </p>
      </div>

      <div className="rounded-2xl border border-rose-500/20 bg-white dark:bg-zinc-900/50 p-6 flex flex-col justify-between gap-4">
        <div className="flex flex-col gap-2">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-rose-600 dark:text-rose-400">
            <Bomb className="w-4 h-4" />
            Trigger Recoverable Error
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Throws synchronously during render so you can test the <code className="font-mono">reset()</code> recovery path without reloading the app shell.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShouldCrash(true)}
          className="self-start inline-flex items-center gap-2 rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-500 transition-colors"
        >
          <Bomb className="w-4 h-4" />
          Throw Render Error
        </button>
      </div>
    </div>
  );
}
