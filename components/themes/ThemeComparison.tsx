"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PromptExcerpt } from "@/components/examples/PromptExcerpt";
import type { Theme } from "@/lib/themes";

interface ThemeComparisonProps {
  theme: Theme;
}

export function ThemeComparison({ theme }: ThemeComparisonProps) {
  const tools = Object.keys(theme.examples);
  
  if (tools.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-muted-foreground text-center">
            No examples available for this theme yet.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-4">How Each Tool Handles This</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tools.map((tool) => {
            const example = theme.examples[tool];
            return (
              <PromptExcerpt
                key={tool}
                excerpt={example.excerpt}
                context={example.analysis}
                highlight={[]}
                tool={tool}
                theme={theme.id}
              />
            );
          })}
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-4">Analysis</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tools.map((tool) => {
            const example = theme.examples[tool];
            return (
              <Card key={tool}>
                <CardHeader>
                  <CardTitle className="text-base capitalize">{tool}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    {example.analysis}
                  </p>
                  {example.learnings.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold mb-2">Key Learnings:</h4>
                      <ul className="space-y-1">
                        {example.learnings.map((learning, index) => (
                          <li key={index} className="text-xs text-muted-foreground flex items-start gap-2">
                            <span>•</span>
                            <span>{learning}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}

