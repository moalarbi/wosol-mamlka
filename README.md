# WOSOL · Mamlka · Fast-Track Plan — 6-Week Timeline

A cinematic, production-ready Next.js 15 microsite that presents the **WOSOL · MAMLKA · FAST-TRACK PLAN — 6-Week Timeline** as a luxury executive document.

> **Content rule**
> Every fact, figure, milestone, feature description, weekly deliverable, risk and mitigation is reproduced **verbatim** from the source PDF (`Wosol_Mamlka_TimeLine.pdf`). No additions, no rewrites, no inferred narrative.

> **Design rule**
> Visual identity, typography, palette, spacing, motion and component language come **exclusively** from the official WOSOL Strategy Hub design system. No outside aesthetics.

---

## Section Map · PDF → Page

| §  | Page section          | Source page | Component                              |
| -- | --------------------- | ----------- | -------------------------------------- |
| 01 | Cover                 | PDF page 1  | `components/Hero.tsx`                  |
| 02 | Executive summary     | PDF page 2  | `components/IntroNarrative.tsx`        |
| 03 | 6-week feature Gantt  | PDF pp. 3-4 | `components/FeatureGantt.tsx`          |
| 04 | Week-by-week breakdown| PDF page 5  | `components/ActivationPhases.tsx`      |
| 05 | Front desk catalog    | PDF page 6  | `components/ConciergeOperations.tsx`   |
| 06 | Mobile catalog        | PDF page 7  | `components/ConciergeOperations.tsx`   |
| 07 | Key milestones        | PDF page 8  | `components/TimelineJourney.tsx`       |
| 08 | Risks & mitigations   | PDF page 9  | `components/HospitalityLayer.tsx`      |

All copy lives in `lib/data.ts` — a single source-of-truth file mirroring the PDF.

---

## Tech Stack

- **Next.js 15** (App Router, RSC)
- **TypeScript** (strict)
- **Tailwind CSS** with the official WOSOL token system
- **Framer Motion** for calm, restrained, cinematic reveals
- **Lenis** for premium smooth scrolling
- **Lucide Icons** (kept reserved; UI is largely icon-free per WOSOL guidance)
- **Vercel-optimized** deployment configuration

Motion philosophy: opacity fades, blur reveals, depth transitions, soft scaling, smooth scroll-linked progress lines. No bounce, no spring overshoot, no startup flash.

---

## Getting Started

```bash
# Install dependencies
npm install

# Run the dev server
npm run dev
# → http://localhost:3000

# Type-check
npm run type-check

# Production build
npm run build
npm run start
```

Node 18.18+ recommended (Node 20 LTS preferred).

---

## Project Structure

```
wosol-mamlka/
├── app/
│   ├── globals.css         # WOSOL tokens + base styles
│   ├── layout.tsx          # Root layout, fonts, smooth scroll, metadata
│   ├── page.tsx            # Composition of all 8 sections
│   ├── loading.tsx
│   └── not-found.tsx
├── components/
│   ├── Hero.tsx                  # §01 PDF page 1
│   ├── IntroNarrative.tsx        # §02 Executive summary
│   ├── FeatureGantt.tsx          # §03 6-week Gantt
│   ├── ActivationPhases.tsx      # §04 Week-by-week breakdown
│   ├── ConciergeOperations.tsx   # §05 + §06 Catalogs
│   ├── TimelineJourney.tsx       # §07 Milestones
│   ├── HospitalityLayer.tsx      # §08 Risks
│   ├── Navigation.tsx
│   ├── Footer.tsx
│   ├── SmoothScroll.tsx
│   ├── PatternBg.tsx
│   ├── BackToTop.tsx
│   └── ui/
│       ├── Wordmark.tsx
│       └── SectionShell.tsx
├── lib/
│   ├── data.ts             # Verbatim PDF content
│   ├── motion.ts           # Framer Motion primitives
│   └── utils.ts
├── public/
│   └── favicon.svg
├── tailwind.config.ts
├── next.config.ts
├── vercel.json
├── tsconfig.json
└── package.json
```

---

## Deploying to Vercel

### Option A — CLI

```bash
npm i -g vercel
vercel             # Preview
vercel --prod      # Production
```

### Option B — GitHub Integration

1. Push the repo to GitHub.
2. From the Vercel dashboard, **New Project → Import** the repo.
3. Vercel detects Next.js automatically; no configuration required.
4. Click **Deploy**.

The included `vercel.json` configures regions, security headers, and the build command.

---

## Performance & SEO

- App Router with React Server Components (zero client JS for static sections wherever possible)
- Lazy hydration on motion-heavy sections
- `optimizePackageImports` for `framer-motion` + `lucide-react`
- AVIF / WebP for any future imagery
- Strict metadata, OpenGraph, Twitter cards, robots, viewport theme
- Reduced-motion respect baked into smooth scroll and animations
- `Permissions-Policy`, `X-Frame-Options`, `Referrer-Policy` hardened in `vercel.json`

---

## Accessibility

- Semantic landmarks (`header`, `main`, `footer`, `section`)
- Visible focus rings via `:focus-visible`
- All decorative SVG / dividers marked `aria-hidden`
- Color contrast follows the WOSOL navy/cream document palette
- `prefers-reduced-motion: reduce` disables transitions and smooth scroll

---

## License

Confidential · Internal Boardroom Brief · 2026.
Distribution restricted to WOSOL Concierge and authorised reviewers.
