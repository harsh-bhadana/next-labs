import Link from "next/link";
import { cacheTag, cacheLife } from "next/cache";
import { ArrowLeft, Tag, Activity, Layers, Clock } from "lucide-react";
import { CacheInvalidationClient } from "./CacheInvalidationClient";

async function getCachedMetrics() {
  "use cache";
  cacheTag("lab-metrics");
  cacheLife("minutes");

  return {
    generatedAt: new Date().toISOString(),
    nonce: Math.random().toString(36).slice(2, 8).toUpperCase(),
    rps: Math.floor(1200 + Math.random() * 800),
    p95Ms: Math.floor(18 + Math.random() * 22),
  };
}

async function getCachedCatalog() {
  "use cache";
  cacheTag("lab-catalog");
  cacheLife("hours");

  return {
    generatedAt: new Date().toISOString(),
    nonce: Math.random().toString(36).slice(2, 8).toUpperCase(),
    activeSpecimens: 22,
    region: "iad1",
  };
}

export default async function CacheInvalidationPage() {
  const [metrics, catalog] = await Promise.all([
    getCachedMetrics(),
    getCachedCatalog(),
  ]);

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
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-xs font-semibold text-purple-600 dark:text-purple-400">
            <Tag className="w-3.5 h-3.5" />
            use cache + cacheTag()
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            On-Demand Cache Invalidation
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-2xl">
            Each card below is cached independently via the Next.js 16{" "}
            <code className="font-mono text-sm">&quot;use cache&quot;</code> directive and tagged with{" "}
            <code className="font-mono text-sm">cacheTag()</code>. Revalidate one tag and watch only that card rotate its nonce and timestamp.
          </p>
        </header>

        <CacheInvalidationClient />

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="rounded-2xl border border-emerald-500/20 bg-white dark:bg-zinc-900/50 p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                <Activity className="w-4 h-4" />
                Tag: lab-metrics
              </div>
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                #{metrics.nonce}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-zinc-50 dark:bg-zinc-950 p-3 border border-zinc-200 dark:border-zinc-800">
                <div className="text-xs text-zinc-500">Requests / sec</div>
                <div className="text-2xl font-bold tabular-nums">{metrics.rps}</div>
              </div>
              <div className="rounded-xl bg-zinc-50 dark:bg-zinc-950 p-3 border border-zinc-200 dark:border-zinc-800">
                <div className="text-xs text-zinc-500">p95 Latency</div>
                <div className="text-2xl font-bold tabular-nums">{metrics.p95Ms}ms</div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-mono">
              <Clock className="w-3.5 h-3.5" />
              Cached at {metrics.generatedAt}
            </div>
          </article>

          <article className="rounded-2xl border border-purple-500/20 bg-white dark:bg-zinc-900/50 p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 dark:text-purple-400">
                <Layers className="w-4 h-4" />
                Tag: lab-catalog
              </div>
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-purple-500/10 text-purple-600 dark:text-purple-400">
                #{catalog.nonce}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-zinc-50 dark:bg-zinc-950 p-3 border border-zinc-200 dark:border-zinc-800">
                <div className="text-xs text-zinc-500">Specimens</div>
                <div className="text-2xl font-bold tabular-nums">{catalog.activeSpecimens}</div>
              </div>
              <div className="rounded-xl bg-zinc-50 dark:bg-zinc-950 p-3 border border-zinc-200 dark:border-zinc-800">
                <div className="text-xs text-zinc-500">Primary Region</div>
                <div className="text-2xl font-bold font-mono">{catalog.region}</div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-mono">
              <Clock className="w-3.5 h-3.5" />
              Cached at {catalog.generatedAt}
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}
