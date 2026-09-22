import Link from "next/link";
import { ArrowLeft, ShieldAlert } from "lucide-react";
import { ErrorTriggerClient } from "./ErrorTriggerClient";
import { CatchErrorDemo } from "./CatchErrorDemo";
import { SourceDrawer } from "@/components/SourceDrawer";

const catchErrorSnippet = `import { catchError, type ErrorInfo } from "next/error";

function Fallback(props: { label: string }, info: ErrorInfo) {
  return (
    <button onClick={() => info.retry()}>
      Retry {props.label}
    </button>
  );
}

const WidgetBoundary = catchError(Fallback);`;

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
            error.tsx + next/error catchError()
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Error Boundaries &amp; Recovery
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-2xl">
            Compare segment-level <code className="font-mono text-sm">error.tsx</code> isolation against component-level <code className="font-mono text-sm">catchError()</code> boundaries introduced in Next.js 16.3+.
          </p>
        </header>

        <ErrorTriggerClient />
        <CatchErrorDemo />
        <SourceDrawer
          title="View catchError() pattern"
          filename="CatchErrorDemo.tsx"
          code={catchErrorSnippet}
        />
      </main>
    </div>
  );
}
