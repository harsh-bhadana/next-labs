import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft, Zap, Layers, Clock } from "lucide-react";
import { connection } from "next/server";
import { SourceDrawer } from "@/components/SourceDrawer";

const configSnippet = `// next.config.ts
const nextConfig: NextConfig = {
  reactCompiler: true,
  cacheComponents: true,
  partialPrefetching: true,
};`;

async function DynamicSlot() {
  await connection();
  await new Promise((resolve) => setTimeout(resolve, 650));

  return (
    <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5 flex items-center justify-between gap-4">
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          Streamed Dynamic Slot
        </div>
        <p className="text-sm text-zinc-700 dark:text-zinc-200 mt-1">
          Loaded fresh at request time after the static shell appeared instantaneously.
        </p>
      </div>
      <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/15 px-2.5 py-1 text-xs font-mono text-emerald-700 dark:text-emerald-300 flex-shrink-0">
        <Clock className="w-3.5 h-3.5" />
        {new Date().toLocaleTimeString()}
      </span>
    </div>
  );
}

export default function PartialPrefetchingPage() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full max-w-4xl py-16 px-6 sm:px-12 flex flex-col gap-10">
        <Link
          href="/the-rendering"
          className="group inline-flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Back to Rendering Lab
        </Link>

        <header className="flex flex-col gap-4">
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
            <Zap className="w-3.5 h-3.5" />
            cacheComponents + partialPrefetching
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Partial Prefetching &amp; Instant Shells
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-2xl">
            With <code className="font-mono text-sm">cacheComponents: true</code> and{" "}
            <code className="font-mono text-sm">partialPrefetching: true</code> enabled in{" "}
            <code className="font-mono text-sm">next.config.ts</code>, Next.js 16.5 prefetches the static shell on link hover/viewport entry and streams dynamic Suspense holes on demand.
          </p>
        </header>

        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-5 flex items-start gap-4">
          <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Prefetched Static Shell
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              This card, the header, and the navigation chrome are delivered immediately as part of the static HTML shell (marked <code className="font-mono">◐</code> Partial Prerender in build output).
            </p>
          </div>
        </div>

        <Suspense
          fallback={
            <div className="h-24 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 animate-pulse" />
          }
        >
          <DynamicSlot />
        </Suspense>

        <SourceDrawer
          title="View next.config.ts configuration"
          filename="next.config.ts"
          code={configSnippet}
        />
      </main>
    </div>
  );
}
