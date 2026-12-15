# Portfolio

Personal portfolio site. React 19 + TypeScript + Vite + React Router, deployed to
Cloudflare Pages. No UI framework — just CSS, so there is nothing to unlearn when you
restyle it.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
```

| Script            | Does                                       |
| ----------------- | ------------------------------------------ |
| `npm run dev`     | Dev server with hot reload                 |
| `npm run build`   | Typecheck, then build to `dist/`           |
| `npm run preview` | Serve the production build locally         |
| `npm run lint`    | Lint with oxlint                           |

## Pages

Each nav item is a real route:

| Path            | Renders      | Component                    |
| --------------- | ------------ | ---------------------------- |
| `/`             | Hero         | `components/Hero.tsx`        |
| `/work`         | Work         | `components/Projects.tsx`    |
| `/capabilities` | Capabilities | `components/Capabilities.tsx`|
| `/contact`      | Contact      | `components/Contact.tsx`     |
| anything else   | 404          | `components/NotFound.tsx`    |

`/about`, `/skills` and `/experience` now redirect to `/capabilities`, where
the profile, toolkit and work history live as three sections of one page. The
redirect is client-side in `src/App.tsx` and a 301 in `public/_redirects`, so
old links still land in the right place.

To add a page: drop a component in `src/components`, then add a `<Route>` to
`src/App.tsx` and an entry to `navLinks` in `src/data/portfolio.ts`. The nav picks
it up automatically.

## The one file you will edit most

**`src/data/portfolio.ts` holds all the content** — name, links, about text,
projects, experience, skills, and the hero statement and abstract. No component
contains any of your actual copy, so you can rewrite the site without touching
JSX.

Delete anything you don't want. Lists render nothing when empty, except the hero
and contact pages, which always render.

## Layout

```
src/
  App.tsx                  route table
  main.tsx                 BrowserRouter + entry point
  index.css                all styling
  data/portfolio.ts        ← your content lives here
  components/
    Layout.tsx             nav + footer, wraps every route
    Nav.tsx                nav bar; hosts the theme toggle
    ThemeToggle.tsx        sun/moon button, swaps via <html data-theme>
    Hero.tsx               name masthead + statement, the 65/35 split
    Capabilities.tsx       the one long-form page
    PageHeader.tsx         index + title + lede block used by each page
  hooks/
    usePageMeta.ts         sets document.title per page
    useGlitch.ts           drives the 404's misregistration bursts
    useTheme.ts            reads/flips <html data-theme>, persists the choice
404.html                   Cloudflare Pages 404 entry point
```

## Making it yours

**Text and links** — `src/data/portfolio.ts`. Each project needs a `summary`
(the one-line description in the index table) and a `tech` list; `featured: true`
pins a project to the top. The first entry in `links` is the row's primary
destination (shown with the arrow), any others sit beside it as small word
links. Clicking a project title opens a small window with every destination.

**Colours** — the `--*` custom properties at the top of `src/index.css`. The
dark palette is deliberately narrow and monochrome: `--bg` is `#0e1014`
with a single-hue top-down sheen on `<main>`, `--surface` is `#15181f`,
`--fg` is `#f1f3f5` for headlines and body copy, `--fg-2` is `#8e95a2` for
metadata, and `--rule` is `#222630` — the hairline every section is divided
with. Links are the primary tone with an underline rather than a colour, so
there is no accent to change. The light theme (`:root[data-theme='light']`,
index.css section 7) re-inks the same tokens — warm limestone paper
(`#f7f6f2`), putty surfaces (`#efece6`), deep carbon ink (`#141619`), cool
slate-taupe metadata (`#5a5e66`), warm stone rules (`#dfddd6`) and a cobalt
ink accent (`#1d4ed8`, hover `#1e40af`) on link underlines and focus rings.

**Fonts** — one face, `--font-sans` (Geist), for headlines, body copy, labels,
indices and metadata. `--font-label` aliases it for the label rules. It is
self-hosted via `@fontsource-variable`, imported in `src/main.tsx`.

**The rules** — in dark mode, sections are divided with `1px` borders in
`--rule`, never with boxes, shadows or tinted panels. `border-top` starts a
section, `border-bottom` closes a table of rows, and `border-left` separates
columns. The light theme keeps this structure exactly, re-inked on warm paper.

**Page titles and meta** — every route's title, description, canonical and
JSON-LD lives in `src/seo.ts`; `scripts/prerender.mjs` writes it into the static
HTML and `usePageMeta` applies it on client navigation. `index.html` holds the
site-wide defaults and structured data. `public/favicon.svg` is the icon.

**Two themes** — dark (the default identity) and a warm cream light mode: the
same editorial sheet printed on alabaster with espresso ink. `data-theme="dark"
| "light"` on `<html>` switches everything; a blocking script in `index.html`
applies the stored choice before first paint (first visit follows the system),
and the nav toggle stores an explicit choice in `localStorage`. Switching runs a
View Transition that wipes the new theme in as a circle from the toggle, with a
350ms colour sweep as the fallback. `color-scheme` is set per theme, so
scrollbars and form controls follow suit.

## Deploying

Production is **Cloudflare Pages** (project `portfolio`, production branch
`prod`). There is no GitHub Pages or Vercel deploy; the stale deploy config
(`CNAME`, `vercel.json`, the catch-all `_redirects` rewrite, the sitemap in
`public/`) has been removed. Unknown paths are served by Cloudflare Pages as a
real 404 (via the `404.html` entry point), which keeps deep links honest for
crawlers.

`npm run build && npx wrangler pages deploy dist --project-name=portfolio --branch=prod`

Icons live in `public/favicon.svg` (source of truth); regenerate the set with
`node scripts/icon-gen.mjs` after changing it, and bump the `?v=` query on the
icon links in `index.html` in the same commit.

Deep links like `/work` work on refresh. Cloudflare Pages serves static
`work/index.html` for `/work` (200) and its own `404.html` for anything it
cannot resolve. As belt-and-braces, `404.html` also hands the path to the app
as `?redirect=/work` and sends the browser to the site root, where `index.html`
restores the clean URL before React mounts — the same file works unchanged at a
root domain or under a subpath.

`npm run build` also prerenders every route to static HTML (via `dist-ssr/`)
and hydrates it on load, so crawlers get full content in the first byte. On
Cloudflare Pages those prerendered files are served for their clean URLs
(`/work` → 200), and unknown paths get a real 404 with the prerendered shell —
no SPA rewrites needed.

Two things to check once:

- `vite.config.ts` has `base: '/'`, correct for the custom domain. CNAME was removed with the Cloudflare migration — the custom domain lives in the Cloudflare zone, not the repo.
- Zone settings worth enabling once: Always Use HTTPS, SSL Full (strict), HSTS, and a www → apex 301 redirect rule. Check Security → Bots so Bot Fight Mode doesn't challenge verified Googlebot traffic.

## Licence

See [LICENSE.md](./LICENSE.md). All rights reserved.
