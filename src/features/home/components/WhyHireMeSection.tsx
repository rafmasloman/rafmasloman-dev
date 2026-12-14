import Image from "next/image";

import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/shared/Reveal";

import { HIRE_REASON_IMAGE_SIZE, WHY_HIRE_ME_CONTENT, hireReasons } from "../data/why-hire-me";

export function WhyHireMeSection() {
  const { eyebrow, title, titleHighlight, description, illustration } = WHY_HIRE_ME_CONTENT;

  return (
    <section id="why-hire-me" aria-labelledby="why-hire-me-heading">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <Reveal trigger="inView" className="flex max-w-125 flex-col gap-3 md:gap-5">
            <div className="flex items-center gap-4">
              <p className="text-eyebrow text-primary uppercase">{eyebrow}</p>
              <span aria-hidden="true" className="h-1.25 w-20 bg-secondary" />
            </div>
            <h2 id="why-hire-me-heading" className="text-heading text-foreground">
              {title} <span className="text-primary lg:block">{titleHighlight}</span>
            </h2>
            <p className="text-body leading-[1.4] font-medium text-muted-foreground">
              {description}
            </p>
          </Reveal>

          <Reveal trigger="inView" delay={0.1} className="w-full max-w-106 shrink-0 self-center md:w-2/5 md:self-start">
            <Image
              src={illustration.src}
              alt=""
              width={illustration.width}
              height={illustration.height}
              sizes="(min-width: 768px) 424px, 100vw"
              className="h-auto w-full"
            />
          </Reveal>
        </div>

        <ol className="mt-10 grid gap-x-7 gap-y-12 sm:grid-cols-2 md:mt-12.5 lg:grid-cols-4">
          {hireReasons.map((reason, index) => (
            <li key={reason.title}>
              <Reveal trigger="inView" delay={index * 0.08} className="flex flex-col">
                <div className="relative aspect-[250/215] w-full overflow-hidden">
                  <Image
                    src={reason.image.src}
                    alt={reason.image.alt}
                    width={HIRE_REASON_IMAGE_SIZE}
                    height={HIRE_REASON_IMAGE_SIZE}
                    sizes="(min-width: 1024px) 460px, (min-width: 640px) 90vw, 180vw"
                    className="absolute max-w-none"
                    style={{
                      width: `${reason.image.crop.width}%`,
                      height: `${reason.image.crop.height}%`,
                      left: `${reason.image.crop.left}%`,
                      top: `${reason.image.crop.top}%`,
                    }}
                  />
                </div>

                <div className="mt-5 flex flex-col gap-5">
                  <h3 className="max-w-52.5 text-lg leading-[1.4] font-extrabold text-foreground">
                    <span className="text-primary">{String(index + 1).padStart(2, "0")}.</span>{" "}
                    {reason.title}
                  </h3>
                  <span aria-hidden="true" className="h-1.25 w-12.5 bg-secondary" />
                  <p className="leading-[1.4] font-medium text-foreground">{reason.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
