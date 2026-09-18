import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Image as ImageIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Dynamic OG Image & Metadata | Next-Labs",
  description:
    "Live specimen demonstrating Next.js App Router generateMetadata and opengraph-image.tsx with ImageResponse.",
};

export default function OgGeneratorPage() {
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
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-600 dark:text-violet-400">
            <ImageIcon className="w-3.5 h-3.5" />
            next/og · ImageResponse
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Dynamic OG Image &amp; Metadata
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-2xl">
            Next.js automatically turns <code className="font-mono text-sm">opengraph-image.tsx</code> into a route-scoped PNG endpoint and wires the corresponding{" "}
            <code className="font-mono text-sm">&lt;meta property=&quot;og:image&quot;&gt;</code> tag into the document head.
          </p>
        </header>

        <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-4 flex flex-col gap-4">
          <div className="flex items-center justify-between px-2 text-xs text-zinc-500 font-mono">
            <span>GET /devx-lab/og-generator/opengraph-image</span>
            <span>1200 × 630 PNG</span>
          </div>
          <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 aspect-[1200/630] bg-zinc-950">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/devx-lab/og-generator/opengraph-image"
              alt="Generated OpenGraph image preview"
              className="h-full w-full object-cover"
            />
          </div>
        </section>
      </main>
    </div>
  );
}
