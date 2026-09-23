"use client";

import { useState, useSyncExternalStore } from "react";
import { Wifi, WifiOff, Send, CheckCircle2, Clock } from "lucide-react";

interface QueuedAction {
  id: number;
  label: string;
  status: "queued" | "synced";
  timestamp: string;
}

function subscribeNetwork(callback: () => void) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

export function OfflineClient() {
  const browserOnline = useSyncExternalStore(
    subscribeNetwork,
    () => navigator.onLine,
    () => true
  );
  const [simulatedOffline, setSimulatedOffline] = useState(false);
  const [queue, setQueue] = useState<QueuedAction[]>([]);
  const [nextId, setNextId] = useState(1);

  const isOffline = !browserOnline || simulatedOffline;

  const enqueueAction = () => {
    const item: QueuedAction = {
      id: nextId,
      label: `mutation.saveDraft(#${nextId})`,
      status: isOffline ? "queued" : "synced",
      timestamp: new Date().toLocaleTimeString(),
    };
    setNextId((n) => n + 1);
    setQueue((prev) => [item, ...prev].slice(0, 10));
  };

  const toggleSimulatedOffline = () => {
    const nextOffline = !simulatedOffline;
    setSimulatedOffline(nextOffline);
    if (!nextOffline && browserOnline) {
      // Flush queued mutations when connectivity returns
      setQueue((prev) => prev.map((item) => ({ ...item, status: "synced" })));
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-5">
        <div className="flex items-center gap-3">
          {isOffline ? (
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500">
              <WifiOff className="w-5 h-5" />
            </div>
          ) : (
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500">
              <Wifi className="w-5 h-5" />
            </div>
          )}
          <div>
            <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {isOffline ? "Offline Mode (Queueing Mutations)" : "Online (Direct Sync)"}
            </div>
            <div className="text-xs text-zinc-500">
              Browser navigator.onLine: <span className="font-mono">{String(browserOnline)}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={toggleSimulatedOffline}
            className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
          >
            {simulatedOffline ? "Reconnect" : "Simulate Offline"}
          </button>
          <button
            type="button"
            onClick={enqueueAction}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-xs font-medium text-white hover:bg-blue-500 transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
            Submit Mutation
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 overflow-hidden">
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 px-5 py-3 text-xs font-semibold text-zinc-600 dark:text-zinc-300">
          <span>Mutation Retry Queue</span>
          <span className="font-mono text-zinc-500">
            {queue.filter((i) => i.status === "queued").length} pending
          </span>
        </div>
        {queue.length === 0 ? (
          <div className="px-5 py-8 text-center text-xs text-zinc-500">
            No mutations sent yet. Toggle offline mode and submit a mutation to see it queue until reconnect.
          </div>
        ) : (
          <ul className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
            {queue.map((item) => (
              <li key={item.id} className="flex items-center justify-between px-5 py-3 text-xs font-mono">
                <span className="text-zinc-900 dark:text-zinc-100">{item.label}</span>
                <div className="flex items-center gap-3">
                  <span className="text-zinc-400">{item.timestamp}</span>
                  {item.status === "synced" ? (
                    <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      synced
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
                      <Clock className="w-3.5 h-3.5" />
                      queued
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
