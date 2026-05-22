# PulseWire: React News Performance Optimizer

A production-minded React news aggregator that consumes top stories from HackerNews and demonstrates measurable frontend performance engineering.

## Highlights

- Fetches top 500 HackerNews stories.
- Filter by title and sort by score.
- Virtualized rendering for large lists.
- Parallel data-fetch strategy to remove the N+1 waterfall.
- Code splitting with React.lazy and Suspense.
- Bundle analysis report generated on build as stats.html.
- Containerized deployment with Docker and Docker Compose.

## Tech Stack

- React (Vite)
- @tanstack/react-virtual
- lodash (cherry-picked import)
- rollup-plugin-visualizer
- Docker + Nginx

## Branch Strategy

- main: optimized production implementation
- slow-version: intentionally unoptimized baseline with anti-patterns

## Local Development

### 1) Install dependencies

```bash
npm install
```

### 2) Run in dev mode

```bash
npm run dev
```

Open: http://localhost:3000

### 3) Production build

```bash
npm run build
```

Build outputs:

- dist/
- stats.html (bundle analysis)

### 4) Preview production build locally

```bash
npm run preview
```

## Run with Docker Compose

```bash
docker compose up -d --build
```

Open: http://localhost:3000

Stop services:

```bash
docker compose down
```

## Environment Variables

See .env.example

- PORT: External host port mapped to container port 80.

## Verification Anchors (for automated checks)

- Hero image selector: data-testid="hero-image"
- Virtualized list container: data-testid="article-list"
- Rendered item selector: data-testid="article-item"

## Performance Process

Detailed measurements and optimization timeline are documented in PERFORMANCE.md.
