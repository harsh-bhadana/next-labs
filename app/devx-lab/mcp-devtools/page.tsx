import Link from "next/link";
import { ArrowLeft, Cpu, Terminal, ShieldCheck, Wrench } from "lucide-react";

const mcpConfigExample = `{
  "mcpServers": {
    "next-devtools": {
      "command": "npx",
      "args": ["-y", "next-devtools-mcp@latest"]
    }
  }
}`;

const capabilities = [
  {
    title: "Live Error & Hydration Inspection",
    description:
      "Agents read compilation errors, runtime stack traces, and hydration mismatches directly from the running dev server via /_next/mcp.",
  },
  {
    title: "Route Inventory & Metadata",
    description:
      "Queries active App Router segments, dynamic params, and layout trees without scraping the filesystem.",
  },
  {
    title: "Server Log Forwarding",
    description:
      "Next.js 16.2+ forwards browser and server console logs so agents can diagnose client/server boundaries in one pass.",
  },
  {
    title: "Origin Security Hardening",
    description:
      "CVE-2026-94486 (unverified Origin header on /_next/mcp in dev mode) is patched in Next.js 16.3.8+. Always keep dev dependencies updated.",
  },
];

export default function McpDevtoolsPage() {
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
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            <Cpu className="w-3.5 h-3.5" />
            Next.js 16+ · /_next/mcp
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Next.js DevTools MCP
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-2xl">
            Next.js 16 ships a built-in Model Context Protocol (MCP) endpoint at{" "}
            <code className="font-mono text-sm">/_next/mcp</code> during{" "}
            <code className="font-mono text-sm">next dev</code>. This repository includes a ready-to-use{" "}
            <code className="font-mono text-sm">.mcp.json</code> that connects coding agents via{" "}
            <code className="font-mono text-sm">next-devtools-mcp</code>.
          </p>
        </header>

        <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-zinc-100 overflow-hidden">
          <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-3 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-2 font-mono">
              <Terminal className="w-3.5 h-3.5 text-indigo-400" />
              .mcp.json
            </span>
            <span className="rounded bg-indigo-500/15 px-2 py-0.5 text-[10px] font-semibold text-indigo-300">
              INCLUDED IN REPO
            </span>
          </div>
          <pre className="p-5 text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed">
            <code>{mcpConfigExample}</code>
          </pre>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {capabilities.map((cap) => (
            <article
              key={cap.title}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 flex flex-col gap-2"
            >
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {cap.title.includes("Security") ? (
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Wrench className="w-4 h-4 text-indigo-500" />
                )}
                {cap.title}
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {cap.description}
              </p>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
