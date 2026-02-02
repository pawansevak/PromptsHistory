import { diffWords, diffLines, Change } from "diff";
import type { DiffResult, PromptVersion } from "@/types";
import { normalizePrompt } from "./parser";

/**
 * Calculate word-level diff between two prompt versions
 */
export function calculateDiff(
  from: PromptVersion,
  to: PromptVersion
): DiffResult {
  const fromText = normalizePrompt(from.content);
  const toText = normalizePrompt(to.content);
  
  // Use word-level diff for better granularity
  const wordDiff = diffWords(fromText, toText);
  
  const result: DiffResult = {
    added: [],
    removed: [],
    modified: [],
    unchanged: [],
  };
  
  let currentAdded = "";
  let currentRemoved = "";
  let currentUnchanged = "";
  
  wordDiff.forEach((part: Change) => {
    if (part.added) {
      currentAdded += part.value;
      if (currentRemoved) {
        result.modified.push(currentRemoved + " → " + part.value);
        currentRemoved = "";
      } else {
        result.added.push(part.value);
      }
    } else if (part.removed) {
      currentRemoved += part.value;
      if (currentAdded) {
        result.modified.push(part.value + " → " + currentAdded);
        currentAdded = "";
      } else {
        result.removed.push(part.value);
      }
    } else {
      if (currentAdded) {
        result.added.push(currentAdded);
        currentAdded = "";
      }
      if (currentRemoved) {
        result.removed.push(currentRemoved);
        currentRemoved = "";
      }
      currentUnchanged += part.value;
      result.unchanged.push(part.value);
    }
  });
  
  // Clean up any remaining
  if (currentAdded) result.added.push(currentAdded);
  if (currentRemoved) result.removed.push(currentRemoved);
  
  return result;
}

/**
 * Calculate line-level diff for side-by-side display
 */
export function calculateLineDiff(
  from: PromptVersion,
  to: PromptVersion
): Array<{
  type: "added" | "removed" | "unchanged" | "modified";
  fromLine?: string;
  toLine?: string;
  lineNumber: number;
}> {
  const fromLines = normalizePrompt(from.content).split("\n");
  const toLines = normalizePrompt(to.content).split("\n");
  
  const lineDiff = diffLines(from.content, to.content);
  
  const result: Array<{
    type: "added" | "removed" | "unchanged" | "modified";
    fromLine?: string;
    toLine?: string;
    lineNumber: number;
  }> = [];
  
  let fromLineNum = 0;
  let toLineNum = 0;
  
  lineDiff.forEach((part: Change) => {
    const lines = part.value.split("\n").filter(l => l !== "");
    
    if (part.added) {
      lines.forEach((line) => {
        result.push({
          type: "added",
          toLine: line,
          lineNumber: toLineNum++,
        });
      });
    } else if (part.removed) {
      lines.forEach((line) => {
        result.push({
          type: "removed",
          fromLine: line,
          lineNumber: fromLineNum++,
        });
      });
    } else {
      lines.forEach((line) => {
        result.push({
          type: "unchanged",
          fromLine: line,
          toLine: line,
          lineNumber: fromLineNum++,
        });
        toLineNum++;
      });
    }
  });
  
  return result;
}

/**
 * Get statistics about the diff
 */
export function getDiffStats(diff: DiffResult): {
  additions: number;
  deletions: number;
  modifications: number;
  totalChanges: number;
} {
  const additions = diff.added.join("").length;
  const deletions = diff.removed.join("").length;
  const modifications = diff.modified.length;
  
  return {
    additions,
    deletions,
    modifications,
    totalChanges: additions + deletions + modifications,
  };
}

