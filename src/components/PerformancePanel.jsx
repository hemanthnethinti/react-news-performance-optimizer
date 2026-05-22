export default function PerformancePanel({ total, shown, query }) {
  return (
    <section className="perf-panel" aria-label="Performance panel">
      <div>
        <p className="kicker">Live Stats</p>
        <h2>Fast by architecture, not by luck.</h2>
      </div>
      <div className="perf-metrics">
        <article>
          <p className="metric-label">Total fetched</p>
          <p className="metric-value">{total}</p>
        </article>
        <article>
          <p className="metric-label">Visible after filter</p>
          <p className="metric-value">{shown}</p>
        </article>
        <article>
          <p className="metric-label">Search term</p>
          <p className="metric-value metric-query">{query || "none"}</p>
        </article>
      </div>
    </section>
  );
}
