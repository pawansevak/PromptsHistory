import type { Theme } from "./themes";
import { compareThemesAcrossTools } from "./themes";

export interface Learning {
  theme: string;
  insights: string[];
  bestPractices: string[];
  crossToolComparison: string;
}

export function generateLearnings(themes: Theme[]): Learning[] {
  const comparisons = compareThemesAcrossTools(themes);
  const learnings: Learning[] = [];
  
  for (const theme of themes) {
    const comparison = comparisons[theme.id];
    const allLearnings: string[] = [];
    
    // Collect learnings from all tools
    for (const tool in theme.examples) {
      allLearnings.push(...theme.examples[tool].learnings);
    }
    
    // Generate insights
    const insights = generateInsights(theme, comparison);
    
    // Generate best practices
    const bestPractices = Array.from(new Set(allLearnings));
    
    // Generate cross-tool comparison
    const crossToolComparison = generateComparisonText(theme, comparison);
    
    learnings.push({
      theme: theme.id,
      insights,
      bestPractices,
      crossToolComparison,
    });
  }
  
  return learnings;
}

function generateInsights(
  theme: Theme,
  comparison: {
    similarities: string[];
    differences: string[];
    bestPractices: string[];
  }
): string[] {
  const insights: string[] = [];
  
  if (comparison.similarities.length > 0) {
    insights.push(...comparison.similarities);
  }
  
  if (comparison.differences.length > 0) {
    insights.push(...comparison.differences);
  }
  
  // Add theme-specific insights
  const tools = Object.keys(theme.examples);
  if (tools.length > 1) {
    insights.push(
      `${tools.length} tools provide examples for ${theme.name}, showing different approaches to the same challenge.`
    );
  }
  
  return insights;
}

function generateComparisonText(
  theme: Theme,
  comparison: {
    similarities: string[];
    differences: string[];
    bestPractices: string[];
  }
): string {
  const tools = Object.keys(theme.examples);
  
  if (tools.length === 0) {
    return "No examples available for comparison.";
  }
  
  if (tools.length === 1) {
    return `${tools[0]} provides an example of ${theme.name.toLowerCase()}.`;
  }
  
  let text = `Comparing ${theme.name.toLowerCase()} across ${tools.length} tools: `;
  
  if (comparison.similarities.length > 0) {
    text += `Similar approaches include ${comparison.similarities.join(", ")}. `;
  }
  
  if (comparison.differences.length > 0) {
    text += `Key differences: ${comparison.differences.join(", ")}. `;
  }
  
  if (comparison.bestPractices.length > 0) {
    text += `Best practices: ${comparison.bestPractices.slice(0, 3).join(", ")}.`;
  }
  
  return text;
}

