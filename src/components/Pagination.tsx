import Link from "next/link";
import { cn } from "@/lib/cn";

export function Pagination({
  page,
  pageCount,
  hrefFor,
}: {
  page: number;
  pageCount: number;
  hrefFor: (page: number) => string;
}) {
  if (pageCount <= 1) return null;
  const pages = Array.from({ length: pageCount }, (_, i) => i + 1).filter((n) => {
    return n === 1 || n === pageCount || Math.abs(n - page) <= 2;
  });
  const items: Array<number | "ellipsis"> = [];
  for (const n of pages) {
    const prev = items[items.length - 1];
    if (typeof prev === "number" && n - prev > 1) items.push("ellipsis");
    items.push(n);
  }
  return (
    <nav aria-label="Pagination" className="mt-8 flex flex-wrap items-center gap-2">
      {page > 1 ? (
        <Link href={hrefFor(page - 1)} className="rounded-md border border-line px-3 py-1.5 text-sm text-mute hover:text-ink">
          Previous
        </Link>
      ) : null}
      {items.map((item, i) =>
        item === "ellipsis" ? (
          <span key={`e${i}`} className="px-1 text-faint">
            …
          </span>
        ) : (
          <Link
            key={item}
            href={hrefFor(item)}
            className={cn(
              "rounded-md border px-3 py-1.5 text-sm",
              item === page
                ? "border-accent/50 bg-accent/10 text-accent"
                : "border-line text-mute hover:text-ink",
            )}
            aria-current={item === page ? "page" : undefined}
          >
            {item}
          </Link>
        ),
      )}
      {page < pageCount ? (
        <Link href={hrefFor(page + 1)} className="rounded-md border border-line px-3 py-1.5 text-sm text-mute hover:text-ink">
          Next
        </Link>
      ) : null}
    </nav>
  );
}
