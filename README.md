# LUCES — Latinx United at Cabrillo in Engineering & Science

Website for **LUCES**, a SHPE collegiate chapter at Cabrillo College.
Creative concept: **The future is brighter together.**

## Technology stack

| Purpose | Tool |
|---|---|
| UI | React 19 + TypeScript |
| Build / dev server | Vite 8 |
| Styling | Tailwind CSS 4 + CSS custom properties (`src/styles/tokens.css`) |
| Motion | Motion for React (`motion/react`, formerly Framer Motion) |
| Routing | React Router 7 |
| Icons | Lucide React |
| Graphics | Original SVG components (`src/components/graphics`) |
| Linting | ESLint 10 + typescript-eslint + react-hooks |

> TypeScript is pinned to 6.0 because typescript-eslint does not yet support TypeScript 7.

## Getting started

Requires Node.js 20.19+ (22 recommended).

```bash
npm install
npm run dev        # local development server (http://localhost:5173)
```

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Type-check the project (`tsc -b`) |
| `npm run build` | Type-check and create a production build in `dist/` |
| `npm run preview` | Serve the production build locally |

## Project structure

```text
public/
  favicon.svg                 temporary radiant-star favicon
  images/                     replaceable photography & logos (see CONTENT_GUIDE.md)
src/
  components/
    layout/                   Navbar, Footer, PageLayout (skip link, route focus, SVG defs)
    ui/                       Button, TextLink, Arrow, ImagePlaceholder, Reveal, SectionHeading,
                              EventCard, EventFeature, EventFilters, MeetingInfo
    graphics/                 FluidGradient, WaveDivider/WaveEdge, RadiantStar, OrbitalGraphic,
                              Geometry (FlowLines, EngineeringGeometry, Arch, LightParticles)
    sections/                 Homepage sections + PageHero
  pages/                      One file per route (lazy-loaded except Home)
  data/                       ← ALL editable content lives here
    siteConfig.ts             contact, socials, membership link, navigation
    events.ts                 events (upcoming + past)
    meetings.ts               recurring meeting schedule
    leadership.ts             executive board
    content.ts                shared editorial copy (values, pillars, opportunities)
  hooks/                      useDocumentMeta, useScrolled, useMagnetic
  styles/                     tokens.css, globals.css, animations.css
  types/                      typed content models
  utils/                      date formatting, ICS calendar generation, star geometry
```

## Routes

`/` · `/about` · `/events` · `/events/:slug` · `/meetings` · `/impact` · `/leadership` · `/partnerships` · `/join` · `/contact` · anything else → 404 page.

## Deployment (GitHub Pages)

The site deploys automatically with GitHub Actions:

- **`.github/workflows/ci.yml`** — on every pull request and non-`main` push: `npm ci`, lint, type-check, build.
- **`.github/workflows/deploy.yml`** — on every push to `main` (or *Run workflow* manually): lint, type-check, build, then publish `dist/` to GitHub Pages.

One-time setup: in the repository go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

How it works:

- GitHub Pages serves project sites from `https://<owner>.github.io/<repo>/`. The workflow passes that sub-path to Vite as `BASE_PATH`, and the router and `asset()` helper (`src/utils/asset.ts`) use it — so always reference files in `public/` through `asset()` (or `ImagePlaceholder`, which does it for you).
- Deep links such as `/events/joby-aviation-tour-2027` work because the workflow copies `index.html` to `404.html`.
- With a custom domain, add it under **Settings → Pages**; the base path becomes `/` automatically. Then set `siteUrl` in `src/data/siteConfig.ts` (enables canonical URLs and `og:url`) and add a 1200×630 social image as `ogImage`.

To test a GitHub Pages–style build locally:

```bash
BASE_PATH=/cabrillo-luces/ npm run build && BASE_PATH=/cabrillo-luces/ npx vite preview
```

**Secrets:** the site needs none — it is fully static. Never commit `.env` files or keys (they are git-ignored). If a future feature needs one, store it under **Settings → Secrets and variables → Actions** and read it in the workflow; remember anything bundled into the site is public.

## SEO & social sharing — limitations

- Page titles, descriptions, Open Graph tags and canonical links are set **client-side** by `useDocumentMeta`.
  Google renders JavaScript and will see them; **most link-preview bots (iMessage, Slack, LinkedIn, Facebook, Discord) do not run JavaScript** and will only see the defaults in `index.html`.
- For reliable per-event link previews in production, choose one:
  - Pre-render routes at build time (e.g. `vite-plugin-prerender` / `react-router` pre-rendering), or
  - Move to a framework with SSR/SSG (React Router framework mode, Astro, Next.js), or
  - Use host edge functions (Netlify Edge / Cloudflare Workers) to inject per-route meta tags.
- schema.org `Event` structured data is emitted on an event page **only** when date, start time and location are all confirmed. The Joby Aviation tour currently has no confirmed location, so none is emitted.
- `robots.txt` allows indexing. Add a `sitemap.xml` after the domain is set.

## Accessibility & performance notes

- Skip link, landmark regions, logical heading order, visible focus rings tuned per background, keyboard-operable mobile menu (focus trap + Escape), `aria-pressed` filters, live region for "link copied".
- `prefers-reduced-motion` disables ambient loops, parallax, morphing and mask reveals (`MotionConfig reducedMotion="user"` + CSS).
- Orange text on light backgrounds uses darker accessible shades (see BRAND_GUIDELINES.md › Accessibility).
- Non-home routes are code-split. Lighthouse has **not** yet been run against a production deployment — measure after deploying.
