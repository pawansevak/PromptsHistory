"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface PromptExcerptProps {
  excerpt: string;
  context?: string;
  highlight?: string[];
  tool: string;
  theme: string;
}

export function PromptExcerpt({
  excerpt,
  context,
  highlight = [],
  tool,
  theme,
}: PromptExcerptProps) {
  // Highlight matching lines
  const lines = excerpt.split("\n");
  const highlightedLines = lines.map((line, index) => {
    const isHighlighted = highlight.some(h => line.includes(h));
    return (
      <div
        key={index}
        className={cn(
          "font-mono text-xs py-1 px-2 rounded",
          isHighlighted && "bg-yellow-100 dark:bg-yellow-900/30"
        )}
      >
        {line || "\u00A0"}
      </div>
    );
  });

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium capitalize">
            {tool} Example
          </CardTitle>
          <Badge variant="outline" className="text-xs">
            {theme.replace("-", " ")}
          </Badge>
        </div>
        {context && (
          <p className="text-xs text-muted-foreground mt-1">{context}</p>
        )}
      </CardHeader>
      <CardContent>
        <div className="bg-muted rounded-md p-2 max-h-64 overflow-y-auto">
          {highlightedLines}
        </div>
      </CardContent>
    </Card>
  );
}

