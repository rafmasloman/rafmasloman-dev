import Image from "next/image";

import { cn } from "@/lib/utils";

import { getTechnology } from "../data/technologies";
import type { TechnologyId } from "../types/technology";

const variantClasses = {
  /** Logo chip used in the Tech Stack grid. */
  chip: "min-h-14 gap-2 rounded-[0.75rem] border border-border-strong bg-background px-3 text-sm sm:text-base",
  /** Compact text pill used on project cards. */
  tag: "rounded-full bg-primary/8 px-2.5 py-1.25 text-[0.6875rem]",
} as const;

interface TechBadgeProps {
  id: TechnologyId;
  variant?: keyof typeof variantClasses;
  className?: string;
}

export function TechBadge({ id, variant = "chip", className }: TechBadgeProps) {
  const { name, logo } = getTechnology(id);

  return (
    <span
      className={cn(
        "inline-flex items-center leading-[1.4] font-medium whitespace-nowrap text-foreground",
        variantClasses[variant],
        className,
      )}
    >
      {variant === "chip" && logo && (
        <Image src={logo.src} alt="" width={logo.width} height={logo.height} className="shrink-0" />
      )}
      {name}
    </span>
  );
}
