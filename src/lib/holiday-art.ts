import type { HolidayId } from "@/lib/holiday";

/**
 * Tiny inline SVG motifs for the holiday themes. One source for the React layout and the
 * static pages (standalone pages). All art is decorative: aria-hidden, no scripts, no images.
 * The only motion is the `.hx-blink` twinkle in CSS, which is turned off for reduced motion.
 */
const B = (cls: string, delay: number) => `class="${cls}" style="animation-delay:${delay}s"`;

const TURKEY = [-60, -30, 0, 30, 60]
  .map((a, i) => `<ellipse cx="16" cy="9" rx="3.2" ry="8" fill="${["#b45309", "#ea580c", "#f59e0b", "#dc2626", "#b45309"][i]}" transform="rotate(${a} 16 20)"/>`)
  .join("") +
  `<ellipse cx="16" cy="22" rx="7.5" ry="6" fill="#92400e"/><circle cx="16" cy="15.5" r="3.4" fill="#a16207"/>` +
  `<path d="M15 16.4h2L16 18.6z" fill="#f59e0b"/><circle cx="16.7" cy="19" r="1" fill="#dc2626"/>` +
  `<circle cx="14.8" cy="14.7" r=".6" fill="#111"/><circle cx="17.2" cy="14.7" r=".6" fill="#111"/>` +
  `<path d="M13 27v3M19 27v3" stroke="#f59e0b" stroke-width="1.4" stroke-linecap="round"/>`;

const PUMPKIN =
  `<ellipse cx="11" cy="20" rx="7" ry="8" fill="#ea580c"/><ellipse cx="21" cy="20" rx="7" ry="8" fill="#ea580c"/>` +
  `<ellipse cx="16" cy="20" rx="5.5" ry="9" fill="#f97316"/><rect x="15" y="8" width="2" height="4" rx="1" fill="#166534"/>` +
  `<path d="M17 10c3-3 6-2 6-2s-1 4-6 3z" fill="#16a34a"/>`;

const TREE =
  `<rect x="14" y="27" width="4" height="4" fill="#7c2d12"/>` +
  `<polygon points="16,13 4,28 28,28" fill="#15803d"/><polygon points="16,7 7,19 25,19" fill="#16a34a"/><polygon points="16,3 10,12 22,12" fill="#22c55e"/>` +
  `<circle cx="16" cy="3" r="2" fill="#fde047" ${B("hx-blink", 0)}/>` +
  `<circle cx="12" cy="23" r="1.5" fill="#ef4444" ${B("hx-blink", 0.3)}/><circle cx="20" cy="25" r="1.5" fill="#fde047" ${B("hx-blink", 0.9)}/>` +
  `<circle cx="14" cy="16" r="1.3" fill="#60a5fa" ${B("hx-blink", 0.6)}/><circle cx="19" cy="15" r="1.3" fill="#f472b6" ${B("hx-blink", 1.2)}/>`;

const PRESENT =
  `<rect x="6" y="14" width="20" height="14" rx="1.5" fill="#dc2626"/><rect x="14.5" y="14" width="3" height="14" fill="#fde047"/>` +
  `<rect x="6" y="19.5" width="20" height="3" fill="#fde047"/><ellipse cx="12.5" cy="12.5" rx="4" ry="2.4" fill="none" stroke="#fde047" stroke-width="1.5"/>` +
  `<ellipse cx="19.5" cy="12.5" rx="4" ry="2.4" fill="none" stroke="#fde047" stroke-width="1.5"/>`;

function burst(colors: string[], delay: number) {
  let out = "";
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI * 2 * i) / 8;
    const c = colors[i % colors.length]!;
    const x1 = (16 + Math.cos(a) * 5).toFixed(1), y1 = (16 + Math.sin(a) * 5).toFixed(1);
    const x2 = (16 + Math.cos(a) * 13).toFixed(1), y2 = (16 + Math.sin(a) * 13).toFixed(1);
    out += `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="1.3" fill="${c}"/>`;
  }
  return `<g ${B("hx-blink", delay)}>${out}</g><circle cx="16" cy="16" r="1.6" fill="#fff"/>`;
}
const FIREWORK = burst(["#fbbf24", "#f472b6", "#22d3ee", "#a3e635"], 0);
const CONFETTI =
  `<rect x="4" y="6" width="3" height="1.6" fill="#f472b6" transform="rotate(30 5 7)"/><rect x="26" y="9" width="3" height="1.6" fill="#22d3ee" transform="rotate(-40 27 10)"/>` +
  `<rect x="9" y="26" width="3" height="1.6" fill="#fbbf24" transform="rotate(60 10 27)"/><rect x="23" y="24" width="3" height="1.6" fill="#a3e635" transform="rotate(-20 24 25)"/>` +
  `<circle cx="15" cy="4" r="1.1" fill="#fff"/><circle cx="29" cy="20" r="1.1" fill="#f472b6"/>`;

const CORN =
  `<path d="M16 29C8 27 6 17 8 11c4 4 7 10 8 18z" fill="#65a30d"/><path d="M16 29c8-2 10-12 8-18-4 4-7 10-8 18z" fill="#84cc16"/>` +
  `<ellipse cx="16" cy="15" rx="5" ry="11" fill="#fbbf24"/><path d="M13 7v16M16 5v20M19 7v16M11.5 12h9M11.5 17h9" stroke="#d97706" stroke-width=".8"/>`;

const LEAF =
  `<path d="M16 3l3 6 6-2-2 7 5 2-6 4 1 6-7-3-7 3 1-6-6-4 5-2-2-7 6 2z" fill="#ea580c"/><path d="M16 14v15" stroke="#92400e" stroke-width="1.4" stroke-linecap="round"/>`;
const LEAF_R = `<g transform="translate(0 0) scale(.9)">${LEAF}</g>`;
const LEAVES =
  `<g transform="translate(0 6) scale(.7)">${LEAF}</g><g transform="translate(12 10) rotate(25 16 16) scale(.65)" opacity=".95">${LEAF.replace("#ea580c", "#dc2626")}</g>` +
  `<g transform="translate(6 -2) rotate(-20 16 16) scale(.6)">${LEAF.replace("#ea580c", "#f59e0b")}</g>`;

const SNOWMAN =
  `<circle cx="16" cy="24" r="7" fill="#fff" stroke="#94a3b8" stroke-width=".6"/><circle cx="16" cy="12" r="5" fill="#fff" stroke="#94a3b8" stroke-width=".6"/>` +
  `<rect x="11.5" y="3" width="9" height="3.2" fill="#111827"/><rect x="9.5" y="6" width="13" height="1.6" rx=".8" fill="#111827"/>` +
  `<circle cx="14.3" cy="11" r=".6" fill="#111"/><circle cx="17.7" cy="11" r=".6" fill="#111"/><path d="M16 12.2l4 .8-4 .6z" fill="#f97316"/>` +
  `<rect x="11" y="16" width="10" height="2.2" rx="1" fill="#dc2626"/><circle cx="16" cy="22" r=".8" fill="#374151"/><circle cx="16" cy="25" r=".8" fill="#374151"/><circle cx="16" cy="28" r=".8" fill="#374151"/>`;

const CANE =
  `<path d="M12 30V11a5 5 0 0110 0" fill="none" stroke="#dc2626" stroke-width="4.8" stroke-linecap="round"/>` +
  `<path d="M12 30V11a5 5 0 0110 0" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>` +
  `<path d="M12 30V11a5 5 0 0110 0" fill="none" stroke="#dc2626" stroke-width="3.2" stroke-dasharray="3 3.4"/>`;


const WREATH =
  `<circle cx="16" cy="16" r="12" fill="none" stroke="#15803d" stroke-width="6"/>` +
  `<circle cx="16" cy="16" r="12" fill="none" stroke="#22c55e" stroke-width="3.2" stroke-dasharray="3 4"/>` +
  `<circle cx="16" cy="6" r="1.5" fill="#dc2626"/><circle cx="24.5" cy="12" r="1.5" fill="#dc2626"/>` +
  `<circle cx="22" cy="22.5" r="1.5" fill="#dc2626"/><circle cx="10" cy="22.5" r="1.5" fill="#dc2626"/>` +
  `<circle cx="7.5" cy="12" r="1.5" fill="#dc2626"/>` +
  `<path d="M14 27h4l2 4-4-1.2L12 31z" fill="#dc2626"/><path d="M16 27.2v4" stroke="#fde047" stroke-width="1"/>`;

const STOCKING =
  `<path d="M11 6h10v14c0 2 1.2 4.5 4.5 5.5 2.2.7 2.8 3.5-.2 3.5H10c-3 0-4-3-2.2-5.2C10 21 11 19 11 17V6z" fill="#dc2626"/>` +
  `<rect x="10" y="3" width="12" height="5" rx="1.2" fill="#f8fafc"/>` +
  `<path d="M12 12h3M12 16h4" stroke="#fde047" stroke-width="1.2" stroke-linecap="round"/>`;

const HOLLY =
  `<ellipse cx="11" cy="18" rx="8" ry="4.2" fill="#15803d" transform="rotate(-28 11 18)"/>` +
  `<ellipse cx="21" cy="18" rx="8" ry="4.2" fill="#16a34a" transform="rotate(28 21 18)"/>` +
  `<ellipse cx="16" cy="22" rx="7" ry="3.6" fill="#22c55e" transform="rotate(8 16 22)"/>` +
  `<circle cx="15" cy="16" r="2" fill="#dc2626"/><circle cx="18.2" cy="15.2" r="1.7" fill="#ef4444"/><circle cx="16.6" cy="18.4" r="1.6" fill="#b91c1c"/>`;

const BAUBLES =
  `<path d="M8 2v6M16 2v9M24 2v5" stroke="#94a3b8" stroke-width=".8"/>` +
  `<circle cx="8" cy="11" r="3.6" fill="#ef4444" ${B("hx-blink", 0.2)}/><circle cx="16" cy="15" r="4.2" fill="#fbbf24" ${B("hx-blink", 0.8)}/><circle cx="24" cy="10" r="3.4" fill="#60a5fa" ${B("hx-blink", 1.4)}/>` +
  `<rect x="6.6" y="6.6" width="2.8" height="1.6" fill="#94a3b8"/><rect x="14.6" y="9.6" width="2.8" height="1.6" fill="#94a3b8"/><rect x="22.6" y="5.6" width="2.8" height="1.6" fill="#94a3b8"/>`;

const balloon = (color: string, x: number, y: number, delay: number) =>
  `<g transform="translate(${x} ${y})" ${B("hx-blink", delay)}><ellipse cx="0" cy="0" rx="6" ry="7.6" fill="${color}"/><path d="M-1.6 7.4h3.2l-1.6 2z" fill="${color}"/>` +
  `<path d="M0 9.4c-2 5 2 8 0 13" stroke="#94a3b8" stroke-width=".8" fill="none"/><ellipse cx="-2" cy="-3" rx="1.4" ry="2.2" fill="#fff" opacity=".45"/></g>`;
const BALLOONS = balloon("#f472b6", 8, 9, 0) + balloon("#fbbf24", 18, 11, 0.7) + balloon("#22d3ee", 26, 8, 1.4);

const sparkle = (x: number, y: number, k: number, color: string, delay: number) =>
  `<path transform="translate(${x} ${y}) scale(${k})" d="M0-5L1.2-1.2 5 0 1.2 1.2 0 5-1.2 1.2-5 0-1.2-1.2z" fill="${color}" ${B("hx-blink", delay)}/>`;
const TWENTY27 =
  `<text x="1" y="24" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-weight="700" font-size="19" fill="#fbbf24" stroke="#b45309" stroke-width=".4">2027</text>` +
  sparkle(4, 6, 1, "#fff", 0) + sparkle(54, 5, 1.1, "#f472b6", 0.6) + sparkle(30, 4, 0.7, "#22d3ee", 1.2) + sparkle(58, 27, 0.7, "#fff", 1.8);


/* ---- New Year 2027 refresh: refined gold / champagne art (replaces the multicolor balloons and confetti). ---- */
const NY_GOLD_DEFS =
  `<defs><linearGradient id="nyg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4cf"/><stop offset=".45" stop-color="#f1d38a"/><stop offset="1" stop-color="#b8862f"/></linearGradient>` +
  `<radialGradient id="nyglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f6dc9a" stop-opacity=".55"/><stop offset="1" stop-color="#f6dc9a" stop-opacity="0"/></radialGradient>` +
  `<linearGradient id="nychamp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1c2"/><stop offset="1" stop-color="#d9a93f"/></linearGradient></defs>`;

const nySpark = (x: number, y: number, k: number, delay: number, color = "#fff4cf") =>
  `<path transform="translate(${x} ${y}) scale(${k})" d="M0-5C.4-1.6 1.6-.4 5 0 1.6.4.4 1.6 0 5-.4 1.6-1.6.4-5 0-1.6-.4-.4-1.6 0-5z" fill="${color}" ${B("ny-blink", delay)}/>`;

function nyBurst(cx: number, cy: number, r: number, delay: number, rays = 12) {
  let out = `<circle cx="${cx}" cy="${cy}" r="${r * 1.15}" fill="url(#nyglow)"/>`;
  for (let i = 0; i < rays; i++) {
    const a = (Math.PI * 2 * i) / rays;
    const x1 = cx + Math.cos(a) * r * 0.28, y1 = cy + Math.sin(a) * r * 0.28;
    const x2 = cx + Math.cos(a) * r, y2 = cy + Math.sin(a) * r;
    out += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="url(#nyg)" stroke-width="${i % 2 ? 0.8 : 1.2}" stroke-linecap="round"/>`;
    const x3 = cx + Math.cos(a) * r * 1.18, y3 = cy + Math.sin(a) * r * 1.18;
    out += `<circle cx="${x3.toFixed(1)}" cy="${y3.toFixed(1)}" r="${i % 2 ? 0.6 : 0.9}" fill="#fff4cf"/>`;
  }
  out += `<circle cx="${cx}" cy="${cy}" r="1.5" fill="#fffaf0"/>`;
  return `<g ${B("ny-blink", delay)}>${out}</g>`;
}

const NY_SERIF = "Georgia,'Times New Roman',serif";
const NY_2027 =
  NY_GOLD_DEFS +
  `<text x="2" y="27" font-family="${NY_SERIF}" font-weight="700" font-size="24" letter-spacing="1.5" fill="url(#nyg)">2027</text>` +
  `<path d="M4 31.5h52" stroke="url(#nyg)" stroke-width=".7" opacity=".8"/>` +
  nySpark(60, 7, 0.9, 0) + nySpark(66, 17, 0.5, 0.9, "#f1d38a") + nySpark(1, 5, 0.55, 1.6);

const flute = (x: number, tilt: number) =>
  `<g transform="translate(${x} 0) rotate(${tilt} 0 30)">` +
  `<path d="M-4.2 2C-4.4 10-3 14.5 0 15.5 3 14.5 4.4 10 4.2 2z" fill="#ffffff" opacity=".10" stroke="#f1d38a" stroke-width=".7"/>` +
  `<path d="M-3.6 6.5C-3.6 11-2.6 13.8 0 14.6 2.6 13.8 3.6 11 3.6 6.5z" fill="url(#nychamp)" opacity=".9"/>` +
  `<circle cx="-1.2" cy="10" r=".5" fill="#fffaf0"/><circle cx="1" cy="12" r=".4" fill="#fffaf0"/><circle cx=".2" cy="8.6" r=".35" fill="#fffaf0"/>` +
  `<path d="M0 15.5V28" stroke="#f1d38a" stroke-width=".8"/><path d="M-4.5 29.5Q0 27.5 4.5 29.5" stroke="#f1d38a" stroke-width="1" fill="none" stroke-linecap="round"/>` +
  `</g>`;
const NY_FLUTES = NY_GOLD_DEFS + flute(40, -11) + flute(50, 11) + nySpark(30, 6, 0.7, 0.4) + nySpark(61, 9, 0.55, 1.3, "#f1d38a");

const NY_ICON =
  NY_GOLD_DEFS + nyBurst(16, 16, 12, 0, 12);

function newyearGarlandTile() {
  // Gold bead garland with warm fairy lights and a small hanging drop every other light.
  let body = NY_GOLD_DEFS;
  body += `<path d="M0 3Q30 9 60 3T120 3" fill="none" stroke="url(#nyg)" stroke-width="1" opacity=".9"/>`;
  for (let x = 6; x < 120; x += 8) {
    const y = 3 + 4.2 * Math.sin((Math.PI * ((x % 60) / 60))) ;
    body += `<circle cx="${x}" cy="${(y + 0.2).toFixed(1)}" r=".9" fill="#e9c878" opacity=".85"/>`;
  }
  [15, 45, 75, 105].forEach((x, i) => {
    const y = 3 + 4.2 * Math.sin((Math.PI * ((x % 60) / 60)));
    body += `<line x1="${x}" y1="${y.toFixed(1)}" x2="${x}" y2="${(y + 4).toFixed(1)}" stroke="#c9a24d" stroke-width=".7"/>`;
    body += `<circle cx="${x}" cy="${(y + 8).toFixed(1)}" r="6" fill="url(#nyglow)" ${B("ny-blink", i * 0.6)}/>`;
    body += `<circle cx="${x}" cy="${(y + 8).toFixed(1)}" r="2.7" fill="url(#nychamp)" ${B("ny-blink", i * 0.6)}/>`;
    body += `<circle cx="${(x - 0.8).toFixed(1)}" cy="${(y + 7.1).toFixed(1)}" r=".7" fill="#fffaf0" opacity=".9"/>`;
    if (i % 2 === 1) {
      body += `<line x1="${x}" y1="${(y + 11).toFixed(1)}" x2="${x}" y2="${(y + 14).toFixed(1)}" stroke="#c9a24d" stroke-width=".6"/>`;
      body += `<path d="M${x} ${(y + 14).toFixed(1)}l1.8 2.6-1.8 2.6-1.8-2.6z" fill="url(#nyg)" opacity=".95"/>`;
    }
  });
  return `<svg width="120" height="28" viewBox="0 0 120 28" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}

const svg = (vb: string, inner: string) => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${inner}</svg>`;
const at = (x: number, y: number, k: number, inner: string) => `<g transform="translate(${x} ${y}) scale(${k})">${inner}</g>`;

/** Bunting / string lights along the header: one repeating tile (no images, no CSS needed). */
function garland(id: HolidayId) {
  const flagColors: Record<HolidayId, string[]> = {
    thanksgiving: ["#ea580c", "#f59e0b", "#b45309", "#dc2626"],
    christmas: ["#ef4444", "#fbbf24", "#22c55e", "#60a5fa"],
    newyear: ["#fbbf24", "#f472b6", "#22d3ee", "#a3e635"],
  };
  const cols = flagColors[id];
  const wire = id === "christmas" ? "#14532d" : "#94a3b8";
  let body = `<path d="M0 2Q24 7 48 2Q72 7 96 2" fill="none" stroke="${wire}" stroke-width="1.1"/>`;
  [12, 36, 60, 84].forEach((x, i) => {
    const c = cols[i % 4]!;
    const delay = (i * 0.5).toFixed(1);
    if (id === "christmas") {
      body += `<rect x="${x - 1.2}" y="4" width="2.4" height="2.4" fill="#374151"/><circle cx="${x}" cy="9.5" r="3.4" fill="${c}" ${B("hx-blink", Number(delay))}/>`;
      if (i % 2 === 1) {
        const oc = i === 1 ? "#ef4444" : "#22c55e";
        body += `<path d="M${x} 13v6" stroke="${wire}" stroke-width=".8"/><rect x="${x - 1}" y="17.4" width="2" height="1.4" fill="#94a3b8"/><circle cx="${x}" cy="22.6" r="3.1" fill="${oc}" ${B("hx-blink", Number(delay) + 0.3)}/>`;
      }
    } else {
      body += `<path d="M${x - 7} 3.6H${x + 7}L${x} 15z" fill="${c}"/>` + (id === "newyear" ? `<circle cx="${x}" cy="7" r="1.1" fill="#fff"/>` : "");
    }
  });
  const h = id === "christmas" ? 32 : 18;
  return `<svg width="100%" height="${h}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><defs><pattern id="hx-garland" width="96" height="${h}" patternUnits="userSpaceOnUse">${body}</pattern></defs><rect width="100%" height="${h}" fill="url(#hx-garland)"/></svg>`;
}

const VB = "0 0 120 36";
const ART: Record<HolidayId, { icon: string; right: string; left: string }> = {
  thanksgiving: {
    icon: svg("0 0 32 32", TURKEY),
    right: svg(VB, at(0, 3, 1, TURKEY) + at(32, 4, 0.9, PUMPKIN) + at(62, 3, 0.95, CORN) + at(90, 5, 0.9, LEAVES)),
    left: svg(VB, at(0, 5, 0.85, LEAVES) + at(26, 4, 0.9, PUMPKIN) + at(56, 3, 1, TURKEY) + at(88, 4, 0.95, CORN)),
  },
  christmas: {
    icon: svg("0 0 32 32", TREE),
    right: svg(VB, at(0, 2, 0.95, WREATH) + at(28, 3, 0.95, SNOWMAN) + at(58, 4, 0.9, STOCKING) + at(86, 6, 0.85, PRESENT)),
    left: svg(VB, at(0, 4, 0.95, HOLLY) + at(26, 3, 0.9, CANE) + at(50, 2, 1, TREE) + at(82, 3, 0.95, STOCKING) + at(102, 6, 0.7, HOLLY)),
  },
  newyear: {
    icon: svg("0 0 32 32", NY_ICON),
    right: svg(VB, NY_GOLD_DEFS + nyBurst(20, 16, 12, 0) + NY_FLUTES.replace(NY_GOLD_DEFS, "") + `<g transform="translate(78 4) scale(.8)">${nyBurst(20, 14, 10, 1.1, 10)}</g>`),
    left: svg(VB, NY_2027 + `<g transform="translate(76 3)">${nyBurst(20, 15, 12, 0.6)}</g>`),
  },
};

/**
 * The art itself ships as static files under /public/holiday (generated from this module by
 * scripts/gen-holiday-art.mjs during cf:build), so pages only carry tiny <img> tags instead of
 * kilobytes of inline SVG repeated in both the HTML and the React (RSC) payload.
 */
const BLINK_CSS = `<style>.hx-blink{animation:holiday-twinkle 2.4s ease-in-out infinite}@keyframes holiday-twinkle{0%,100%{opacity:.2}50%{opacity:.75}}@media (prefers-reduced-motion:reduce){.hx-blink{animation:none}}</style>`;
const NY_BLINK_CSS = `.ny-blink{animation:ny-twinkle 3s ease-in-out infinite}@keyframes ny-twinkle{0%,100%{opacity:.62}50%{opacity:1}}@media (prefers-reduced-motion:reduce){.ny-blink{animation:none;opacity:.95}}`;
const withBlink = (markup: string) => (markup.includes("hx-blink") ? markup.replace(/(<svg[^>]*>)/, `$1${BLINK_CSS}`) : markup);

function garlandTile(id: HolidayId) {
  // The repeating 96px tile of the old <pattern>; the page repeats it with CSS background.
  const full = garland(id);
  const body = full.slice(full.indexOf("userSpaceOnUse\">") + 16, full.indexOf("</pattern>"));
  const h = id === "christmas" ? 32 : 18;
  return `<svg width="96" height="${h}" viewBox="0 0 96 ${h}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}

const IDS: HolidayId[] = ["thanksgiving", "christmas", "newyear"];
/** File name -> SVG source, written to /public/holiday by scripts/gen-holiday-art.mjs. */
export function holidayArtFiles(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const id of IDS) {
    out[`${id}-icon.svg`] = withBlink(ART[id].icon.replace("<svg ", '<svg width="32" height="32" '));
    out[`${id}-right.svg`] = withBlink(ART[id].right.replace("<svg ", '<svg width="120" height="36" '));
    out[`${id}-left.svg`] = withBlink(ART[id].left.replace("<svg ", '<svg width="120" height="36" '));
    out[`${id}-garland.svg`] = withBlink(id === "newyear" ? newyearGarlandTile() : garlandTile(id));
    if (id === "newyear") for (const k of ["icon", "right", "left", "garland"]) {
      const f = `${id}-${k}.svg`;
      out[f] = out[f]!.includes("<style>") ? out[f]!.replace("</style>", `${NY_BLINK_CSS}</style>`) : out[f]!.replace(/(<svg[^>]*>)/, `$1<style>${NY_BLINK_CSS}</style>`);
    }
  }
  return out;
}

/** Bump when the art changes so browsers drop the cached files. */
const ART_V = "4";
const src = (id: HolidayId, part: string) => `/holiday/${id}-${part}.svg?v=${ART_V}`;

export const holidayIcon = (id: HolidayId) => `<img src="${src(id, "icon")}" alt="" width="20" height="20" decoding="async" draggable="false">`;
/** Everything except the banner line: garland under the banner plus two bottom-corner clusters. */
export function holidayDecorHtml(id: HolidayId, opts: { interactiveTree?: boolean } = {}) {
  if (id === "christmas") {
    // 144x34 twinkling strand, four layers of snow, and corner art. The interactive tree (React) replaces the left cluster.
    const left = opts.interactiveTree
      ? ""
      : `<div class="holiday-corner holiday-corner-l" aria-hidden="true"><img src="${src(id, "left")}" alt="" width="160" height="48" decoding="async" draggable="false"></div>`;
    return `<div class="holiday-garland" aria-hidden="true"></div>` +
      `<div class="xs-snow" aria-hidden="true"><i class="xs-l1"></i><i class="xs-l2"></i><i class="xs-l3"></i><i class="xs-l4"></i></div>` +
      `<div class="holiday-corner holiday-corner-r" aria-hidden="true"><img src="${src(id, "right")}" alt="" width="160" height="48" decoding="async" draggable="false"></div>` +
      left;
  }
  if (id === "newyear") {
    return `<div class="holiday-garland holiday-garland-ny" aria-hidden="true"></div>` +
      `<div class="holiday-corner holiday-corner-r" aria-hidden="true"><img src="${src(id, "right")}" alt="" width="160" height="48" decoding="async" draggable="false"></div>` +
      `<div class="holiday-corner holiday-corner-l" aria-hidden="true"><img src="${src(id, "left")}" alt="" width="160" height="48" decoding="async" draggable="false"></div>`;
  }
  return `<div class="holiday-garland" aria-hidden="true"></div>` +
    `<div class="holiday-corner holiday-corner-r" aria-hidden="true"><img src="${src(id, "right")}" alt="" width="160" height="48" decoding="async" draggable="false"></div>` +
    `<div class="holiday-corner holiday-corner-l" aria-hidden="true"><img src="${src(id, "left")}" alt="" width="160" height="48" decoding="async" draggable="false"></div>`;
}

/** Versioned URLs of the generated Christmas files (see scripts/gen-holiday-art.mjs). */
export const CHRISTMAS_CSS_HREF = `/holiday/christmas.css?v=${ART_V}`;
export const CHRISTMAS_SCENE_SRC = { dark: `/holiday/christmas-scene-dark.svg?v=${ART_V}`, light: `/holiday/christmas-scene-light.svg?v=${ART_V}` };

/** CSS for pages that do not load globals.css (standalone pages). globals.css carries the same rules. */
export const HOLIDAY_ART_CSS = `
.holiday-banner { display: flex; align-items: center; justify-content: center; gap: 8px; }
.holiday-ico { display: inline-flex; width: 20px; height: 20px; flex: none; }
.holiday-ico svg, .holiday-ico img { display: block; width: 100%; height: 100%; }
.holiday-garland { display: block; height: 18px; line-height: 0; overflow: hidden; pointer-events: none; }
.holiday-garland svg { display: block; width: 100%; height: 18px; }
html[data-holiday="christmas"] .holiday-garland, :root[data-holiday="christmas"] .holiday-garland { height: 32px; overflow: visible; }
html[data-holiday="christmas"] .holiday-garland svg, :root[data-holiday="christmas"] .holiday-garland svg { height: 32px; }
.holiday-corner { position: fixed; bottom: 10px; width: 160px; z-index: 31; pointer-events: none; opacity: .92; }
.holiday-corner-r { right: 12px; }
.holiday-corner-l { left: 12px; }
.holiday-corner svg, .holiday-corner img { display: block; width: 100%; height: auto; }
.hx-blink { animation: holiday-twinkle 2.4s ease-in-out infinite; }
@media (max-width: 520px) {
  .holiday-corner { display: none; }
  html[data-holiday="christmas"] .holiday-garland, :root[data-holiday="christmas"] .holiday-garland { height: 18px; overflow: hidden; }
  html[data-holiday="christmas"] .holiday-garland svg, :root[data-holiday="christmas"] .holiday-garland svg { height: 18px; }
}
@media (prefers-reduced-motion: reduce) { .hx-blink { animation: none; } }
@media print { .holiday-corner, .holiday-garland { display: none; } }
`;
