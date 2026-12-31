"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Corner Christmas tree. Lights and ornaments switch on one by one when the page loads;
 * a click is a purely visual easter egg (star burst, sparkles, a short snow flurry). No text.
 * Only rendered while holidayActive() === "christmas" (see HolidayBanner). Styles: christmas.css (.xt).
 */
const COLORS = ["#ff4d5a", "#ffc83d", "#3ddc84", "#4db4ff", "#ff7ac8", "#ffffff"];
const PARTICLES = Array.from({ length: 16 }, (_, i) => {
  const a = (i / 16) * Math.PI * 2;
  const d = 44 + (i % 4) * 20;
  return { dx: Math.round(Math.cos(a) * d), dy: Math.round(Math.sin(a) * d * 0.75 - 6), c: COLORS[i % COLORS.length]!, dl: ((i % 5) * 0.035).toFixed(3) };
});

const LIGHTS: Array<[number, number, string]> = [
  [44, 58, "#ff4d5a"], [76, 54, "#ffc83d"], [38, 90, "#4db4ff"], [60, 82, "#3ddc84"], [84, 94, "#ff7ac8"],
  [32, 124, "#ffc83d"], [58, 116, "#ff4d5a"], [90, 124, "#3ddc84"], [26, 150, "#4db4ff"], [52, 146, "#ffc83d"],
  [76, 148, "#ff4d5a"], [98, 152, "#3ddc84"],
];
const ORNAMENTS: Array<[number, number, string, number]> = [
  [52, 70, "#e11d48", 4.2], [70, 76, "#f5c542", 4.4], [44, 104, "#3b82f6", 4.6], [72, 102, "#e11d48", 4.4],
  [88, 130, "#f5c542", 4.8], [40, 136, "#e11d48", 4.6], [64, 134, "#3b82f6", 4.8],
];
const SPARKS: Array<[number, number]> = [[52, 68], [72, 100], [88, 128], [42, 134], [62, 36]];

function tier(cx: number, ya: number, yb: number, hw: number, fill: string) {
  return `M${cx} ${ya}L${cx + hw} ${yb}Q${cx} ${yb - 5} ${cx - hw} ${yb}Z`;
}
function snowCap(cx: number, ya: number, yb: number, hw: number) {
  const f = 0.6;
  const sy = ya + (yb - ya) * f;
  const sw = hw * f;
  const st = (sw * 2) / 3;
  let d = `M${cx} ${ya}L${cx + sw} ${sy}`;
  for (let k = 0; k < 3; k++) {
    const x1 = cx + sw - st * (k + 1);
    d += `Q${x1 + st / 2} ${sy + 5} ${x1} ${sy}`;
  }
  return d + "Z";
}
const TIERS: Array<[number, number, number]> = [
  [18, 62, 24],
  [44, 92, 35],
  [70, 122, 46],
  [96, 154, 56],
];

export function ChristmasTree() {
  const [burst, setBurst] = useState(false);
  const [round, setRound] = useState(0);
  const timer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
      document.documentElement.removeAttribute("data-xflurry");
    },
    [],
  );

  function pop() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    window.clearTimeout(timer.current);
    setBurst(false);
    window.requestAnimationFrame(() =>
      window.requestAnimationFrame(() => {
        setRound((r) => r + 1);
        setBurst(true);
        document.documentElement.setAttribute("data-xflurry", "1");
      }),
    );
    timer.current = window.setTimeout(() => {
      setBurst(false);
      document.documentElement.removeAttribute("data-xflurry");
    }, 4200);
  }

  return (
    <div className={burst ? "xt xt-burst" : "xt"} aria-hidden="true">
      <svg viewBox="0 0 120 170" xmlns="http://www.w3.org/2000/svg" focusable="false" onClick={pop}>
        <defs>
          <radialGradient id="xt-g" cx="50%" cy="55%" r="55%">
            <stop offset="0" stopColor="#ffd98a" stopOpacity=".5" />
            <stop offset=".6" stopColor="#3ddc84" stopOpacity=".12" />
            <stop offset="1" stopColor="#3ddc84" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="xt-t" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#23a35a" />
            <stop offset="1" stopColor="#0e6a3b" />
          </linearGradient>
          <radialGradient id="xt-s">
            <stop offset="0" stopColor="#ffe9a8" stopOpacity="1" />
            <stop offset="1" stopColor="#ffc83d" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="60" cy="92" rx="74" ry="82" fill="url(#xt-g)" className="glow" />
        <g className="xt-hit">
          <rect x="53" y="150" width="14" height="16" rx="2" fill="#6b4630" />
          {TIERS.map(([ya, yb, hw], i) => (
            <g key={i}>
              <path d={tier(60, ya, yb, hw, "")} fill="url(#xt-t)" />
              <path d={snowCap(60, ya, yb, hw)} fill="#f6f9ff" opacity=".97" />
            </g>
          ))}
          <g fill="none" stroke="#f5d76e" strokeWidth="2" strokeLinecap="round" strokeDasharray="5 2.2" opacity=".9">
            <path d="M42 56Q60 66 80 54" />
            <path d="M34 86Q60 98 88 84" />
            <path d="M26 116Q60 132 96 114" />
            <path d="M20 146Q60 164 102 144" />
          </g>
          <g>
            <rect x="12" y="152" width="20" height="16" rx="1.5" fill="#e11d48" />
            <rect x="20" y="152" width="4" height="16" fill="#f5d76e" />
            <rect x="12" y="158" width="20" height="3.4" fill="#f5d76e" />
            <rect x="88" y="156" width="18" height="12" rx="1.5" fill="#2563eb" />
            <rect x="95" y="156" width="4" height="12" fill="#f5d76e" />
          </g>
        </g>
        {LIGHTS.map(([x, y, c], i) => (
          <g key={`l${i}`} className={`l xt-i-${i}`}>
            <circle cx={x} cy={y} r="6" fill={c} opacity=".3" />
            <circle cx={x} cy={y} r="2.5" fill={c} />
            <circle cx={x - 0.7} cy={y - 0.8} r=".8" fill="#fff" opacity=".9" />
          </g>
        ))}
        {ORNAMENTS.map(([x, y, c, r], i) => (
          <g key={`o${i}`} className={`o xt-i-${i}`}>
            <rect x={x - 1.4} y={y - r - 2.4} width="2.8" height="2.6" rx=".6" fill="#d9b94a" />
            <circle cx={x} cy={y} r={r} fill={c} />
            <ellipse cx={x - r * 0.35} cy={y - r * 0.4} rx={r * 0.28} ry={r * 0.4} fill="#fff" opacity=".6" />
          </g>
        ))}
        {SPARKS.map(([x, y], i) => (
          <path key={`s${i}`} className={`sp xt-i-${i}`} transform={`translate(${x} ${y})`} d="M0-7L1.8-1.8 7 0 1.8 1.8 0 7-1.8 1.8-7 0-1.8-1.8z" fill="#fff6c8" />
        ))}
        <g>
          <circle cx="60" cy="13" r="15" fill="url(#xt-s)" className="glow" />
          {Array.from({ length: 8 }, (_, i) => (
            <g key={`r${i}`} transform={`rotate(${i * 45} 60 13)`}>
              <path className={`ray xt-i-${i}`} d="M60 -1L60 -9" stroke="#ffe08a" strokeWidth="2.4" strokeLinecap="round" />
            </g>
          ))}
          <path className="star xt-hit" d="M60 2l3.1 6.7 7.2.9-5.3 5 1.4 7.2L60 18.2l-6.4 3.6 1.4-7.2-5.3-5 7.2-.9z" fill="#ffd54a" stroke="#ffb300" strokeWidth=".6" />
        </g>
      </svg>
      {burst
        ? PARTICLES.map((p, i) => (
            <span key={`${round}-${i}`} className={`xt-p xt-p-${i}`} />
          ))
        : null}
    </div>
  );
}
