# Build Rafdev — Modern Fullstack Software Engineer Portfolio

Act as a Senior Frontend Engineer, Software Architect, and UI/UX Designer.

I want you to build a professional personal portfolio website for **Rafly Ramdhani Putra**, a Software Engineer specializing in Fullstack Development.

I have attached a screenshot named `Landing Page.png`. Use this screenshot as the primary visual reference for the entire website.

The goal is to create a polished, modern, minimalist, and professional portfolio that attracts recruiters, hiring managers, and potential clients.

The website should communicate my ability to design, build, integrate, and deliver software solutions that solve real business problems.

---

# 1. Technology Stack

Use the following technologies:

- Next.js with App Router.
- TypeScript.
- Tailwind CSS v4.
- shadcn/ui for selected reusable UI components.
- React Icons for ALL icons.
- Motion (Framer Motion) for animations.
- Next.js Image for image optimization.

Important technology requirements:

- Use React Icons instead of Lucide React.
- Use icons from appropriate React Icons collections, such as Simple Icons (`react-icons/si`) for technology logos, Font Awesome (`react-icons/fa`) for social and general icons, and Bootstrap Icons (`react-icons/bs`) where appropriate.
- Do not mix multiple icon libraries unnecessarily.
- Use Server Components by default.
- Use Client Components only when interactivity is required.
- Use strongly typed TypeScript interfaces.
- Follow clean code and maintainable architecture.
- Avoid unnecessary dependencies and overengineering.

---

# 2. Project Architecture — Feature-Oriented Structure

Use a **Feature-oriented architecture combined with Next.js App Router**.

Organize the project based on feature responsibilities rather than putting every component into a single global components folder.

The architecture should be modular, maintainable, scalable, and easy to understand.

Use this recommended structure:

```text
rafdev-portfolio/
│
├── public/
│   ├── images/
│   │   ├── profile/
│   │   ├── projects/
│   │   │   ├── bangi-cafe/
│   │   │   ├── pegadaian/
│   │   │   ├── kartjis/
│   │   │   └── cngr/
│   │   └── about/
│   │
│   ├── files/
│   │   └── rafly-cv.pdf
│   │
│   ├── icons/
│   ├── favicon.ico
│   └── og-image.webp
│
├── src/
│   │
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── not-found.tsx
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   │
│   │   └── projects/
│   │       ├── page.tsx
│   │       └── [slug]/
│   │           └── page.tsx
│   │
│   ├── features/
│   │   │
│   │   ├── home/
│   │   │   ├── components/
│   │   │   │   ├── HeroSection.tsx
│   │   │   │   ├── ProjectShowcase.tsx
│   │   │   │   ├── AboutSection.tsx
│   │   │   │   ├── TechStackSection.tsx
│   │   │   │   ├── ExperienceSection.tsx
│   │   │   │   └── ContactSection.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── projects/
│   │   │   ├── components/
│   │   │   │   ├── ProjectCard.tsx
│   │   │   │   ├── ProjectGrid.tsx
│   │   │   │   ├── ProjectHeader.tsx
│   │   │   │   ├── ProjectOverview.tsx
│   │   │   │   ├── ProjectGallery.tsx
│   │   │   │   ├── ProjectChallenge.tsx
│   │   │   │   └── ProjectNavigation.tsx
│   │   │   ├── data/
│   │   │   │   └── projects.ts
│   │   │   ├── types/
│   │   │   │   └── project.ts
│   │   │   ├── lib/
│   │   │   │   └── project-utils.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── experience/
│   │   │   ├── components/
│   │   │   │   ├── ExperienceTimeline.tsx
│   │   │   │   └── ExperienceItem.tsx
│   │   │   ├── data/
│   │   │   │   └── experience.ts
│   │   │   ├── types/
│   │   │   │   └── experience.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── tech-stack/
│   │   │   ├── components/
│   │   │   │   ├── TechStackGrid.tsx
│   │   │   │   └── TechBadge.tsx
│   │   │   ├── data/
│   │   │   │   └── technologies.ts
│   │   │   └── index.ts
│   │   │
│   │   └── contact/
│   │       ├── components/
│   │       │   └── ContactCTA.tsx
│   │       └── index.ts
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Container.tsx
│   │   │
│   │   ├── shared/
│   │   │   ├── SectionHeading.tsx
│   │   │   ├── SocialLinks.tsx
│   │   │   └── DownloadCVButton.tsx
│   │   │
│   │   └── ui/
│   │       └── shadcn-components/
│   │
│   ├── hooks/
│   │   └── use-active-section.ts
│   │
│   ├── lib/
│   │   ├── utils.ts
│   │   ├── constants.ts
│   │   └── metadata.ts
│   │
│   └── types/
│       └── index.ts
│
├── .env.example
├── .gitignore
├── components.json
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

Architecture principles:

1. Each feature must own its related components, data, types, and utilities where applicable.
2. Keep globally reusable components inside `src/components/`.
3. Avoid putting feature-specific components inside the global components directory.
4. Keep project data inside `features/projects/data/projects.ts`.
5. Keep experience data inside `features/experience/data/experience.ts`.
6. Keep technology data inside `features/tech-stack/data/technologies.ts`.
7. Use barrel exports (`index.ts`) where they improve readability.
8. Avoid circular dependencies.
9. Keep components focused on a single responsibility.
10. Do not create unnecessary folders for components that are only used once.

The `app/` directory should focus on routing and page composition, while the `features/` directory should contain the actual feature implementation.

---

# 3. Design Direction

Follow the attached `Landing Page.png` as the primary visual reference.

Design style:

- Modern minimalist.
- Professional personal branding.
- Clean and spacious layouts.
- Strong typography hierarchy.
- Rounded cards.
- Subtle shadows.
- Soft background accents.
- Consistent spacing.
- Smooth and restrained animations.

Color palette:

- Primary: #4542DE.
- Secondary: #B7FF70.
- Main background: #FFFFFF.
- Secondary background: #F4F3FF.
- Primary text: #100E28.
- Secondary text: #7A7A80.

Typography:

- Inter Tight.
- Strong and bold headings.
- Readable body text.
- Consistent font sizing.

Avoid:

- Excessive gradients.
- Excessive glassmorphism.
- Unnecessary decorative elements.
- Oversized animations.
- Generic AI-generated portfolio aesthetics.

The final result should look like a real professional software engineer's portfolio, not a generic template.

---

# 4. Website Sections

## A. Navbar

Create a navigation bar containing:

- Rafdev logo (minimalist R symbol + Rafdev).
- Home.
- Experience.
- Projects.
- Contact.
- Download CV button.

Requirements:

- Sticky navigation.
- Smooth scroll.
- Subtle background treatment on scroll.
- Responsive mobile navigation.
- Functional navigation links.
- Download CV points to `/files/rafly-cv.pdf`.

## B. Hero Section

Create a two-column layout.

Left side:

Greeting:
"Hi, I'm Rafly Ramdhani"

Main headline:

"Engineering Solutions Beyond Code."

Highlight "Beyond Code." using lime green.

Introduction:

"I'm a Software Engineer who bridges business needs and technology. I turn business requirements into practical software solutions — from understanding workflows and designing system architecture to choosing the right technology stack and infrastructure."

Buttons:

- Get in Touch.
- View Projects.

Additional information:

- Jakarta, Indonesia.
- Open to Remote Opportunities.

Professional metrics:

- Projects Delivered.
- Companies.
- Technologies Used.

Only display accurate and verifiable numbers.

Right side:

- Professional profile photo.
- Circular orbital layout.
- Business Understanding.
- System Design & Architecture.
- End-to-End Engineering.
- Technology & Infrastructure.

Use subtle motion animations for orbital elements.

## C. Project Showcase

Heading:

"What I've Been Working On"

Subtitle:

"A selection of real projects where I design, build, and deliver digital solutions that solve business needs."

Showcase four projects:

1. Bangi Cafe Ledger.
2. CNGR Site Monitoring System.
3. Kartjis.id.
4. Pegadaian Financial Modelling.

Each card must contain:

- Project thumbnail.
- Project title.
- Technology tags.
- Navigation arrow.

Requirements:

- Entire card clickable.
- Clean card design.
- Rounded corners.
- Subtle hover effects.
- No lengthy project descriptions inside cards.
- Add View All Projects button.

Use real project screenshots when provided. Do not generate fake screenshots of existing company applications.

## D. Project Detail Pages

Implement dynamic routing:

`/projects/[slug]`

Each detail page should include:

1. Project overview.
2. Business background.
3. Problem statement.
4. Objectives and solutions.
5. My role and responsibilities.
6. Technical architecture.
7. Technologies used.
8. Key features.
9. Technical challenges.
10. Engineering decisions.
11. Project screenshots.
12. Previous and next project navigation.

Use reusable components from the projects feature.

The content must focus on technical contributions and business impact.

Do not invent confidential information or claim responsibilities that I did not perform.

## E. About Me

Heading:

"Building Software that solves real problems."

Highlight "real problems" with the primary accent color.

Introduction:

"I'm a Fullstack Engineer who enjoys turning business needs into reliable, user-friendly, and maintainable software. I care about the bigger picture — from the problem, the solution, to the impact it brings."

Core capabilities:

- Fullstack Development (Frontend & Backend).
- System Design & Integration.
- Cross-functional Collaboration.
- End-to-End Software Delivery.

Use a modern software engineering visual on the left side.

Do not use generic stock photos of people.

## F. Tech Stack

Heading:

"Tools & Technologies"

Organize technologies into categories.

Frontend:
- React.
- Next.js.
- Vue.js.
- Nuxt.js.
- TypeScript.

Backend:
- Golang.
- Node.js.
- Express.js.
- NestJS.
- Python.
- PHP.
- Laravel.

Database:
- PostgreSQL.
- MySQL.
- Redis.
- Google BigQuery.

DevOps & Tools:
- Git.
- GitHub.
- GitLab.
- Docker.
- Jenkins.
- Red Hat.
- Podman.

Requirements:

- Use React Icons with recognizable technology logos.
- Use `react-icons/si` for Simple Icons where available.
- Use a suitable alternative from React Icons when an official icon is unavailable.
- Consistent icon sizing.
- Clean bordered technology chips.
- No fake skill percentage indicators.

## G. Work Experience

Create a modern vertical timeline.

Experience:

1. PT Pegadaian (via PT Pesonna Optima Jasa)
   - Software Engineer / Fullstack Engineer (Contract)
   - November 2024 – Present.

2. Kartjis.id
   - Software Engineer – Frontend
   - January 2024 – August 2024.

3. Bangi Cafe Sunset
   - Fullstack Engineer (Freelance / Project-based)
   - August 2024 – December 2024.

4. Bangkit Academy
   - Cloud Computing Mentor
   - February 2023 – July 2023.

Use a clean vertical timeline with subtle visual indicators.

Do not invent employment achievements or metrics.

## H. Contact CTA

Heading:

"Have a project or opportunity in mind?"

Description:

"I'm open to new opportunities, collaborations, or interesting projects. Let's build something great together."

Include:

- Get in Touch button.
- Email contact.
- LinkedIn.
- GitHub.

## I. Footer

Include:

- Rafdev logo.
- "Software Engineering for Real Business Impact."
- LinkedIn.
- GitHub.
- Dynamic copyright year.

---

# 5. Responsive Design

Ensure the website works properly on:

- Desktop.
- Tablet.
- Mobile.

Do not simply shrink the desktop design.

Create appropriate mobile layouts with:

- Responsive navigation.
- Adjusted hero composition.
- Proper image sizing.
- Single-column project cards where appropriate.
- Readable typography.
- Consistent spacing.

---

# 6. Animation and Interactions

Use Motion for:

- Hero entrance animation.
- Scroll reveal.
- Project card hover interactions.
- Button transitions.
- Orbital animation.
- Subtle section transitions.

Keep animations lightweight and professional.

Respect `prefers-reduced-motion`.

---

# 7. SEO and Performance

Implement:

- Next.js metadata.
- SEO title and description.
- Open Graph metadata.
- Sitemap.
- Robots.txt.
- Semantic HTML.
- Optimized images.
- Appropriate loading strategies.
- Avoid unnecessary client-side JavaScript.
- Avoid layout shifts.

---

# 8. Development Workflow

Before coding:

1. Inspect the existing repository.
2. Understand the current dependencies and configurations.
3. Check whether the project already uses Next.js App Router and Tailwind CSS v4.
4. Do not overwrite existing working configurations unnecessarily.
5. Present a short implementation plan.
6. Establish the feature-oriented folder structure.
7. Install only the required dependencies.
8. Implement the website section by section.
9. Verify responsive behavior.
10. Run TypeScript checks, linting, and production build.

Important instructions:

- Do not implement everything as one large component.
- Do not put all project data directly inside JSX.
- Do not duplicate components across features.
- Do not use Lucide React. Use React Icons exclusively for icons.
- Do not invent project details, achievements, or statistics.
- If an image or asset is unavailable, create a clearly identified placeholder and tell me what needs replacement.
- Keep the code clean and production-ready.

---

# FINAL EXPECTATION

Build a polished portfolio that follows the visual identity and layout of the attached `Landing Page.png`.

The portfolio should position Rafly Ramdhani Putra as a professional **Software Engineer | Fullstack Engineer** who understands both technical implementation and business requirements.

Prioritize professional credibility, strong project storytelling, visual consistency, responsive design, maintainable architecture, and excellent user experience.