import { Hero } from "@/components/landing/Hero";
import { FeatureShowcase } from "@/components/landing/FeatureShowcase";
import { ThemeGrid } from "@/components/landing/ThemeGrid";
import { ToolSelector } from "@/components/landing/ToolSelector";

export default function Home() {
  return (
    <main>
      <Hero />
      <FeatureShowcase />
      <ThemeGrid />
      <ToolSelector />
    </main>
  );
}
