/**
 * Automatic holiday themes, by calendar date in America/Phoenix (no DST):
 *   Thanksgiving: the 4th Thursday of November and the Friday after.
 *   Christmas: every year, Dec 5 through the end of Dec 26
 *     (off at Dec 27 00:00 America/Phoenix). On Dec 5, decorations also
 *     stay off while that day's scheduled pause is active
 *     (see holidayActive), so in 2026 they start at 7:00 AM MST.
 *   New Year: Dec 31 – Jan 2.
 * Outside those days nothing is returned and the normal theme applies.
 *
 * Visible decorations also stay off during a scheduled pause
 * (see holidayActive in holiday-active.ts).
 */
export type HolidayId = "thanksgiving" | "christmas" | "newyear";

export const HOLIDAYS: Record<HolidayId, { banner: string }> = {
  thanksgiving: { banner: "Happy Thanksgiving 🍂" },
  christmas: { banner: "" },
  newyear: { banner: "Happy New Year ✦" },
};

/**
 * Christmas banner greeting (approved by the site owner for Dec 24-26, 2026).
 * When set to a non-empty string, that text appears in the holiday banner
 * strip under the header (and in the regular ticker once the public
 * notice ends). It follows holidayActive(), so it shows only
 * while Christmas is active and is replaced by the New Year greeting at
 * Dec 27 00:00 America/Phoenix. Decorations (snow, logo hat, garland,
 * palette) do not depend on this value.
 */
export const CHRISTMAS_GREETING: string | null = "Merry Christmas ❄";

/**
 * Christmas Day greeting card on the homepage, shown in the countdown slot
 * from Dec 25 00:00 America/Phoenix until Christmas ends (Dec 26 00:00
 * America/Phoenix in 2026, when holidayActive() switches away from "christmas").
 */
export const CHRISTMAS_DAY_GREETING = "Merry Christmas";

/**
 * Title above the homepage Christmas countdown. English for every visitor.
 * Leave null to hide the line; a non-empty string renders above the tiles.
 */
export const CHRISTMAS_COUNTDOWN_TITLE: string | null = "Countdown to Christmas";
/** Midnight Dec 5, Phoenix, of the given year — the date window opens; holidayActive still waits out that morning's pause. */
export function christmasSeasonStartMs(year: number) {
  return Date.parse(`${year}-12-05T00:00:00-07:00`);
}
/** Midnight Dec 27, Phoenix — exclusive end of the Christmas season (2026: midnight Dec 26, when the New Year theme starts). */
export function christmasSeasonEndMs(year: number) {
  return Date.parse(`${year}-12-${year === 2026 ? "26" : "27"}T00:00:00-07:00`);
}
/** Midnight Dec 24, Phoenix — the logo Santa hat goes on (season decorations already started Dec 5). */
export function christmasHatStartMs(year: number) {
  return Date.parse(`${year}-12-24T00:00:00-07:00`);
}
/** Dec 25 00:00 America/Phoenix of the year that `now` falls in. Once this instant has passed, the countdown is replaced by the Christmas Day greeting card. */
export function christmasCountdownTargetMs(now: Date = new Date()) {
  return Date.parse(`${phoenixDate(now).year}-12-25T00:00:00-07:00`);
}

/** @deprecated 2026-only aliases kept so older notes stay readable. The season now recurs every year. */
export const CHRISTMAS_2026_START_MS = christmasSeasonStartMs(2026);
export const CHRISTMAS_2026_END_MS = christmasSeasonEndMs(2026);

export function holidayGreeting(id: HolidayId | null | undefined): string | null {
  if (!id) return null;
  if (id === "christmas") {
    const text = CHRISTMAS_GREETING?.trim() || HOLIDAYS.christmas.banner.trim();
    return text || null;
  }
  const text = HOLIDAYS[id].banner.trim();
  return text || null;
}

function phoenixDate(now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Phoenix", year: "numeric", month: "numeric", day: "numeric" }).formatToParts(now);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  return { year: get("year"), month: get("month"), day: get("day") };
}

export function thanksgivingDay(year: number) {
  const dow = new Date(Date.UTC(year, 10, 1)).getUTCDay(); // 0 = Sunday
  const firstThursday = 1 + ((4 - dow + 7) % 7);
  return firstThursday + 21;
}

/** Seasonal window only (ignores the pause schedule). */
/** Dec 26, 2026 00:00 America/Phoenix: New Year theme start for the 2026-27 season (same as the New Year logo). */
export const NEWYEAR_THEME_2026_START_MS = Date.parse("2026-12-26T00:00:00-07:00");
/** Jan 3, 2027 00:00 America/Phoenix: exclusive end of the New Year theme (after Jan 2). */
export const NEWYEAR_THEME_2026_END_MS = Date.parse("2027-01-03T00:00:00-07:00");

export function activeHoliday(now: Date = new Date()): HolidayId | null {
  // Local preview only; compiled out of production builds.
  if (process.env.NODE_ENV !== "production") {
    const f = process.env.HOLIDAY_FORCE;
    if (f === "thanksgiving" || f === "christmas" || f === "newyear") return f;
    if (f === "none") return null;
  }
  const { year, month, day } = phoenixDate(now);
  if (month === 11) {
    const t = thanksgivingDay(year);
    if (day === t || day === t + 1) return "thanksgiving";
  }
  // 2026: Christmas ends at Dec 26 00:00 America/Phoenix (the site owner, Dec 25: New Year decorations moved up to Dec 26).
  if (month === 12 && day >= 5 && day <= (year === 2026 ? 25 : 26)) return "christmas";
  // 2026-27 season only: the New Year theme starts Dec 26, 2026 00:00 America/Phoenix, the moment
  // Christmas ends and the New Year logo switches, and runs through the end of Jan 2, 2027.
  const ms = now.getTime();
  if (ms >= NEWYEAR_THEME_2026_START_MS && ms < NEWYEAR_THEME_2026_END_MS) return "newyear";
  if ((month === 12 && day === 31) || (month === 1 && day <= 2)) return "newyear";
  return null;
}
