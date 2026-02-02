import { ThemeComparison } from "@/components/themes/ThemeComparison";
import { LearningCard } from "@/components/examples/LearningCard";
import { getAllThemes, extractThemes } from "@/lib/themes";
import { generateLearnings } from "@/lib/learnings";
import { notFound } from "next/navigation";
import promptsData from "@/lib/data/prompts.json";
import type { PromptVersion } from "@/types";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

interface PageProps {
  params: {
    theme: string;
  };
}

export default function ThemePage({ params }: PageProps) {
  const themeId = params.theme;
  const themeDefinitions = getAllThemes();
  
  if (!(themeId in themeDefinitions)) {
    notFound();
  }

  // Get latest prompts for each tool
  const allPrompts: PromptVersion[] = [];
  for (const [tool, versions] of Object.entries(promptsData)) {
    if (Array.isArray(versions) && versions.length > 0) {
      const sorted = [...versions].sort((a, b) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      const latest = sorted[0];
      if (latest && ["claude", "gpt", "gemini"].includes(latest.model)) {
        allPrompts.push(latest as PromptVersion);
      }
    }
  }

  const themes = extractThemes(allPrompts);
  const theme = themes.find(t => t.id === themeId);
  const learnings = generateLearnings(themes);
  const learning = learnings.find(l => l.theme === themeId);

  if (!theme) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-muted-foreground">No examples available for this theme yet.</p>
      </div>
    );
  }

  const definition = themeDefinitions[themeId as keyof typeof themeDefinitions];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/themes">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-serif font-bold mb-2">{definition.name}</h1>
          <p className="text-muted-foreground">{definition.description}</p>
        </div>
      </div>

      <div className="space-y-8">
        <ThemeComparison theme={theme} />
        
        {learning && (
          <LearningCard
            insights={learning.insights}
            bestPractices={learning.bestPractices}
            crossToolComparison={learning.crossToolComparison}
          />
        )}
      </div>
    </div>
  );
}

export function generateStaticParams() {
  const themes = getAllThemes();
  return Object.keys(themes).map((theme) => ({
    theme,
  }));
}

