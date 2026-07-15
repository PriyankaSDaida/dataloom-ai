"use client";
import { FormEvent, useMemo, useState } from "react";

type Row = {
  date: string;
  region: string;
  category: string;
  product: string;
  revenue: number;
  orders: number;
  margin: number;
  channel: string;
};
const rows: Row[] = [
  {
    date: "2025-06-18",
    region: "North America",
    category: "Software",
    product: "Insight Pro",
    revenue: 28420,
    orders: 142,
    margin: 68.4,
    channel: "Direct",
  },
  {
    date: "2025-06-18",
    region: "Europe",
    category: "Services",
    product: "Advisory Plus",
    revenue: 21860,
    orders: 67,
    margin: 54.2,
    channel: "Partner",
  },
  {
    date: "2025-06-17",
    region: "Asia Pacific",
    category: "Hardware",
    product: "Edge Node X2",
    revenue: 19480,
    orders: 89,
    margin: 41.8,
    channel: "Marketplace",
  },
  {
    date: "2025-06-17",
    region: "North America",
    category: "Subscriptions",
    product: "Cloud Base",
    revenue: 17320,
    orders: 216,
    margin: 76.1,
    channel: "Self-serve",
  },
  {
    date: "2025-06-16",
    region: "Europe",
    category: "Software",
    product: "Insight Pro",
    revenue: 25350,
    orders: 128,
    margin: 69.2,
    channel: "Direct",
  },
  {
    date: "2025-06-16",
    region: "Latin America",
    category: "Services",
    product: "Launch Pack",
    revenue: 11240,
    orders: 45,
    margin: 48.7,
    channel: "Partner",
  },
  {
    date: "2025-06-15",
    region: "Asia Pacific",
    category: "Subscriptions",
    product: "Cloud Base",
    revenue: 22680,
    orders: 248,
    margin: 78.3,
    channel: "Self-serve",
  },
  {
    date: "2025-06-15",
    region: "North America",
    category: "Hardware",
    product: "Edge Node X2",
    revenue: 31220,
    orders: 134,
    margin: 43.6,
    channel: "Direct",
  },
  {
    date: "2025-06-14",
    region: "Europe",
    category: "Subscriptions",
    product: "Cloud Scale",
    revenue: 20760,
    orders: 172,
    margin: 74.8,
    channel: "Marketplace",
  },
  {
    date: "2025-06-14",
    region: "Asia Pacific",
    category: "Software",
    product: "Signal Studio",
    revenue: 26780,
    orders: 119,
    margin: 66.9,
    channel: "Partner",
  },
  {
    date: "2025-06-13",
    region: "Latin America",
    category: "Software",
    product: "Signal Studio",
    revenue: 13890,
    orders: 76,
    margin: 63.4,
    channel: "Direct",
  },
  {
    date: "2025-06-13",
    region: "North America",
    category: "Services",
    product: "Advisory Plus",
    revenue: 29840,
    orders: 84,
    margin: 56.7,
    channel: "Direct",
  },
];
const datasets = [
  {
    name: "commerce_revenue.csv",
    meta: "24.8K rows · 8 columns",
    size: "2.4 MB",
    active: true,
  },
  {
    name: "customer_segments.parquet",
    meta: "8.1K rows · 14 columns",
    size: "896 KB",
  },
  {
    name: "campaign_performance.xlsx",
    meta: "4.2K rows · 11 columns",
    size: "642 KB",
  },
];
const prompts = [
  "What drove revenue growth?",
  "Compare regions by margin",
  "Which products are underperforming?",
];
const answers = {
  growth: {
    title: "Revenue growth is led by subscriptions",
    text: "Subscriptions contributed 31% of recent growth, driven by Cloud Base in Asia Pacific and North America. Direct software sales were the second-largest driver.",
    facts: [
      ["Subscriptions", "+$184K"],
      ["Software", "+$121K"],
      ["Asia Pacific", "+18.4%"],
    ],
  },
  margin: {
    title: "North America has the strongest blended margin",
    text: "North America leads at 61.7%, 4.3 points above Europe. Asia Pacific subscription strength offsets lower hardware margins.",
    facts: [
      ["North America", "61.7%"],
      ["Europe", "57.4%"],
      ["Asia Pacific", "55.9%"],
    ],
  },
  products: {
    title: "Launch Pack needs attention",
    text: "Launch Pack is 14% below its 30-day revenue baseline and has the lowest repeat purchase rate. Edge Node X2 has strong revenue but compressed margin.",
    facts: [
      ["Launch Pack", "−14.0%"],
      ["Edge Node X2", "43.6% margin"],
      ["Cloud Base", "+22.8%"],
    ],
  },
};

export default function Home() {
  const [view, setView] = useState<"overview" | "table" | "profile">(
      "overview",
    ),
    [region, setRegion] = useState("All regions"),
    [query, setQuery] = useState(""),
    [answer, setAnswer] = useState<typeof answers.growth>(),
    [thinking, setThinking] = useState(false),
    [page, setPage] = useState(0),
    [upload, setUpload] = useState(false),
    [sql, setSql] = useState(false);
  const filtered = useMemo(
    () =>
      region === "All regions" ? rows : rows.filter((r) => r.region === region),
    [region],
  );
  const summary = useMemo(
    () => ({
      revenue: filtered.reduce((a, r) => a + r.revenue, 0),
      orders: filtered.reduce((a, r) => a + r.orders, 0),
      margin: filtered.reduce((a, r) => a + r.margin, 0) / filtered.length,
    }),
    [filtered],
  );
  const byRegion = useMemo(
    () =>
      ["North America", "Europe", "Asia Pacific", "Latin America"].map(
        (name) => ({
          name,
          value: rows
            .filter((r) => r.region === name)
            .reduce((a, r) => a + r.revenue, 0),
        }),
      ),
    [],
  );
  function ask(e: FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    setThinking(true);
    setAnswer(undefined);
    window.setTimeout(() => {
      const q = query.toLowerCase();
      setAnswer(
        q.includes("margin")
          ? answers.margin
          : q.includes("under") || q.includes("product")
            ? answers.products
            : answers.growth,
      );
      setThinking(false);
    }, 800);
  }
  return (
    <div className="explorer">
      <aside className="sidebar">
        <div className="logo">
          <span>DL</span>
          <b>DataLoom</b>
          <em>AI</em>
        </div>
        <button className="workspace-switcher">
          <span>PS</span>
          <div>
            <b>Priya’s workspace</b>
            <small>Personal · 3 datasets</small>
          </div>
          <i>⌄</i>
        </button>
        <nav>
          <p>WORKSPACE</p>
          <button className="active">▦ Explore</button>
          <button>⌁ Notebooks</button>
          <button>▤ Dashboards</button>
          <p>DATA</p>
          <button>
            ◫ Datasets <em>3</em>
          </button>
          <button>⚿ Connections</button>
          <button>↻ Queries</button>
        </nav>
        <div className="recent">
          <div>
            <p>RECENT DATASETS</p>
            <button>＋</button>
          </div>
          {datasets.map((d) => (
            <button key={d.name} className={d.active ? "active" : ""}>
              <i>▧</i>
              <span>
                <b>{d.name}</b>
                <small>{d.meta}</small>
              </span>
            </button>
          ))}
        </div>
        <div className="sidebar-foot">
          <button>?</button>
          <button>⚙</button>
          <span>PS</span>
        </div>
      </aside>
      <main className="main">
        <header className="topbar">
          <div className="crumb">
            <span>Datasets</span>
            <i>/</i>
            <b>commerce_revenue.csv</b>
            <em>CSV</em>
          </div>
          <div>
            <button onClick={() => setSql(!sql)}>⌘ SQL</button>
            <button onClick={() => setUpload(true)}>↑ Import data</button>
            <button>Share</button>
          </div>
        </header>
        <div className="dataset-head">
          <div>
            <span className="file-icon">▧</span>
            <div>
              <h1>Commerce revenue</h1>
              <p>
                commerce_revenue.csv · 24,812 rows · 8 columns · Updated 2 min
                ago
              </p>
            </div>
          </div>
          <div>
            <label>
              Region
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
              >
                <option>All regions</option>
                <option>North America</option>
                <option>Europe</option>
                <option>Asia Pacific</option>
                <option>Latin America</option>
              </select>
            </label>
            <button>⋮</button>
          </div>
        </div>
        <div className="tabs">
          <button
            className={view === "overview" ? "active" : ""}
            onClick={() => setView("overview")}
          >
            Overview
          </button>
          <button
            className={view === "table" ? "active" : ""}
            onClick={() => setView("table")}
          >
            Data table
          </button>
          <button
            className={view === "profile" ? "active" : ""}
            onClick={() => setView("profile")}
          >
            Column profile
          </button>
          <button>
            Transforms <span>2</span>
          </button>
        </div>
        <div className="content-shell">
          {view === "overview" && (
            <section className="overview">
              <div className="metrics">
                <article>
                  <small>TOTAL REVENUE</small>
                  <b>${(summary.revenue / 1000).toFixed(1)}K</b>
                  <span className="up">↗ 12.8%</span>
                  <p>vs previous period</p>
                </article>
                <article>
                  <small>ORDERS</small>
                  <b>{summary.orders.toLocaleString()}</b>
                  <span className="up">↗ 8.4%</span>
                  <p>across {filtered.length} records</p>
                </article>
                <article>
                  <small>AVG. MARGIN</small>
                  <b>{summary.margin.toFixed(1)}%</b>
                  <span className="down">↘ 0.7%</span>
                  <p>weighted estimate</p>
                </article>
                <article>
                  <small>DATA QUALITY</small>
                  <b>98.7%</b>
                  <span className="quality">High</span>
                  <p>12 flagged values</p>
                </article>
              </div>
              <div className="chart-card">
                <div className="card-head">
                  <div>
                    <h2>Revenue by region</h2>
                    <p>Sum of revenue, grouped by region</p>
                  </div>
                  <div>
                    <button className="active">Bar</button>
                    <button>Line</button>
                    <button>Table</button>
                  </div>
                </div>
                <div className="bar-chart">
                  {byRegion.map((r, i) => (
                    <div className="bar-col" key={r.name}>
                      <span>${Math.round(r.value / 1000)}K</span>
                      <i
                        style={{ height: `${(r.value / 1000) * 2.2}px` }}
                        data-color={i}
                      />
                      <small>
                        {r.name
                          .replace("North America", "N. America")
                          .replace("Asia Pacific", "Asia Pacific")
                          .replace("Latin America", "LatAm")}
                      </small>
                    </div>
                  ))}
                </div>
                <div className="chart-foot">
                  <span>Generated from 24,812 rows</span>
                  <button>＋ Add to dashboard</button>
                </div>
              </div>
              <div className="bottom-grid">
                <div className="category-card">
                  <div className="card-head">
                    <div>
                      <h2>Category contribution</h2>
                      <p>Share of total revenue</p>
                    </div>
                    <button>•••</button>
                  </div>
                  <div className="donut">
                    <div>
                      <b>4</b>
                      <small>categories</small>
                    </div>
                  </div>
                  <ul>
                    {[
                      ["Software", "34%"],
                      ["Subscriptions", "29%"],
                      ["Services", "23%"],
                      ["Hardware", "14%"],
                    ].map((x, i) => (
                      <li key={x[0]}>
                        <i data-color={i} />
                        <span>{x[0]}</span>
                        <b>{x[1]}</b>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="quality-card">
                  <div className="card-head">
                    <div>
                      <h2>Data health</h2>
                      <p>Automated profiling results</p>
                    </div>
                    <button onClick={() => setView("profile")}>
                      View profile →
                    </button>
                  </div>
                  <div className="health">
                    <span>
                      <i style={{ width: "98.7%" }} />
                    </span>
                    <b>98.7%</b>
                  </div>
                  <div className="checks">
                    <p>
                      <i className="good">✓</i>
                      <span>
                        <b>Complete values</b>
                        <small>24,800 of 24,812 rows</small>
                      </span>
                      <em>99.95%</em>
                    </p>
                    <p>
                      <i className="warn">!</i>
                      <span>
                        <b>Potential outliers</b>
                        <small>Revenue and margin</small>
                      </span>
                      <em>12 rows</em>
                    </p>
                    <p>
                      <i className="good">✓</i>
                      <span>
                        <b>Schema consistency</b>
                        <small>All types inferred</small>
                      </span>
                      <em>8 / 8</em>
                    </p>
                  </div>
                </div>
              </div>
            </section>
          )}
          {view === "table" && (
            <DataTable rows={filtered} page={page} setPage={setPage} />
          )}{" "}
          {view === "profile" && <Profile />}
          <aside className="ai-panel">
            <div className="ai-head">
              <span>✦</span>
              <div>
                <h2>Ask DataLoom</h2>
                <p>Answers grounded in this dataset</p>
              </div>
              <em>AI</em>
            </div>
            <div className="ai-body">
              {!answer && !thinking && (
                <div className="empty-ai">
                  <span>✦</span>
                  <h3>Explore with natural language</h3>
                  <p>
                    Ask a question and I’ll analyze the full dataset, show my
                    work, and cite the fields used.
                  </p>
                </div>
              )}
              {thinking && (
                <div className="thinking">
                  <span />
                  <span />
                  <span />
                  <p>Analyzing 24,812 rows…</p>
                </div>
              )}
              {answer && (
                <div className="answer">
                  <small>INSIGHT</small>
                  <h3>{answer.title}</h3>
                  <p>{answer.text}</p>
                  <div className="facts">
                    {answer.facts.map((x) => (
                      <div key={x[0]}>
                        <span>{x[0]}</span>
                        <b>{x[1]}</b>
                      </div>
                    ))}
                  </div>
                  <div className="evidence">
                    <b>⌘ Analysis details</b>
                    <p>
                      Grouped by <code>category</code> and <code>region</code>,
                      compared with the prior 30-day baseline.
                    </p>
                    <span>8 columns · 24,812 rows · 0 excluded</span>
                  </div>
                  <div className="answer-actions">
                    <button>♡ Helpful</button>
                    <button>Copy</button>
                    <button>＋ Chart</button>
                  </div>
                </div>
              )}
              <div className="suggestions">
                <small>TRY ASKING</small>
                {prompts.map((p) => (
                  <button key={p} onClick={() => setQuery(p)}>
                    {p}
                    <span>→</span>
                  </button>
                ))}
              </div>
            </div>
            <form onSubmit={ask}>
              <label className="sr-only" htmlFor="question">
                Ask a question
              </label>
              <textarea
                id="question"
                rows={2}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask about trends, segments, outliers…"
              />
              <div>
                <span>⌘K</span>
                <button disabled={!query.trim() || thinking}>↑</button>
              </div>
            </form>
            <p className="disclaimer">
              Deterministic showcase · Verify insights before decisions
            </p>
          </aside>
        </div>
      </main>
      {sql && (
        <div className="sql-drawer">
          <div>
            <span>
              <small>QUERY CONSOLE</small>
              <h2>Explore with SQL</h2>
            </span>
            <button onClick={() => setSql(false)}>×</button>
          </div>
          <pre>
            <code>
              <em>SELECT</em> region, SUM(revenue) <em>AS</em> total_revenue,
              AVG(margin) <em>AS</em> avg_margin{`\n`}
              <em>FROM</em> commerce_revenue{`\n`}
              <em>GROUP BY</em> region{`\n`}
              <em>ORDER BY</em> total_revenue <em>DESC</em>;
            </code>
          </pre>
          <button className="execute">▶ Run query</button>
        </div>
      )}
      {upload && (
        <div className="modal-backdrop" onClick={() => setUpload(false)}>
          <div className="upload-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setUpload(false)}>
              ×
            </button>
            <span className="upload-icon">↑</span>
            <h2>Import a dataset</h2>
            <p>Drop a file here or connect a data source.</p>
            <div className="dropzone">
              <b>Choose a file</b>
              <small>CSV, Excel, JSON, or Parquet · up to 100 MB</small>
            </div>
            <div className="sources">
              <button>▦ PostgreSQL</button>
              <button>❄ Snowflake</button>
              <button>▤ Google Sheets</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function DataTable({
  rows,
  page,
  setPage,
}: {
  rows: Row[];
  page: number;
  setPage: (n: number) => void;
}) {
  return (
    <section className="table-view">
      <div className="table-tools">
        <div>
          <button>⌕ Filter</button>
          <button>⇅ Sort</button>
          <button>⊞ Columns</button>
        </div>
        <span>{rows.length} preview rows</span>
      </div>
      <div className="data-scroll">
        <table>
          <thead>
            <tr>
              <th>#</th>
              {Object.keys(rows[0] || {}).map((k) => (
                <th key={k}>
                  <span>{k}</span>
                  <small>
                    {["revenue", "orders", "margin"].includes(k)
                      ? "123"
                      : "ABC"}
                  </small>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.slice(page * 8, page * 8 + 8).map((r, i) => (
              <tr key={`${r.date}-${r.product}`}>
                <td>{page * 8 + i + 1}</td>
                {Object.values(r).map((v, j) => (
                  <td key={j}>
                    {typeof v === "number"
                      ? j === 4
                        ? `$${v.toLocaleString()}`
                        : j === 6
                          ? `${v}%`
                          : v
                      : v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="pagination">
        <span>
          Showing {page * 8 + 1}–{Math.min(page * 8 + 8, rows.length)} of 24,812
        </span>
        <div>
          <button disabled={page === 0} onClick={() => setPage(page - 1)}>
            ‹
          </button>
          <b>{page + 1}</b>
          <button
            disabled={(page + 1) * 8 >= rows.length}
            onClick={() => setPage(page + 1)}
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
function Profile() {
  const cols = [
    ["date", "Date", "100%", "365 unique"],
    ["region", "Text", "100%", "4 unique"],
    ["category", "Text", "99.9%", "4 unique"],
    ["product", "Text", "100%", "12 unique"],
    ["revenue", "Number", "100%", "$42 – $31.2K"],
    ["orders", "Integer", "100%", "1 – 248"],
    ["margin", "Decimal", "99.8%", "18.2 – 78.3%"],
    ["channel", "Text", "100%", "4 unique"],
  ];
  return (
    <section className="profile-view">
      <div className="profile-summary">
        <h2>Column profile</h2>
        <p>
          Types, completeness, distributions, and quality signals inferred
          automatically.
        </p>
      </div>
      <div className="column-grid">
        {cols.map((c, i) => (
          <article key={c[0]}>
            <div>
              <span className={c[1].toLowerCase()}>
                {c[1] === "Number" || c[1] === "Integer" || c[1] === "Decimal"
                  ? "#"
                  : "A"}
              </span>
              <div>
                <h3>{c[0]}</h3>
                <p>{c[1]}</p>
              </div>
              <em>{c[2]} complete</em>
            </div>
            <div className="mini-bars">
              {[40, 67, 52, 85, 62, 93, 74, 48, 58, 80, 65, 71].map((h, j) => (
                <i
                  key={j}
                  style={{ height: `${(h + ((i * 7) % 18)) / 2}px` }}
                />
              ))}
            </div>
            <footer>
              <span>{c[3]}</span>
              <button>Inspect →</button>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
