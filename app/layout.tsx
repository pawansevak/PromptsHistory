import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "PromptDiff - Visual Prompt Evolution Tracker",
  description: "Track how AI system prompts from Claude, GPT, and Gemini evolve over time. See what changed and why it matters.",
  openGraph: {
    title: "PromptDiff - Visual Prompt Evolution Tracker",
    description: "Track how AI system prompts evolve over time. See what changed and why it matters.",
    type: "website",
    siteName: "PromptDiff",
  },
  twitter: {
    card: "summary_large_image",
    title: "PromptDiff - Visual Prompt Evolution Tracker",
    description: "Track how AI system prompts evolve over time. See what changed and why it matters.",
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <nav className="border-b sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container mx-auto px-4">
            <div className="flex h-16 items-center justify-between">
              <Link href="/" className="text-xl font-semibold">
                PromptDiff
              </Link>
              <div className="flex items-center gap-4">
                <Link href="/timeline/claude">
                  <Button variant="ghost">Timeline</Button>
                </Link>
              </div>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}

