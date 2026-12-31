"use client";


export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const LIGHTS = ["#ef4444", "#f59e0b", "#22c55e", "#38bdf8", "#e879f9"];

export function ChristmasTree({ reduced }: { reduced: boolean }) {
  const rows = [
    "        *",
    "       /_\\",
    "      /_o_\\",
    "     /o/_\\o\\",
    "    /_o/_\\o_\\",
    "   /o/_o/_\\o_\\",
    "  /_o/_\\o/_\\o_\\",
    " /o/_o/_\\o/_\\o_\\",
    "        ||",
    "      [____]",
  ];
  let i = 0;
  return (
    <pre className="my-1 whitespace-pre font-mono text-[12px] leading-4 text-ink" aria-hidden>
      {rows.map((row, r) => (
        <span key={r}>
          {[...row].map((ch, c) => {
            if (ch === "o" || ch === "*") {
              const light = i++;
              return (
                <span
                  key={c}
                  className={`${reduced ? "lab-light" : "lab-light lab-light-on"} lab-light-${light % LIGHTS.length} lab-delay-${(light + 1) % 5}`}
                >
                  {ch}
                </span>
              );
            }
            if (ch === "/" || ch === "\\" || ch === "_") {
              return (
                <span key={c} className="lab-tree-trunk">
                  {ch}
                </span>
              );
            }
            return <span key={c}>{ch}</span>;
          })}
          {"\n"}
        </span>
      ))}
    </pre>
  );
}

export function CoffeeCup({ reduced }: { reduced: boolean }) {
  return (
    <pre className="my-1 whitespace-pre font-mono text-[12px] leading-4 text-mute" aria-hidden>
      <span className={reduced ? "" : "lab-steam"}>   (  ) (   )  )</span>
      {"\n"}
      <span className={reduced ? "" : "lab-steam lab-delay-steam"}>    )   (  (</span>
      {"\n"}
      {`  _____________\n  |             |___\n  |   coffee    |   ]\n  |_____________|\n     -----------\n`}
    </pre>
  );
}

export function detectClientInfo() {
  const ua = typeof navigator === "undefined" ? "" : navigator.userAgent;
  let browser = "unknown browser";
  if (/Edg\//.test(ua)) browser = "Edge";
  else if (/Chrome\//.test(ua) && !/Chromium/.test(ua)) browser = "Chrome";
  else if (/Firefox\//.test(ua)) browser = "Firefox";
  else if (/Safari\//.test(ua) && !/Chrome\//.test(ua)) browser = "Safari";
  let os = "unknown OS";
  if (/Windows NT/i.test(ua)) os = "Windows";
  else if (/Mac OS X/i.test(ua)) os = "macOS";
  else if (/Android/i.test(ua)) os = "Android";
  else if (/iPhone|iPad|iPod/i.test(ua)) os = "iOS";
  else if (/Linux/i.test(ua)) os = "Linux";
  const screenSize =
    typeof window === "undefined" ? "unknown" : `${window.screen.width}×${window.screen.height}`;
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || "unknown";
  return { browser, os, screenSize, timezone };
}
