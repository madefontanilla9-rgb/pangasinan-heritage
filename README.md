# Pamana

Project Title: The Pangasinan Heritage Digital Showcase (Pamana)
Student Name: Fontanilla, Madelaine
Selected Framework: React + Next.js 14 (App Router), TypeScript, Tailwind CSS

Live Website:
[https://madefontanilla9-rgb.github.io/pangasinan-heritage/](https://madefontanilla9-rgb.github.io/pangasinan-heritage/)

Repository: https://github.com/madefontanilla9-rgb/pangasinan-heritage

A museum-style catalogue of Pangasinan heritage. Each place is an exhibit with a catalogue number, period, framed photograph and visitor notes.

## Features

- Catalogue home with an Index grouped by category
- Keyword + category search, Grid / List view switch
- A pre-built page for every exhibit with a fact table and previous / next links
- `/components/` component library page (A1 to O2)
- Mobile-first, WCAG 2.1 AA minded (44 px targets, skip link, gold focus outlines, contrast checked)

## Architecture

- **Static Site Generation:** `output: "export"` in `next.config.mjs`. Every page, including one page per exhibit
  (`generateStaticParams`), is pre-built to HTML in `out/`.
- **Atomic Design:** `components/atoms`, `components/molecules`, `components/organisms`. Pages in `app/` only arrange organisms.
- **Design tokens:** `lib/tokens.ts` feeds `tailwind.config.ts`.
- **Content:** `lib/exhibits.ts` (one entry per exhibit), photos in `public/images` (960 x 600 WebP).
- **Deployment:** GitHub Actions (`.github/workflows/pages.yml`) builds and publishes to GitHub Pages on every push to `main`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

## Deploy to GitHub Pages

The site is generated as static pages (`output: "export"` in `next.config.mjs`) and deployed by
GitHub Actions (`.github/workflows/pages.yml`):

1. Every push to `main` runs `npm ci`, `next lint` and `npm run build`, which writes the static site to `./out`.
2. `actions/configure-pages` gives the repository path (`/pangasinan-heritage`), so links and photos work under that folder.
3. `./out` is uploaded and published to https://madefontanilla9-rgb.github.io/pangasinan-heritage/.

## Lighthouse

Run Chrome DevTools > Lighthouse (Mobile; Performance, Accessibility, Best Practices, SEO) on the live URL.
Targets: Performance 80+, Accessibility 85+, Best Practices 85+, SEO 90+.

## Photo credits

All photos are from Wikimedia Commons under free licences; authors and licences are listed on the `/credits/` page.
