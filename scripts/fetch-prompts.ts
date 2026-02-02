#!/usr/bin/env node

/**
 * Script to fetch prompt versions from GitHub and cache them locally
 * Run with: npx tsx scripts/fetch-prompts.ts
 */

import { fetchModelCommits, buildVersionHistory } from "../lib/github";
import { writeFileSync } from "fs";
import { join } from "path";
import type { Model, PromptVersion } from "../types";

const models: Model[] = ["claude", "gpt", "gemini"];

async function main() {
  console.log("Fetching prompt versions from GitHub...\n");
  
  const allVersions: Record<Model, PromptVersion[]> = {
    claude: [],
    gpt: [],
    gemini: [],
  };

  for (const model of models) {
    console.log(`Fetching ${model}...`);
    try {
      const commits = await fetchModelCommits(model);
      console.log(`  Found ${commits.length} commits`);
      
      if (commits.length > 0) {
        // Limit to most recent 20 commits for MVP
        const recentCommits = commits.slice(0, 20);
        const versions = await buildVersionHistory(model, recentCommits);
        allVersions[model] = versions;
        console.log(`  Extracted ${versions.length} unique versions\n`);
      } else {
        console.log(`  No commits found\n`);
      }
    } catch (error) {
      console.error(`  Error fetching ${model}:`, error);
    }
  }

  // Write to cache file
  const cachePath = join(process.cwd(), "lib/data/prompts.json");
  writeFileSync(cachePath, JSON.stringify(allVersions, null, 2));
  
  console.log(`\n✅ Cached ${Object.values(allVersions).flat().length} total versions to ${cachePath}`);
}

main().catch(console.error);

