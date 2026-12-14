import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

import type { YearMonth } from "@/types";

/** Registers the custom theme tokens from `globals.css` so they merge as their real class groups. */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["display", "heading", "eyebrow", "subheading", "body-lg", "body", "button", "label"],
      spacing: ["gutter", "section", "stack"],
      container: ["page"],
      shadow: ["card", "card-hover", "float"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const monthYearFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatYearMonth(value: YearMonth): string {
  const [year, month] = value.split("-").map(Number);
  return monthYearFormatter.format(new Date(Date.UTC(year, month - 1)));
}

/** Calendar months from `start` to `end` (e.g. 2024-01 → 2024-03 is 2). */
export function monthsBetween(start: YearMonth, end: YearMonth): number {
  const [startYear, startMonth] = start.split("-").map(Number);
  const [endYear, endMonth] = end.split("-").map(Number);
  return (endYear - startYear) * 12 + (endMonth - startMonth);
}

export function formatPeriod(start: YearMonth, end: YearMonth | null): string {
  return `${formatYearMonth(start)} – ${end ? formatYearMonth(end) : "Present"}`;
}

export function absoluteUrl(path = "/"): string {
  return new URL(path, process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").toString();
}
