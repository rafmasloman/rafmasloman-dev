import Image from "next/image";
import { BiCheck } from "react-icons/bi";

import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

import { ABOUT_CONTENT } from "../data/about";

export function AboutSection() {
  const { eyebrow, title, titleHighlight, introduction, capabilities, illustration } =
    ABOUT_CONTENT;

  return (
    <section id="about" aria-labelledby="about-heading">
      <Container className="grid items-center gap-10 lg:grid-cols-[minmax(0,520fr)_minmax(0,500fr)] lg:gap-x-15">
        <Reveal trigger="inView" className="mx-auto w-full max-w-130">
          {/* Crop matches the design frame, which zooms past the illustration's white margins. */}
          <div className="relative aspect-[520/367] overflow-hidden">
            <Image
              src={illustration.src}
              alt={illustration.alt}
              width={illustration.width}
              height={illustration.height}
              sizes="(min-width: 1024px) 582px, 112vw"
              className="absolute top-[-12.63%] left-[-4.35%] h-[126.73%] w-[111.8%] max-w-none"
            />
          </div>
        </Reveal>

        <div>
          <Reveal trigger="inView" delay={0.08}>
            <SectionHeading
              id="about-heading"
              eyebrow={eyebrow}
              title={
                <>
                  {title} <span className="text-primary lg:block">{titleHighlight}</span>
                </>
              }
              description={introduction}
              className="md:gap-5"
            />
          </Reveal>

          <Reveal trigger="inView" delay={0.16}>
            <ul className="mt-8 flex flex-col gap-1.25 md:mt-10">
              {capabilities.map((capability) => (
                <li key={capability} className="flex items-center gap-4 p-2.5 font-medium">
                  <BiCheck
                    aria-hidden="true"
                    className="size-5 shrink-0 rounded-full bg-secondary text-foreground"
                  />
                  {capability}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
