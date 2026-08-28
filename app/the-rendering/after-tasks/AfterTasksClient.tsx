"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Send, RefreshCw, Clock } from "lucide-react";
import { triggerAfterTask, type AuditEntry } from "./actions";

export function AfterTasksClient({ entries }: { entries: AuditEntry[] }) {
  const router = useRouter();
  const [eventName, setEventName] = useState("checkout.completed");
  const [lastSent, setLastSent] = useState<{ id: string; respondedAt: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData();
    formData.set("event", eventName);

    startTransition(async () => {
      const result = await triggerAfterTask(formData);
      setLastSent({ id: result.id, respondedAt: result.respondedAt });
      // Refresh after the background task finishes so the user sees it recorded
      setTimeout(() => router.refresh(), 1300);
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-5"
      >
        <input
          value={eventName}
          onChange={(e) => setEventName(e.target.value)}
          placeholder="Event name (e.g. invoice.sent)"
          className="flex-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-emerald-500"
        />
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-500 disabled:opacity-50 transition-colors"
        >
          <Send className="w-4 h-4" />
          {isPending ? "Sending..." : "Fire Action"}
        </button>
        <button
          type="button"
          onClick={() => router.refresh()}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Refresh Log
        </button>
      </form>

      {lastSent && (
        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3 text-xs text-emerald-700 dark:text-emerald-300">
          Response returned immediately at{" "}
          <span className="font-mono">{new Date(lastSent.respondedAt).toLocaleTimeString()}</span>{" "}
          for job <span className="font-mono font-semibold">{lastSent.id}</span>. Background{" "}
          <code className="font-mono">after()</code> work completes ~600–1200ms later.
        </div>
      )}

      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 overflow-hidden">
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 px-5 py-3">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Post-Response Audit Log
          </h2>
          <span className="text-xs text-zinc-500 font-mono">{entries.length} recorded</span>
        </div>
        {entries.length === 0 ? (
          <div className="px-5 py-10 text-center text-sm text-zinc-500">
            No background tasks processed yet. Fire an action above to see{" "}
            <code className="font-mono">after()</code> populate this log.
          </div>
        ) : (
          <ul className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
            {entries.map((entry) => (
              <li key={entry.id} className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-xs">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-zinc-400">#{entry.id}</span>
                  <span className="font-medium text-zinc-900 dark:text-zinc-100 font-mono">
                    {entry.event}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-zinc-500 font-mono">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" />+{entry.delayMs}ms after response
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
