import { cn } from "@/lib/utils";

import { heroMetrics } from "../data/metrics";

export function HeroMetrics({ className }: { className?: string }) {
  return (
    <ul aria-label="Highlights" className={cn("grid grid-cols-3 gap-4 sm:flex sm:gap-5", className)}>
      {heroMetrics.map(({ label, value, suffix, icon: Icon }, index) => (
        <li
          key={label}
          className={cn(
            "flex flex-col gap-2 sm:min-w-37.5 sm:flex-row sm:gap-5",
            index === 0 && "sm:min-w-50",
            index > 0 && "border-l border-primary-foreground/30 pl-4 sm:pl-5",
          )}
        >
          {Icon && <Icon aria-hidden="true" className="size-6 shrink-0 sm:size-6.25" />}
          <p className="flex flex-col leading-[1.2] tracking-[0.05em]">
            <span className="text-[1.75rem] font-semibold">
              {value}
              {suffix}
            </span>
            <span className="text-sm sm:text-base">{label}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}
