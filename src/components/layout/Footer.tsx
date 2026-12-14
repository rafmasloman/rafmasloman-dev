import { Logo } from "@/components/shared/Logo";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/lib/constants";
import { getCurrentYearMonth } from "@/lib/date";

import { Container } from "./Container";

const profileLinks = SOCIAL_LINKS.filter((link) => link.platform !== "email");

export async function Footer() {
  const [year] = (await getCurrentYearMonth()).split("-");

  return (
    <footer className="pt-8 pb-12">
      <Container className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex max-w-44 flex-col gap-2.5">
          <Logo tone="dark" />
          <p className="leading-[1.4] font-medium text-muted-foreground">{SITE_CONFIG.tagline}</p>
        </div>

        <div className="flex flex-col gap-4 sm:items-end">
          <ul className="flex items-center gap-5">
            {profileLinks.map(({ platform, label, href, icon: Icon }) => (
              <li key={platform}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} (opens in a new tab)`}
                  className="inline-flex rounded-sm text-foreground transition-colors hover:text-primary"
                >
                  <Icon aria-hidden="true" className="size-6" />
                </a>
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted-foreground">
            © {year} {SITE_CONFIG.author}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
