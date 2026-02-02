import { ThemeCard } from "@/components/themes/ThemeCard";
import { getAllThemes } from "@/lib/themes";
import promptsData from "@/lib/data/prompts.json";
import { extractThemes } from "@/lib/themes";
import type { PromptVersion } from "@/types";

export default function ThemesPage() {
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
  const themeDefinitions = getAllThemes();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">All Themes</h1>
        <p className="text-muted-foreground">
          Explore how different AI tools approach common challenges in prompt design
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(themeDefinitions).map(([id, definition]) => {
          const theme = themes.find(t => t.id === id);
          const exampleCount = theme ? Object.keys(theme.examples).length : 0;
          
          return (
            <ThemeCard
              key={id}
              id={id}
              name={definition.name}
              description={definition.description}
              exampleCount={exampleCount}
            />
          );
        })}
      </div>
    </div>
  );
}

