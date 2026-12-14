import type { ProjectSlug } from "@/features/projects/types/project";
import type { TechnologyId } from "@/features/tech-stack/types/technology";
import type { YearMonth } from "@/types";

export type EmploymentType = "full-time" | "contract" | "freelance" | "mentorship";

export interface Experience {
  id: string;
  company: string;
  /** Outsourcing or staffing agency the engagement was contracted through. */
  contractedVia?: string;
  role: string;
  employmentType?: EmploymentType;
  startDate: YearMonth;
  /** `null` means the position is ongoing. */
  endDate: YearMonth | null;
  description?: string;
  highlights?: string[];
  technologies?: TechnologyId[];
  relatedProjectSlug?: ProjectSlug;
  /** Shown in the homepage timeline. */
  featured: boolean;
}
