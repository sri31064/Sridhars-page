import type { Article } from "./articles";

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="card">
      <span className="topic-tag">{article.topic}</span>
      <h2 className="card-title">
        <a href={article.url} target="_blank" rel="noopener noreferrer">
          {article.title}
        </a>
      </h2>
      <p className="card-meta">
        {article.source} · {article.year}
      </p>
      <p className="card-summary">{article.summary}</p>
      <a
        className="card-link"
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        Read the article ↗
      </a>
    </article>
  );
}
