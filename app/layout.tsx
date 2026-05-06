import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReviewSense – Shopify Review Sentiment Analyzer",
  description: "Analyze Shopify product reviews to identify sentiment trends and actionable improvement suggestions."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="34142457-ffab-493c-96eb-54fdac39d708"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
