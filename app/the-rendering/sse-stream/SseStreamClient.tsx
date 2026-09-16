"use client";

import { useEffect, useState } from "react";
import { Pause, Play, Radio } from "lucide-react";

interface SsePayload {
  tick: number;
  timestamp: string;
  cpu: number;
  memoryMb: number;
  rps: number;
}

export function SseStreamClient() {
  const [connected, setConnected] = useState(true);
  const [events, setEvents] = useState<SsePayload[]>([]);

  useEffect(() => {
    if (!connected) return;
    const source = new EventSource("/api/sse");

    source.onmessage = (event) => {
      try {
        const parsed = JSON.parse(event.data) as SsePayload;
        setEvents((prev) => [parsed, ...prev].slice(0, 12));
      } catch {
        // Ignore malformed payloads
      }
    };

    source.onerror = () => {
      source.close();
    };

    return () => {
      source.close();
    };
  }, [connected]);

  const latest = events[0];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-5">
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex h-2.5 w-2.5 rounded-full ${
              connected ? "bg-emerald-500 animate-pulse" : "bg-zinc-400"
            }`}
          />
          <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            {connected ? "Streaming live via EventSource(/api/sse)" : "Stream paused"}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setConnected((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
        >
          {connected ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          {connected ? "Pause Stream" : "Resume Stream"}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-5">
          <div className="text-xs text-zinc-500 uppercase font-semibold tracking-wider">CPU Load</div>
          <div className="mt-1 text-3xl font-bold tabular-nums text-zinc-900 dark:text-zinc-50">
            {latest ? `${latest.cpu}%` : "—"}
          </div>
        </div>
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-5">
          <div className="text-xs text-zinc-500 uppercase font-semibold tracking-wider">Heap Memory</div>
          <div className="mt-1 text-3xl font-bold tabular-nums text-zinc-900 dark:text-zinc-50">
            {latest ? `${latest.memoryMb} MB` : "—"}
          </div>
        </div>
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-5">
          <div className="text-xs text-zinc-500 uppercase font-semibold tracking-wider">Throughput</div>
          <div className="mt-1 text-3xl font-bold tabular-nums text-zinc-900 dark:text-zinc-50">
            {latest ? `${latest.rps} rps` : "—"}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 overflow-hidden">
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 px-5 py-3 text-xs font-semibold text-zinc-600 dark:text-zinc-300">
          <span className="inline-flex items-center gap-2">
            <Radio className="w-3.5 h-3.5 text-emerald-500" />
            Incoming SSE Frames
          </span>
          <span className="font-mono text-zinc-500">{events.length} buffered</span>
        </div>
        <ul className="divide-y divide-zinc-100 dark:divide-zinc-800/80 max-h-72 overflow-y-auto">
          {events.length === 0 ? (
            <li className="px-5 py-8 text-center text-xs text-zinc-500">Waiting for first frame...</li>
          ) : (
            events.map((item) => (
              <li
                key={item.tick}
                className="flex flex-wrap items-center justify-between gap-2 px-5 py-2.5 text-xs font-mono"
              >
                <span className="text-emerald-600 dark:text-emerald-400">tick #{item.tick}</span>
                <span className="text-zinc-600 dark:text-zinc-300">
                  cpu={item.cpu}% mem={item.memoryMb}MB rps={item.rps}
                </span>
                <span className="text-zinc-400">
                  {new Date(item.timestamp).toLocaleTimeString()}
                </span>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
