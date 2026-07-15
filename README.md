# DataLoom AI

> Explore data with evidence.

DataLoom AI is a production-minded, AI-assisted workspace for profiling, visualizing, and understanding tabular data. It demonstrates how a senior frontend engineer can turn dense analytics workflows into an accessible, responsive product—with deterministic AI behavior that is safe to demo without paid services.

![DataLoom AI social preview](public/og.png)

## Product highlights

- Dataset workspace with recent sources, metadata, and connection navigation
- KPI overview, regional revenue visualization, category contribution, and data-health profiling
- Paginated, responsive data table with typed columns
- Column-level profile for completeness, uniqueness, and distributions
- Region filters that update summary metrics and table results
- “Ask DataLoom” natural-language analysis with deterministic responses, evidence, and lineage details
- SQL and import workflows, including CSV, Excel, JSON, Parquet, and connector affordances
- Deliberate loading, disabled, modal, empty, and filtered states
- Keyboard-friendly controls, semantic landmarks, form labels, visible focus states, and reduced-motion support
- Mock API route, unit tests, Playwright smoke test, CI, Docker, and social metadata

## Architecture

```mermaid
flowchart LR
  U["Analyst"] --> UI["Next.js App Router UI"]
  UI --> S["Explorer state"]
  S --> V["Overview / Table / Profile"]
  S --> F["Filters and pagination"]
  UI --> AI["Deterministic insight engine"]
  AI --> E["Explanation + evidence"]
  UI --> API["Mock dataset API"]
  API --> D["Realistic analytics fixtures"]
```

The showcase keeps domain data local so reviewers can run every feature immediately. UI state is colocated in the explorer shell; reusable view components isolate table and profile concerns. The mock API provides the seam for replacing fixtures with a warehouse or DuckDB-backed service.

## Tech stack

- Next.js App Router and React 19
- TypeScript with strict checking
- Tailwind CSS toolchain plus a bespoke CSS design system
- Vinext/Vite runtime for fast local and Cloudflare-compatible builds
- Node test runner and Playwright
- ESLint, Prettier, GitHub Actions, and Docker

## Quick start

Requirements: Node.js 22.13 or newer.

```bash
git clone https://github.com/PriyankaSDaida/dataloom-ai.git
cd dataloom-ai
npm install
npm run dev -- --port 3003
```

Open [http://localhost:3003](http://localhost:3003).

No API key is required. Copy `.env.example` to `.env.local` only when experimenting with a real model provider.

## Commands

```bash
npm run dev          # local development
npm run build        # production build
npm run lint         # ESLint
npm run typecheck    # strict TypeScript validation
npm test             # fast repository tests
npm run test:e2e     # Playwright smoke test
npm run format:check # formatting validation
```

## Repository map

```text
app/
├── api/datasets/route.ts  # deterministic mock API
├── globals.css            # tokens, layout, components, responsive states
├── layout.tsx             # metadata and social sharing
└── page.tsx               # explorer shell and interactive views
tests/
├── e2e/explorer.spec.ts   # critical user journey
└── repository.test.mjs    # fast feature contracts
.github/workflows/ci.yml   # quality pipeline
Dockerfile                 # reproducible production image
public/og.png              # generated sharing artwork
```

## Design and engineering tradeoffs

- **Deterministic AI over a live provider:** the demo is instant, free, private, and reliable in interviews. The response contract is intentionally shaped for a later model/tool-calling adapter.
- **CSS-native charts over a chart dependency:** the current visualizations are lightweight and accessible for the fixed showcase dataset. A production version would use a tested visualization layer for arbitrary domains and zooming.
- **Client state over a global store:** the feature surface is cohesive enough for local state. URL-backed filters and a query cache become worthwhile when multiple routes share datasets.
- **Preview rows over a full warehouse:** realistic fixtures expose interaction and information-design decisions without pretending a browser is a data platform.
- **Pagination over unbounded rendering:** the table keeps DOM size predictable. Server pagination or virtualization would be selected based on backend and row-volume constraints.

## Testing strategy

Fast Node tests protect the project’s product contracts and deterministic API. Playwright covers the highest-value journey: open a dataset, inspect the table, ask a question, and receive a grounded explanation. CI adds formatting, linting, type checking, tests, and a production build on every change.

## Interview talking points

- How evidence and lineage make AI analytics more trustworthy
- Why deterministic fixtures are useful for demos and contract-first development
- How to evolve local state into URL state, React Query caching, and server-side pagination
- Accessibility choices for dense enterprise interfaces
- Boundaries between profiling, semantic modeling, query execution, and explanation generation
- How the API seam could support DuckDB, Snowflake, BigQuery, or PostgreSQL

## Roadmap

- [ ] Browser-side DuckDB for real CSV and Parquet analysis
- [ ] Saved notebooks and shareable query URLs
- [ ] Schema-aware text-to-SQL with a sandboxed query validator
- [ ] Chart recommendation and editable visualization specs
- [ ] Dataset version history, lineage graph, and audit log
- [ ] Role-based access and workspace collaboration
- [ ] Virtualized million-row table and streaming query results

## Screenshots

| Overview                                   | AI analysis                                   |
| ------------------------------------------ | --------------------------------------------- |
| _Add `docs/overview.png` after deployment_ | _Add `docs/ai-analysis.png` after deployment_ |

## Author

Built by **Priyanka S. Daida** as a senior frontend/full-stack engineering portfolio project.

## License

MIT
