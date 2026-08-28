import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft, Timer } from "lucide-react";
import { getAuditLog } from "./actions";
import { AfterTasksClient } from "./AfterTasksClient";

async function AuditLogLoader() {
  const entries = await getAuditLog();
  return <AfterTasksClient entries={entries} />;
}

export default function AfterTasksPage() {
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
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <Timer className="w-3.5 h-3.5" />
            next/server · after()
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Background Tasks with <code className="font-mono text-3xl">after()</code>
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-2xl">
            Schedule non-blocking analytics, audit logging, or webhook delivery to run{" "}
            <em>after</em> the response finishes streaming—keeping user-facing TTFB fast.
          </p>
        </header>

        <Suspense
          fallback={
            <div className="h-48 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 animate-pulse" />
          }
        >
          <AuditLogLoader />
        </Suspense>
      </main>
    </div>
  );
}
