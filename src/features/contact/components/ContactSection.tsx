import { FaEnvelope } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";

import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/lib/constants";

import { CONTACT_CONTENT } from "../data/contact";

const profileLinks = SOCIAL_LINKS.filter((link) => link.platform !== "email");

export function ContactSection() {
  const { eyebrow, title, description, ctaLabel } = CONTACT_CONTENT;
  const mailto = `mailto:${SITE_CONFIG.email}`;

  return (
    <section id="contact" aria-labelledby="contact-heading" className="lg:mt-7.5">
      <Container>
        <Reveal
          trigger="inView"
          className="surface-primary flex flex-col gap-8 rounded-[clamp(1.75rem,1.4rem+1.5vw,2.25rem)] p-6 sm:p-9 md:flex-row md:items-center md:justify-between"
        >
          <div className="flex max-w-110 flex-col gap-3.25 leading-[1.4]">
            <p className="font-bold uppercase">{eyebrow}</p>
            <h2
              id="contact-heading"
              className="text-[clamp(1.5rem,1.2rem+1.3vw,2rem)] leading-[1.4] font-bold text-wrap"
            >
              {title}
            </h2>
            <p className="max-w-102.5">{description}</p>

            <ul className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-3 text-primary-foreground/85">
              <li className="w-full sm:w-auto">
                <a
                  href={mailto}
                  className="inline-flex items-center gap-2 rounded-sm transition-colors hover:text-secondary"
                >
                  <FaEnvelope aria-hidden="true" className="size-4 shrink-0" />
                  {SITE_CONFIG.email}
                </a>
              </li>
              {profileLinks.map(({ platform, label, href, icon: Icon }) => (
                <li key={platform}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (opens in a new tab)`}
                    className="inline-flex rounded-sm transition-colors hover:text-secondary"
                  >
                    <Icon aria-hidden="true" className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <Button
            asChild
            variant="soft"
            className="h-14 w-full shrink-0 rounded-[1rem] px-10 font-bold sm:w-45"
          >
            <a href={mailto}>
              {ctaLabel}
              <FiArrowRight aria-hidden="true" className="size-5" />
            </a>
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
