import { Timeline } from "@/components/timeline/Timeline";
import { ModelSwitcher } from "@/components/shared/ModelSwitcher";
import { LoadingState } from "@/components/shared/LoadingState";
import { notFound } from "next/navigation";
import type { Model } from "@/types";
import promptsData from "@/lib/data/prompts.json";

interface PageProps {
  params: {
    model: string;
  };
}

export default function TimelinePage({ params }: PageProps) {
  const model = params.model.toLowerCase() as Model;
  
  if (!["claude", "gpt", "gemini"].includes(model)) {
    notFound();
  }

  // Load versions from cached data
  const versions = (promptsData as Record<Model, any[]>)[model] || [];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Prompt Evolution Timeline</h1>
          <p className="text-muted-foreground">
            Track how {model} system prompts changed over time
          </p>
        </div>
        <ModelSwitcher currentModel={model} />
      </div>
      
      {versions.length === 0 ? (
        <LoadingState />
      ) : (
        <Timeline versions={versions} model={model} />
      )}
    </div>
  );
}

export function generateStaticParams() {
  return [
    { model: "claude" },
    { model: "gpt" },
    { model: "gemini" },
  ];
}

