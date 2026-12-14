import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { getCurrentYearMonth } from "@/lib/date";

import { formatExperienceDuration, getFeaturedExperiences } from "../lib/experience-utils";
import { ExperienceItem } from "./ExperienceItem";

export async function ExperienceSection() {
  const duration = formatExperienceDuration(await getCurrentYearMonth());
  const experiences = getFeaturedExperiences();

  return (
    <section id="experience" aria-labelledby="experience-heading" className="lg:mt-4.5">
      <Container>
        <Reveal
          trigger="inView"
          className="rounded-[clamp(2rem,1.2rem+3vw,3.125rem)] border border-border-strong bg-muted px-5 pt-10 pb-10 sm:px-10 lg:px-17.5 lg:pt-12.75 lg:pb-11"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <SectionHeading id="experience-heading" eyebrow="Experience" title="Work Experience" />
            <p className="self-start rounded-[1rem] border border-border-strong bg-[color-mix(in_oklab,var(--secondary)_14%,var(--background))] px-4 py-2.5 leading-[1.4] font-medium text-foreground sm:mt-5">
              {duration}
            </p>
          </div>

          <ol className="mt-10 flex flex-col gap-14">
            {experiences.map((experience) => (
              <ExperienceItem key={experience.id} experience={experience} />
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
}
