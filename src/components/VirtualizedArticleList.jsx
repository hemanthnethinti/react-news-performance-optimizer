import { useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import ArticleItem from "./ArticleItem";

const ROW_HEIGHT = 112;

export default function VirtualizedArticleList({ articles }) {
  const parentRef = useRef(null);

  const rowVirtualizer = useVirtualizer({
    count: articles.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ROW_HEIGHT,
    overscan: 8,
  });

  const virtualItems = rowVirtualizer.getVirtualItems();

  return (
    <section className="list-wrapper">
      <div
        ref={parentRef}
        className="list-scroll"
        data-testid="article-list"
        aria-label="Article list"
      >
        <div
          style={{
            height: `${rowVirtualizer.getTotalSize()}px`,
            width: "100%",
            position: "relative",
          }}
        >
          {virtualItems.map((virtualRow) => {
            const article = articles[virtualRow.index];
            if (!article) return null;

            return (
              <div
                key={article.id || virtualRow.key}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  transform: `translateY(${virtualRow.start}px)`,
                }}
              >
                <ArticleItem article={article} index={virtualRow.index} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
