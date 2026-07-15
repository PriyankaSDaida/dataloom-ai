import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DataLoom AI — Explore data with evidence",
  description:
    "An AI-assisted data exploration workspace for profiling, visualizing, and understanding tabular data.",
  openGraph: {
    title: "DataLoom AI",
    description: "Explore data with evidence.",
    images: [{ url: "/og.png", width: 1536, height: 1024 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "DataLoom AI",
    description: "Explore data with evidence.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
