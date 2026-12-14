# Rafdev — Portfolio of Rafly Ramdhani Putra

Personal portfolio for a Software Engineer | Fullstack Engineer.

## Stack

- Next.js (App Router, Cache Components) + TypeScript
- Tailwind CSS v4 + shadcn/ui
- React Icons
- Motion

## Getting started

```bash
cp .env.example .env.local
pnpm install
pnpm dev
```

## Scripts

| Script           | Description                         |
| ---------------- | ----------------------------------- |
| `pnpm dev`       | Start the development server        |
| `pnpm build`     | Create a production build           |
| `pnpm start`     | Serve the production build          |
| `pnpm lint`      | Run ESLint                          |
| `pnpm typecheck` | Generate route types and run `tsc`  |

## Structure

- `src/app` — routing and page composition only.
- `src/features/*` — feature modules owning their components, data, types, and utilities.
- `src/components` — globally shared layout, shared, and shadcn/ui components.
- `src/lib` — site constants, metadata helpers, and generic utilities.

Content lives in `src/features/*/data`. Values marked `PLACEHOLDER` must be replaced before publishing.
