import type { PromptVersion } from "@/types";
import { getThemeExcerpt, getAllThemes } from "./themes";

export interface Example {
  excerpt: string;
  context: string;
  highlight: string[];
  tool: string;
  theme: string;
}

export function extractExamples(
  prompt: PromptVersion,
  theme: string
): Example {
  const themes = getAllThemes();
  const themeDef = themes[theme as keyof typeof themes];
  
  if (!themeDef) {
    return {
      excerpt: prompt.content.substring(0, 500),
      context: "Full prompt",
      highlight: [],
      tool: prompt.model,
      theme,
    };
  }
  
  const excerpt = getThemeExcerpt(prompt.content, theme, themeDef.keywords);
  
  return {
    excerpt: excerpt.excerpt,
    context: excerpt.context,
    highlight: excerpt.highlight,
    tool: prompt.model,
    theme,
  };
}

export function getLatestPromptForTool(
  prompts: PromptVersion[],
  tool: string
): PromptVersion | null {
  const toolPrompts = prompts.filter(p => p.model === tool);
  if (toolPrompts.length === 0) return null;
  
  // Sort by date (most recent first)
  toolPrompts.sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  
  return toolPrompts[0];
}

