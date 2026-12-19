import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const root = path.resolve(import.meta.dirname, "..");
const articlesPath = path.join(root, "src", "articles.ts");
const appPath = path.join(root, "src", "App.tsx");
const source = fs.readFileSync(articlesPath, "utf8");
const appSource = fs.readFileSync(appPath, "utf8");

const anchorMatch = appSource.match(/ANCHOR_MONDAY\s*=\s*Date\.UTC\((\d+),\s*(\d+),\s*(\d+)\)/);
if (!anchorMatch) {
  console.error("Could not find ANCHOR_MONDAY in src/App.tsx");
  process.exit(2);
}
const [, y, m, d] = anchorMatch.map(Number);
const ANCHOR_MONDAY = Date.UTC(y, m, d);
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

const now = Date.now();
const currentWeek = Math.max(1, Math.floor((now - ANCHOR_MONDAY) / WEEK_MS) + 1);
const weekMatches = [...source.matchAll(/\bweek:\s*(\d+)\b/g)].map((m) => Number(m[1]));
const maxWeek = weekMatches.length ? Math.max(...weekMatches) : 0;
const hasCurrent = weekMatches.includes(currentWeek);

const currentWeekStart = new Date(ANCHOR_MONDAY + (currentWeek - 1) * WEEK_MS)
  .toISOString()
  .slice(0, 10);

const msg = hasCurrent
  ? `Sridhar's Page: Week ${currentWeek} (${currentWeekStart}) is present (latest defined: Week ${maxWeek}).`
  : `Sridhar's Page: Week ${currentWeek} (${currentWeekStart}) is MISSING. Latest defined: Week ${maxWeek}. Add 5 new articles to src/articles.ts.`;

console.log(msg);

if (!hasCurrent) {
  // macOS notification (best-effort)
  try {
    const safe = msg.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
    execSync(`osascript -e 'display notification "${safe}" with title "Sridhar\'s Page"'`);
  } catch {}
  process.exit(1);
}
