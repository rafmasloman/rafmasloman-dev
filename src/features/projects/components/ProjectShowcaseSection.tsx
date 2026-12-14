import Link from "next/link";
import { FiExternalLink } from "react-icons/fi";

import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";

import { PROJECT_SHOWCASE_CONTENT } from "../data/showcase";
import { getFeaturedProjects } from "../lib/project-utils";
import { ProjectCard } from "./ProjectCard";

export function ProjectShowcaseSection() {
  const { introTitle, introDescription, eyebrow, title, description, viewAllLabel } =
    PROJECT_SHOWCASE_CONTENT;
  const projects = getFeaturedProjects();

  return (
    <section id="projects" aria-labelledby="projects-heading">
      <Container>
        <Reveal trigger="inView">
          <h2 id="projects-heading" className="text-heading font-bold text-foreground">
            {introTitle}
          </h2>
          <p className="mt-2.5 max-w-155 text-body leading-[1.4] font-medium text-muted-foreground">
            {introDescription}
          </p>
        </Reveal>
      </Container>

      <div className="mt-12 rounded-t-[clamp(2.5rem,1.4rem+4.5vw,4.375rem)] bg-muted pt-section pb-section md:mt-15">
        <Container>
          <Reveal trigger="inView">
            <SectionHeading eyebrow={eyebrow} title={title} description={description} />
          </Reveal>

          <ul className="mt-12 grid gap-6 sm:grid-cols-2 md:mt-17.5 lg:grid-cols-3 lg:gap-8 xl:gap-15">
            {projects.map((project, index) => (
              <li key={project.slug}>
                <Reveal trigger="inView" delay={index * 0.08}>
                  <ProjectCard project={project} />
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal trigger="inView" className="mt-12 flex justify-center md:mt-17.5">
            <Button
              asChild
              variant="outline"
              className="h-14 w-50 rounded-full border-foreground bg-background shadow-[0_4px_5px_rgb(0_0_0/0.15)] hover:border-primary hover:bg-background hover:text-primary"
            >
              <Link href="/projects">
                {viewAllLabel}
                <FiExternalLink aria-hidden="true" className="size-5" />
              </Link>
            </Button>
          </Reveal>
        </Container>
      </div>
    </section>
  );
}
