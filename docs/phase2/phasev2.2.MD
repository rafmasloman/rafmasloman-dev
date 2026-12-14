# PHASE 2.2 — NAVBAR & HERO SECTION IMPLEMENTATION

We are now proceeding to Phase 2.2.

Act as a Senior Frontend Engineer and UI/UX Engineer.

Your task is to implement the Navbar and Hero Section of the Rafdev portfolio.

IMPORTANT:
Read and follow the latest `portfolio-requirements.md` and the existing Phase 2.1 design foundation.

The latest requirements document is the single source of truth for content, colors, typography, and design direction.

## 1. Before Implementation

Inspect:

- Existing project structure.
- Existing design tokens and CSS variables.
- Existing global styles.
- Existing reusable UI components.
- Existing Navbar or Hero implementations, if any.
- Available profile images and other assets.

If Figma MCP is connected, inspect the provided Figma frame for Navbar and Hero.

Use Figma as the primary visual reference for layout, positioning, proportions, typography, spacing, and visual details.

Do not invent a different design when the reference is available.

Before coding, provide a short implementation plan.

## 2. Navbar Implementation

Create a responsive Navbar following the requirements.

Content:

- Rafdev logo consisting of a minimalist R symbol and Rafdev text.
- Home.
- Experience.
- Projects.
- Contact.
- Download CV button.

Functional requirements:

- Sticky navigation.
- Smooth scrolling to the corresponding homepage sections.
- Active navigation state where appropriate.
- Subtle background treatment when scrolling.
- Responsive mobile navigation.
- Accessible interactive elements.
- Download CV must point to `/files/rafly-cv.pdf`.

Design requirements:

- Follow the Figma reference.
- Use the established design tokens.
- Maintain proper spacing and alignment.
- Use the primary color for appropriate interactive elements.
- Avoid unnecessary decorative effects.

## 3. Hero Section Implementation

Create a responsive two-column Hero Section.

### Left Column

Greeting:

"Hi, I'm Rafly Ramdhani"

Main headline:

"Engineering Solutions Beyond Code."

Highlight "Beyond Code." using the secondary color #B7FF70.

Introduction:

"I'm a Software Engineer who bridges business needs and technology. I turn business requirements into practical software solutions — from understanding workflows and designing system architecture to choosing the right technology stack and infrastructure."

CTA Buttons:

- Get in Touch.
- View Projects.

Additional information:

- Jakarta, Indonesia.
- Open to Remote Opportunities.

Professional metrics:

- Projects Delivered.
- Companies.
- Technologies Used.

IMPORTANT:
Only display accurate and verifiable numbers.

Do not fabricate statistics or achievements. If the actual values are unavailable, use only verified data from the existing project and profile information, or omit the metrics.

### Right Column

Implement:

- Professional profile photo.
- Circular orbital layout.
- Business Understanding.
- System Design & Architecture.
- End-to-End Engineering.
- Technology & Infrastructure.

Use the actual profile photo if available.

Do not generate a replacement portrait or use generic stock photos.

The orbital elements should have subtle motion animations.

Respect `prefers-reduced-motion`.

## 4. Design System

Use the exact colors established in Phase 2.1:

- Primary: #4542DE
- Secondary: #B7FF70
- Main Background: #FFFFFF
- Secondary Background: #F4F3FF
- Primary Text: #100E28
- Secondary Text: #7A7A80

Do not introduce the previous palette or arbitrary new brand colors.

Use Inter Tight.

Maintain the modern minimalist, professional, spacious, and clean visual identity.

Avoid:

- Excessive gradients.
- Excessive glassmorphism.
- Unnecessary decorative elements.
- Oversized animations.
- Generic AI-generated portfolio aesthetics.

## 5. Architecture

Follow the existing feature-oriented architecture.

Expected components:

- Navbar.
- HeroSection.
- Supporting components only when genuinely reusable.

Keep components focused and maintainable.

Use:

- TypeScript.
- Tailwind CSS v4.
- React Icons exclusively.
- Motion for animations when necessary.
- Next.js Image for profile image optimization.

Use Server Components by default and Client Components only when interaction requires them.

Do not use Lucide React.

Do not install unnecessary dependencies.

## 6. Responsive Design

Implement and verify:

- Desktop.
- Tablet.
- Mobile.

Desktop:
- Preserve the two-column hero layout.
- Maintain visual balance between text and profile image.

Tablet:
- Adjust column proportions and spacing.

Mobile:
- Stack the hero content appropriately.
- Keep headline readable.
- Ensure CTA buttons fit the screen.
- Adjust or reposition orbital elements.
- Prevent horizontal overflow.
- Make navigation usable.

Do not simply shrink the desktop layout.

## 7. Implementation Workflow

Follow this sequence:

1. Inspect the existing Phase 2.1 implementation.
2. Review the Figma reference.
3. Present a short implementation plan.
4. Implement Navbar.
5. Verify Navbar interactions.
6. Implement Hero Section.
7. Verify layout and animations.
8. Verify responsive behavior.
9. Compare implementation against Figma.
10. Run TypeScript checks, linting, and production build.

Do not implement other homepage sections.

Do not proceed to Phase 2.3.

## 8. Final Report

After implementation, report:

- Components created or modified.
- Navbar functionality.
- Hero functionality.
- Design token usage.
- Responsive status.
- Animation implementation.
- Figma deviations.
- Missing assets.
- Verification results.

Wait for approval before proceeding to Phase 2.3.