# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev     # Start dev server at http://localhost:3000
npm run build   # Production build
npm run start   # Serve the production build
npm run lint    # ESLint (next/core-web-vitals)
```

There is no test runner configured in this project.

## Architecture

Marketing/front-end website for a fictional bank ("YourBank"), built with **Next.js 14 App Router**, **React 18**, **TypeScript** (strict), and **Tailwind CSS**. Static presentational site — no backend, data fetching, or API routes; forms and auth pages are UI-only (inputs are uncontrolled, buttons do not submit).

### Layout composition

- `src/app/layout.tsx` is the root layout: it wraps every route with `TheHeader` and `TheFooter` and applies the Lexend font (`src/assets/fonts.ts`) globally.
- `src/app/auth/layout.tsx` is a nested layout that additionally appends the `Testimonials` section below all `/auth/*` pages.
- Routes are thin: a page composes `sections/*` components and passes content down as props (see `src/app/about/page.tsx` → `Hero` + `MissionVision` + `PressReleases`).

### Three component tiers (`src/components/`)

- `global/` — reusable primitives: `button.tsx`, `Input.tsx`, `Icon.tsx`, `AppLogo.tsx`.
- `layouts/` — site chrome: `TheHeader.tsx`, `TheFooter.tsx`.
- `sections/` — large page-level blocks (`Hero`, `Faqs`, `Testimonials`, `Protection`, etc.) that are assembled by pages.

### Content vs. components

Static copy lives in `src/data/*.ts` as typed arrays (`faq.ts`, `press.ts`, `protection.ts`, `testimonials.ts`) and is imported directly by sections. Add or edit page copy there rather than hardcoding it inside components.

### Key conventions

- **Path alias**: import from `@/*` (maps to `./src/*`).
- **Shared prop interfaces** for `global/` primitives live centrally in `src/types/index.ts` (`ButtonProps`, `IconProps`, `InputProps`). Section components define their own local interfaces inline (e.g. `HeroInfo` in `Hero.tsx`).
- **Icons**: `<Icon name="foo" />` resolves to `/public/assets/icons/foo.svg`. `size` is a multiplier — rendered pixel dimensions are `size * 10`.
- **Button navigation**: `Button` is a client component that routes via `useRouter().push(href)` on click — it is not an `<a>`. Pass `href` to make it navigate. `theme` (`primary` | `secondary` | `transparent`) and `size` (`sm` | `lg` | `full`) select Tailwind class maps defined in the component.
- **Hero heading split**: `Hero` splits its `heading` prop on `&` — text before `&` renders white, text after renders green. Author headings accordingly (e.g. `"Where Banking Meets & Excellence!"`).
- **Design tokens**: the dark theme palette (`green`, `grey`, `white` scales) is defined in `tailwind.config.ts`. Use these named colors (e.g. `bg-grey-11`, `text-green`) rather than arbitrary hex values. The global page background is set in `src/app/globals.css`.
- **`"use client"`** is only needed for components using hooks/interactivity (`Button`, `TheHeader`); sections and pages are Server Components by default.
