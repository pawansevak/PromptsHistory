import type { Metadata } from "next";
import { Inter, Crimson_Text } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const crimson = Crimson_Text({ 
  weight: ["400", "600"],
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "PromptsHistoryBook - Learn from the prompts that power AI",
  description: "Analyze themes across AI tool prompts. Learn from real examples from Claude, GPT, and Gemini to understand best practices in prompt engineering.",
  openGraph: {
    title: "PromptsHistoryBook - Learn from the prompts that power AI",
    description: "Analyze themes across AI tool prompts. Learn from real examples from Claude, GPT, and Gemini.",
    type: "website",
    siteName: "PromptsHistoryBook",
  },
  twitter: {
    card: "summary_large_image",
    title: "PromptsHistoryBook - Learn from the prompts that power AI",
    description: "Analyze themes across AI tool prompts. Learn from real examples from Claude, GPT, and Gemini.",
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${crimson.variable}`}>
      <body>
        <nav className="border-b sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container mx-auto px-4">
            <div className="flex h-16 items-center justify-between">
              <Link href="/" className="text-xl font-semibold">
                PromptsHistoryBook
              </Link>
              <div className="flex items-center gap-4">
                <Link href="/themes">
                  <Button variant="ghost">Themes</Button>
                </Link>
                <Link href="/tools/claude">
                  <Button variant="ghost">Tools</Button>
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

