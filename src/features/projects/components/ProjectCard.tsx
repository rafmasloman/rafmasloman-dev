import Image from "next/image";
import Link from "next/link";
import { BsArrowRightCircle } from "react-icons/bs";

import { TechBadge } from "@/features/tech-stack/components/TechBadge";
import { cn } from "@/lib/utils";

import type { Project } from "../types/project";

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  const { slug, title, shortTitle, thumbnail, technologies } = project;

  return (
    <Link
      href={`/projects/${slug}`}
      className={cn(
        "group relative block overflow-hidden rounded-[1.875rem] bg-background shadow-card transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-card-hover",
        className,
      )}
    >
      <div className="relative aspect-square">
        <Image
          src={thumbnail.src}
          alt={thumbnail.alt}
          fill
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 rounded-b-[1.875rem] border-t border-border bg-background px-6 py-3 xl:px-9">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg leading-[1.4] font-semibold text-foreground">
            {shortTitle ?? title}
          </h3>
          <BsArrowRightCircle
            aria-hidden="true"
            className="size-5.5 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-0.5"
          />
        </div>

        <ul aria-label="Technologies" className="flex items-center justify-between gap-2">
          {technologies.map((id) => (
            <li key={id} className="flex">
              <TechBadge id={id} variant="tag" />
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
