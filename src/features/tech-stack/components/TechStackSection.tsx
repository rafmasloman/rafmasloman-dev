import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

import { technologies } from "../data/technologies";
import { TechBadge } from "./TechBadge";

export function TechStackSection() {
  return (
    <section id="tech-stack" aria-labelledby="tech-stack-heading">
      <Container>
        <Reveal trigger="inView">
          <SectionHeading
            id="tech-stack-heading"
            eyebrow="Techstack"
            title="Tools & Technologies"
            className="md:gap-5"
          />
        </Reveal>

        <Reveal trigger="inView" delay={0.1}>
          <ul
            aria-label="Technologies"
            className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:mt-12.5 lg:grid-cols-[repeat(5,auto)] lg:justify-between lg:gap-x-6 lg:gap-y-7.5 xl:grid-cols-[repeat(7,auto)] xl:gap-x-4"
          >
            {technologies.map((technology) => (
              <li key={technology.id} className="grid">
                <TechBadge id={technology.id} className="lg:min-w-30" />
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
