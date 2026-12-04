import { cacheLife } from "next/cache";
import { site } from "@/data/site";
import { describeExperience, monthsSince } from "@/lib/dates";

/**
 * Experience label computed from the verified career start date.
 * Cached and refreshed daily, so the page stays static and the wording
 * stays correct as time passes.
 */
export interface ExperienceSummary {
  /** e.g. "Nearly 4 years" */
  label: string;
  /** Completed years of professional work. */
  level: number;
  /** Months completed toward the next year, 0–11. */
  monthsIntoLevel: number;
}

export async function getExperience(): Promise<ExperienceSummary> {
  "use cache";
  cacheLife("days");

  const months = monthsSince(site.careerStart, new Date());
  return { label: describeExperience(months), level: Math.floor(months / 12), monthsIntoLevel: months % 12 };
}

/** Current year for the footer, cached so the layout can be prerendered. */
export async function getCopyrightYear(): Promise<number> {
  "use cache";
  cacheLife("days");

  return new Date().getFullYear();
}
