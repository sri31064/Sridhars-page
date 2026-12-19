# Sridhar's Page

A personal website listing free technical articles on materials science and
engineering, corrosion damage mechanisms, development of new materials/alloys,
integrity assessment of pipelines and plant in oil and gas, and major
accidents/incidents (fire, gas leakage).

Each entry shows the article title (clicking it opens the article in a new
tab), a 4–5 sentence summary, and the source and year.

## Resources sidebar

A right-hand **Resources** panel is arranged as two aligned columns:

- **API standard** — RP 571, RP 585, RP 970 / RP 941 / TR 942-A,
  RP 1160 / RP 1176 / Bull 1178, RP 580, RP 581, STD 579-1/ASME FFS-1,
  570, 510, 653, RP 574, STD 5L8, RP 651, Spec 5L / RP 5L2 / 5L7 / 5L9,
  RP 652 — each with a one-sentence description. Clicking a designation opens
  its page on the official API webstore (apiwebstore.org) in a new tab.
- **Related OISD standard** — the closest OISD documents covering the same
  subject (e.g. OISD-STD-128/130/134, STD 129, STD 141, STD 188, STD 226,
  GDN 206), also with one-sentence descriptions and links to the official
  OISD catalogue. OISD has no one-to-one equivalent for every API document,
  so these are subject matches rather than replacements.

Both sets of data live in `src/standards.ts` and were verified against API's
live catalogue and OISD's official standards list. On narrow screens the panel
stacks below the articles, and its two sub-columns stack on phones.

## Weekly articles

The site is frontend-only. `src/articles.ts` holds one entry per week in
`weeklySets`, and each entry contains **five articles**. Week 1 is the week
beginning Monday 23 November 2026.

To publish a new week, add a new `WeeklySet` with the next week number and five
new articles. The page picks it up automatically on that Monday.

If no suitable new articles can be found for a week, leave that week out. The
page then repeats the most recent published set and says so explicitly — for
example, **“Week 4 · repeat of Week 3”** — instead of silently wrapping around
to older articles.

## Article archive

`npm run archive` rebuilds a companion archive in
`~/Documents/Sridhar's Page Articles`. It creates one folder per week since
inception, with a `.webloc` shortcut for each article, a `Summaries.md` file
containing the titles, links, source, year, topic, and full summary, and a
top-level `README.md` linking every week. Repeat weeks are named and labelled
as repeats.

## Getting started

```sh
npm install
npm run dev
```

The dev server is pinned to **http://localhost:5175** (see `vite.config.ts`)
and opens the browser automatically, so it won't clash with other Vite apps
running on the usual port 5173.

## Production build

```sh
npm run build     # type-checks, then writes static files to dist/
npm run preview   # serve the built site locally
```

`dist/` is fully static and can be hosted free on GitHub Pages, Netlify,
Cloudflare Pages, or any static host.

## Project structure

```
src/
  main.tsx        React entry point
  App.tsx         Page layout + weekly selection logic
  ArticleCard.tsx Title link, topic tag, source/year, summary
  articles.ts     Weekly article sets (edit this to add a new week)
  ResourcesSidebar.tsx  Right-hand API standards panel
  standards.ts    API standards data (edit this to add/change standards)
  styles.css      Light theme styles
scripts/
  build-article-archive.mjs  Rebuilds the Documents archive
public/favicon.svg
```
