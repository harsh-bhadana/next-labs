"use client";

import { useState } from "react";
import { Code2, ChevronDown, ChevronUp } from "lucide-react";

interface SourceDrawerProps {
  title: string;
  filename: string;
  code: string;
}

export function SourceDrawer({ title, filename, code }: SourceDrawerProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between px-5 py-3.5 text-left hover:bg-zinc-50 dark:hover:bg-zinc-900/60 transition-colors"
        aria-expanded={open}
      >
        <span className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200">
          <Code2 className="w-4 h-4 text-blue-500" />
          {title}
          <span className="font-mono font-normal text-zinc-400">({filename})</span>
        </span>
        {open ? (
          <ChevronUp className="w-4 h-4 text-zinc-400" />
        ) : (
          <ChevronDown className="w-4 h-4 text-zinc-400" />
        )}
      </button>

      {open && (
        <pre className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-zinc-100 p-5 text-xs font-mono overflow-x-auto leading-relaxed">
          <code>{code}</code>
        </pre>
      )}
    </div>
  );
}
