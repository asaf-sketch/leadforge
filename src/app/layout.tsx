import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LeadForge — B2B Lead Generation & Campaign Management",
  description: "B2B lead generation and outbound campaign management. Personalized outreach campaigns, fully managed. Grow your pipeline on autopilot.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
