"use client";

import { Activity, useEffect, useState } from "react";
import { Eye, EyeOff, PauseCircle } from "lucide-react";

function LiveCounterTab() {
  const [count, setCount] = useState(0);
  const [note, setNote] = useState("");

  useEffect(() => {
    const id = setInterval(() => setCount((c) => c + 1), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="rounded-2xl border border-indigo-500/20 bg-white dark:bg-zinc-900/50 p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          Stateful Draft &amp; Timer Tab
        </h2>
        <span className="font-mono text-xs px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
          ticks: {count}
        </span>
      </div>
      <p className="text-xs text-zinc-500 dark:text-zinc-400">
        Type a note below, then switch to the Overview tab. With React 19.3{" "}
        <code className="font-mono">&lt;Activity mode=&quot;hidden&quot;&gt;</code>, your draft stays intact while the interval effect pauses automatically.
      </p>
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write something here before hiding this tab..."
        rows={3}
        className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-3 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500"
      />
    </div>
  );
}

export function ActivityTabsClient() {
  const [tab, setTab] = useState<"editor" | "overview">("editor");

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 p-1 bg-zinc-100 dark:bg-zinc-950">
          <button
            type="button"
            onClick={() => setTab("editor")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
              tab === "editor"
                ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-sm"
                : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Editor Tab (visible)
          </button>
          <button
            type="button"
            onClick={() => setTab("overview")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
              tab === "overview"
                ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-sm"
                : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
            }`}
          >
            <EyeOff className="w-3.5 h-3.5" />
            Overview Tab (hides Editor)
          </button>
        </div>

        <div className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
          <PauseCircle className="w-3.5 h-3.5 text-indigo-500" />
          Editor Activity mode:{" "}
          <strong className="font-mono text-zinc-900 dark:text-zinc-100">
            {tab === "editor" ? "visible" : "hidden"}
          </strong>
        </div>
      </div>

      <Activity mode={tab === "editor" ? "visible" : "hidden"}>
        <LiveCounterTab />
      </Activity>

      <Activity mode={tab === "overview" ? "visible" : "hidden"}>
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 flex flex-col gap-2">
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
            Overview Panel
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            The Editor tab is currently hidden via <code className="font-mono text-xs">&lt;Activity mode=&quot;hidden&quot;&gt;</code>. Its effects have been cleaned up (timer paused), yet switching back restores both your exact draft text and tick count instantly.
          </p>
        </div>
      </Activity>
    </div>
  );
}
