import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";
import type { SectionId } from "@/types";

import { Container } from "./Container";

const toneClasses = {
  default: "bg-background",
  muted: "bg-muted",
} as const;

interface SectionProps extends Omit<ComponentProps<"section">, "id"> {
  id?: SectionId;
  tone?: keyof typeof toneClasses;
  containerClassName?: string;
}

export function Section({
  id,
  tone = "default",
  className,
  containerClassName,
  children,
  ...props
}: SectionProps) {
  return (
    <section id={id} className={cn("py-section", toneClasses[tone], className)} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
