# SEO & Entity Disambiguation Playbook

## 0. One source of truth
- Every route's title, description, canonical and JSON-LD lives in `src/seo.ts`.
  `scripts/prerender.mjs` and `src/hooks/usePageMeta.ts` both read it, so the
  static HTML and the client-rendered head cannot drift apart.
- Canonical form: `https://zakariyakhalid.com/` + route with a trailing slash
  (`/work/`). Cloudflare Pages answers `/work` with a 308 to `/work/`, and the
  nav, footer and sitemap all link to the slash form, so crawls take no hop.
- Static `<head>` defaults (home page) live in `index.html`; the per-page
  values are injected at build time and mirrored client-side on navigation.

## 1. Homepage metadata & structure
- `<title>`: `Zakariya Khalid — Design Engineer // Independent Developer`
- Single `<h1>` containing the full name: `Zakariya Khalid` (the masthead name
  on the home route; interior pages use their own page title).
- The hero abstract states the full name + identity:
  "Zakariya Khalid, an independent design engineer based in the UK. Currently Head of Software at Orca Systems…"
- Meta description names the full name and disambiguates by role/location.
- Canonical URL per route via `usePageMeta`.

## 2. Schema markup (JSON-LD)
- `Person` schema in `index.html` `<head>` with `@id`, `name`, `givenName`,
  `familyName`, `alternateName`, `url`, `image`, `jobTitle`, `worksFor`,
  `address`, `knowsAbout`, `sameAs`.
- `WebSite` schema (`#website`) references the Person via `@id`.
- A per-page node is generated from the route table and reused client-side:
  `WebPage` (home, privacy), `CollectionPage` + `ItemList` of `CreativeWork`
  (work), `ProfilePage` (capabilities), `ContactPage` (contact). The 404 gets
  no JSON-LD.
- Everything in the schema restates visible page content. If you add a project,
  its `CreativeWork` entry is generated from `src/data/portfolio.ts` — do not
  hand-write extra claims.
- **Action:** append every verified profile URL to `sameAs` in BOTH `index.html`
  and the `socials` array in `src/data/portfolio.ts`. Current:
  - https://github.com/zakagain
  - Add LinkedIn, X/Twitter, etc. once verified.

## 3. Cross-linking strategy (authority loop)
Outbound (website → profiles):
- Footer/hero/contact links use `rel="me noopener noreferrer"` to declare identity
  (IndieWeb `rel="me"`).
- GitHub repo READMEs and profile bio link back to https://zakariyakhalid.com/.
- Orca Systems (orcaservers.com) links back to this site from team/author pages.

Inbound (profiles → website):
- GitHub profile "Website" field = https://zakariyakhalid.com/
- LinkedIn "Website" = https://zakariyakhalid.com/
- X/Twitter bio = https://zakariyakhalid.com/
- Any article/guest post author bio links to https://zakariyakhalid.com/.

Keep names consistent: always "Zakariya Khalid" (not just "Zak") in bios.

## 4. Content & indexing checklist
Freshness workflow:
- [ ] Add/update a project or note in `src/data/portfolio.ts`.
- [ ] Run `npm run build` (sitemap.xml regenerates from `ROUTES` in `scripts/prerender.mjs`; there is intentionally no `<lastmod>`).
- [ ] Deploy (`npx wrangler pages deploy dist --project-name=portfolio --branch=prod`).

Favicon & icons:
- [ ] `public/favicon.svg` is the single source for the icon set.
- [ ] If it changes, run `node scripts/icon-gen.mjs` to regenerate `favicon.ico`, `icons/*.png` and `apple-touch-icon.png`.
- [ ] Bump the `?v=YYYY-MM` query on the three `<link rel="icon">` entries in `index.html` in the same commit — replacing bytes behind a fixed URL leaves Google/browser caches stale for weeks.
- [ ] Note: Google's favicon pipeline lags (days–weeks). There is no force-refresh; keep the version param bump + request reindexing and be patient.
- [ ] `googlebe84d5efb8d6080c.html` stays in `public/` forever — removing it invalidates the Search Console property.

Cloudflare Pages:
- [ ] Production = Cloudflare Pages project `portfolio`, branch `prod`. There is no GitHub Pages/Vercel deploy (config removed).
- [ ] `public/_redirects` carries the legacy 301s (`/about`, `/skills`, `/experience`, plus slash variants) straight to their trailing-slash targets; unknown paths fall through to `404.html` (served with a real 404 status). Do not re-add a catch-all `/* /index.html 200` — it resurrects soft-404s.
- [ ] Zone settings: Always Use HTTPS on, SSL Full (strict), HSTS on.
- [ ] **Outstanding:** `www.zakariyakhalid.com` currently answers 200 with the
  apex canonical, so it is a second host for the same pages. Add a Cloudflare
  Redirect Rule `www` → apex (301) at the zone level; `_redirects` cannot
  redirect across hostnames.
- [ ] Security → Bots: verify Bot Fight Mode is NOT blocking verified Googlebot/Googlebot-Favicon (or leave everything at "verified bots allowed").

Google Search Console:
- [ ] Property already verified via `public/googlebe84d5efb8d6080c.html`.
- [ ] Submit sitemap: https://zakariyakhalid.com/sitemap.xml
- [ ] URL Inspection → request indexing for `/` and key pages.
- [ ] Monitor "Performance" → queries for "Zakariya Khalid"; iterate titles/descriptions.
- [ ] Add internal links between pages (already via nav).

## 5. Namesake disambiguation tips
- Use the full name + "design engineer" + "Orca Systems" consistently. The
  standalone title is "Design Engineer // Independent Developer"; in running
  prose it is "Independent Design Engineer".
- Publish a short "About Zakariya Khalid" article (long-form) to own the query.
- Add `knowsAbout` topics matching your projects.
- Keep NAP (name/location) consistent across profiles.
