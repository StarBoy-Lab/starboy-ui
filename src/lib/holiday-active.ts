import { activeHoliday, christmasHatStartMs, type HolidayId } from "@/lib/holiday";

/**
 * Date-based holiday decorations. Returns the active holiday for the current
 * calendar date, or null outside the seasonal windows.
 */
export function holidayActive(now: Date = new Date()): HolidayId | null {
  return activeHoliday(now);
}

/** Santa-hat accent on the placeholder logo, from Dec 24 while Christmas decorations are active. */
export function christmasHatActive(now: Date = new Date()): boolean {
  if (holidayActive(now) !== "christmas") return false;
  const year = Number(
    new Intl.DateTimeFormat("en-US", { timeZone: "America/Phoenix", year: "numeric" }).format(now),
  );
  return now.getTime() >= christmasHatStartMs(year);
}

export function santaLogoActive(now: Date = new Date()): boolean {
  if (holidayActive(now) !== "christmas") return false;
  const year = Number(
    new Intl.DateTimeFormat("en-US", { timeZone: "America/Phoenix", year: "numeric" }).format(now),
  );
  return year === 2026;
}

export const NEWYEAR_LOGO_START_MS = Date.parse("2026-12-26T00:00:00-07:00");
export const NEWYEAR_LOGO_END_MS = Date.parse("2027-01-03T00:00:00-07:00");

export function newyearLogoActive(now: Date = new Date()): boolean {
  const ms = now.getTime();
  if (ms < NEWYEAR_LOGO_START_MS || ms >= NEWYEAR_LOGO_END_MS) return false;
  return holidayActive(now) === "newyear";
}
