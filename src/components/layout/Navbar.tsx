"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { FiMenu, FiX } from "react-icons/fi";

import { DownloadCVButton } from "@/components/shared/DownloadCVButton";
import { Logo } from "@/components/shared/Logo";
import { useActiveSection } from "@/hooks/use-active-section";
import { NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";

import { Container } from "./Container";

const SECTION_IDS = NAV_ITEMS.flatMap((item) => (item.sectionId ? [item.sectionId] : []));
const MOBILE_MENU_ID = "mobile-navigation";
const DESKTOP_QUERY = "(min-width: 48rem)";

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

const getIsScrolled = () => window.scrollY > 16;
const getIsScrolledOnServer = () => false;

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isScrolled = useSyncExternalStore(subscribeToScroll, getIsScrolled, getIsScrolledOnServer);
  const activeSectionId = useActiveSection(SECTION_IDS, isHome);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const isSolid = isScrolled || isMenuOpen || !isHome;
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const desktopQuery = window.matchMedia(DESKTOP_QUERY);
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    desktopQuery.addEventListener("change", handleViewportChange);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      desktopQuery.removeEventListener("change", handleViewportChange);
    };
  }, [isMenuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 text-primary-foreground transition-[background-color,box-shadow] duration-300 [--ring:var(--secondary)]",
        isSolid ? "bg-primary/95 shadow-float backdrop-blur-md" : "bg-transparent",
      )}
    >
      <Container>
        <nav
          aria-label="Main"
          className={cn(
            "flex items-center justify-between gap-6 transition-[padding] duration-300",
            isSolid ? "py-3" : "pt-6 pb-3 md:pt-12.5",
          )}
        >
          <Logo />

          <ul className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = item.sectionId === activeSectionId;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    data-active={isActive}
                    className="relative rounded-sm py-1 text-base font-medium text-primary-foreground/80 transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-secondary after:transition-transform after:duration-300 hover:text-primary-foreground data-[active=true]:text-primary-foreground data-[active=true]:after:scale-x-100"
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <DownloadCVButton className="hidden md:inline-flex" />

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls={MOBILE_MENU_ID}
            onClick={() => setIsMenuOpen((open) => !open)}
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg transition-colors hover:bg-primary-foreground/10 md:hidden"
          >
            {isMenuOpen ? (
              <FiX aria-hidden="true" className="size-6" />
            ) : (
              <FiMenu aria-hidden="true" className="size-6" />
            )}
          </button>
        </nav>
      </Container>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id={MOBILE_MENU_ID}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="border-t border-primary-foreground/15 md:hidden"
          >
            <Container className="flex flex-col gap-4 pt-3 pb-6">
              <ul className="flex flex-col">
                {NAV_ITEMS.map((item) => {
                  const isActive = item.sectionId === activeSectionId;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeMenu}
                        aria-current={isActive ? "location" : undefined}
                        className={cn(
                          "flex items-center justify-between rounded-lg px-3 py-3 text-lg font-medium transition-colors hover:bg-primary-foreground/10",
                          isActive ? "text-secondary" : "text-primary-foreground",
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <DownloadCVButton className="w-full" onClick={closeMenu} />
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
