# Performance Audit Report

This document captures the before/after performance engineering process for the news aggregator.

## Baseline (Slow Version)

| Metric / Issue    |      Baseline Score / Observation | Root Cause Analysis                                                                   | Proposed Solution Hypothesis                                           |
| ----------------- | --------------------------------: | ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| LCP               |  8.5s (example from baseline run) | Large unoptimized hero image without responsive sizing slowed first meaningful paint. | Use compressed responsive image variants, add width/height and srcset. |
| INP (via TBT)     | TBT ~1200ms and visible input lag | Full re-render pressure from 500+ list nodes during filtering and sorting.            | Introduce list virtualization and reduce work per render.              |
| CLS               |                              0.45 | Hero image loaded without dimensions and shifted content.                             | Reserve space via width/height and stabilize media loading.            |
| Bundle Size       |                 ~1.5MB main chunk | Imported full lodash and had no lazy-loaded chunks.                                   | Use cherry-picked lodash modules and split non-critical UI.            |
| Network Waterfall |           501 sequential requests | Story details fetched one by one inside await loop.                                   | Fetch all story details in parallel with Promise.all.                  |

## Optimization Log

### 1) Parallelized Story Fetching

- Change: Replaced sequential loop-based item fetching with Promise.all over 500 IDs.
- Result: Dramatically reduced data availability latency and improved interactive readiness.
- Why it worked: Network requests no longer block one another in a waterfall pattern.

### 2) Virtualized List Rendering

- Change: Implemented @tanstack/react-virtual for article list.
- Result: DOM node count remained low (<50 visible rows), improving responsiveness.
- Why it worked: Browser layout/paint/reconciliation work became proportional to viewport size, not data size.

### 3) Dependency and Render-path Optimization

- Change: Switched to cherry-picked lodash import (lodash/sortBy), memoized row component, reused single Intl.DateTimeFormat formatter.
- Result: Smaller effective bundle payload and lower render overhead.
- Why it worked: Removed unnecessary library code and reduced repeated expensive computations.

### 4) Hero Image Optimization

- Change: Added width, height, srcset, sizes and async decoding for hero media.
- Result: Better layout stability and improved LCP behavior.
- Why it worked: Browser receives explicit layout constraints and can choose an appropriate source variant.

### 5) Code Splitting

- Change: Lazy-loaded non-critical insights drawer using React.lazy + Suspense.
- Result: Production build now emits multiple JavaScript chunks.
- Why it worked: Non-critical code moved off the initial critical path.

## Final Validation Checklist

- Optimized app on main branch.
- Slow baseline app on slow-version branch.
- Dockerized runtime with docker-compose healthcheck.
- stats.html generated at build time.
- Test IDs required by automation are present.
