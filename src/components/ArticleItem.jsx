import { memo } from "react";
import { formatUnixTime } from "../utils/formatters";

function ArticleItem({ article, index }) {
  return (
    <article className="article-card" data-testid="article-item">
      <div className="article-rank">#{index + 1}</div>
      <div className="article-content">
        <a
          className="article-title"
          href={
            article.url || `https://news.ycombinator.com/item?id=${article.id}`
          }
          target="_blank"
          rel="noopener noreferrer"
        >
          {article.title || "Untitled story"}
        </a>
        <p className="article-meta">
          <span>by {article.by || "unknown"}</span>
          <span>{article.score ?? 0} points</span>
          <span>{formatUnixTime(article.time)}</span>
        </p>
      </div>
    </article>
  );
}

export default memo(ArticleItem);
