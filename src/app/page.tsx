import { ContactSection } from "@/features/contact";
import { ExperienceSection } from "@/features/experience";
import { AboutSection, HeroSection, WhyHireMeSection } from "@/features/home";
import { ProjectShowcaseSection } from "@/features/projects";
import { TechStackSection } from "@/features/tech-stack";

export default function HomePage() {
  return (
    <main className="flex-1">
      <HeroSection />
      <div className="flex flex-col gap-section py-section">
        <ProjectShowcaseSection />
        <AboutSection />
        <TechStackSection />
        <ExperienceSection />
        <WhyHireMeSection />
        <ContactSection />
      </div>
    </main>
  );
}
