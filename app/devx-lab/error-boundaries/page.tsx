import Link from "next/link";
import { ArrowLeft, ShieldAlert } from "lucide-react";
import { ErrorTriggerClient } from "./ErrorTriggerClient";

export default function ErrorBoundariesPage() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full max-w-4xl py-16 px-6 sm:px-12 flex flex-col gap-10">
        <Link
          href="/devx-lab"
          className="group inline-flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Back to DevX Lab
        </Link>

        <header className="flex flex-col gap-4">
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-rose-500/20 bg-rose-500/10 px-3 py-1 text-xs font-semibold text-rose-600 dark:text-rose-400">
            <ShieldAlert className="w-3.5 h-3.5" />
            error.tsx Boundary
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Error Boundaries &amp; Recovery
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-2xl">
            Demonstrates how Next.js wraps each route segment in an automatic React Error Boundary. Crashes stay contained while the persistent header navigation remains interactive.
          </p>
        </header>

        <ErrorTriggerClient />
      </main>
    </div>
  );
}
