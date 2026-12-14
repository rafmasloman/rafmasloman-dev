import Link from "next/link";
import { BiMap } from "react-icons/bi";
import { FiArrowRight, FiExternalLink } from "react-icons/fi";
import { MdComputer } from "react-icons/md";

import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/lib/constants";

import { HERO_CONTENT } from "../data/hero";
import { HeroMetrics } from "./HeroMetrics";
import { HeroOrbit } from "./HeroOrbit";

export function HeroSection() {
  const { greeting, headline, headlineHighlight, introduction } = HERO_CONTENT;

  return (
    <section id="home" aria-labelledby="hero-heading" className="surface-primary overflow-hidden">
      <Container className="grid gap-12 pt-32 pb-16 md:pt-40 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-x-8 lg:pt-42">
        <div className="lg:col-start-1 lg:row-start-1">
          <Reveal trigger="mount">
            <p className="text-body-lg">{greeting}</p>
          </Reveal>

          <Reveal trigger="mount" delay={0.08}>
            <h1 id="hero-heading" className="mt-5 max-w-96 text-display">
              <span className="block">{headline}</span>
              <span className="block text-secondary">{headlineHighlight}</span>
            </h1>
          </Reveal>

          <Reveal trigger="mount" delay={0.16}>
            <p className="mt-8 max-w-132.5 text-body leading-[1.45] lg:text-justify">{introduction}</p>
          </Reveal>

          <Reveal trigger="mount" delay={0.24} className="mt-10 grid grid-cols-2 gap-3 sm:flex sm:gap-6 xl:gap-8">
            <Button asChild variant="soft" size="lg" className="font-bold max-sm:px-3 sm:w-50">
              <Link href="/#contact">
                Get in touch
                <FiArrowRight aria-hidden="true" className="size-5" />
              </Link>
            </Button>
            <Button asChild variant="inverse" size="lg" className="max-sm:px-3 sm:w-50">
              <Link href="/#projects">
                View Projects
                <FiExternalLink aria-hidden="true" className="size-5" />
              </Link>
            </Button>
          </Reveal>

          <Reveal trigger="mount" delay={0.32}>
            <ul className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-1">
              <li className="flex items-center gap-2.5 py-2.5">
                <BiMap aria-hidden="true" className="size-4.5 shrink-0" />
                {SITE_CONFIG.location}
              </li>
              <li aria-hidden="true" className="hidden h-5 w-px bg-primary-foreground/30 sm:block" />
              <li className="flex items-center gap-2.5 py-2.5">
                <MdComputer aria-hidden="true" className="size-4.5 shrink-0" />
                {SITE_CONFIG.availability}
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal trigger="mount" delay={0.4} className="lg:col-span-2 lg:row-start-2">
          <HeroMetrics />
        </Reveal>

        <HeroOrbit className="justify-self-center lg:col-start-2 lg:row-start-1 lg:mt-14 lg:justify-self-end xl:mr-7.5" />
      </Container>
    </section>
  );
}
