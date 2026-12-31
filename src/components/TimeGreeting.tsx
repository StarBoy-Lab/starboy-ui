"use client";

import { useEffect, useState } from "react";

function greetingFor(hour: number) {
  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 18) return "Good afternoon";
  if (hour >= 18 && hour < 23) return "Good evening";
  return "Still up";
}

/** Small greeting from the visitor's own browser clock. Nothing is sent to the server or stored. */
export function TimeGreeting({ name, className }: { name?: string | null; className?: string }) {
  const [text, setText] = useState<string | null>(null);
  useEffect(() => {
    const update = () => setText(greetingFor(new Date().getHours()));
    update();
    const id = window.setInterval(update, 10 * 60 * 1000);
    return () => window.clearInterval(id);
  }, []);
  if (!text) return null;
  return (
    <p className={className ?? "font-mono text-xs uppercase tracking-[0.14em] text-faint"}>
      {text}
      {name ? `, ${name}` : ""}
    </p>
  );
}
