"use client";

import { useEffect, useState } from "react";
import { countdownParts } from "@/lib/christmas-countdown";
import { CHRISTMAS_DAY_GREETING } from "@/lib/holiday";

/** English unit labels for every visitor (CSS uppercases them to DAYS / HOURS / MINUTES / SECONDS). */
export const COUNTDOWN_LABELS = { d: "Days", h: "Hours", m: "Minutes", s: "Seconds" } as const;

const two = (n: number) => String(n).padStart(2, "0");

/**
 * Title (optional), numbers, and English unit labels. Once the target time (Dec 25 00:00
 * America/Phoenix) has passed, the same slot shows the Christmas Day greeting card instead.
 * The component only renders while Christmas is active (page.tsx), so the card disappears
 * automatically when Christmas ends (Dec 26 00:00 America/Phoenix in 2026).
 * `serverNow` keeps the first paint identical on server and client.
 */
export function ChristmasCountdown({ targetMs, serverNow, title }: { targetMs: number; serverNow: number; title: string | null }) {
  const [now, setNow] = useState(serverNow);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const parts = countdownParts(targetMs, now);
  if (!parts) {
    return (
      <div className="xcd xcd-day" role="status">
        <p className="xcd-day-card">
          <span className="xcd-day-snow" aria-hidden="true">❄</span>
          <span className="xcd-day-text">{CHRISTMAS_DAY_GREETING}</span>
          <span className="xcd-day-snow" aria-hidden="true">❄</span>
        </p>
      </div>
    );
  }
  const { d, h, m, s } = parts;
  const cells: Array<[string, string]> = [
    [two(d), COUNTDOWN_LABELS.d],
    [two(h), COUNTDOWN_LABELS.h],
    [two(m), COUNTDOWN_LABELS.m],
    [two(s), COUNTDOWN_LABELS.s],
  ];
  const heading = title?.trim();
  return (
    <div className="xcd" role="timer">
      {heading ? <p className="xcd-title">{heading}</p> : null}
      <div className="xcd-row">
        {cells.map(([num, label]) => (
          <div key={label} className="xcd-cell">
            <span className="xcd-num">{num}</span>
            <span className="xcd-lab">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
