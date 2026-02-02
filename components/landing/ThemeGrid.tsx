"use client";

import { motion } from "framer-motion";
import { ThemeCard } from "@/components/themes/ThemeCard";
import { getAllThemes } from "@/lib/themes";
import promptsData from "@/lib/data/prompts.json";
import { extractThemes } from "@/lib/themes";
import type { PromptVersion } from "@/types";

export function ThemeGrid() {
  // Get latest prompts for each tool
  const allPrompts: PromptVersion[] = [];
  for (const [tool, versions] of Object.entries(promptsData)) {
    if (Array.isArray(versions) && versions.length > 0) {
      // Get most recent version
      const sorted = [...versions].sort((a, b) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      const latest = sorted[0];
      if (latest && ["claude", "gpt", "gemini"].includes(latest.model)) {
        allPrompts.push(latest as PromptVersion);
      }
    }
  }

  // Extract themes
  const themes = extractThemes(allPrompts);
  const themeDefinitions = getAllThemes();

  return (
    <section className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-serif font-bold mb-4">Explore Themes</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover how different AI tools approach common challenges in prompt design
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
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
    </section>
  );
}

