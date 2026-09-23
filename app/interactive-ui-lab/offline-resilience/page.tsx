import Link from "next/link";
import { ArrowLeft, WifiOff } from "lucide-react";
import { OfflineClient } from "./OfflineClient";
import { SourceDrawer } from "@/components/SourceDrawer";

const offlineConfigSnippet = `// next.config.ts (experimental in Next.js 16.3+)
const nextConfig: NextConfig = {
  experimental: {
    useOffline: true,
  },
};`;

export default function OfflineResiliencePage() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full max-w-4xl py-16 px-6 sm:px-12 flex flex-col gap-10">
        <Link
          href="/interactive-ui-lab"
          className="group inline-flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Back to Interactive &amp; UI Lab
        </Link>

        <header className="flex flex-col gap-4">
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
            <WifiOff className="w-3.5 h-3.5" />
            Next.js 16.3+ · useOffline pattern
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Offline &amp; Network Resilience
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-2xl">
            Demonstrates detecting offline transitions with <code className="font-mono text-sm">useSyncExternalStore</code>, queueing user mutations, and flushing them automatically when connectivity returns—paired with Next.js 16.3&apos;s <code className="font-mono text-sm">experimental.useOffline</code> option.
          </p>
        </header>

        <OfflineClient />

        <SourceDrawer
          title="View experimental.useOffline config"
          filename="next.config.ts"
          code={offlineConfigSnippet}
        />
      </main>
    </div>
  );
}
