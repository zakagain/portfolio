# AGENTS.md

## Commands
- Dev: `npm run dev` (http://localhost:5173)
- Lint: `npm run lint` (oxlint)
- Typecheck: `npx tsc -b`
- Build: `npm run build` (tsc -b + Vite client + SSR + prerender; outputs `dist/`)
- Preview build: `npm run preview`
- Verify before deploy: `npm run lint && npm run build`
- Deploy (Cloudflare Pages, production): `npm run build && npx wrangler pages deploy dist --project-name=portfolio --branch=prod`
- Update the token dashboard: `npm run update:tokens` (pulls zakagain/fake-tokens into `public/tokens`)

## Architecture
- React 19 + TS + Vite + React Router SPA. All styling in `src/index.css` (CSS variables).
- Two themes, one editorial system: dark (default) is #050505 monochrome; light is the same editorial sheet on warm alabaster (#FAF8F5) with espresso ink (#1A1917) and sand hairlines (#E2DDD2). Dark stays visually untouched.
- Theme is `data-theme="dark" | "light"` on `<html>`. A blocking inline script in `index.html` applies the stored choice before first paint (no FOUC); first visit follows `prefers-color-scheme`; a toggle choice is stored in `localStorage["portfolio-theme"]` and always wins.
- Light-mode specifics live in section 7 of `src/index.css`: token re-inking on `:root[data-theme='light']` (`--bg` cream, `--surface` oat, `--fg` espresso, `--fg-2` warm taupe, `--rule` sand), the handful of white base hairlines re-inked for cream, the warm chooser scrim, and the switch animation. There is no glass, gloss, gradient or sky material in either theme — light is the same sheet, printed on warm paper. The footer shares the page's own cream (`#faf8f5`) in light, separated only by `--curtain-edge` (`#ebe6dc`) and a 6% shadow, with pale honey–apricot bars; in dark it stays black with cobalt bars.
- Theme toggle: `src/components/ThemeToggle.tsx` in the nav (both icons render; CSS swaps visibility off `data-theme`), driven by `src/hooks/useTheme.ts`. Keep toggle markup theme-independent — it must match the prerendered HTML.
- Motion system: `--ease-standard` is `cubic-bezier(0.16, 1, 0.3, 1)`; every transition/animation uses it. `<main>` is keyed by path in `Layout.tsx` and replays a 250ms fade + 8px settle on route changes (nav stays static). Horizontal rules are pseudo-element hairlines (`::before`/`::after`) that sweep `scaleX 0→1` from the left on mount. The hero masthead is a masked slide-up (`.hero__name` overflow hidden + `.hero__name-line`). `prefers-reduced-motion: reduce` flattens all of it — do not reintroduce viewport-width motion kills.
- Note: when changing the theme system, keep `index.html`'s inline script and `useTheme.ts` in sync.
- Type: one face, Geist (sans), for headlines, body, labels, indices and metadata alike. Labels are told apart by size, tracking and the secondary tone, not by a second family; `--font-label` aliases `--font-sans` for those rules. Self-hosted via `@fontsource-variable`, imported in `src/main.tsx`.
- The footer is a curtain-reveal layer: `position: fixed; bottom: 0; z-index: 1` under `.page`, which is `position: relative; z-index: 10` with an opaque fill (`--bg` in both themes), a hairline bottom edge and `--curtain-shadow`. `Footer.tsx` measures its own height with a `ResizeObserver` and writes `--footer-height`, which `.page` uses as `margin-block-end` — never hardcode that distance. `.page` also has `min-height: 100vh`/`100dvh`, so a short page still covers the footer completely, on mobile browser chrome included. A `focusin` handler on the footer scrolls to the page end, because a fixed footer is always "in view" to the browser and its links would otherwise get focus while still covered.
- The footer is a pure-black block (`--ftr-bg`) with the links in one quiet line and a full-bleed equalizer of 14 columns rising from the bottom edge, running deep cobalt (`#1E29B8`) through indigo into periwinkle-white (`#A5B4FC` → `#EEF2FF`). Each `.footer__bar` gets its own `--bar-dur` (11–18s), `--bar-delay`, `--bar-min` and `--bar-glow` (4.5–9.2s) from `BARS` in `Footer.tsx`: the wave animates `scaleY` only (`transform-origin: bottom`), and the twinkle animates `opacity` 0.75–1 with `filter: brightness()` 0.95–1.2 per column. There is no overlay or sweeping sheen — the shimmer is inside the bars. Columns are divided by a 1px `--ftr-bar-line` inset shadow; the base bloom is a blurred `::before`/`::after` pair in `--ftr-bloom`. The visualiser is `aria-hidden`. All footer colours come from `--ftr-*` variables; the light theme re-inks them to the page's cream (`#faf8f5`) with pale sunlit bars (`#F6C892` → `rgb(245 184 118 / 35%)` → `rgb(253 230 196 / 75%)` → `#FFFBF4`), espresso ink and 5% ink column dividers. `prefers-reduced-motion` holds the bars at their rest marks at full, even brightness.
- Both themes divide sections with 1px `border` rules, never boxes, shadows or gradients. The light theme keeps the same layout and rules, re-inked on warm paper (section 7 of `src/index.css`).
- The home route leads with the name: `Layout` adds `page--masthead` on `/`, and `--hero-top` sets how far the masthead sits under the nav rule (every other page keeps the full `--section-y-*` top padding).
- The hero is a 65/35 split: the name set as the masthead (the page's `<h1>`) with the statement as a grey standfirst under it, and the abstract bottom-aligned in the right column, divided by a vertical hairline. The split stacks under 1024px, where the hairline becomes a row rule.
- The Work page is a borderless index table: four columns (index, title, one-line summary, right-aligned `[TAGS]` + links), rows split by `border-bottom` only, `py-6` padding, and a `bg-white/[0.02]` hover tint with a 4px arrow shift. No card borders, no zoom.
- Clicking a project title opens a chooser window (a portal on `document.body`, 32rem wide, centred over a dimmed page): macOS traffic lights in the title bar, the question, then one rule per destination. Only the red light closes it — the other two are `aria-hidden` scenery. Focus moves to the window, Tab is trapped, Escape or the red light dismisses it and returns focus to the title.
- Content lives in `src/data/portfolio.ts`; components contain no copy.
- `/tokens/` is a separate static app: `public/tokens` is a git submodule of github.com/zakagain/fake-tokens (its files sit at that repo's root). Vite copies `public/` into `dist/`, so the dashboard ships as plain files under `dist/tokens/` — no React route, no rewrite. Its HTML uses relative asset URLs (`styles.css`, `app.js`); keep them relative, because root-relative paths would break. `.gitmodules` tracks the URL, and a fresh clone needs `git submodule update --init`. Do not edit files inside the submodule from this repo.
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
- Theme switching uses `document.startViewTransition` in `useTheme.ts`: the new theme wipes in as a circle from the centre of the toggle, animated on `::view-transition-new(root)`. Without View Transitions (or with reduced motion) it swaps at once; the fallback path adds `.is-theme-switching` to `<html>` for 400ms, which eases `background-color`/`color`/`border-color` over `--motion-theme` (350ms, `--ease-theme`). The toggle's two icons are stacked and cross-faded with a rotate + scale. `color-scheme` is set per theme on `:root`/`html`, and the light `theme-color` meta is `#faf8f5`.
- Theme is not prerendered: `dist/` HTML is built once and shared; the inline script in `index.html` applies `data-theme` client-side, and the toggle's icons swap in CSS, so there is no hydration mismatch.
- Prerender default title/descriptions are hardcoded in `scripts/prerender.mjs`; update alongside `usePageMeta`.
- Social/profile links use `rel="me ..."` for identity verification; keep when adding profiles.
- `public/noiz-favicon.ico` is fetched from noiz.bio; keep if updating that link.
