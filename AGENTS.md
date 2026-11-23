# AGENTS.md

## Commands
- Dev: `npm run dev` (http://localhost:5173)
- Lint: `npm run lint` (oxlint)
- Typecheck: `npx tsc -b`
- Build: `npm run build` (tsc -b + Vite client + SSR + prerender; outputs `dist/`)
- Preview build: `npm run preview`
- Verify before deploy: `npm run lint && npm run build`
- Deploy (Cloudflare Pages, production): `npm run build && npx wrangler pages deploy dist --project-name=portfolio --branch=prod`

## Architecture
- React 19 + TS + Vite + React Router SPA. All styling in `src/index.css` (CSS variables).
- Two themes, one editorial system: dark (default) is #050505 monochrome; light is a full Frutiger Aero re-skin (sky gradients, frosted glass, glossy #6BB4F4 buttons). Dark stays visually untouched.
- Theme is `data-theme="dark" | "light"` on `<html>`. A blocking inline script in `index.html` applies the stored choice before first paint (no FOUC); first visit follows `prefers-color-scheme`; a toggle choice is stored in `localStorage["portfolio-theme"]` and always wins.
- Light-mode ("Frutiger Aero") specifics live in section 7 of `src/index.css`: token re-inking on `:root[data-theme='light']`, fixed sky background on body, glass nav, Aero capsule buttons (#6BB4F4 gradient running brighter at the top, navy chiselled label), glass project-chooser, pale wordmark blueprint. Buttons are always gradients, never a flat #6BB4F4.
- Theme toggle: `src/components/ThemeToggle.tsx` in the nav (both icons render; CSS swaps visibility off `data-theme`), driven by `src/hooks/useTheme.ts`. Keep toggle markup theme-independent — it must match the prerendered HTML.
- Motion system: `--ease-standard` is `cubic-bezier(0.16, 1, 0.3, 1)`; every transition/animation uses it. `<main>` is keyed by path in `Layout.tsx` and replays a 250ms fade + 8px settle on route changes (nav stays static). Horizontal rules are pseudo-element hairlines (`::before`/`::after`) that sweep `scaleX 0→1` from the left on mount. The hero masthead is a masked slide-up (`.hero__name` overflow hidden + `.hero__name-line`). `prefers-reduced-motion: reduce` flattens all of it — do not reintroduce viewport-width motion kills.
- Note: when changing the theme system, keep `index.html`'s inline script and `useTheme.ts` in sync.
- Type: one face, Geist (sans), for headlines, body, labels, indices and metadata alike. Labels are told apart by size, tracking and the secondary tone, not by a second family; `--font-label` aliases `--font-sans` for those rules. Self-hosted via `@fontsource-variable`, imported in `src/main.tsx`.
- The footer wordmark ("Ship.") is an inline SVG in `src/components/FooterWordmark.tsx`, drawn as a CAD wireframe whose letters are set in the system SF Pro stack (`.wordmark__glyph`) and whose annotations are set in Geist. Its geometry is measured from the real font outlines, so the boxes and anchor nodes sit exactly on the glyphs: change the type and the boxes move with it. Strokes use `vector-effect="non-scaling-stroke"`, so they stay hairlines at every width. The sheet is `aria-hidden`; `.sr-only` carries the text for screen readers. All wordmark colours come from `--wm-*` CSS variables (pattern strokes included); the light theme re-inks them as a pale drafting sheet.
- Dark mode divides sections with 1px `border` rules, never boxes, shadows or gradients. The light Frutiger Aero theme keeps the same layout but swaps materials (glass, gloss, gradients) following its own rules in `src/index.css` section 7.
- The home route leads with the name: `Layout` adds `page--masthead` on `/`, and `--hero-top` sets how far the masthead sits under the nav rule (every other page keeps the full `--section-y-*` top padding).
- The hero is a 65/35 split: the name set as the masthead (the page's `<h1>`) with the statement as a grey standfirst under it, and the abstract bottom-aligned in the right column, divided by a vertical hairline. The split stacks under 1024px, where the hairline becomes a row rule.
- The Work page is a borderless index table: four columns (index, title, one-line summary, right-aligned `[TAGS]` + links), rows split by `border-bottom` only, `py-6` padding, and a `bg-white/[0.02]` hover tint with a 4px arrow shift. No card borders, no zoom.
- Clicking a project title opens a chooser window (a portal on `document.body`, 32rem wide, centred over a dimmed page): macOS traffic lights in the title bar, the question, then one rule per destination. Only the red light closes it — the other two are `aria-hidden` scenery. Focus moves to the window, Tab is trapped, Escape or the red light dismisses it and returns focus to the title.
- Content lives in `src/data/portfolio.ts`; components contain no copy.
- Routes: `src/App.tsx`; nav links: `navLinks` in portfolio.ts (Work / Capabilities / Contact).
- `/about`, `/skills` and `/experience` redirect to `/capabilities`, which holds the profile, toolkit and work history as sections. Each `.section` is a rule, a label, then the content — the section never doubles a rule with the content under it.
- The toolkit is a four-column ruled list (three on tablet, one on phone); the last item spans the columns its row has left so the list always ends flush.
- Non-breaking hyphens (U+2011) are used in display copy so compounds like "full-stack" never split across lines.
- `profile.role` is the standalone title ("Design Engineer // Independent Developer") used in titles and meta; `profile.descriptor` is the in-prose form ("Independent Design Engineer"). Keep both in step.
- Add a page: component in `src/components`, `<Route>` in App.tsx, entry in `navLinks`, and a section index in the page's `PageHeader`.
- Per-page title/meta: `src/hooks/usePageMeta.ts`; prerender equivalents in `scripts/prerender.mjs` (keep in sync).
- `sitemap.xml` is generated by `scripts/prerender.mjs` at build time (no `<lastmod>` by design; `public/sitemap.xml` does not exist).
- Icons: `public/favicon.svg` is the single source of truth; `scripts/icon-gen.mjs` regenerates `favicon.ico`, `apple-touch-icon.png` and `icons/*.png` (run it after changing the SVG). `index.html` references icons with a `?v=YYYY-MM` query — bump it in the same commit, or Google/browser caches serve the old tile for weeks.
- SSR prerender writes static HTML per route to `dist/` and regenerates `sitemap.xml`. Do not hand-edit `dist/`.
- `404.html` is a second Vite entry; Cloudflare Pages serves it (with a real 404 status) for unmatched paths.

## Quirks
- Production is Cloudflare Pages (project `portfolio`, branch `prod`) only — the GitHub Pages/Vercel config (`CNAME`, `vercel.json`, catch-all `_redirects` rewrite) is gone. Deploy: `npm run build && npx wrangler pages deploy dist --project-name=portfolio --branch=prod`.
- Search Console verification file `public/googlebe84d5efb8d6080c.html` must stay in `public/`.
- No tests in repo.
- The dark theme's only exception to "editorial monochrome" is the Frutiger Aero light theme (`data-theme="light"`); dark itself remains pure monochrome. `color-scheme` is set per theme on `:root`/`html`.
- Theme is not prerendered: `dist/` HTML is built once and shared; the inline script in `index.html` applies `data-theme` client-side, and the toggle's icons swap in CSS, so there is no hydration mismatch.
- Prerender default title/descriptions are hardcoded in `scripts/prerender.mjs`; update alongside `usePageMeta`.
- Social/profile links use `rel="me ..."` for identity verification; keep when adding profiles.
- `public/noiz-favicon.ico` is fetched from noiz.bio; keep if updating that link.
