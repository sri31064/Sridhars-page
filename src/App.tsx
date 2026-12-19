import { useState } from "react";
import { ARTICLES_PER_WEEK, weeklySets } from "./articles";
import ArticleCard from "./ArticleCard";
import CorrosionMechanisms from "./CorrosionMechanisms";
import ResourcesSidebar from "./ResourcesSidebar";

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
// Monday 23 November 2026 (UTC) — the week the first selection was published.
const ANCHOR_MONDAY = Date.UTC(2026, 10, 23);

type Tab = "articles" | "mechanisms";

/** 1-based week number of Sridhar's Page for the given time. */
function weekNumber(now: number): number {
  return Math.max(1, Math.floor((now - ANCHOR_MONDAY) / WEEK_MS) + 1);
}

function formatDate(ms: number): string {
  return new Date(ms).toLocaleDateString(undefined, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function App() {
  const [tab, setTab] = useState<Tab>("articles");
  const now = Date.now();
  const currentWeek = weekNumber(now);
  const currentWeekStart = ANCHOR_MONDAY + (currentWeek - 1) * WEEK_MS;

  // Show this week's set when it has been published. If no new articles were
  // added for this week, repeat the latest published set and say so.
  const publishedSets = weeklySets.filter((set) => set.week <= currentWeek);
  const shownSet = publishedSets[publishedSets.length - 1] ?? weeklySets[0];
  const isRepeat = shownSet.week !== currentWeek;
  const shownWeekStart = ANCHOR_MONDAY + (shownSet.week - 1) * WEEK_MS;
  const nextUpdate = currentWeekStart + WEEK_MS;

  return (
    <div className="page">
      <header className="site-header">
        <h1>Sridhar&rsquo;s Page</h1>
        <p className="tagline">
          Curated free technical reading on materials science, corrosion,
          pipeline integrity, and process safety.
        </p>
      </header>

      <nav className="tabs" aria-label="Page sections">
        <button
          type="button"
          className={`tab ${tab === "articles" ? "tab-active" : ""}`}
          onClick={() => setTab("articles")}
          aria-current={tab === "articles" ? "page" : undefined}
        >
          Weekly articles
        </button>
        <button
          type="button"
          className={`tab ${tab === "mechanisms" ? "tab-active" : ""}`}
          onClick={() => setTab("mechanisms")}
          aria-current={tab === "mechanisms" ? "page" : undefined}
        >
          Corrosion damage mechanisms
        </button>
      </nav>

      <div className={tab === "articles" ? "layout" : "layout layout-single"}>
        <main>
          {tab === "articles" ? (
            <>
              <div
                className={`week-banner${isRepeat ? " week-banner-repeat" : ""}`}
              >
                <span className="week-label">
                  {isRepeat
                    ? `Week ${currentWeek} · repeat of Week ${shownSet.week}`
                    : `Week ${shownSet.week} · new articles`}
                </span>
                <span className="week-dates">
                  Week of {formatDate(currentWeekStart)}
                </span>
              </div>

              {isRepeat && (
                <p className="week-repeat-note">
                  No new articles were added for this week, so the page is repeating
                  the Week {shownSet.week} selection from{" "}
                  {formatDate(shownWeekStart)}.
                </p>
              )}

              <div className="article-list">
                {shownSet.articles.map((article) => (
                  <ArticleCard key={article.url} article={article} />
                ))}
              </div>
            </>
          ) : (
            <CorrosionMechanisms />
          )}
        </main>

        {tab === "articles" && <ResourcesSidebar />}
      </div>

      <footer className="site-footer">
        {tab === "articles" ? (
          <>
            <p>
              {isRepeat
                ? "New articles are normally added every Monday. Next update: "
                : `A fresh selection of ${ARTICLES_PER_WEEK} articles appears every week. Next update: `}
              <strong>{formatDate(nextUpdate)}</strong>.
            </p>
            <p className="footer-note">
              All articles are free to read online — open-access journals or
              public investigation reports. Links open in a new tab.
            </p>
          </>
        ) : (
          <p className="footer-note">
            Mechanism descriptions are for general technical reference. Follow
            applicable codes, standards, and site-specific engineering judgment.
          </p>
        )}
      </footer>
    </div>
  );
}
