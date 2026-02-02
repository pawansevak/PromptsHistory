import type { DiffResult, Insight, PromptVersion, Model } from "@/types";
import { calculateDiff, getDiffStats } from "./diff";

/**
 * Generate insight for a version change
 */
export function generateInsight(
  from: PromptVersion,
  to: PromptVersion,
  diff: DiffResult
): Insight {
  const stats = getDiffStats(diff);
  const whatChanged = analyzeWhatChanged(diff, stats);
  const whyItMatters = analyzeWhyItMatters(diff, whatChanged, from, to);
  const significance = determineSignificance(stats, diff);
  
  return {
    version: to.version,
    model: to.model,
    summary: generateSummary(whatChanged, whyItMatters),
    whatChanged,
    whyItMatters,
    significance,
  };
}

function analyzeWhatChanged(diff: DiffResult, stats: ReturnType<typeof getDiffStats>): string {
  const changes: string[] = [];
  
  // Analyze additions
  const addedText = diff.added.join(" ").toLowerCase();
  const removedText = diff.removed.join(" ").toLowerCase();
  
  // Safety-related changes
  if (addedText.includes("safety") || addedText.includes("harmful") || addedText.includes("dangerous")) {
    changes.push("Enhanced safety guidelines");
  }
  if (removedText.includes("safety") || removedText.includes("restriction")) {
    changes.push("Relaxed safety restrictions");
  }
  
  // Capability additions
  if (addedText.includes("capability") || addedText.includes("can") || addedText.includes("ability")) {
    changes.push("New capabilities added");
  }
  
  // Tone/personality changes
  if (addedText.includes("tone") || addedText.includes("personality") || addedText.includes("style")) {
    changes.push("Tone or personality adjustments");
  }
  
  // Knowledge cutoff updates
  const knowledgeMatch = addedText.match(/knowledge.*cutoff|cutoff.*(\d{4})/i) || 
                        addedText.match(/(\d{4}-\d{2})/);
  if (knowledgeMatch) {
    changes.push("Knowledge cutoff updated");
  }
  
  // Instruction changes
  if (addedText.includes("instruction") || addedText.includes("guideline") || addedText.includes("rule")) {
    changes.push("New instructions or guidelines");
  }
  
  // Formatting/structure changes
  if (stats.modifications > 10 || stats.additions > 100) {
    changes.push("Significant structural changes");
  } else if (stats.additions < 50 && stats.deletions < 50) {
    changes.push("Minor refinements");
  }
  
  // Default if no specific patterns found
  if (changes.length === 0) {
    if (stats.additions > stats.deletions) {
      changes.push("Content additions and expansions");
    } else if (stats.deletions > stats.additions) {
      changes.push("Content removed or condensed");
    } else {
      changes.push("Content modifications");
    }
  }
  
  return changes.join(", ") || "Prompt updated";
}

function analyzeWhyItMatters(
  diff: DiffResult,
  whatChanged: string,
  from: PromptVersion,
  to: PromptVersion
): string {
  const reasons: string[] = [];
  
  const addedText = diff.added.join(" ").toLowerCase();
  const removedText = diff.removed.join(" ").toLowerCase();
  
  // Safety improvements
  if (whatChanged.includes("safety")) {
    if (addedText.includes("safety")) {
      reasons.push("Improves model safety and reduces harmful outputs");
    } else {
      reasons.push("May affect model's safety guardrails");
    }
  }
  
  // Capability expansions
  if (whatChanged.includes("capability")) {
    reasons.push("Expands what the model can do or how it responds");
  }
  
  // Knowledge updates
  if (whatChanged.includes("Knowledge cutoff")) {
    reasons.push("Updates the model's knowledge base and temporal awareness");
  }
  
  // Tone changes
  if (whatChanged.includes("Tone") || whatChanged.includes("personality")) {
    reasons.push("Affects how the model communicates and interacts with users");
  }
  
  // Instruction changes
  if (whatChanged.includes("instruction") || whatChanged.includes("guideline")) {
    reasons.push("Modifies how the model follows instructions and processes requests");
  }
  
  // Large structural changes
  if (whatChanged.includes("structural")) {
    reasons.push("Represents a significant evolution in the model's behavior and capabilities");
  }
  
  // Default reasoning
  if (reasons.length === 0) {
    const stats = getDiffStats(diff);
    if (stats.totalChanges > 500) {
      reasons.push("Represents a substantial update that may significantly impact model behavior");
    } else if (stats.totalChanges > 100) {
      reasons.push("Indicates meaningful improvements or refinements to the model's instructions");
    } else {
      reasons.push("Refines the model's behavior and response quality");
    }
  }
  
  return reasons.join(" ") || "This change affects how the model operates";
}

function determineSignificance(
  stats: ReturnType<typeof getDiffStats>,
  diff: DiffResult
): "low" | "medium" | "high" {
  const totalChanges = stats.totalChanges;
  const hasSafetyChanges = diff.added.some(a => 
    a.toLowerCase().includes("safety") || a.toLowerCase().includes("harmful")
  ) || diff.removed.some(r => 
    r.toLowerCase().includes("safety") || r.toLowerCase().includes("restriction")
  );
  
  const hasCapabilityChanges = diff.added.some(a => 
    a.toLowerCase().includes("capability") || a.toLowerCase().includes("can now")
  );
  
  if (hasSafetyChanges || hasCapabilityChanges || totalChanges > 1000) {
    return "high";
  } else if (totalChanges > 200 || stats.modifications > 5) {
    return "medium";
  } else {
    return "low";
  }
}

function generateSummary(whatChanged: string, whyItMatters: string): string {
  return `${whatChanged}. ${whyItMatters}`;
}

/**
 * Load manual insights overrides (for curated insights)
 */
export function loadManualInsights(): Record<string, Insight> {
  // This would load from lib/data/insights.json
  // For now, return empty object
  return {};
}

/**
 * Get insight with manual override if available
 */
export function getInsight(
  from: PromptVersion,
  to: PromptVersion,
  diff: DiffResult
): Insight {
  const manualInsights = loadManualInsights();
  const key = `${to.model}-${to.version}`;
  
  if (manualInsights[key]) {
    return manualInsights[key];
  }
  
  return generateInsight(from, to, diff);
}

