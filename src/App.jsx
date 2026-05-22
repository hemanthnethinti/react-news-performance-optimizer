import { Suspense, lazy, useEffect, useMemo, useState } from "react";
import sortBy from "lodash/sortBy";
import VirtualizedArticleList from "./components/VirtualizedArticleList";
import PerformancePanel from "./components/PerformancePanel";

const InsightsDrawer = lazy(() => import("./components/InsightsDrawer"));

const TOP_STORIES_URL = "https://hacker-news.firebaseio.com/v0/topstories.json";
const STORY_DETAILS_URL = "https://hacker-news.firebaseio.com/v0/item";

export default function App() {
  const [articles, setArticles] = useState([]);
  const [query, setQuery] = useState("");
  const [sortDescending, setSortDescending] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchArticles() {
      try {
        setLoading(true);
        const idsResponse = await fetch(TOP_STORIES_URL);
        const storyIds = await idsResponse.json();
        const cappedIds = storyIds.slice(0, 500);

        const fetches = cappedIds.map((id) =>
          fetch(`${STORY_DETAILS_URL}/${id}.json`).then((res) => res.json()),
        );

        const stories = await Promise.all(fetches);
        const cleaned = stories.filter(Boolean);

        if (active) {
          setArticles(cleaned);
        }
      } catch (fetchError) {
        if (active) {
          setError("Failed to fetch HackerNews stories. Please retry.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchArticles();

    return () => {
      active = false;
    };
  }, []);

  const filteredArticles = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return articles;

    return articles.filter((article) =>
      (article?.title || "").toLowerCase().includes(needle),
    );
  }, [articles, query]);

  const displayedArticles = useMemo(() => {
    const ordered = sortBy(filteredArticles, [(article) => article.score ?? 0]);
    return sortDescending ? ordered.reverse() : ordered;
  }, [filteredArticles, sortDescending]);

  return (
    <main className="page-shell">
      <header className="hero">
        <img
          data-testid="hero-image"
          className="hero-image"
          src="https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1600&q=70"
          srcSet={[
            "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=640&q=70 640w",
            "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1024&q=70 1024w",
            "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1600&q=70 1600w",
          ].join(", ")}
          sizes="(max-width: 768px) 100vw, 1200px"
          width="1600"
          height="640"
          alt="A newsroom desk with newspapers and laptop"
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero-overlay">
          <p className="kicker">PulseWire</p>
          <h1>High-Performance React News Aggregator</h1>
          <p>
            Live top stories from HackerNews, engineered for speed, stable
            layout, and responsive interactions.
          </p>
        </div>
      </header>

      <PerformancePanel
        total={articles.length}
        shown={displayedArticles.length}
        query={query}
      />

      <section className="controls" aria-label="Article controls">
        <label htmlFor="article-filter">Filter by title</label>
        <input
          id="article-filter"
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search stories..."
        />

        <button type="button" onClick={() => setSortDescending((v) => !v)}>
          Sort by score: {sortDescending ? "High to low" : "Low to high"}
        </button>
      </section>

      {loading ? <p className="status">Loading 500 stories...</p> : null}
      {error ? <p className="status error">{error}</p> : null}

      {!loading && !error ? (
        <VirtualizedArticleList articles={displayedArticles} />
      ) : null}

      <Suspense fallback={<p className="status">Loading insights panel...</p>}>
        <InsightsDrawer />
      </Suspense>
    </main>
  );
}
