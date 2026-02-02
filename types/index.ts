export type Model = "claude" | "gpt" | "gemini";

export interface PromptVersion {
  id: string;
  model: Model;
  version: string;
  date: string;
  commitSha: string;
  commitMessage: string;
  content: string;
  filePath: string;
}

export interface DiffResult {
  added: string[];
  removed: string[];
  modified: string[];
  unchanged: string[];
}

export interface Insight {
  version: string;
  model: Model;
  summary: string;
  whatChanged: string;
  whyItMatters: string;
  significance: "low" | "medium" | "high";
}

export interface VersionComparison {
  from: PromptVersion;
  to: PromptVersion;
  diff: DiffResult;
  insight?: Insight;
}

export interface TimelineData {
  model: Model;
  versions: PromptVersion[];
}

export interface GitHubCommit {
  sha: string;
  commit: {
    message: string;
    author: {
      date: string;
    };
  };
  files?: Array<{
    filename: string;
    status: string;
    patch?: string;
  }>;
}

