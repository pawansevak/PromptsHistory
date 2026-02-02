import { Hero } from "@/components/landing/Hero";
import { FeatureShowcase } from "@/components/landing/FeatureShowcase";
import { ModelSelector } from "@/components/landing/ModelSelector";

export default function Home() {
  return (
    <main>
      <Hero />
      <FeatureShowcase />
      <ModelSelector />
    </main>
  );
}

