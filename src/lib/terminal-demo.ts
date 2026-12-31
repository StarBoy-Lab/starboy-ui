import { updates } from "@/data/updates";
import { formatDay } from "@/lib/format";
import { christmasCountdownTargetMs, CHRISTMAS_COUNTDOWN_TITLE } from "@/lib/holiday";
import { holidayActive } from "@/lib/holiday-active";

export type TerminalDemoStep = { cmd: string; out: string[] };

const MIDNIGHT_NY_MS = Date.parse("2027-01-01T05:00:00Z");

function truncate(text: string, max = 72) {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  const sp = cut.lastIndexOf(" ");
  return (sp > max * 0.6 ? cut.slice(0, sp) : cut).replace(/[,;:.]?$/, "") + "…";
}

export function updatesDemoStep(limit = 3): TerminalDemoStep {
  const entries = [...updates].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  const rows: string[] = [];
  for (const e of entries) {
    const head = e.title ?? e.items[0];
    if (!head) continue;
    rows.push(`${formatDay(e.date)}  ${truncate(head)}`);
    if (rows.length >= limit) break;
  }
  return { cmd: `cat updates.log | head -${limit}`, out: rows.slice(0, limit) };
}

function daysLeft(target: number, now: number) {
  return Math.floor(Math.max(0, target - now) / 86_400_000);
}

export function countdownDemoStep(now: Date): TerminalDemoStep | null {
  const t = now.getTime();
  const out: string[] = [];
  const xmas = christmasCountdownTargetMs(now);
  if (holidayActive(now) === "christmas" && t < xmas) {
    out.push(`${CHRISTMAS_COUNTDOWN_TITLE ?? "Countdown to Christmas"}: ${daysLeft(xmas, t)} days`);
  }
  if (t < MIDNIGHT_NY_MS) out.push(`Countdown to midnight in New York: ${daysLeft(MIDNIGHT_NY_MS, t)} days`);
  return out.length ? { cmd: "countdown", out } : null;
}

export function terminalDemoSteps(now: Date = new Date()): TerminalDemoStep[] {
  const steps: TerminalDemoStep[] = [
    updatesDemoStep(3),
    { cmd: "echo hello", out: ["Sample terminal output."] },
  ];
  const c = countdownDemoStep(now);
  if (c) steps.push(c);
  return steps;
}
