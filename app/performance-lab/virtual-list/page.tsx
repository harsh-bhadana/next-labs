import Link from "next/link";
import { ArrowLeft, ListFilter } from "lucide-react";
import { VirtualListClient } from "./VirtualListClient";

export default function VirtualListPage() {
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
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <ListFilter className="w-3.5 h-3.5" />
            Windowing · 50,000 Rows
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            DOM Virtualization vs. Naive List
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-2xl">
            Windowed rendering mounts only the rows inside the viewport plus a small overscan buffer—keeping DOM node count flat at ~23 elements across 50,000 rows.
          </p>
        </header>

        <VirtualListClient />
      </main>
    </div>
  );
}
