import Image from "next/image";

import { cn, formatPeriod } from "@/lib/utils";

import { getExperienceRole, getExperienceTitle } from "../lib/experience-utils";
import type { Experience } from "../types/experience";

interface ExperienceItemProps {
  experience: Experience;
}

export function ExperienceItem({ experience }: ExperienceItemProps) {
  const isCurrent = experience.endDate === null;

  return (
    <li
      className={cn(
        "relative grid grid-cols-[2.125rem_minmax(0,1fr)] gap-x-5 sm:gap-x-10",
        "before:absolute before:top-8.5 before:-bottom-14 before:left-3.5 before:w-1.5 before:bg-foreground/12",
        "last:before:bottom-auto last:before:h-5.25",
      )}
    >
      <Image
        src={isCurrent ? "/icons/timeline-pointer-active.svg" : "/icons/timeline-pointer.svg"}
        alt=""
        width={34}
        height={34}
      />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <div className="flex max-w-108 flex-col gap-2.5 leading-[1.4]">
          <h3 className="text-lg font-bold text-foreground sm:text-xl">
            {getExperienceTitle(experience)}
          </h3>
          <p className="font-medium text-muted-foreground">
            {isCurrent && <span className="sr-only">Current role: </span>}
            {getExperienceRole(experience)}
          </p>
        </div>

        <p className="self-start rounded-[1rem] border border-border-strong bg-foreground/5 px-5 py-2.5 leading-[1.4] font-medium whitespace-nowrap text-foreground lg:w-45 lg:self-auto lg:text-center">
          {formatPeriod(experience.startDate, experience.endDate)}
        </p>
      </div>
    </li>
  );
}
