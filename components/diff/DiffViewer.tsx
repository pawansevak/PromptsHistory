"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Check, ChevronDown, ChevronUp } from "lucide-react";
import { calculateLineDiff } from "@/lib/diff";
import { ChangeHighlighter } from "./ChangeHighlighter";
import type { PromptVersion } from "@/types";
import { cn } from "@/lib/utils";

interface DiffViewerProps {
  from: PromptVersion;
  to: PromptVersion;
}

export function DiffViewer({ from, to }: DiffViewerProps) {
  const [copiedFrom, setCopiedFrom] = useState(false);
  const [copiedTo, setCopiedTo] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Set<number>>(new Set());

  const lineDiff = calculateLineDiff(from, to);
  const fromLines = from.content.split("\n");
  const toLines = to.content.split("\n");

  const handleCopy = async (text: string, type: "from" | "to") => {
    await navigator.clipboard.writeText(text);
    if (type === "from") {
      setCopiedFrom(true);
      setTimeout(() => setCopiedFrom(false), 2000);
    } else {
      setCopiedTo(true);
      setTimeout(() => setCopiedTo(false), 2000);
    }
  };

  const toggleSection = (index: number) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedSections(newExpanded);
  };

  // Group lines into sections for better visualization
  const sections: Array<{
    start: number;
    end: number;
    type: "added" | "removed" | "unchanged" | "mixed";
  }> = [];

  let currentSection: { start: number; end: number; type: "added" | "removed" | "unchanged" | "mixed" } = { start: 0, end: 0, type: "unchanged" };
  
  lineDiff.forEach((line, index) => {
    const sectionType = line.type === "modified" ? "mixed" : line.type;
    if (sectionType !== currentSection.type && index > 0) {
      sections.push({ ...currentSection, end: index - 1 });
      currentSection = { start: index, end: index, type: sectionType };
    } else {
      currentSection.end = index;
      if (sectionType !== "unchanged") {
        currentSection.type = sectionType;
      }
    }
  });
  sections.push(currentSection);

  return (
    <div className="space-y-6">
      {/* Side-by-side comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* From version */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Previous Version</CardTitle>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => handleCopy(from.content, "from")}
            >
              {copiedFrom ? (
                <Check className="h-4 w-4" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <div className="font-mono text-xs overflow-x-auto">
                <div className="space-y-0">
                  {lineDiff.map((line, index) => {
                    if (line.type === "added") return null;
                    
                    const isExpanded = expandedSections.has(index) || 
                      sections.some(s => s.start <= index && s.end >= index && s.type === "unchanged");
                    
                    if (!isExpanded && line.type === "unchanged" && index > 0 && index < lineDiff.length - 1) {
                      // Collapse large unchanged sections
                      const section = sections.find(s => s.start <= index && s.end >= index);
                      if (section && section.type === "unchanged" && section.end - section.start > 10) {
                        if (index === section.start + 5) {
                          return (
                            <button
                              key={index}
                              onClick={() => toggleSection(index)}
                              className="w-full py-2 text-xs text-muted-foreground hover:text-foreground flex items-center justify-center gap-2"
                            >
                              <ChevronDown className="h-4 w-4" />
                              <span>Show {section.end - section.start - 10} more lines</span>
                            </button>
                          );
                        }
                        if (index > section.start + 5 && index < section.end - 5) {
                          return null;
                        }
                      }
                    }
                    
                    return (
                      <div
                        key={index}
                        className={cn(
                          "px-2 py-0.5",
                          line.type === "removed" && "bg-red-50 dark:bg-red-900/10",
                          line.type === "unchanged" && "text-muted-foreground"
                        )}
                      >
                        <span className="text-muted-foreground mr-2 select-none">
                          {line.fromLine ? index + 1 : " "}
                        </span>
                        {line.fromLine && (
                          <ChangeHighlighter text={line.fromLine} type={line.type} />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* To version */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Version</CardTitle>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => handleCopy(to.content, "to")}
            >
              {copiedTo ? (
                <Check className="h-4 w-4" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <div className="font-mono text-xs overflow-x-auto">
                <div className="space-y-0">
                  {lineDiff.map((line, index) => {
                    if (line.type === "removed") return null;
                    
                    const isExpanded = expandedSections.has(index) || 
                      sections.some(s => s.start <= index && s.end >= index && s.type === "unchanged");
                    
                    if (!isExpanded && line.type === "unchanged" && index > 0 && index < lineDiff.length - 1) {
                      const section = sections.find(s => s.start <= index && s.end >= index);
                      if (section && section.type === "unchanged" && section.end - section.start > 10) {
                        if (index === section.start + 5) {
                          return (
                            <button
                              key={index}
                              onClick={() => toggleSection(index)}
                              className="w-full py-2 text-xs text-muted-foreground hover:text-foreground flex items-center justify-center gap-2"
                            >
                              <ChevronDown className="h-4 w-4" />
                              <span>Show {section.end - section.start - 10} more lines</span>
                            </button>
                          );
                        }
                        if (index > section.start + 5 && index < section.end - 5) {
                          return null;
                        }
                      }
                    }
                    
                    return (
                      <div
                        key={index}
                        className={cn(
                          "px-2 py-0.5",
                          line.type === "added" && "bg-green-50 dark:bg-green-900/10",
                          line.type === "unchanged" && "text-muted-foreground"
                        )}
                      >
                        <span className="text-muted-foreground mr-2 select-none">
                          {line.toLine ? index + 1 : " "}
                        </span>
                        {line.toLine && (
                          <ChangeHighlighter text={line.toLine} type={line.type} />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Full text view (collapsible) */}
      <details className="group">
        <summary className="cursor-pointer text-sm font-medium text-muted-foreground hover:text-foreground mb-4">
          View Full Prompt Text
        </summary>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Previous Version (Full)</CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="font-mono text-xs overflow-x-auto p-4 bg-muted rounded-md">
                <code>{from.content}</code>
              </pre>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Current Version (Full)</CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="font-mono text-xs overflow-x-auto p-4 bg-muted rounded-md">
                <code>{to.content}</code>
              </pre>
            </CardContent>
          </Card>
        </div>
      </details>
    </div>
  );
}

