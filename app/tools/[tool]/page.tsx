import { PromptExcerpt } from "@/components/examples/PromptExcerpt";
import { LearningCard } from "@/components/examples/LearningCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getAllThemes, extractThemes } from "@/lib/themes";
import { extractExamples, getLatestPromptForTool } from "@/lib/examples";
import { generateLearnings } from "@/lib/learnings";
import { notFound } from "next/navigation";
import promptsData from "@/lib/data/prompts.json";
import type { PromptVersion, Model } from "@/types";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

interface PageProps {
  params: {
    tool: string;
  };
}

export default function ToolPage({ params }: PageProps) {
  const tool = params.tool.toLowerCase() as Model;
  
  if (!["claude", "gpt", "gemini"].includes(tool)) {
    notFound();
  }

  // Get all prompts
  const allPrompts: PromptVersion[] = [];
  for (const [t, versions] of Object.entries(promptsData)) {
    if (Array.isArray(versions)) {
      const validVersions = versions.filter(v => 
        v && ["claude", "gpt", "gemini"].includes(v.model)
      ) as PromptVersion[];
      allPrompts.push(...validVersions);
    }
  }

  const latestPrompt = getLatestPromptForTool(allPrompts, tool);
  
  if (!latestPrompt) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-muted-foreground">No prompt data available for {tool} yet.</p>
      </div>
    );
  }

  // Extract themes for this tool
  const themes = extractThemes([latestPrompt]);
  const themeDefinitions = getAllThemes();
  const learnings = generateLearnings(themes);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-serif font-bold mb-2 capitalize">{tool} Prompt Analysis</h1>
          <p className="text-muted-foreground">
            Deep dive into how {tool} structures its system prompt
          </p>
        </div>
      </div>

      <div className="space-y-8">
        {/* Prompt Info */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Latest Version</CardTitle>
              <Badge variant="outline">{latestPrompt.version}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <p><span className="font-semibold">Date:</span> {new Date(latestPrompt.date).toLocaleDateString()}</p>
              <p><span className="font-semibold">Commit:</span> {latestPrompt.commitMessage}</p>
            </div>
          </CardContent>
        </Card>

        {/* Themes for this tool */}
        <div>
          <h2 className="text-2xl font-semibold mb-6">Themes in {tool.charAt(0).toUpperCase() + tool.slice(1)} Prompt</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(themeDefinitions).map(([themeId, definition]) => {
              const theme = themes.find(t => t.id === themeId);
              if (!theme || !theme.examples[tool]) return null;

              const example = theme.examples[tool];
              const extracted = extractExamples(latestPrompt, themeId);
              const learning = learnings.find(l => l.theme === themeId);

              return (
                <div key={themeId} className="space-y-4">
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{definition.name}</CardTitle>
                        <Link href={`/themes/${themeId}`}>
                          <Button variant="ghost" size="sm">View Theme</Button>
                        </Link>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <PromptExcerpt
                        excerpt={extracted.excerpt}
                        context={example.analysis}
                        highlight={extracted.highlight}
                        tool={tool}
                        theme={themeId}
                      />
                      {learning && learning.bestPractices.length > 0 && (
                        <div>
                          <h4 className="text-sm font-semibold mb-2">Key Learnings:</h4>
                          <ul className="space-y-1">
                            {learning.bestPractices.slice(0, 3).map((practice, index) => (
                              <li key={index} className="text-xs text-muted-foreground flex items-start gap-2">
                                <span>•</span>
                                <span>{practice}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return [
    { tool: "claude" },
    { tool: "gpt" },
    { tool: "gemini" },
  ];
}

