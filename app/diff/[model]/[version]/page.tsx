import { DiffViewer } from "@/components/diff/DiffViewer";
import { InsightCard } from "@/components/diff/InsightCard";
import { ModelSwitcher } from "@/components/shared/ModelSwitcher";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Model, PromptVersion } from "@/types";
import promptsData from "@/lib/data/prompts.json";
import { calculateDiff } from "@/lib/diff";
import { getInsight } from "@/lib/insights";

interface PageProps {
  params: {
    model: string;
    version: string;
  };
}

export default function DiffPage({ params }: PageProps) {
  const model = params.model.toLowerCase() as Model;
  const version = params.version;
  
  if (!["claude", "gpt", "gemini"].includes(model)) {
    notFound();
  }

  // Load versions from cached data
  const versions = (promptsData as Record<Model, PromptVersion[]>)[model] || [];
  
  // Find the version to compare
  const toVersion = versions.find(v => v.version === version || v.id.includes(version));
  if (!toVersion) {
    notFound();
  }
  
  // Find the previous version (versions are sorted newest first)
  const toIndex = versions.findIndex(v => v.id === toVersion.id);
  const fromVersion = toIndex < versions.length - 1 ? versions[toIndex + 1] : versions[toIndex];
  
  // Calculate diff and insights
  const diff = calculateDiff(fromVersion, toVersion);
  const insight = getInsight(fromVersion, toVersion, diff);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Link href={`/timeline/${model}`}>
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Version {toVersion.version}
            </h1>
            <p className="text-muted-foreground">
              {toVersion.commitMessage}
            </p>
          </div>
        </div>
        <ModelSwitcher currentModel={model} basePath="/diff" />
      </div>
      
      <div className="space-y-6">
        <InsightCard insight={insight} />
        <DiffViewer from={fromVersion} to={toVersion} />
      </div>
    </div>
  );
}

export function generateStaticParams() {
  // This would need to be generated from actual data
  // For now, return empty array and use dynamic rendering
  return [];
}

