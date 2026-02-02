import type { PromptVersion } from "@/types";

/**
 * Parse prompt content and extract metadata
 */
export function parsePromptContent(content: string): {
  text: string;
  metadata?: Record<string, string>;
} {
  // Remove common markdown code fences
  let text = content
    .replace(/^```[\w]*\n?/gm, "")
    .replace(/```$/gm, "")
    .trim();
  
  // Try to extract metadata from headers or comments
  const metadata: Record<string, string> = {};
  
  // Extract version info if present
  const versionMatch = text.match(/version[:\s]+([^\n]+)/i);
  if (versionMatch) {
    metadata.version = versionMatch[1].trim();
  }
  
  // Extract date if present
  const dateMatch = text.match(/date[:\s]+([^\n]+)/i);
  if (dateMatch) {
    metadata.date = dateMatch[1].trim();
  }
  
  return { text, metadata: Object.keys(metadata).length > 0 ? metadata : undefined };
}

/**
 * Normalize prompt text for comparison
 */
export function normalizePrompt(text: string): string {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/**
 * Extract key sections from prompt (for better diff visualization)
 */
export function extractPromptSections(text: string): Array<{
  title: string;
  content: string;
  startLine: number;
  endLine: number;
}> {
  type Section = {
    title: string;
    content: string;
    startLine: number;
    endLine: number;
  };
  
  const sections: Section[] = [];
  
  const lines = text.split("\n");
  interface SectionInProgress {
    title: string;
    content: string;
    startLine: number;
  }
  let currentSection: SectionInProgress | null = null;
  
  lines.forEach((line, index) => {
    // Detect section headers (common patterns)
    const isHeader = /^#{1,3}\s+.+/.test(line) || 
                    /^[A-Z][A-Z\s]+:/.test(line) ||
                    /^##/.test(line);
    
    if (isHeader && currentSection !== null) {
      // Save previous section
      sections.push({
        title: currentSection.title,
        content: currentSection.content,
        startLine: currentSection.startLine,
        endLine: index - 1,
      });
      currentSection = null;
    }
    
    if (isHeader) {
      currentSection = {
        title: line.replace(/^#+\s*/, "").replace(/:$/, "").trim(),
        content: line + "\n",
        startLine: index,
      };
    } else if (currentSection !== null) {
      currentSection.content += line + "\n";
    }
  });
  
  // Add final section
  if (currentSection !== null) {
    sections.push({
      title: (currentSection as SectionInProgress).title,
      content: (currentSection as SectionInProgress).content,
      startLine: (currentSection as SectionInProgress).startLine,
      endLine: lines.length - 1,
    });
  }
  
  return sections;
}

