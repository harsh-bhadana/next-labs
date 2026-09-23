import Link from "next/link";
import { ArrowLeft, GitBranch, Sparkles } from "lucide-react";
import { SourceDrawer } from "@/components/SourceDrawer";

const rootParamsSnippet = `// app/[locale]/layout.tsx (parameterized root layout)
// Anywhere in a deep Server Component below [locale]:
import { locale } from "next/root-params";

export async function LocalizedBadge() {
  const currentLocale = await locale();
  return <span>Active locale: {currentLocale}</span>;
}`;

export default function RootParamsPage() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full max-w-4xl py-16 px-6 sm:px-12 flex flex-col gap-10">
        <Link
          href="/routing-lab"
          className="group inline-flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Back to Routing Lab
        </Link>

        <header className="flex flex-col gap-4">
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            <GitBranch className="w-3.5 h-3.5" />
            Next.js 16.3+ · next/root-params
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Typed Root Params Access
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-2xl">
            <code className="font-mono text-sm">next/root-params</code> exposes dynamic segments from the root layout directly to any nested Server Component—eliminating prop drilling through intermediate layouts and helpers.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 flex flex-col gap-2">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Before: Prop Drilling
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Every layout, page, and helper function needed <code className="font-mono">params: Promise&lt;&#123; locale: string &#125;&gt;</code> forwarded manually—like in our{" "}
              <Link href="/routing-lab/i18n/en" className="text-blue-500 hover:underline">
                Pure Next.js i18n
              </Link>{" "}
              specimen.
            </p>
          </div>
          <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-6 flex flex-col gap-2">
            <h2 className="text-sm font-semibold text-indigo-700 dark:text-indigo-300 inline-flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              After: next/root-params
            </h2>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              When your app uses a parameterized root layout (e.g. <code className="font-mono">app/[locale]/layout.tsx</code>), Next.js generates typed getters exported from <code className="font-mono">next/root-params</code> so deep Server Components stay decoupled.
            </p>
          </div>
        </section>

        <SourceDrawer
          title="View next/root-params usage"
          filename="LocalizedBadge.tsx"
          code={rootParamsSnippet}
        />
      </main>
    </div>
  );
}
