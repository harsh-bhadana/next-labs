import Link from "next/link";
import { ArrowLeft, Layers } from "lucide-react";
import { ActivityTabsClient } from "./ActivityTabsClient";

export default function ActivityTabsPage() {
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
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            <Layers className="w-3.5 h-3.5" />
            React 19.3 · &lt;Activity&gt;
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Offscreen State with <code className="font-mono text-3xl">&lt;Activity&gt;</code>
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-2xl">
            Hides inactive views while preserving component state and automatically pausing side effects—no manual unmount workarounds or external state stores required.
          </p>
        </header>

        <ActivityTabsClient />
      </main>
    </div>
  );
}
