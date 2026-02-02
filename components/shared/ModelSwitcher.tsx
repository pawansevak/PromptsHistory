"use client";

import { useRouter } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Model } from "@/types";

const models: { value: Model; label: string }[] = [
  { value: "claude", label: "Claude" },
  { value: "gpt", label: "GPT" },
  { value: "gemini", label: "Gemini" },
];

interface ModelSwitcherProps {
  currentModel: Model;
  basePath?: string;
}

export function ModelSwitcher({ currentModel, basePath = "/timeline" }: ModelSwitcherProps) {
  const router = useRouter();

  const handleModelChange = (model: Model) => {
    router.push(`${basePath}/${model}`);
  };

  return (
    <Select value={currentModel} onValueChange={handleModelChange}>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Select model" />
      </SelectTrigger>
      <SelectContent>
        {models.map((model) => (
          <SelectItem key={model.value} value={model.value}>
            {model.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

