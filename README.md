# DuxOS Marketing Website

The official marketing site for [DuxOS](https://duxos.in) — an AI-powered business operating
system. This repository is independent of the DuxOS ERP application.

## Stack

- **Next.js 15** (App Router, Turbopack)
- **TypeScript** (strict mode)
- **Tailwind CSS v4**
- **shadcn/ui** on top of Base UI primitives
- **motion** for animation
- **next-themes** for dark/light theming (dark by default)
- **Vercel Analytics** + **Speed Insights**

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Copy `.env.example` to `.env.local` if you need to override `NEXT_PUBLIC_SITE_URL` for local
testing (it defaults to `https://duxos.in` in metadata generation).

## Scripts

| Command                | Description                        |
| ---------------------- | ---------------------------------- |
| `npm run dev`          | Start the dev server (Turbopack)   |
| `npm run build`        | Production build                   |
| `npm run start`        | Serve the production build locally |
| `npm run lint`         | Lint with ESLint                   |
| `npm run lint:fix`     | Lint and auto-fix                  |
| `npm run format`       | Format with Prettier               |
| `npm run format:check` | Check formatting without writing   |
| `npm run typecheck`    | TypeScript check with no emit      |

## Project structure

```
src/
  app/            Routes, metadata, sitemap/robots/manifest, OG image
  components/
    ui/           shadcn/Base UI primitives (button, badge, sheet)
    common/       Shared building blocks (Logo, Container, Reveal, theme provider...)
    layout/       Site header, footer, mobile nav
    sections/     Landing page sections (Hero, Why DuxOS, Platform Overview, ...)
  config/         Site-wide copy/config (nav, links, metadata strings)
  lib/            Small shared utilities
public/
  brand/          Generated brand assets used at runtime
brand-source/      Original oversized/unoptimized brand source files (not deployed)
```

## Branding assets

The nav/footer logo and favicon set are generated from `public/brand/duxos-mark.png`. The
original source files are kept in `brand-source/` (outside `public/`, so they are never
deployed) — regenerate the derived assets with `sharp` if the source mark changes.

## Before going live

- There is no Privacy Policy or Terms of Service page yet — those need real, counsel-approved
  legal copy, not AI-drafted text. Add `src/app/privacy/page.tsx` and `src/app/terms/page.tsx`
  (a shared `LegalPage` layout pattern was used previously and can be recreated) once that copy
  exists, and re-add the links in `footerNav` in `src/config/site.ts`.
- `siteConfig.contactEmail` (`admin@duxos.in`) is used for the fallback contact link in the CTA
  section, the footer, and structured data — confirm this inbox is real and monitored before
  launch.
- The header, hero, mobile nav, and CTA section link directly to the two live apps
  (`siteConfig.links.haulLedger`, `siteConfig.links.societyErp`) instead of a "Book a Demo" form.
- There are no social links on the site by design — they were unverified guesses and were
  removed rather than shipped. Add real ones to `siteConfig.links` and the footer if/when the
  accounts exist.

## Deployment

Deploys to [Vercel](https://vercel.com). Push to `main` (or connect the repo in the Vercel
dashboard) and set `NEXT_PUBLIC_SITE_URL=https://duxos.in` as a production environment variable.
