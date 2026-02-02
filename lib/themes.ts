import type { PromptVersion } from "@/types";

export interface Theme {
  id: string;
  name: string;
  description: string;
  examples: {
    [tool: string]: {
      excerpt: string;
      analysis: string;
      learnings: string[];
    };
  };
}

export interface ThemeExcerpt {
  excerpt: string;
  context: string;
  highlight: string[];
}

const THEME_DEFINITIONS = {
  "personality-tone": {
    name: "Personality & Tone",
    description: "How each tool defines its character and communication style",
    keywords: ["personality", "tone", "engage", "warmly", "honestly", "professional", "character", "style", "boundaries"],
  },
  "safety-constraints": {
    name: "Safety & Constraints",
    description: "Technical vs policy-based approaches to safety and limitations",
    keywords: ["safety", "constraint", "restriction", "enforcement", "policy", "content policy", "guardrails", "harmful"],
  },
  "tool-management": {
    name: "Tool Management",
    description: "Documentation and usage patterns for tools and capabilities",
    keywords: ["tool", "capability", "function", "usage", "when to use", "documentation", "parameter", "schema"],
  },
  "user-interaction": {
    name: "User Interaction",
    description: "Guidelines for engaging with users and handling interactions",
    keywords: ["user", "interaction", "guidelines", "do not", "avoid", "always", "never", "follow-up", "response"],
  },
  "knowledge-context": {
    name: "Knowledge & Context",
    description: "Temporal awareness, knowledge cutoffs, and capability flags",
    keywords: ["knowledge", "cutoff", "date", "current date", "capability", "enabled", "disabled", "version", "architecture"],
  },
  "error-handling": {
    name: "Error Handling",
    description: "Edge cases, fallbacks, and error management strategies",
    keywords: ["error", "handling", "edge case", "fallback", "empty", "invalid", "permission", "failure", "truncation"],
  },
  "documentation-style": {
    name: "Documentation Style",
    description: "Technical vs concise approaches to documenting behavior",
    keywords: ["documentation", "technical", "reference", "implementation", "schema", "parameter", "behavior", "summary"],
  },
};

export function extractThemes(prompts: PromptVersion[]): Theme[] {
  const themes: Theme[] = [];
  
  for (const [themeId, definition] of Object.entries(THEME_DEFINITIONS)) {
    const theme: Theme = {
      id: themeId,
      name: definition.name,
      description: definition.description,
      examples: {},
    };
    
    for (const prompt of prompts) {
      const excerpt = getThemeExcerpt(prompt.content, themeId, definition.keywords);
      if (excerpt.excerpt) {
        theme.examples[prompt.model] = {
          excerpt: excerpt.excerpt,
          analysis: analyzeThemeApproach(excerpt.excerpt, themeId, prompt.model),
          learnings: extractLearnings(excerpt.excerpt, themeId, prompt.model),
        };
      }
    }
    
    if (Object.keys(theme.examples).length > 0) {
      themes.push(theme);
    }
  }
  
  return themes;
}

export function getThemeExcerpt(
  prompt: string,
  themeId: string,
  keywords: string[]
): ThemeExcerpt {
  const lines = prompt.split("\n");
  const relevantLines: string[] = [];
  const highlight: string[] = [];
  
  // Find lines containing theme keywords
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].toLowerCase();
    const hasKeyword = keywords.some(keyword => line.includes(keyword.toLowerCase()));
    
    if (hasKeyword) {
      // Include context (2 lines before and after)
      const start = Math.max(0, i - 2);
      const end = Math.min(lines.length, i + 3);
      const contextLines = lines.slice(start, end);
      
      relevantLines.push(...contextLines);
      
      // Highlight the matching line
      const matchingLine = lines[i];
      highlight.push(matchingLine);
    }
  }
  
  // Remove duplicates and limit length
  const uniqueLines = Array.from(new Set(relevantLines));
  const excerpt = uniqueLines.slice(0, 15).join("\n");
  
  return {
    excerpt: excerpt || prompt.substring(0, 500),
    context: "Extracted from system prompt",
    highlight: highlight.slice(0, 5),
  };
}

function analyzeThemeApproach(excerpt: string, themeId: string, tool: string): string {
  const lowerExcerpt = excerpt.toLowerCase();
  
  switch (themeId) {
    case "personality-tone":
      if (lowerExcerpt.includes("personality") || lowerExcerpt.includes("v2")) {
        return `${tool} uses explicit personality definitions with clear behavioral guidelines.`;
      }
      return `${tool} defines personality implicitly through documentation style.`;
      
    case "safety-constraints":
      if (lowerExcerpt.includes("enforcement") || lowerExcerpt.includes("system")) {
        return `${tool} uses technical enforcement mechanisms for safety.`;
      }
      if (lowerExcerpt.includes("policy") || lowerExcerpt.includes("guidelines")) {
        return `${tool} uses policy-based safety guidelines.`;
      }
      return `${tool} implements safety through constraints.`;
      
    case "tool-management":
      if (lowerExcerpt.includes("schema") || lowerExcerpt.includes("typescript")) {
        return `${tool} provides comprehensive technical documentation with schemas.`;
      }
      if (lowerExcerpt.includes("use when") || lowerExcerpt.includes("guidelines")) {
        return `${tool} focuses on usage guidelines and when to use tools.`;
      }
      return `${tool} documents tools with practical guidance.`;
      
    case "user-interaction":
      if (lowerExcerpt.includes("do not") || lowerExcerpt.includes("never")) {
        return `${tool} explicitly defines what not to do after actions.`;
      }
      if (lowerExcerpt.includes("always") || lowerExcerpt.includes("must")) {
        return `${tool} uses directive language for user interactions.`;
      }
      return `${tool} provides interaction guidelines.`;
      
    case "knowledge-context":
      if (lowerExcerpt.includes("cutoff") || lowerExcerpt.includes("date")) {
        return `${tool} explicitly tracks temporal context and knowledge boundaries.`;
      }
      return `${tool} includes capability and version information.`;
      
    case "error-handling":
      if (lowerExcerpt.includes("empty") || lowerExcerpt.includes("invalid")) {
        return `${tool} explicitly handles edge cases and error conditions.`;
      }
      return `${tool} includes error handling mechanisms.`;
      
    case "documentation-style":
      if (lowerExcerpt.includes("technical") || lowerExcerpt.includes("implementation")) {
        return `${tool} uses comprehensive technical documentation style.`;
      }
      if (lowerExcerpt.includes("guidelines") || lowerExcerpt.includes("brief")) {
        return `${tool} uses concise, directive documentation style.`;
      }
      return `${tool} documents behavior and capabilities.`;
      
    default:
      return `${tool} addresses this theme in its prompt.`;
  }
}

function extractLearnings(excerpt: string, themeId: string, tool: string): string[] {
  const learnings: string[] = [];
  const lowerExcerpt = excerpt.toLowerCase();
  
  switch (themeId) {
    case "personality-tone":
      if (lowerExcerpt.includes("explicit") || lowerExcerpt.includes("personality")) {
        learnings.push("Make personality expectations explicit, not just implicit");
      }
      if (lowerExcerpt.includes("boundaries") || lowerExcerpt.includes("independence")) {
        learnings.push("Define emotional boundaries and encourage user independence");
      }
      break;
      
    case "safety-constraints":
      if (lowerExcerpt.includes("enforcement") || lowerExcerpt.includes("system")) {
        learnings.push("Use technical constraints for system-level safety");
      }
      if (lowerExcerpt.includes("policy")) {
        learnings.push("Combine policy-based rules with technical enforcement");
      }
      break;
      
    case "tool-management":
      if (lowerExcerpt.includes("schema") || lowerExcerpt.includes("typescript")) {
        learnings.push("Provide comprehensive technical documentation with schemas for complex systems");
      }
      if (lowerExcerpt.includes("when to use")) {
        learnings.push("Focus on usage patterns and when to use tools");
      }
      break;
      
    case "user-interaction":
      if (lowerExcerpt.includes("do not") || lowerExcerpt.includes("never")) {
        learnings.push("Explicitly define what NOT to do after actions");
      }
      if (lowerExcerpt.includes("follow-up") || lowerExcerpt.includes("after")) {
        learnings.push("Specify post-action behavior clearly");
      }
      break;
      
    case "knowledge-context":
      if (lowerExcerpt.includes("cutoff") || lowerExcerpt.includes("date")) {
        learnings.push("Make temporal context explicit for accuracy");
      }
      break;
      
    case "error-handling":
      if (lowerExcerpt.includes("empty") || lowerExcerpt.includes("invalid")) {
        learnings.push("Address both technical and UX edge cases explicitly");
      }
      break;
      
    case "documentation-style":
      if (lowerExcerpt.includes("technical")) {
        learnings.push("Use comprehensive documentation for complex systems");
      }
      if (lowerExcerpt.includes("concise") || lowerExcerpt.includes("brief")) {
        learnings.push("Use concise directives for simple interactions");
      }
      break;
  }
  
  return learnings.length > 0 ? learnings : [`${tool} provides insights into ${themeId.replace("-", " ")}`];
}

export function compareThemesAcrossTools(themes: Theme[]): Record<string, {
  similarities: string[];
  differences: string[];
  bestPractices: string[];
}> {
  const comparisons: Record<string, {
    similarities: string[];
    differences: string[];
    bestPractices: string[];
  }> = {};
  
  for (const theme of themes) {
    const tools = Object.keys(theme.examples);
    const similarities: string[] = [];
    const differences: string[] = [];
    const bestPractices: string[] = [];
    
    if (tools.length >= 2) {
      // Compare approaches
      const approaches = tools.map(tool => theme.examples[tool].analysis);
      const uniqueApproaches = Array.from(new Set(approaches));
      
      if (uniqueApproaches.length < approaches.length) {
        similarities.push("Multiple tools use similar approaches to this theme");
      } else {
        differences.push("Each tool takes a distinct approach to this theme");
      }
      
      // Extract best practices from all tools
      for (const tool of tools) {
        bestPractices.push(...theme.examples[tool].learnings);
      }
    }
    
    comparisons[theme.id] = {
      similarities,
      differences,
      bestPractices: Array.from(new Set(bestPractices)),
    };
  }
  
  return comparisons;
}

export function getAllThemes(): typeof THEME_DEFINITIONS {
  return THEME_DEFINITIONS;
}

