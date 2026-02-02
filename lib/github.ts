import { Octokit } from "@octokit/rest";
import type { GitHubCommit, PromptVersion, Model } from "@/types";

const REPO_OWNER = "asgeirtj";
const REPO_NAME = "system_prompts_leaks";

const MODEL_PATHS: Record<Model, string[]> = {
  claude: ["Anthropic/", "claude.txt"],
  gpt: ["OpenAI/"],
  gemini: ["Google/"],
};

// Initialize Octokit with optional token for higher rate limits
const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN,
});

export async function fetchModelCommits(model: Model): Promise<GitHubCommit[]> {
  const paths = MODEL_PATHS[model];
  const allCommits: GitHubCommit[] = [];
  
  try {
    // Fetch commits for each path pattern
    for (const path of paths) {
      const { data } = await octokit.repos.listCommits({
        owner: REPO_OWNER,
        repo: REPO_NAME,
        path: path,
        per_page: 100,
      });
      
      allCommits.push(...(data as GitHubCommit[]));
    }
    
    // Remove duplicates by SHA and sort by date (newest first)
    const uniqueCommits = Array.from(
      new Map(allCommits.map(commit => [commit.sha, commit])).values()
    );
    
    uniqueCommits.sort((a, b) => 
      new Date(b.commit.author.date).getTime() - new Date(a.commit.author.date).getTime()
    );
    
    return uniqueCommits;
  } catch (error) {
    console.error(`Error fetching commits for ${model}:`, error);
    return [];
  }
}

export async function extractPromptFromCommit(
  model: Model,
  commit: GitHubCommit
): Promise<string | null> {
  const paths = MODEL_PATHS[model];
  
  try {
    for (const path of paths) {
      try {
        const { data } = await octokit.repos.getContent({
          owner: REPO_OWNER,
          repo: REPO_NAME,
          path: path,
          ref: commit.sha,
        });
        
        if (Array.isArray(data)) {
          // If it's a directory, find the main prompt file
          const promptFile = data.find(
            (file: any) => 
              file.name.includes("claude") || 
              file.name.includes("gpt") || 
              file.name.includes("gemini") ||
              file.name.endsWith(".txt") ||
              file.name.endsWith(".md")
          );
          
          if (promptFile && promptFile.download_url) {
            const content = await fetchFileContent(promptFile.download_url);
            if (content) return content;
          }
        } else if (data.type === "file" && "download_url" in data && data.download_url) {
          const content = await fetchFileContent(data.download_url);
          if (content) return content;
        }
      } catch (err) {
        // File might not exist in this commit, continue
        continue;
      }
    }
    
    return null;
  } catch (error) {
    console.error(`Error extracting prompt from commit ${commit.sha}:`, error);
    return null;
  }
}

async function fetchFileContent(url: string): Promise<string | null> {
  try {
    const response = await fetch(url);
    if (!response.ok) return null;
    return await response.text();
  } catch (error) {
    console.error(`Error fetching file content from ${url}:`, error);
    return null;
  }
}

export async function buildVersionHistory(
  model: Model,
  commits: GitHubCommit[]
): Promise<PromptVersion[]> {
  const versions: PromptVersion[] = [];
  const seenContent = new Set<string>();
  
  for (const commit of commits) {
    const content = await extractPromptFromCommit(model, commit);
    
    if (!content) continue;
    
    // Skip if we've seen this exact content before (avoid duplicates)
    const contentHash = hashContent(content);
    if (seenContent.has(contentHash)) continue;
    seenContent.add(contentHash);
    
    // Extract version from commit message or generate one
    const version = extractVersionFromCommit(commit.commit.message, versions.length);
    
    versions.push({
      id: `${model}-${commit.sha.substring(0, 7)}`,
      model,
      version,
      date: commit.commit.author.date,
      commitSha: commit.sha,
      commitMessage: commit.commit.message.split("\n")[0],
      content,
      filePath: MODEL_PATHS[model][0],
    });
    
    // Rate limiting: add small delay
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  
  return versions;
}

function hashContent(content: string): string {
  // Simple hash function for content deduplication
  let hash = 0;
  for (let i = 0; i < content.length; i++) {
    const char = content.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return hash.toString();
}

function extractVersionFromCommit(
  message: string,
  index: number
): string {
  // Try to extract version from commit message
  const versionMatch = message.match(/v?(\d+\.\d+\.\d+)/i) || 
                       message.match(/v?(\d+)/i);
  
  if (versionMatch) {
    return versionMatch[1];
  }
  
  // Fallback to index-based version
  return `v${index + 1}`;
}

