"use client";

import { useMemo, useState } from "react";
import { Layers, Rows3 } from "lucide-react";

const TOTAL_ROWS = 50_000;
const ROW_HEIGHT = 40;
const VIEWPORT_HEIGHT = 440;
const OVERSCAN = 6;

const ROWS = Array.from({ length: TOTAL_ROWS }, (_, index) => ({
  id: index + 1,
  service: ["auth-edge", "cache-node", "render-rsc", "proxy-gw"][index % 4],
  latencyMs: 8 + ((index * 17) % 140),
  status: index % 29 === 0 ? "WARN" : "OK",
}));

export function VirtualListClient() {
  const [virtualized, setVirtualized] = useState(true);
  const [scrollTop, setScrollTop] = useState(0);

  const visibleSlice = useMemo(() => {
    if (!virtualized) {
      // Cap naive rendering at 5,000 rows so the tab stays usable while clearly showing bloat
      return { start: 0, items: ROWS.slice(0, 5_000), totalCount: 5_000 };
    }
    const start = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - OVERSCAN);
    const visibleCount = Math.ceil(VIEWPORT_HEIGHT / ROW_HEIGHT) + OVERSCAN * 2;
    const end = Math.min(TOTAL_ROWS, start + visibleCount);
    return { start, items: ROWS.slice(start, end), totalCount: TOTAL_ROWS };
  }, [virtualized, scrollTop]);

  const totalHeight = visibleSlice.totalCount * ROW_HEIGHT;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-5">
        <div className="flex items-center gap-6 text-xs">
          <div>
            <div className="text-zinc-500 uppercase font-semibold tracking-wider">Dataset</div>
            <div className="text-xl font-bold tabular-nums text-zinc-900 dark:text-zinc-50">
              {visibleSlice.totalCount.toLocaleString()} rows
            </div>
          </div>
          <div>
            <div className="text-zinc-500 uppercase font-semibold tracking-wider">Mounted DOM Rows</div>
            <div
              className={`text-xl font-bold tabular-nums ${
                virtualized ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"
              }`}
            >
              {visibleSlice.items.length.toLocaleString()}
            </div>
          </div>
        </div>

        <div className="inline-flex rounded-lg border border-zinc-200 dark:border-zinc-800 p-1 bg-zinc-100 dark:bg-zinc-950">
          <button
            type="button"
            onClick={() => {
              setVirtualized(true);
              setScrollTop(0);
            }}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              virtualized
                ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-sm"
                : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Virtualized (50k)
          </button>
          <button
            type="button"
            onClick={() => {
              setVirtualized(false);
              setScrollTop(0);
            }}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              !virtualized
                ? "bg-white dark:bg-zinc-800 text-rose-600 dark:text-rose-400 shadow-sm"
                : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
            }`}
          >
            <Rows3 className="w-3.5 h-3.5" />
            Naive DOM (5k cap)
          </button>
        </div>
      </div>

      <div
        onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
        style={{ height: VIEWPORT_HEIGHT }}
        className="relative overflow-y-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950"
      >
        <div style={{ height: totalHeight, position: "relative" }}>
          <div
            style={{
              transform: `translateY(${visibleSlice.start * ROW_HEIGHT}px)`,
            }}
          >
            {visibleSlice.items.map((row) => (
              <div
                key={row.id}
                style={{ height: ROW_HEIGHT }}
                className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-900 px-5 text-xs font-mono"
              >
                <span className="text-zinc-400 w-20">#{row.id}</span>
                <span className="text-zinc-900 dark:text-zinc-100 flex-1">{row.service}</span>
                <span className="text-zinc-500 w-24 text-right tabular-nums">{row.latencyMs}ms</span>
                <span
                  className={`w-16 text-right font-semibold ${
                    row.status === "WARN" ? "text-amber-500" : "text-emerald-500"
                  }`}
                >
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
