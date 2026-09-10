"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X, ArrowUpRight, Sparkles } from "lucide-react";
import features from "@/features.json";

interface FeatureItem {
  feature_name: string;
  category: string;
  url: string;
  purpose: string;
  tech_used: string[];
  included_in: string;
  is_experimental: boolean;
  summary: string;
}

const typedFeatures = features as FeatureItem[];

function normalizeHref(rawUrl: string): string {
  return rawUrl.replace("{basepath}", "") || "/";
}

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const categories = useMemo(() => {
    const unique = new Set(typedFeatures.map((item) => item.category));
    return ["All", ...Array.from(unique)];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return typedFeatures.filter((item) => {
      if (activeCategory !== "All" && item.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        item.feature_name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.purpose.toLowerCase().includes(q) ||
        item.tech_used.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, activeCategory]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const navigateTo = (item: FeatureItem) => {
    setOpen(false);
    setQuery("");
    router.push(normalizeHref(item.url));
  };

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filtered.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      navigateTo(filtered[selectedIndex] ?? filtered[0]);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="ml-auto flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/80 px-2.5 py-1.5 text-xs text-zinc-500 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors flex-shrink-0"
        aria-label="Open specimen search"
      >
        <Search className="w-3.5 h-3.5" />
        <span className="hidden md:inline">Search specimens...</span>
        <kbd className="hidden sm:inline-flex items-center rounded border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-1.5 py-0.5 text-[10px] font-mono text-zinc-500">
          ⌘K
        </kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 backdrop-blur-sm pt-[12vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Specimen command palette"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xl overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-zinc-200 dark:border-zinc-800 px-4 py-3">
              <Search className="w-4 h-4 text-zinc-400 flex-shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to a specimen, hook, or lab..."
                className="w-full bg-transparent text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md p-1 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                aria-label="Close search"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto border-b border-zinc-200 dark:border-zinc-800 px-4 py-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setSelectedIndex(0);
                  }}
                  className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    activeCategory === category
                      ? "bg-blue-500/15 text-blue-600 dark:text-blue-400"
                      : "text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <ul className="max-h-[50vh] overflow-y-auto divide-y divide-zinc-100 dark:divide-zinc-900">
              {filtered.length === 0 ? (
                <li className="px-4 py-10 text-center text-sm text-zinc-500">
                  No specimens match &ldquo;{query}&rdquo;.
                </li>
              ) : (
                filtered.map((item, index) => (
                  <li key={item.url}>
                    <button
                      type="button"
                      onClick={() => navigateTo(item)}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={`w-full flex items-start justify-between gap-4 px-4 py-3 text-left transition-colors ${
                        index === selectedIndex
                          ? "bg-blue-500/10"
                          : "hover:bg-zinc-50 dark:hover:bg-zinc-900/60"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-100">
                            {item.feature_name}
                          </span>
                          {item.is_experimental && (
                            <span className="inline-flex items-center gap-1 rounded bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                              <Sparkles className="w-2.5 h-2.5" />
                              EXP
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 truncate text-xs text-zinc-500 dark:text-zinc-400">
                          {item.purpose}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0 pt-0.5">
                        <span className="hidden sm:inline rounded-md border border-zinc-200 dark:border-zinc-800 px-1.5 py-0.5 text-[10px] text-zinc-500">
                          {item.category}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
                      </div>
                    </button>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
