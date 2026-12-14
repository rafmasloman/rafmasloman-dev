import { monthsBetween } from "@/lib/utils";
import type { YearMonth } from "@/types";

import { experiences } from "../data/experience";
import type { EmploymentType, Experience } from "../types/experience";

const EMPLOYMENT_TYPE_LABELS: Partial<Record<EmploymentType, string>> = {
  contract: "Contract",
  freelance: "Freelance",
};

export function getFeaturedExperiences(): Experience[] {
  return experiences.filter((experience) => experience.featured);
}

export function getExperienceTitle({ company, contractedVia }: Experience): string {
  return contractedVia ? `${company} (via ${contractedVia})` : company;
}

export function getExperienceRole({ role, employmentType }: Experience): string {
  const label = employmentType && EMPLOYMENT_TYPE_LABELS[employmentType];
  return label ? `${role} (${label})` : role;
}

/** Professional experience starts at the first role that is not a mentorship program. */
function getCareerStartDate(): YearMonth {
  return experiences
    .filter((experience) => experience.employmentType !== "mentorship")
    .map((experience) => experience.startDate)
    .reduce((earliest, date) => (monthsBetween(date, earliest) > 0 ? date : earliest));
}

function pluralize(count: number, unit: string): string {
  return `${count} ${unit}${count === 1 ? "" : "s"}`;
}

/** e.g. "2 Years & 10 Months of Experience". */
export function formatExperienceDuration(today: YearMonth): string {
  const totalMonths = Math.max(0, monthsBetween(getCareerStartDate(), today));
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const parts = [
    years > 0 && pluralize(years, "Year"),
    months > 0 && pluralize(months, "Month"),
  ].filter(Boolean);

  return `${parts.join(" & ") || "Less than a Month"} of Experience`;
}
