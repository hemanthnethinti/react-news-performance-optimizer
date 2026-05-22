import { useState } from "react";

const tips = [
  "Parallel requests remove the N+1 waterfall and dramatically shrink fetch latency.",
  "Virtualized rendering keeps DOM node count tiny even with 500 records.",
  "Cherry-picked imports avoid pulling unnecessary lodash code into the bundle.",
  "A reusable Intl.DateTimeFormat avoids repeated expensive object creation.",
  "Lazy-loaded secondary UI creates additional JS chunks and lowers initial parse cost.",
];

export default function InsightsDrawer() {
  const [open, setOpen] = useState(false);

  return (
    <aside className="insights">
      <button className="insights-toggle" onClick={() => setOpen((v) => !v)}>
        {open ? "Hide Engineering Notes" : "Show Engineering Notes"}
      </button>
      {open ? (
        <ul className="insights-list">
          {tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      ) : null}
    </aside>
  );
}
