import type { Metadata } from "next";
import "../styles/globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import { WorkspaceProvider } from "@/contexts/WorkspaceContext";

export const metadata: Metadata = {
  title: "Vector — Your AI Business Co-Founder",
  description:
    "Turn any business idea into a complete execution strategy powered by AI. Vector is your AI business co-founder — market research, budgets, competitor analysis, and launch roadmaps in minutes.",
  keywords: [
    "AI business plan",
    "startup co-founder",
    "business intelligence",
    "AI strategy",
    "market research",
    "startup tools",
  ],
  openGraph: {
    title: "Vector — Your AI Business Co-Founder",
    description:
      "Turn any business idea into a complete execution strategy powered by AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <AuthProvider>
          <WorkspaceProvider>
            {children}
          </WorkspaceProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
