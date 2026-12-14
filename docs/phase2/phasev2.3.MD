# Phase 2.2 — Complete Remaining Homepage Sections Using Figma MCP

Act as a Senior Frontend Engineer and UI Implementation Specialist.

We are continuing the development of my personal portfolio website, Rafdev.

The Navbar and Hero Section have already been implemented using Figma MCP.

Now I want you to implement ALL remaining sections of the homepage based on the actual Figma designs.

## 1. Source of Truth

Before implementation, read and understand:

- `portfolio-requirements.md` — Master project requirements.
- Existing source code and project architecture.
- Existing Navbar and Hero implementations.
- The connected Figma design through Figma MCP.

Use `portfolio-requirements.md` as the primary source of truth for:
- Personal information.
- Project information.
- Professional experience.
- Technology stack.
- Design direction.
- Architecture.
- Technical requirements.

Use Figma as the source of truth for visual implementation.

Do not invent missing content or change established requirements without asking.

## 2. Figma MCP Instructions

Use the connected Figma MCP server to inspect the landing page designs.

Figma Design URL:

Full Design : https://www.figma.com/design/FFbIhknNYuuUUdZGadi0k9/Template-Content?node-id=1101-2&p=f&t=sj7PsIlchN5yGBrO-0
Selection Project : https://www.figma.com/design/FFbIhknNYuuUUdZGadi0k9/Template-Content?node-id=2102-417&t=sj7PsIlchN5yGBrO-0
About Me : https://www.figma.com/design/FFbIhknNYuuUUdZGadi0k9/Template-Content?node-id=2102-437&t=sj7PsIlchN5yGBrO-0
Tech Stack Tools & Technologies : https://www.figma.com/design/FFbIhknNYuuUUdZGadi0k9/Template-Content?node-id=2102-438&t=sj7PsIlchN5yGBrO-0
Work Experience : https://www.figma.com/design/FFbIhknNYuuUUdZGadi0k9/Template-Content?node-id=2102-446&t=sj7PsIlchN5yGBrO-0
Contact Me : https://www.figma.com/design/FFbIhknNYuuUUdZGadi0k9/Template-Content?node-id=2082-892&t=sj7PsIlchN5yGBrO-0
Footer : https://www.figma.com/design/FFbIhknNYuuUUdZGadi0k9/Template-Content?node-id=2102-447&t=sj7PsIlchN5yGBrO-0

Inspect all remaining landing page sections:

1. Project Showcase.
2. About Me.
3. Tech Stack.
4. Work Experience.
5. Contact CTA.
6. Footer.

For each section:

- Inspect the actual Figma frame and its node structure.
- Retrieve design context using Figma MCP.
- Analyze dimensions, spacing, padding, margins, typography, colors, border radius, shadows, and component hierarchy.
- Inspect reusable components and design variables.
- Retrieve available image and illustration assets.
- Identify desktop and mobile layouts if available.
- Understand how each section relates to the overall landing page.

Important:

- Do not rely solely on screenshots when structured Figma design context is available.
- Do not approximate the design if exact properties can be retrieved.
- Do not redesign or reinterpret the Figma design.
- Do not use generic stock images as substitutes for actual design assets.
- If a Figma asset cannot be retrieved, explain the limitation and use a clearly identified placeholder.

## 3. Existing Implementation — Preserve

Navbar and Hero Section are already implemented.

Before coding:

1. Inspect their existing components.
2. Understand their styling and responsive behavior.
3. Identify existing shared components and design tokens.
4. Reuse existing implementations where appropriate.

Do not:
- Rebuild Navbar.
- Rebuild Hero Section.
- Change their layout or styling unnecessarily.
- Duplicate existing components.
- Break existing navigation or interactions.

Only modify existing components if there is a genuine integration issue.

## 4. Implementation Tasks

### A. Project Showcase

Implement the Project Showcase section.

Use the following projects from the master requirements:

1. Bangi Cafe Ledger.
2. CNGR Site Monitoring System.
3. Kartjis.id.
4. Pegadaian Financial Modelling.

Requirements:

- Follow the actual Figma design.
- Use real project assets where available.
- Display project thumbnails.
- Display project titles.
- Display technology tags.
- Include navigation indicators.
- Make the entire card clickable.
- Implement hover interactions according to the design.
- Add the View All Projects button.
- Use centralized project data.

Do not add lengthy descriptions inside project cards.

### B. About Me

Implement the About Me section based on Figma.

Use the content defined in `portfolio-requirements.md`.

Introduction:

"I'm a Fullstack Engineer who enjoys turning business needs into reliable, user-friendly, and maintainable software. I care about the bigger picture — from the problem, the solution, to the impact it brings."

Core capabilities:

- Fullstack Development (Frontend & Backend).
- System Design & Integration.
- Cross-functional Collaboration.
- End-to-End Software Delivery.

Requirements:

- Follow the Figma layout and visual hierarchy.
- Use the actual available illustrations or visual assets.
- Maintain proper text readability.
- Avoid generic stock photos of people.

### C. Tech Stack

Implement the Tech Stack section.

Use the technologies defined in the master requirements.

Categories:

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

- Follow the Figma design.
- Use React Icons exclusively.
- Use `react-icons/si` for technology logos where available.
- Use consistent icon sizing.
- Organize technologies by category.
- Do not use skill percentage indicators.
- Keep the technology data centralized.

### D. Work Experience

Implement the Work Experience section.

Use the following verified experience information:

1. PT Pegadaian (via PT Pesonna Optima Jasa)
   - Software Engineer / Fullstack Engineer (Contract).
   - November 2024 – Present.

2. Kartjis.id
   - Software Engineer – Frontend.
   - January 2024 – August 2024.

3. Bangi Cafe Sunset
   - Fullstack Engineer (Freelance / Project-based).
   - August 2024 – December 2024.

4. Bangkit Academy
   - Cloud Computing Mentor.
   - February 2023 – July 2023.

Requirements:

- Follow the Figma timeline design.
- Use reusable experience components.
- Maintain consistent spacing and typography.
- Do not invent achievements or metrics.

### E. Contact CTA

Implement the Contact CTA section.

Heading:

"Have a project or opportunity in mind?"

Description:

"I'm open to new opportunities, collaborations, or interesting projects. Let's build something great together."

Include:

- Get in Touch button.
- Email contact.
- LinkedIn.
- GitHub.

Requirements:

- Follow the actual Figma design.
- Make links functional.
- Use existing profile information where available.
- Do not invent email addresses or social media URLs.

### F. Footer

Implement the Footer section.

Include:

- Rafdev logo.
- Tagline: "Software Engineering for Real Business Impact."
- LinkedIn.
- GitHub.
- Dynamic copyright year.

Follow the Figma design and maintain consistency with the existing Navbar.

## 5. Architecture Requirements

Follow the existing Feature-oriented architecture.

Expected feature ownership:

- `features/home/` — Homepage section composition.
- `features/projects/` — Project showcase components and project data.
- `features/experience/` — Experience timeline and data.
- `features/tech-stack/` — Technology categories and components.
- `features/contact/` — Contact CTA components.

Global components should remain inside `src/components/`.

Important:

- Reuse existing components.
- Keep components modular.
- Keep data separated from JSX.
- Use strongly typed TypeScript props.
- Use Server Components by default.
- Use Client Components only when necessary.
- Avoid unnecessary abstractions and duplicated logic.

## 6. Technology Requirements

Follow the established project stack:

- Next.js App Router.
- TypeScript.
- Tailwind CSS v4.
- shadcn/ui where appropriate.
- React Icons exclusively.
- Motion for animations.

Do not introduce alternative frameworks or icon libraries.

## 7. Visual Quality and Responsive Implementation

The implementation must closely match the Figma designs.

Pay attention to:

- Exact section spacing.
- Container width.
- Typography scale.
- Font weight.
- Color palette.
- Background colors.
- Card proportions.
- Border radius.
- Shadows.
- Image aspect ratios.
- Alignment.
- Responsive behavior.

For responsive implementation:

- Inspect mobile Figma frames if available.
- Do not simply scale down desktop layouts.
- Adapt columns, spacing, typography, and component arrangements.
- Prevent horizontal overflow.

Animations should be subtle and consistent with the existing Hero implementation.

Respect `prefers-reduced-motion`.

## 8. Integration and Quality Assurance

After implementing all sections:

1. Integrate them into the existing homepage.
2. Verify the order of all sections.
3. Verify Navbar anchor navigation.
4. Verify project card navigation.
5. Verify contact links.
6. Verify all images and assets load correctly.
7. Check desktop, tablet, and mobile layouts.
8. Compare the browser output against Figma.
9. Fix visual inconsistencies.
10. Run TypeScript checks, linting, and production build.

Do not break the existing Navbar and Hero implementation.

## 9. Execution Workflow

Execute the implementation in this order:

1. Inspect all remaining Figma frames.
2. Inspect existing source code and components.
3. Create a short implementation plan.
4. Implement Project Showcase.
5. Implement About Me.
6. Implement Tech Stack.
7. Implement Work Experience.
8. Implement Contact CTA.
9. Implement Footer.
10. Integrate everything into the homepage.
11. Perform visual and functional reviews.

Do not implement `/projects` or `/projects/[slug]` in this phase.

After completion, provide:

- Summary of implemented sections.
- List of created and modified files.
- Assets retrieved from Figma.
- Any missing assets or information.
- TypeScript, lint, and build results.
- Any remaining visual differences compared to Figma.

The goal is to complete the entire landing page while preserving the existing Navbar and Hero implementation.