import {
  mkdirSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
const { ARTICLES_PER_WEEK, weeklySets } = await import(
  new URL("../src/articles.ts", import.meta.url).href
);

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
// Week 1 begins Monday 23 November 2026 (UTC).
const ANCHOR_MONDAY = Date.UTC(2026, 10, 23);
const ROOT = join(homedir(), "Documents", "Sridhar's Page Articles");

function isoDate(ms) {
  return new Date(ms).toISOString().slice(0, 10);
}

function displayDate(ms) {
  return new Date(ms).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function sanitize(name) {
  return name
    .replace(/[\\/:*?"<>|]/g, " - ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 180)
    .replace(/[. ]+$/, "");
}

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function webloc(url) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>URL</key>
  <string>${escapeXml(url)}</string>
</dict>
</plist>
`;
}

function pad(week) {
  return String(week).padStart(2, "0");
}

const currentWeek = Math.max(
  1,
  Math.floor((Date.now() - ANCHOR_MONDAY) / WEEK_MS) + 1,
);

const setByWeek = new Map(weeklySets.map((set) => [set.week, set]));
const records = [];
let latest = null;

for (let week = 1; week <= currentWeek; week += 1) {
  const set = setByWeek.get(week);
  if (set) {
    if (set.articles.length !== ARTICLES_PER_WEEK) {
      console.warn(
        `Warning: Week ${week} has ${set.articles.length} articles, expected ${ARTICLES_PER_WEEK}.`,
      );
    }
    latest = { week, articles: set.articles };
    records.push({ week, source: latest, repeatOf: null });
  } else {
    records.push({ week, source: latest, repeatOf: latest.week });
  }
}

for (const record of records) {
  const weekStart = ANCHOR_MONDAY + (record.week - 1) * WEEK_MS;
  const suffix = record.repeatOf
    ? ` (repeat of Week ${pad(record.repeatOf)})`
    : "";
  record.weekStart = weekStart;
  record.folderName = `Week ${pad(record.week)} - ${isoDate(weekStart)}${suffix}`;
}

mkdirSync(ROOT, { recursive: true });

// Remove a week folder from an earlier run if its label is now out of date
// (for example, a repeat folder that has since received new articles).
const expectedByWeek = new Map(
  records.map((record) => [record.week, record.folderName]),
);
for (const entry of readdirSync(ROOT, { withFileTypes: true })) {
  if (!entry.isDirectory() || !/^Week \d{2} - /.test(entry.name)) continue;
  const week = Number(entry.name.slice(5, 7));
  const expected = expectedByWeek.get(week);
  if (expected && expected !== entry.name) {
    rmSync(join(ROOT, entry.name), { recursive: true, force: true });
  }
}

for (const record of records) {
  const folder = join(ROOT, record.folderName);
  mkdirSync(folder, { recursive: true });

  for (const existing of readdirSync(folder)) {
    if (existing.endsWith(".webloc")) rmSync(join(folder, existing));
  }

  record.source.articles.forEach((article, index) => {
    const file = `${pad(index + 1)} - ${sanitize(article.title)}.webloc`;
    writeFileSync(join(folder, file), webloc(article.url));
  });

  const lines = [
    `# Week ${pad(record.week)} — ${displayDate(record.weekStart)}`,
    "",
    `This is the set of five articles shown on **Sridhar's Page** for the week beginning ${displayDate(record.weekStart)}.`,
    "",
  ];

  if (record.repeatOf) {
    const source = records.find((item) => item.week === record.repeatOf);
    lines.push(
      `> No new articles were added for this week. This is a repeat of [Week ${pad(record.repeatOf)}](<../${source.folderName}/Summaries.md>) (${displayDate(source.weekStart)}).`,
      "",
    );
  }

  for (const [index, article] of record.source.articles.entries()) {
    lines.push(
      `## ${index + 1}. [${article.title}](${article.url})`,
      "",
      `**Topic:** ${article.topic}  `,
      `**Source:** ${article.source} · **Year:** ${article.year}`,
      "",
      article.summary,
      "",
    );
  }

  writeFileSync(join(folder, "Summaries.md"), lines.join("\n"));
}

const nextWeekStart = ANCHOR_MONDAY + currentWeek * WEEK_MS;
const nextSet = setByWeek.get(currentWeek + 1);

const readme = [
  "# Sridhar's Page — Article Archive",
  "",
  `Last updated ${displayDate(Date.now())}.`,
  "",
  "This folder keeps a week-by-week record of the five articles shown on Sridhar's Page, together with the summaries written for them. Each weekly folder contains:",
  "",
  "- Five `.webloc` shortcut files — double-click one to open the article in your default browser.",
  "- `Summaries.md` — the article titles as clickable links, source/year, topic, and the full summary.",
  "",
  "## Weeks since inception",
  "",
];

for (const record of records) {
  const label = record.folderName;
  const note = record.repeatOf
    ? `repeat of Week ${pad(record.repeatOf)}`
    : "new articles";
  readme.push(`- [${label}](<${label}/Summaries.md>) — ${note}`);
}

readme.push(
  "",
  "## Current page",
  "",
  `As of ${displayDate(Date.now())}, the page is showing **Week ${pad(currentWeek)}** (week beginning ${displayDate(ANCHOR_MONDAY + (currentWeek - 1) * WEEK_MS)}).`,
  "",
  nextSet
    ? `Next update: ${displayDate(nextWeekStart)} — Week ${pad(currentWeek + 1)} with new articles.`
    : `Next update: ${displayDate(nextWeekStart)} — Week ${pad(currentWeek + 1)}. No new articles have been saved for that week yet, so it will be labelled a repeat of Week ${pad(records[records.length - 1].source.week)} unless five new articles are added.`,
  "",
  "## How this folder is maintained",
  "",
  "Run `npm run archive` from the Sridhar's Page project (`/Users/rsridhar/sridhars-page`). The script reads the weekly sets in `src/articles.ts` and rebuilds this archive, including any repeat weeks.",
  "",
  "## Notes",
  "",
  "- The page itself is at <http://localhost:5175> when its local dev server is running.",
  "- Weeks are anchored to Monday 23 November 2026 (UTC), the first week of Sridhar's Page.",
  "- These are links to the publicly available articles, not full-text copies.",
  "",
);

writeFileSync(join(ROOT, "README.md"), readme.join("\n"));
writeFileSync(join(ROOT, "Sridhar's Page.webloc"), webloc("http://localhost:5175/"));

console.log(
  JSON.stringify(
    {
      root: ROOT,
      currentWeek,
      nextWeek: currentWeek + 1,
      nextWeekHasNewArticles: Boolean(nextSet),
      folders: records.map((record) => ({
        week: record.week,
        folder: record.folderName,
        repeatOf: record.repeatOf,
        articles: record.source.articles.length,
      })),
    },
    null,
    2,
  ),
);
