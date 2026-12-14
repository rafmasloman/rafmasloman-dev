import { cacheLife } from "next/cache";

import type { YearMonth } from "@/types";

/**
 * Current UTC month. Cached so routes stay prerendered under Cache Components
 * while the value still refreshes daily.
 */
export async function getCurrentYearMonth(): Promise<YearMonth> {
  "use cache";
  cacheLife("days");

  const now = new Date();
  return `${now.getUTCFullYear()}-${now.getUTCMonth() + 1}`;
}
