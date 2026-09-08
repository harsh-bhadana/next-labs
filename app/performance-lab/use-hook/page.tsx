import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft, GitMerge } from "lucide-react";
import { connection } from "next/server";
import { fetchMetricStream } from "./data";
import { UseHookClient } from "./UseHookClient";

function MetricSkeleton({ label }: { label: string }) {
  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/30 p-6 flex flex-col gap-3 animate-pulse">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
          {label}
        </span>
        <span className="h-5 w-14 rounded-full bg-zinc-200 dark:bg-zinc-800" />
      </div>
      <div className="h-9 w-28 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
      <div className="h-4 w-full rounded bg-zinc-100 dark:bg-zinc-800/70" />
    </div>
  );
}

async function MetricStreamGroup() {
  await connection();

  // Start all promises in parallel on the server without awaiting them here.
  const fastPromise = fetchMetricStream(
    "edge-cache",
    "Edge Cache Hit Rate",
    "98.4%",
    "Fastest stream resolves first while sibling Suspense boundaries stay independent.",
    350
  );
  const mediumPromise = fetchMetricStream(
    "db-read",
    "Primary Read Replica",
    "42ms p95",
    "Unwrapped inside a Client Component using React 19 use() without useEffect.",
    1100
  );
  const slowPromise = fetchMetricStream(
    "ml-score",
    "Inference Pipeline",
    "0.941 AUC",
    "Streams in last without blocking the shell or earlier metric cards.",
    1900
  );

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
      <Suspense fallback={<MetricSkeleton label="Edge Cache Hit Rate" />}>
        <UseHookClient
          metricPromise={fastPromise}
          accentClass="text-emerald-600 dark:text-emerald-400"
        />
      </Suspense>
      <Suspense fallback={<MetricSkeleton label="Primary Read Replica" />}>
        <UseHookClient
          metricPromise={mediumPromise}
          accentClass="text-blue-600 dark:text-blue-400"
        />
      </Suspense>
      <Suspense fallback={<MetricSkeleton label="Inference Pipeline" />}>
        <UseHookClient
          metricPromise={slowPromise}
          accentClass="text-pink-600 dark:text-pink-400"
        />
      </Suspense>
    </section>
  );
}

function MetricGroupFallback() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
      <MetricSkeleton label="Edge Cache Hit Rate" />
      <MetricSkeleton label="Primary Read Replica" />
      <MetricSkeleton label="Inference Pipeline" />
    </section>
  );
}

export default function UseHookPage() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full max-w-4xl py-16 px-6 sm:px-12 flex flex-col gap-10">
        <Link
          href="/performance-lab"
          className="group inline-flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Back to Performance Lab
        </Link>

        <header className="flex flex-col gap-4">
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-pink-500/20 bg-pink-500/10 px-3 py-1 text-xs font-semibold text-pink-600 dark:text-pink-400">
            <GitMerge className="w-3.5 h-3.5" />
            React 19 · use(promise)
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Streaming Promises with <code className="font-mono text-3xl">use()</code>
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-2xl">
            This Server Component kicks off three promises in parallel and passes them directly to Client Components as props. Each boundary resolves progressively via React 19&apos;s{" "}
            <code className="font-mono text-sm">use()</code> hook—no{" "}
            <code className="font-mono text-sm">useEffect</code> waterfalls required.
          </p>
        </header>

        <Suspense fallback={<MetricGroupFallback />}>
          <MetricStreamGroup />
        </Suspense>
      </main>
    </div>
  );
}
