const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

function parseYearMonth(value: string): { year: number; month: number } {
  const [year, month] = value.split("-").map(Number);
  if (!year || !month || month < 1 || month > 12) {
    throw new Error(`Expected a YYYY-MM date, received "${value}"`);
  }
  return { year, month };
}

/** "2023-01" -> "January 2023" */
export function formatYearMonth(value: string): string {
  const { year, month } = parseYearMonth(value);
  return `${MONTHS[month - 1]} ${year}`;
}

/** ("2023-01", null) -> "January 2023 – Present" */
export function formatPeriod(start: string, end: string | null): string {
  return `${formatYearMonth(start)} – ${end ? formatYearMonth(end) : "Present"}`;
}

/** Whole months between a YYYY-MM start and a given date. */
export function monthsSince(start: string, now: Date): number {
  const { year, month } = parseYearMonth(start);
  return Math.max(0, (now.getFullYear() - year) * 12 + (now.getMonth() + 1 - month));
}

/**
 * Honest wording for a duration:
 *   47 months -> "Nearly 4 years", 48–50 -> "4 years", 51–56 -> "4+ years".
 */
export function describeExperience(totalMonths: number): string {
  const years = Math.floor(totalMonths / 12);
  const remainder = totalMonths % 12;

  if (totalMonths < 12) return "Under 1 year";
  if (remainder >= 9) return `Nearly ${years + 1} years`;
  if (remainder >= 3) return `${years}+ years`;
  return years === 1 ? "1 year" : `${years} years`;
}
