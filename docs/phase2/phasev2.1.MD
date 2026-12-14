# PHASE 2.1 — DESIGN FOUNDATION

We are now proceeding to Phase 2.1 of the portfolio development.

Read and follow the latest `portfolio-requirements.md` as the single source of truth.

The objective is to establish the design foundation before implementing the homepage sections.

## 1. Inspect Existing Project

Before making changes:

- Inspect the current project structure.
- Review the existing Phase 1 implementation.
- Inspect `package.json`, Tailwind CSS v4 configuration, and `globals.css`.
- Identify existing reusable components and utilities.
- Do not recreate or overwrite existing working implementations unnecessarily.

## 2. Establish Design Tokens

Use the EXACT color palette from the latest portfolio requirements:

- Primary: #4542DE
- Secondary: #B7FF70
- Main Background: #FFFFFF
- Secondary Background: #F4F3FF
- Primary Text: #100E28
- Secondary Text: #7A7A80

IMPORTANT:
- Do not use the old primary color #4843E5.
- Do not use the old text color #171717.
- Do not introduce a new color palette.
- Do not arbitrarily replace the specified colors.
- Use these values consistently throughout the application.

Create a maintainable centralized design token system using CSS variables compatible with Tailwind CSS v4.

## 3. Typography

Use Inter Tight as specified in the requirements.

Establish a consistent typography hierarchy for:

- Display headings.
- Section headings.
- Subheadings.
- Body text.
- Small labels.
- Buttons and navigation.

Ensure typography scales appropriately across desktop, tablet, and mobile.

## 4. Global Layout Foundation

Establish:

- Consistent page container and maximum content width.
- Reusable horizontal spacing.
- Section spacing conventions.
- Background surface conventions.
- Border radius conventions.
- Subtle shadow conventions.
- Consistent focus and hover states.

Avoid excessive abstraction.

## 5. Reusable Components

Review whether the following components already exist:

- Container.
- SectionHeading.
- Button variants.
- Badge or technology tag.
- Shared layout utilities.

Reuse existing implementations where appropriate.

Only create components that provide genuine reusable value.

## 6. Technical Constraints

- Use Tailwind CSS v4.
- Use TypeScript.
- Use React Icons exclusively for icons.
- Do not use Lucide React.
- Use Server Components by default.
- Do not install unnecessary dependencies.
- Keep the existing architecture from Phase 1.

## 7. Scope Restrictions

Do NOT implement the homepage sections yet.

Do NOT create the Navbar, Hero, Project Showcase, About, Tech Stack, Experience, or Contact sections in this phase.

This phase is exclusively for establishing the design foundation.

## 8. Verification

After implementation:

- Verify the design tokens.
- Verify Tailwind CSS compatibility.
- Check for duplicate CSS variables.
- Run TypeScript checks.
- Run linting if configured.
- Run production build if practical.

## 9. Final Report

Report:

1. Files created or modified.
2. Design tokens established.
3. Existing components reused.
4. Dependencies added, if any.
5. Verification results.
6. Any remaining issues.

Wait for approval before proceeding to Phase 2.2.