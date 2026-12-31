/**
 * Christmas 2026 artwork, generated from code (no images, no libraries, no text):
 *   - the night-scene illustration for the homepage hero (dark and light palettes),
 *   - the twinkling string-light strand,
 *   - the stylesheet (layered snow, snow caps, hero sky, tree, countdown tiles).
 * scripts/gen-holiday-art.mjs writes these to /public/holiday during cf:build. Nothing here is
 * referenced by a page unless holidayActive() is "christmas" (see HolidayBanner and HomeLab).
 */

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const n1 = (x: number) => Math.round(x * 10) / 10;

type Palette = {
  mtnA: string; mtnB: string; peak: string;
  hillA: string; hillB: string;
  frontA: string; frontB: string; bankA: string; bankB: string;
  house: string; houseB: string; roof: string; snow: string; snowShade: string;
  pineA: string; pineB: string; pineFar: string;
  pole: string; moon: string; halo: string; sleigh: string; star: string; smoke: string;
};
const DARK: Palette = {
  mtnA: "#2b4078", mtnB: "#1b2b5a", peak: "#a9c0f0",
  hillA: "#223766", hillB: "#16264d",
  frontA: "#c3d5f5", frontB: "#8aa4d6", bankA: "#e6efff", bankB: "#a9c0ea",
  house: "#1a2547", houseB: "#121a38", roof: "#0f1630", snow: "#f6f9ff", snowShade: "#c9d9f3",
  pineA: "#0f4743", pineB: "#15604f", pineFar: "#1b3a5e",
  pole: "#0d1330", moon: "#fff4d6", halo: "255,236,180", sleigh: "#0a1030", star: "#ffffff", smoke: "#c8d6f2",
};
const LIGHT: Palette = {
  mtnA: "#9db5e0", mtnB: "#8aa5d6", peak: "#ffffff",
  hillA: "#86a2d3", hillB: "#7391c6",
  frontA: "#f4f8ff", frontB: "#d3e1f7", bankA: "#ffffff", bankB: "#e2ecfb",
  house: "#5d729f", houseB: "#4a5f8c", roof: "#3d5078", snow: "#ffffff", snowShade: "#dde8f9",
  pineA: "#1d6a58", pineB: "#27806a", pineFar: "#7c9ccb",
  pole: "#34466f", moon: "#fffbe9", halo: "255,246,214", sleigh: "#3a4c78", star: "#ffffff", smoke: "#ffffff",
};

const LIGHT_COLORS = ["#ff4d5a", "#ffc83d", "#3ddc84", "#4db4ff", "#ff7ac8"];

function pine(cx: number, by: number, h: number, p: Palette, o: { far?: boolean; lights?: boolean; delay?: number; op?: number } = {}) {
  const tiers = 4;
  const w = h * 0.36;
  const hws = [0.46, 0.68, 0.86, 1].map((k) => k * w);
  let s = `<g${o.op ? ` opacity="${o.op}"` : ""}>`;
  s += `<rect x="${n1(cx - h * 0.035)}" y="${n1(by - h * 0.1)}" width="${n1(h * 0.07)}" height="${n1(h * 0.1)}" fill="#33261f"/>`;
  for (let i = 0; i < tiers; i++) {
    const ya = by - h + i * h * 0.2;
    const yb = ya + h * 0.36;
    const hw = hws[i]!;
    const fill = o.far ? p.pineFar : i % 2 ? p.pineB : p.pineA;
    s += `<path d="M${n1(cx)} ${n1(ya)}L${n1(cx + hw)} ${n1(yb)}Q${n1(cx)} ${n1(yb - h * 0.045)} ${n1(cx - hw)} ${n1(yb)}Z" fill="${fill}"/>`;
    if (!o.far) {
      const f = 0.58;
      const sy = ya + (yb - ya) * f;
      const sw = hw * f;
      const st = (sw * 2) / 3;
      let d = `M${n1(cx)} ${n1(ya)}L${n1(cx + sw)} ${n1(sy)}`;
      for (let k = 0; k < 3; k++) {
        const x1 = cx + sw - st * (k + 1);
        d += `Q${n1(x1 + st / 2)} ${n1(sy + h * 0.05)} ${n1(x1)} ${n1(sy - (k === 2 ? 0 : h * 0.006))}`;
      }
      d += "Z";
      s += `<path d="${d}" fill="${p.snow}" opacity=".96"/>`;
    }
    if (o.lights && !o.far) {
      for (let k = -1; k <= 1; k++) {
        const bx = cx + k * hw * 0.62;
        const by2 = yb - h * 0.045 + Math.abs(k) * -h * 0.012;
        const c = LIGHT_COLORS[(i * 3 + k + 1 + (o.delay ?? 0)) % LIGHT_COLORS.length]!;
        const cls = `tw t${(i + k + 1 + (o.delay ?? 0)) % 4}`;
        s += `<circle cx="${n1(bx)}" cy="${n1(by2)}" r="${n1(h * 0.05 + 2)}" fill="${c}" opacity=".35" class="${cls}"/><circle cx="${n1(bx)}" cy="${n1(by2)}" r="${n1(h * 0.022 + 1)}" fill="${c}" class="${cls}"/>`;
      }
    }
  }
  s += `</g>`;
  return s;
}

function house(cx: number, by: number, w: number, h: number, rh: number, p: Palette, o: { win: number[]; chimney?: boolean; delay: number; lights?: boolean }) {
  const x0 = cx - w / 2;
  const yb = by - h;
  const ya = yb - rh;
  const ov = 7;
  let s = `<g>`;
  if (o.chimney) {
    const chx = cx + w * 0.18;
    s += `<rect x="${n1(chx)}" y="${n1(ya + rh * 0.12)}" width="${n1(w * 0.12)}" height="${n1(rh * 0.6)}" fill="${p.houseB}"/>`;
    s += `<rect x="${n1(chx - 1.5)}" y="${n1(ya + rh * 0.12 - 3)}" width="${n1(w * 0.12 + 3)}" height="4.5" rx="2" fill="${p.snow}"/>`;
    for (let k = 0; k < 3; k++) {
      s += `<circle cx="${n1(chx + w * 0.06)}" cy="${n1(ya + rh * 0.12 - 6)}" r="${3 + k}" fill="${p.smoke}" class="sm" style="animation-delay:${(k * 1.6 + o.delay).toFixed(1)}s"/>`;
    }
  }
  s += `<rect x="${n1(x0)}" y="${n1(yb)}" width="${n1(w)}" height="${n1(h)}" fill="${p.house}"/>`;
  s += `<rect x="${n1(x0)}" y="${n1(yb)}" width="${n1(w)}" height="3" fill="${p.houseB}"/>`;
  s += `<path d="M${n1(x0 - ov)} ${n1(yb + 1)}L${n1(cx)} ${n1(ya)}L${n1(x0 + w + ov)} ${n1(yb + 1)}Z" fill="${p.roof}"/>`;
  // snow blanket on the roof: triangle down to 66% with scalloped hem, plus eave drifts
  const f = 0.66;
  const sy = ya + (yb + 1 - ya) * f;
  const sw = (w / 2 + ov) * f;
  const st = (sw * 2) / 4;
  let d = `M${n1(cx)} ${n1(ya - 1.5)}L${n1(cx + sw + 2)} ${n1(sy)}`;
  for (let k = 0; k < 4; k++) {
    const x1 = cx + sw + 2 - (st + 1) * (k + 1);
    d += `Q${n1(x1 + st / 2)} ${n1(sy + 6.5)} ${n1(x1)} ${n1(sy)}`;
  }
  d += "Z";
  s += `<path d="${d}" fill="${p.snow}"/>`;
  s += `<path d="M${n1(cx - sw)} ${n1(sy)}Q${n1(cx)} ${n1(sy + 3)} ${n1(cx + sw)} ${n1(sy)}" stroke="${p.snowShade}" stroke-width="1.2" fill="none" opacity=".7"/>`;
  s += `<ellipse cx="${n1(x0 - ov + 3)}" cy="${n1(yb + 1)}" rx="5" ry="3.2" fill="${p.snow}"/><ellipse cx="${n1(x0 + w + ov - 3)}" cy="${n1(yb + 1)}" rx="5" ry="3.2" fill="${p.snow}"/>`;
  // windows with warm glow
  const ww = Math.min(13, w * 0.2);
  o.win.forEach((fx, i) => {
    const wx = x0 + w * fx;
    const wy = yb + h * 0.28;
    const dl = (o.delay + i * 1.3).toFixed(1);
    s += `<circle cx="${n1(wx + ww / 2)}" cy="${n1(wy + ww / 2)}" r="${n1(ww * 2.1)}" fill="url(#wg)" class="fl" style="animation-delay:${dl}s"/>`;
    s += `<rect x="${n1(wx)}" y="${n1(wy)}" width="${n1(ww)}" height="${n1(ww * 1.15)}" rx="1.2" fill="#ffd27a" class="fl2" style="animation-delay:${dl}s"/>`;
    s += `<path d="M${n1(wx + ww / 2)} ${n1(wy)}v${n1(ww * 1.15)}M${n1(wx)} ${n1(wy + ww * 0.575)}h${n1(ww)}" stroke="${p.houseB}" stroke-width="1"/>`;
    s += `<rect x="${n1(wx - 1.5)}" y="${n1(wy + ww * 1.15)}" width="${n1(ww + 3)}" height="2.6" rx="1.2" fill="${p.snow}"/>`;
  });
  // door
  s += `<rect x="${n1(cx - 4)}" y="${n1(by - h * 0.38)}" width="8" height="${n1(h * 0.38)}" rx="1.5" fill="${p.houseB}"/><circle cx="${n1(cx + 2)}" cy="${n1(by - h * 0.18)}" r=".9" fill="#ffd27a"/>`;
  if (o.lights) {
    const n = Math.max(5, Math.round(w / 9));
    for (let k = 0; k < n; k++) {
      const lx = x0 - ov + 4 + (k * (w + ov * 2 - 8)) / (n - 1);
      const frac = Math.abs((lx - cx) / (w / 2 + ov));
      const ly = ya + (yb + 1 - ya) * Math.min(1, frac) + 3.4;
      const c = LIGHT_COLORS[(k + Math.floor(o.delay * 3)) % LIGHT_COLORS.length]!;
      const cls = `tw t${(k + 1) % 4}`;
      s += `<circle cx="${n1(lx)}" cy="${n1(ly)}" r="4.2" fill="${c}" opacity=".35" class="${cls}"/><circle cx="${n1(lx)}" cy="${n1(ly)}" r="1.7" fill="${c}" class="${cls}"/>`;
    }
  }
  s += `</g>`;
  return s;
}

function lamp(x: number, by: number, p: Palette) {
  return `<g><circle cx="${x}" cy="${by - 62}" r="30" fill="url(#wg)" class="fl" opacity=".9"/>` +
    `<rect x="${x - 1.4}" y="${by - 58}" width="2.8" height="58" fill="${p.pole}"/>` +
    `<rect x="${x - 5}" y="${by - 66}" width="10" height="9" rx="2" fill="${p.pole}"/><rect x="${x - 3.4}" y="${by - 64.5}" width="6.8" height="6" rx="1.2" fill="#ffd98a" class="fl2"/>` +
    `<ellipse cx="${x}" cy="${by - 67}" rx="7" ry="2.8" fill="${p.snow}"/></g>`;
}

function santa(p: Palette) {
  // A small silhouette of a sleigh and two reindeer crossing the moon.
  const deer = (x: number, y: number, k: number) =>
    `<g transform="translate(${x} ${y}) scale(${k})" fill="${p.sleigh}" stroke="${p.sleigh}">` +
    `<ellipse cx="0" cy="0" rx="8.5" ry="3.8" stroke="none"/><path d="M6 -1.5L11 -7" stroke-width="2.6" stroke-linecap="round" fill="none"/>` +
    `<circle cx="12.4" cy="-8" r="2.2" stroke="none"/><path d="M11.5 -9.5l-2.5 -5M11.5 -12l-3 -1M13.2 -9.8l1.5 -5M13.4 -12.4l2.4 -1" stroke-width=".9" fill="none"/>` +
    `<path d="M-6 2l-5 6M-3 2.5l-3 7M4 2.2l5 5M6 1.8l6 3" stroke-width="1.5" stroke-linecap="round" fill="none"/></g>`;
  return `<g class="fly">` +
    deer(0, 6, 1.05) + deer(-28, 8, 1) +
    `<path d="M-16 7Q-6 3 8 6M-44 9Q-30 6 -18 7" stroke="${p.sleigh}" stroke-width=".8" fill="none"/>` +
    `<g fill="${p.sleigh}"><path d="M10 6L44 6Q47 17 38 20L16 20Q8 19 10 6Z"/><path d="M6 24Q26 28 50 23Q56 21 54 14" stroke="${p.sleigh}" stroke-width="2" fill="none" stroke-linecap="round"/>` +
    `<circle cx="28" cy="1.5" r="4"/><ellipse cx="28" cy="9" rx="6" ry="5"/><path d="M24.5 -0.5L30 -8 31 -1Z"/><circle cx="30.5" cy="-8.4" r="1.4" fill="#fff"/><rect x="40" y="-1" width="8" height="8" rx="1.5"/></g></g>`;
}

export function christmasSceneSvg(theme: "dark" | "light"): string {
  const p = theme === "dark" ? DARK : LIGHT;
  const W = 1440;
  const H = 300;
  const r = rng(2026);
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">`;
  s += `<style>` +
    `.tw{animation:tw 2.6s ease-in-out infinite}.t1{animation-duration:1.9s;animation-delay:.4s}.t2{animation-duration:3.1s;animation-delay:1.1s}.t3{animation-duration:2.3s;animation-delay:.8s}` +
    `@keyframes tw{0%,100%{opacity:.3}50%{opacity:1}}` +
    `.fl{animation:fl 4.5s ease-in-out infinite}.fl2{animation:fl2 4.5s ease-in-out infinite}` +
    `@keyframes fl{0%,100%{opacity:.5}45%{opacity:.78}60%{opacity:.58}}@keyframes fl2{0%,100%{opacity:.9}45%{opacity:1}60%{opacity:.82}}` +
    `.sm{opacity:0;animation:sm 6s ease-out infinite;transform-box:fill-box;transform-origin:center}` +
    `@keyframes sm{0%{opacity:0;transform:translate(0,0) scale(.5)}15%{opacity:.55}100%{opacity:0;transform:translate(14px,-46px) scale(2.3)}}` +
    `.sp{animation:sp 3.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes sp{0%,100%{opacity:.15;transform:scale(.6)}50%{opacity:1;transform:scale(1.15)}}` +
    `.fly{animation:fly 9s ease-in-out infinite alternate}@keyframes fly{from{transform:translate(0,0)}to{transform:translate(-26px,-7px)}}` +
    `@media (prefers-reduced-motion:reduce){.tw,.fl,.fl2,.sp,.fly{animation:none}.sm{animation:none;opacity:0}.tw{opacity:.85}}` +
    `</style>`;
  s += `<defs>` +
    `<radialGradient id="wg"><stop offset="0" stop-color="#ffc255" stop-opacity=".62"/><stop offset=".55" stop-color="#ff9b2e" stop-opacity=".16"/><stop offset="1" stop-color="#ff9b2e" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="mh"><stop offset="0" stop-color="rgb(${p.halo})" stop-opacity="${theme === "dark" ? 0.42 : 0.5}"/><stop offset=".45" stop-color="rgb(${p.halo})" stop-opacity="${theme === "dark" ? 0.14 : 0.2}"/><stop offset="1" stop-color="rgb(${p.halo})" stop-opacity="0"/></radialGradient>` +
    `<linearGradient id="mt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.mtnA}"/><stop offset="1" stop-color="${p.mtnB}"/></linearGradient>` +
    `<linearGradient id="hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.hillA}"/><stop offset="1" stop-color="${p.hillB}"/></linearGradient>` +
    `<linearGradient id="fr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.frontA}"/><stop offset="1" stop-color="${p.frontB}"/></linearGradient>` +
    `<linearGradient id="bk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.bankA}"/><stop offset="1" stop-color="${p.bankB}"/></linearGradient>` +
    `<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".22" stop-color="#fff" stop-opacity="1"/></linearGradient>` +
    `<mask id="m"><rect width="${W}" height="${H}" fill="url(#fade)"/></mask>` +
    `</defs>`;

  // Everything below the sky fades in at the top so it melts into the hero.
  s += `<g mask="url(#m)">`;

  // moon, halo and the sleigh crossing it
  s += `<circle cx="1160" cy="118" r="170" fill="url(#mh)"/>`;
  s += `<circle cx="1160" cy="118" r="34" fill="${p.moon}"/>`;
  s += `<g fill="#e9d9a8" opacity=".5"><circle cx="1150" cy="108" r="6"/><circle cx="1172" cy="128" r="4.4"/><circle cx="1148" cy="130" r="3"/><circle cx="1170" cy="104" r="2.4"/></g>`;
  s += `<g transform="translate(1196 112) scale(.62)">${santa(p)}</g>`;

  // a few sparkling stars near the moon
  const sparkle = (x: number, y: number, k: number, d: number) =>
    `<path transform="translate(${x} ${y}) scale(${k})" d="M0-5L1.2-1.2 5 0 1.2 1.2 0 5-1.2 1.2-5 0-1.2-1.2z" fill="${p.star}" class="sp" style="animation-delay:${d}s"/>`;
  if (theme === "dark") {
    [[980, 52, 1.1], [1060, 24, .8], [1290, 44, 1], [1360, 92, .7], [880, 96, .8], [1230, 20, .7], [760, 40, .9], [600, 70, .7], [380, 30, .8], [160, 60, 1]].forEach(([x, y, k], i) => {
      s += sparkle(x!, y!, k!, n1(i * 0.37));
    });
  }

  // far mountains with snowy peaks
  const peaks: Array<[number, number]> = [[0, 175], [90, 122], [170, 168], [280, 92], [385, 164], [470, 132], [560, 178], [700, 108], [820, 168], [930, 126], [1040, 172], [1180, 138], [1290, 160], [1360, 128], [1440, 168]];
  let md = `M0 ${H}V${peaks[0]![1]}`;
  peaks.slice(1).forEach(([x, y]) => (md += `L${x} ${y}`));
  md += `V${H}Z`;
  s += `<path d="${md}" fill="url(#mt)" opacity=".92"/>`;
  peaks.forEach(([x, y], i) => {
    if (i === 0 || i === peaks.length - 1 || y > 140) return;
    s += `<path d="M${x - 26} ${y + 30}L${x} ${y}L${x + 24} ${y + 28}L${x + 14} ${y + 22}L${x + 3} ${y + 33}L${x - 8} ${y + 22}Z" fill="${p.peak}" opacity="${theme === "dark" ? 0.55 : 0.95}"/>`;
  });

  // distant pines on the far ridge
  for (let x = 40; x < W; x += 52 + Math.round(r() * 40)) {
    const h = 34 + r() * 22;
    s += pine(x, 218 + r() * 10, h, p, { far: true, op: theme === "dark" ? 0.85 : 0.7 });
  }

  // mid hills
  s += `<path d="M0 ${H}V196C120 168 240 160 380 182C520 204 640 160 800 168C960 176 1100 208 1250 182C1340 166 1400 172 1440 178V${H}Z" fill="url(#hl)"/>`;
  s += `<path d="M0 196C120 168 240 160 380 182C520 204 640 160 800 168C960 176 1100 208 1250 182C1340 166 1400 172 1440 178" stroke="${p.snow}" stroke-opacity="${theme === "dark" ? 0.25 : 0.7}" stroke-width="2" fill="none"/>`;

  // front snow hill that carries the village
  s += `<path d="M0 ${H}V232C140 208 260 222 400 230C560 242 700 214 860 218C1020 224 1180 248 1300 230C1370 220 1410 222 1440 226V${H}Z" fill="url(#fr)"/>`;
  s += `<path d="M0 232C140 208 260 222 400 230C560 242 700 214 860 218C1020 224 1180 248 1300 230C1370 220 1410 222 1440 226" stroke="#fff" stroke-opacity=".7" stroke-width="2.4" fill="none"/>`;

  // village
  s += lamp(520, 238, p);
  s += house(430, 238, 54, 36, 30, p, { win: [0.18, 0.58], chimney: true, delay: 0.3, lights: true });
  s += house(610, 232, 72, 46, 38, p, { win: [0.14, 0.44, 0.74], chimney: true, delay: 1.2, lights: true });
  s += house(720, 228, 48, 32, 26, p, { win: [0.3], delay: 2.1 });
  s += house(826, 228, 66, 42, 34, p, { win: [0.16, 0.6], chimney: true, delay: 0.8, lights: true });
  s += house(930, 232, 46, 30, 24, p, { win: [0.32], delay: 1.7, lights: true });
  s += lamp(1000, 238, p);

  // pines: clusters at the edges and a few among the houses, some with lights
  const cluster: Array<[number, number, number, boolean, number]> = [
    [250, 266, 108, true, 2],
    [316, 258, 70, false, 0], [360, 262, 88, true, 1],
    [1070, 258, 92, true, 3], [1130, 264, 70, false, 0], [1260, 262, 118, true, 1],
    [1330, 268, 92, false, 0], [1392, 262, 136, true, 2], [1438, 270, 100, false, 1],
  ];
  cluster.forEach(([x, y, h, l, d]) => (s += pine(x, y, h, p, { lights: l, delay: d })));

  // foreground bank, drifts and glints
  s += `<path d="M0 ${H}V262C200 244 380 266 560 258C760 250 900 274 1100 262C1250 254 1360 258 1440 266V${H}Z" fill="url(#bk)"/>`;
  s += `<path d="M0 262C200 244 380 266 560 258C760 250 900 274 1100 262C1250 254 1360 258 1440 266" stroke="#fff" stroke-width="2" fill="none" opacity=".85"/>`;
  for (let i = 0; i < 22; i++) {
    const x = 20 + r() * 1400;
    const y = 266 + r() * 30;
    s += `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(0.9 + r() * 1.1)}" fill="#fff" class="sp" style="animation-delay:${n1(r() * 3)}s"/>`;
  }
  s += `</g></svg>`;
  return s;
}

/** Twinkling string lights: one 144px tile that repeats along the header. */
export function christmasGarlandTile(): string {
  const cols = [
    { id: "r", c: "#ff4d5a" },
    { id: "y", c: "#ffc83d" },
    { id: "g", c: "#3ddc84" },
    { id: "b", c: "#4db4ff" },
  ];
  const defs = cols.map((k) => `<radialGradient id="${k.id}"><stop offset="0" stop-color="${k.c}" stop-opacity=".95"/><stop offset=".4" stop-color="${k.c}" stop-opacity=".38"/><stop offset="1" stop-color="${k.c}" stop-opacity="0"/></radialGradient>`).join("");
  const q = (t: number, a: number, b: number, c: number) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * b + t * t * c;
  let body = `<path d="M0 3Q36 15 72 3Q108 15 144 3" fill="none" stroke="#1f5a3a" stroke-width="1.3"/>`;
  const order = ["r", "y", "g", "b", "y", "r"];
  const ts = [0.2, 0.5, 0.8];
  let k = 0;
  for (const base of [0, 72]) {
    for (const t of ts) {
      const x = q(t, base, base + 36, base + 72);
      const y = q(t, 3, 15, 3);
      const col = cols.find((c) => c.id === order[k % order.length])!;
      const cls = `b${k % 4}`;
      body += `<g class="${cls}"><circle cx="${n1(x)}" cy="${n1(y + 8)}" r="10.5" fill="url(#${col.id})" class="gl"/>` +
        `<rect x="${n1(x - 1.4)}" y="${n1(y + 0.6)}" width="2.8" height="3.4" rx=".6" fill="#2d3b36"/>` +
        `<ellipse cx="${n1(x)}" cy="${n1(y + 7.2)}" rx="2.7" ry="3.9" fill="${col.c}"/>` +
        `<ellipse cx="${n1(x - 0.8)}" cy="${n1(y + 5.9)}" rx=".8" ry="1.3" fill="#fff" opacity=".7"/></g>`;
      k++;
    }
  }
  const css = `.gl{animation:gl 2.4s ease-in-out infinite}.b1 .gl{animation-duration:1.8s;animation-delay:.3s}.b2 .gl{animation-duration:3s;animation-delay:.9s}.b3 .gl{animation-duration:2.2s;animation-delay:1.4s}` +
    `@keyframes gl{0%,100%{opacity:.35}50%{opacity:1}}@media (prefers-reduced-motion:reduce){.gl{animation:none;opacity:.75}}`;
  return `<svg width="144" height="34" viewBox="0 0 144 34" xmlns="http://www.w3.org/2000/svg"><style>${css}</style><defs>${defs}</defs>${body}</svg>`;
}

/* ---------- stylesheet ---------- */

function flakes(seed: number, count: number, tile: number, rMin: number, rMax: number, alpha: number, soft = false) {
  const r = rng(seed);
  const out: string[] = [];
  for (let i = 0; i < count; i++) {
    const rad = rMin + r() * (rMax - rMin);
    const pad = rad + 2;
    const x = pad + r() * (tile - pad * 2);
    const y = pad + r() * (tile - pad * 2);
    const a = (alpha * (0.6 + r() * 0.4)).toFixed(2);
    const stops = soft
      ? `rgb(var(--xs-flake) / ${a}) 0, rgb(var(--xs-flake) / ${(Number(a) * 0.55).toFixed(2)}) 40%, transparent 72%`
      : `rgb(var(--xs-flake) / ${a}) 0, rgb(var(--xs-flake) / ${a}) 38%, transparent 72%`;
    out.push(`radial-gradient(${n1(rad)}px ${n1(rad)}px at ${n1(x)}px ${n1(y)}px, ${stops})`);
  }
  return out.join(",");
}

function stars(seed: number, count: number) {
  const r = rng(seed);
  const out: string[] = [];
  for (let i = 0; i < count; i++) {
    const x = (r() * 100).toFixed(1);
    const y = (r() * 100).toFixed(1);
    const rad = (0.7 + r() * 1.1).toFixed(1);
    out.push(`radial-gradient(${rad}px ${rad}px at ${x}% ${y}%, #fff 0, #fff 45%, transparent 100%)`);
  }
  return out.join(",");
}

const cap = (w: number, h: number, body: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>${body}</svg>`)}")`;

const CARD_CAP = cap(
  120,
  16,
  `<path d='M0 16V10Q6 3 14 8Q20 0 31 7Q37 2 45 8Q53 0 63 7Q71 2 79 8Q87 1 97 7Q105 3 113 8Q118 5 120 10V16Z' fill='#fff'/><path d='M0 16V12.5Q10 9.5 20 12.5T40 12.5T60 12.5T80 12.5T100 12.5T120 12.5V16Z' fill='#cfdef5' opacity='.85'/>`,
);
const BTN_CAP = cap(
  44,
  9,
  `<path d='M0 0H44V4Q40 9 35 4Q31 8 26 4Q21 9 16 4Q11 8 7 4Q3 7 0 4Z' fill='#fff' opacity='.96'/>`,
);

export function christmasCss(): string {
  const l1 = flakes(11, 16, 360, 1, 1.7, 0.7);
  const l2 = flakes(22, 11, 480, 1.8, 2.8, 0.85);
  const l3 = flakes(33, 6, 640, 4, 6.2, 0.6, true);
  const l4 = flakes(44, 16, 320, 2, 4.2, 0.95);
  const sa = stars(5, 26);
  const sb = stars(9, 22);
  return `/* Christmas 2026 decorations. Loaded only while holidayActive() === "christmas"; generated by src/lib/christmas-art.ts. */
html[data-holiday="christmas"] { --xs-flake: 255 255 255; --holiday-gold: #f5d76e; }
html[data-holiday="christmas"][data-theme="light"] { --xs-flake: 118 160 214; --holiday-gold: #b8860b; }
html[data-holiday="christmas"]::after { display: none !important; }

/* ---- layered snow: four fixed layers (size, speed, opacity) with sideways drift; click-the-tree adds a flurry ---- */
.xs-snow { position: fixed; inset: 0; z-index: 65; pointer-events: none; overflow: hidden; }
.xs-snow i { position: absolute; left: -60px; right: -60px; top: calc(var(--t) * -1); bottom: 0; display: block; background-size: var(--t) var(--t); will-change: transform; animation: xs-fall var(--d) linear infinite, xs-sway var(--sw) ease-in-out infinite alternate; }
.xs-l1 { --t: 360px; --d: 30s; --sw: 9s; opacity: .75; background-image: ${l1}; }
.xs-l2 { --t: 480px; --d: 19s; --sw: 6s; opacity: .85; background-image: ${l2}; }
.xs-l3 { --t: 640px; --d: 12s; --sw: 4.5s; opacity: .8; background-image: ${l3}; }
.xs-l4 { --t: 320px; --d: 2.8s; --sw: 3s; opacity: 0; transition: opacity .6s ease; background-image: ${l4}; }
html[data-xflurry] .xs-l4 { opacity: 1; }
@keyframes xs-fall { from { transform: translate3d(0, 0, 0); } to { transform: translate3d(0, var(--t), 0); } }
@keyframes xs-sway { from { translate: -26px 0; } to { translate: 26px 0; } }

/* ---- string lights under the header ---- */
.holiday-garland { height: 34px !important; overflow: visible !important; }

/* ---- hero: night sky, stars and the village scene (homepage only) ---- */
.xs-hero-pad { padding-top: 2.5rem !important; padding-bottom: 12rem !important; }
.xs-sky { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(60% 38% at 80% 14%, rgb(61 220 132 / .13), transparent 72%), radial-gradient(52% 34% at 26% 6%, rgb(130 96 255 / .14), transparent 72%), linear-gradient(180deg, transparent 0%, rgb(10 20 54 / .28) 38%, rgb(18 36 88 / .66) 100%); }
html[data-theme="light"] .xs-sky { background: linear-gradient(180deg, transparent 0%, rgb(120 150 205 / .16) 42%, rgb(150 180 228 / .46) 100%); }
.xs-stars { position: absolute; left: 0; right: 0; top: 0; bottom: 38%; pointer-events: none; }
.xs-stars::before, .xs-stars::after { content: ""; position: absolute; inset: 0; }
.xs-stars::before { background-image: ${sa}; animation: xs-twinkle 3.6s ease-in-out infinite; }
.xs-stars::after { background-image: ${sb}; animation: xs-twinkle 5.1s ease-in-out -1.7s infinite; }
html[data-theme="light"] .xs-stars { display: none; }
@keyframes xs-twinkle { 0%, 100% { opacity: .25; } 50% { opacity: .95; } }
.xs-scene { position: absolute; left: 0; bottom: 0; width: 100%; height: 260px; max-width: none; pointer-events: none; object-fit: cover; object-position: 72% 100%; user-select: none; }
.xs-scene-light { display: none; }
html[data-theme="light"] .xs-scene-dark { display: none; }
html[data-theme="light"] .xs-scene-light { display: block; }
@media (min-width: 640px) { .xs-scene { height: 360px; object-position: 50% 100%; } .xs-hero-pad { padding-top: 1.75rem !important; padding-bottom: 11.5rem !important; } }

/* ---- snow caps: cards rest a drift on their top edge; primary buttons get a thin frosting ---- */
.glass.rounded-2xl:not(.relative):not(.absolute):not(.fixed):not(.sticky):not(.overflow-hidden) { position: relative; }
.glass.rounded-2xl:not(.overflow-hidden)::after, .xs-cap-host::after { content: ""; position: absolute; left: 18px; right: 18px; top: -10px; height: 16px; z-index: 3; pointer-events: none; background: ${CARD_CAP} repeat-x left bottom / 120px 16px; filter: drop-shadow(0 1px 1px rgb(0 0 0 / .28)); -webkit-mask-image: linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent); mask-image: linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent); }
.xs-cap-host { position: relative; min-width: 0; }
:is(a, button).bg-accent:not(.xs-nocap) { background-image: ${BTN_CAP}; background-repeat: repeat-x; background-position: 50% 0; background-size: 44px 9px; }

/* ---- Christmas tree in the corner ---- */
.xt { position: fixed; left: 14px; bottom: 8px; width: 132px; z-index: 36; pointer-events: none; line-height: 0; }
.xt svg { display: block; width: 100%; height: auto; overflow: visible; pointer-events: none; }
.xt .xt-hit { pointer-events: auto; cursor: pointer; }
.xt .glow { animation: xt-glow 3.4s ease-in-out infinite; }
.xt .l { transform-box: fill-box; transform-origin: center; animation: xt-on .7s cubic-bezier(.2,.9,.3,1.3) both, xt-tw 2.4s ease-in-out infinite; animation-delay: calc(var(--i) * .17s + .35s), calc(var(--i) * .17s + 1.5s); }
.xt .o { transform-box: fill-box; transform-origin: center; animation: xt-on .8s cubic-bezier(.2,.9,.3,1.3) both; animation-delay: calc(var(--i) * .2s + .9s); }
.xt .star { transform-box: fill-box; transform-origin: center; animation: xt-on 1s cubic-bezier(.2,.9,.3,1.5) both, xt-glow 3s ease-in-out 1.6s infinite; animation-delay: 2.2s, 3.2s; }
.xt .ray { transform-box: view-box; transform-origin: 60px 13px; opacity: 0; }
.xt .sp { transform-box: fill-box; transform-origin: center; opacity: 0; }
.xt-burst .star { animation: xt-pop .9s ease-out both; }
.xt-burst .ray { animation: xt-ray .95s ease-out both; animation-delay: calc(var(--i) * .02s); }
.xt-burst .sp { animation: xt-sp 1.2s ease-in-out both; animation-delay: calc(var(--i) * .12s); }
.xt-burst .o { animation: xt-wobble .9s ease-in-out both; animation-delay: calc(var(--i) * .05s); }
.xt-p { position: absolute; left: 50%; top: 6%; width: 8px; height: 8px; margin: -4px; border-radius: 50%; background: var(--c); box-shadow: 0 0 8px 1px var(--c); opacity: 0; pointer-events: none; animation: xt-fly 1.3s cubic-bezier(.15,.8,.3,1) both; animation-delay: var(--dl); }
@keyframes xt-on { from { scale: 0; opacity: 0; } to { scale: 1; opacity: 1; } }
@keyframes xt-tw { 0%, 100% { opacity: .55; } 50% { opacity: 1; } }
@keyframes xt-glow { 0%, 100% { opacity: .45; } 50% { opacity: .95; } }
@keyframes xt-pop { 0% { scale: 1; } 30% { scale: 1.7; filter: drop-shadow(0 0 8px #ffe08a); } 100% { scale: 1; } }
@keyframes xt-ray { 0% { opacity: 1; scale: .3; } 100% { opacity: 0; scale: 2.2; } }
@keyframes xt-sp { 0% { opacity: 0; scale: .2; } 40% { opacity: 1; scale: 1.5; } 100% { opacity: 0; scale: .3; } }
@keyframes xt-wobble { 0%, 100% { rotate: 0deg; } 30% { rotate: 18deg; } 65% { rotate: -14deg; } }
@keyframes xt-fly { 0% { opacity: 1; transform: translate(0, 0) scale(1.2); } 65% { opacity: 1; } 100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(.3); } }
@media (max-width: 520px) { .xt { display: none; } }

/* ---- countdown tiles (numbers and unit labels only) ---- */
.xcd { margin-top: 1.75rem; max-width: 26rem; }
@media (min-width: 1024px) { .xcd { margin-top: 1.5rem; max-width: none; } }
.xcd-title { margin: 0 0 .6rem; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px; letter-spacing: .2em; text-transform: uppercase; color: var(--holiday-gold); }
.xcd-row { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: .6rem; }
.xcd-cell { position: relative; padding: .7rem .4rem .55rem; text-align: center; border-radius: .9rem; border: 1px solid rgb(255 255 255 / .18); background: linear-gradient(155deg, rgb(185 28 28 / .34), rgb(21 94 52 / .34)); box-shadow: inset 0 1px 0 rgb(255 255 255 / .22), 0 8px 22px rgb(0 0 0 / .26), 0 0 0 1px rgb(245 215 110 / .12); -webkit-backdrop-filter: blur(14px) saturate(1.5); backdrop-filter: blur(14px) saturate(1.5); }
.xcd-cell::after { content: ""; position: absolute; left: 10%; right: 10%; top: -8px; height: 12px; pointer-events: none; background: ${CARD_CAP} repeat-x left bottom / 90px 12px; filter: drop-shadow(0 1px 1px rgb(0 0 0 / .25)); }
.xcd-num { display: block; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: clamp(1.5rem, 6vw, 2.1rem); font-weight: 700; line-height: 1; letter-spacing: .02em; font-variant-numeric: tabular-nums; color: #fff; text-shadow: 0 0 14px rgb(245 215 110 / .35); }
.xcd-lab { display: block; margin-top: .4rem; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 10px; letter-spacing: .14em; text-transform: uppercase; color: var(--holiday-gold); }
html[data-theme="light"] .xcd-cell { border-color: rgb(15 23 42 / .14); background: linear-gradient(155deg, rgb(254 226 226 / .85), rgb(220 252 231 / .85)); box-shadow: inset 0 1px 0 rgb(255 255 255 / .9), 0 8px 22px rgb(30 41 82 / .12); }
html[data-theme="light"] .xcd-num { color: #7f1d1d; text-shadow: none; }

/* ---- Christmas Day greeting card (same slot and styling as the countdown tiles) ---- */
.xcd-day-card { position: relative; margin: 0; display: flex; align-items: center; justify-content: center; gap: .7rem; padding: 1.05rem .9rem .95rem; text-align: center; border-radius: .9rem; border: 1px solid rgb(255 255 255 / .18); background: linear-gradient(155deg, rgb(185 28 28 / .34), rgb(21 94 52 / .34)); box-shadow: inset 0 1px 0 rgb(255 255 255 / .22), 0 8px 22px rgb(0 0 0 / .26), 0 0 0 1px rgb(245 215 110 / .12); -webkit-backdrop-filter: blur(14px) saturate(1.5); backdrop-filter: blur(14px) saturate(1.5); }
.xcd-day-card::after { content: ""; position: absolute; left: 6%; right: 6%; top: -8px; height: 12px; pointer-events: none; background: ${CARD_CAP} repeat-x left bottom / 90px 12px; filter: drop-shadow(0 1px 1px rgb(0 0 0 / .25)); }
.xcd-day-text { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: clamp(1rem, 3.6vw, 1.3rem); font-weight: 700; line-height: 1.25; letter-spacing: .04em; color: #fff; text-shadow: 0 0 14px rgb(245 215 110 / .35); text-wrap: balance; }
.xcd-day-snow { flex: none; font-size: 1.05rem; line-height: 1; color: var(--holiday-gold); text-shadow: 0 0 10px rgb(245 215 110 / .45); }
html[data-theme="light"] .xcd-day-card { border-color: rgb(15 23 42 / .14); background: linear-gradient(155deg, rgb(254 226 226 / .85), rgb(220 252 231 / .85)); box-shadow: inset 0 1px 0 rgb(255 255 255 / .9), 0 8px 22px rgb(30 41 82 / .12); }
html[data-theme="light"] .xcd-day-text { color: #7f1d1d; text-shadow: none; }

@media (prefers-reduced-motion: reduce) {
  .xs-snow { display: none; }
  .xs-stars::before, .xs-stars::after { animation: none; opacity: .7; }
  .xt .l, .xt .o, .xt .star, .xt .glow { animation: none; opacity: 1; scale: 1; }
  .xt .glow { opacity: .7; }
}
@media print { .xs-snow, .xt, .xs-scene, .xs-sky, .xs-stars { display: none !important; } }
`;
}
