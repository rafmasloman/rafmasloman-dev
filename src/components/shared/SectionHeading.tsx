import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: ReactNode;
  eyebrow?: string;
  description?: ReactNode;
  align?: "start" | "center";
  as?: "h1" | "h2" | "h3";
  /** Pair with `aria-labelledby` on the parent section. */
  id?: string;
  className?: string;
}

export function SectionHeading({
  title,
  eyebrow,
  description,
  align = "start",
  as: Heading = "h2",
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex max-w-155 flex-col gap-3 md:gap-3.5",
        align === "center" && "mx-auto items-center text-center",
        className,
      )}
    >
      {eyebrow && <p className="text-eyebrow text-primary uppercase">{eyebrow}</p>}
      <Heading id={id} className="text-heading text-foreground">
        {title}
      </Heading>
      {description && (
        <p className="text-body leading-[1.4] font-medium text-muted-foreground">{description}</p>
      )}
    </div>
  );
}
