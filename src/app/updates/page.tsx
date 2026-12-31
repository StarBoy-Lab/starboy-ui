import type { Metadata } from "next";
import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { updates, updateEntryKey } from "@/data/updates";
import { formatDay } from "@/lib/format";

export const metadata: Metadata = { title: "Update Log" };

/** Full history, newest first (sorted by date; ties keep the file order, which is newest first). */
const history = updates
  .map((entry, index) => ({ entry, index }))
  .sort((a, b) => (a.entry.date < b.entry.date ? 1 : a.entry.date > b.entry.date ? -1 : a.index - b.index))
  .map(({ entry }) => entry);

export default function UpdatesPage() {
  return (
    <div className="update-log">
      <Container as="header" className="pt-16 pb-10 sm:pt-20 sm:pb-12">
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Update Log
        </h1>
        <p className="mt-4 max-w-3xl text-sm text-mute">
          Every update to Your Lab, newest first.
          {history.length > 0 ? ` ${history.length} ${history.length === 1 ? "entry" : "entries"}.` : ""}
        </p>
      </Container>
      {history.length > 0 ? (
        <Container className="max-w-3xl pb-20 sm:pb-24">
          <div className="relative">
            <div
              className="pointer-events-none absolute bottom-2 left-[5px] top-2 w-px bg-line"
              aria-hidden="true"
            />
            <ol className="space-y-5">
              {history.map((entry) => {
                const key = updateEntryKey(entry);
                const dated = formatDay(entry.date);
                return (
                  <li key={key} className="relative pl-10">
                    <span
                      className="absolute left-0 top-7 h-[11px] w-[11px] rounded-full bg-accent shadow-[0_0_12px_rgb(var(--accent-rgb)_/_0.45)]"
                      aria-hidden="true"
                    />
                    <Card className="p-6 sm:p-8">
                      <time
                        dateTime={entry.date}
                        className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent"
                      >
                        {dated}
                      </time>
                      {entry.title ? (
                        <h2 className="mt-3 text-2xl font-semibold text-ink">{entry.title}</h2>
                      ) : null}
                      {entry.items.length === 1 ? (
                        <p className="mt-4 text-base leading-relaxed text-ink">{entry.items[0]}</p>
                      ) : (
                        <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-ink">
                          {entry.items.map((item, index) => (
                            <li key={index}>{item}</li>
                          ))}
                        </ul>
                      )}
                    </Card>
                  </li>
                );
              })}
            </ol>
          </div>
        </Container>
      ) : null}
    </div>
  );
}
