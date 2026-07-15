const datasets = [
  {
    id: "commerce",
    name: "commerce_revenue.csv",
    rows: 24812,
    columns: 8,
    quality: 98.7,
  },
  {
    id: "segments",
    name: "customer_segments.parquet",
    rows: 8124,
    columns: 14,
    quality: 97.9,
  },
  {
    id: "campaigns",
    name: "campaign_performance.xlsx",
    rows: 4210,
    columns: 11,
    quality: 96.4,
  },
];

export async function GET() {
  return Response.json({
    data: datasets,
    generatedAt: "2026-07-15T00:00:00.000Z",
  });
}
