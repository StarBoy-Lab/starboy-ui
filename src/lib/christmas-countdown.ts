/** Days/hours/minutes/seconds left until `targetMs`, or null once the moment has passed (the countdown then renders nothing). */
export function countdownParts(targetMs: number, now: number): { d: number; h: number; m: number; s: number } | null {
  const left = targetMs - now;
  if (!(left > 0)) return null;
  const total = Math.floor(left / 1000);
  if (total <= 0) return null;
  return { d: Math.floor(total / 86400), h: Math.floor((total % 86400) / 3600), m: Math.floor((total % 3600) / 60), s: total % 60 };
}
