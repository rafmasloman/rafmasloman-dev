import { BsBuildings } from "react-icons/bs";
import { CgCode } from "react-icons/cg";
import { RiStackLine } from "react-icons/ri";

import { experiences } from "@/features/experience/data/experience";
import { projects } from "@/features/projects/data/projects";
import { technologies } from "@/features/tech-stack/data/technologies";
import type { Metric } from "@/types";

/** Employers only: freelance clients and mentorship programs are excluded. */
const companyCount = new Set(
  experiences
    .filter(
      (experience) =>
        experience.employmentType !== "freelance" && experience.employmentType !== "mentorship",
    )
    .map((experience) => experience.company),
).size;

export const heroMetrics: Metric[] = [
  { label: "Projects Delivered", value: projects.length, suffix: "+", icon: RiStackLine },
  { label: "Companies", value: companyCount, suffix: "+", icon: BsBuildings },
  { label: "Technologies Used", value: technologies.length, suffix: "+", icon: CgCode },
];
