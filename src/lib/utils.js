import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Parse a date-only or datetime string as a CALENDAR date (local midnight),
 * never a UTC instant. Backend date-only fields ("2026-12-11") parsed with
 * `new Date(str)` become UTC midnight, which renders one day early for any
 * timezone west of UTC (DHP-1, 2026-12-12 staging walk).
 *
 * - "YYYY-MM-DD"        → local midnight of that calendar date
 * - "YYYY-MM-DDTHH:mm…" → real datetime, parsed normally (shows as stored)
 * - falsy/invalid       → null (callers decide the fallback)
 */
export function parseDateOnly(value) {
  if (!value || typeof value !== "string") return null;
  const m = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return null;
  const rest = value.slice(10);
  if (rest && !rest.startsWith("T")) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return isNaN(d.getTime()) ? null : d;
}

/** "short" → "Dec 11, 2026"; "long" → "December 11, 2026"; "numeric" → "12/11/2026". Null/invalid → fallback (default "—"). */
export function fmtDateOnly(value, style = "short", fallback = "—") {
  const d = parseDateOnly(value);
  if (!d) return value ? String(value) : fallback;
  const opts =
    style === "long"
      ? { month: "long", day: "numeric", year: "numeric" }
      : style === "monthday"
      ? { month: "short", day: "numeric" }
      : style === "numeric"
      ? { month: "numeric", day: "numeric", year: "numeric" }
      : { month: "short", day: "numeric", year: "numeric" };
  return d.toLocaleDateString("en-US", opts);
}
