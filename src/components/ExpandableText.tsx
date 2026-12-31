"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

/** One-line preview by default; click to expand the full text. */
export function ExpandableText({
  text,
  title,
  className,
}: {
  text: string;
  title?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const long = text.length > 110 || text.includes("\n");
  return (
    <div className={className}>
      {title ? <p className="font-medium text-ink">{title}</p> : null}
      <button
        type="button"
        onClick={() => long && setOpen((v) => !v)}
        className={cn(
          "mt-1 w-full text-left text-sm text-ink",
          long ? "cursor-pointer" : "cursor-default",
        )}
        aria-expanded={long ? open : undefined}
      >
        <span className={open || !long ? "whitespace-pre-wrap break-words" : "block truncate"}>
          {text}
        </span>
        {long ? (
          <span className="mt-1 block font-mono text-[11px] text-accent">
            {open ? "Show less" : "Show more"}
          </span>
        ) : null}
      </button>
    </div>
  );
}
