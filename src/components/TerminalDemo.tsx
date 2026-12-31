"use client";

import { useEffect, useRef, useState } from "react";
import type { TerminalDemoStep } from "@/lib/terminal-demo";

type Shown = { kind: "in" | "out"; text: string; typing?: boolean };

const TYPE_MS = 55;
const AFTER_CMD_MS = 450;
const LINE_MS = 380;
const HOLD_MS = 2400;
const CLEAR_MS = 900;

/**
 * Types each demo command character by character, prints its output lines, pauses,
 * then clears and repeats. Static full output for prefers-reduced-motion; paused
 * while the tab is hidden. Decorative: aria-hidden, with a static sr-only summary.
 */
export function TerminalDemo({ steps, prompt, onDone }: { steps: TerminalDemoStep[]; prompt: string; onDone?: () => void }) {
  const [shown, setShown] = useState<Shown[]>([]);
  const [reduced, setReduced] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  // Keep the newest demo line and the command input (below) in view inside the fixed-height terminal.
  useEffect(() => {
    const box = root.current?.closest<HTMLElement>("[data-terminal-scroll]");
    if (box) box.scrollTop = box.scrollHeight;
  }, [shown, reduced]);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onMq = () => setReduced(mq.matches);
    mq.addEventListener?.("change", onMq);
    return () => mq.removeEventListener?.("change", onMq);
  }, []);

  useEffect(() => {
    if (reduced || steps.length === 0) return;
    let cancelled = false;
    let step = 0;
    let char = 0;
    let line = 0;
    let phase: "type" | "out" | "hold" | "clear" = "type";
    let current: Shown[] = [];

    const schedule = (fn: () => void, ms: number) => {
      const wait = () => {
        if (cancelled) return;
        if (document.hidden) {
          timer.current = window.setTimeout(wait, 500);
          return;
        }
        fn();
      };
      timer.current = window.setTimeout(wait, ms);
    };

    const tick = () => {
      if (cancelled) return;
      const s = steps[step]!;
      if (phase === "type") {
        char += 1;
        const typed = s.cmd.slice(0, char);
        const base = current.filter((l) => !(l.kind === "in" && l.typing));
        current = [...base, { kind: "in", text: typed, typing: char < s.cmd.length }];
        setShown(current);
        if (char < s.cmd.length) return schedule(tick, TYPE_MS);
        phase = "out";
        line = 0;
        return schedule(tick, AFTER_CMD_MS);
      }
      if (phase === "out") {
        if (line < s.out.length) {
          current = [...current, { kind: "out", text: s.out[line]! }];
          line += 1;
          setShown(current);
          return schedule(tick, LINE_MS);
        }
        phase = "hold";
        return schedule(tick, HOLD_MS);
      }
      if (phase === "hold") {
        step += 1;
        if (step < steps.length) {
          phase = "type";
          char = 0;
          return schedule(tick, 200);
        }
        phase = "clear";
        return schedule(tick, 600);
      }
      // clear
      current = [];
      setShown(current);
      step = 0;
      char = 0;
      phase = "type";
      onDone?.();
      return schedule(tick, CLEAR_MS);
    };

    schedule(tick, 700);
    return () => {
      cancelled = true;
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [reduced, steps, onDone]);

  const all: Shown[] = reduced
    ? steps.flatMap((s) => [{ kind: "in" as const, text: s.cmd }, ...s.out.map((o) => ({ kind: "out" as const, text: o }))])
    : shown;

  return (
    <div className="terminal-demo" ref={root}>
      <div aria-hidden="true">
        {all.map((l, i) => (
          <p key={i} className={l.kind === "in" ? "text-accent" : "whitespace-pre-wrap text-mute"}>
            {l.kind === "in" ? (
              <>
                <span className="text-mute">{prompt}</span>
                <span className="text-accent"> › </span>
                {l.text}
                {l.typing ? <span className="lab-cursor ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-accent" /> : null}
              </>
            ) : (
              l.text
            )}
          </p>
        ))}
      </div>
      <p className="sr-only">
        {steps.map((s) => `${s.cmd}: ${s.out.join(" ")}`).join(" ")}
      </p>
    </div>
  );
}
