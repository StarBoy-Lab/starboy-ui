const tz = "America/Phoenix";

export function formatDate(ts: number) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(ts));
}

export function formatDateOnly(ts: number) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    dateStyle: "medium",
  }).format(new Date(ts));
}

/** "Nov 2026": used for "Joined Nov 2026" on profiles and post cards. */
export function formatMonthYear(ts: number) {
  return new Intl.DateTimeFormat("en-US", { timeZone: tz, month: "short", year: "numeric" }).format(new Date(ts));
}

/** Format a YYYY-MM-DD calendar date (America/Phoenix) with the site's medium date style. */
export function formatDay(ymd: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd);
  if (!match) return ymd;
  // Noon UTC is the same calendar day in America/Phoenix (UTC-7, no DST).
  return formatDateOnly(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12));
}

