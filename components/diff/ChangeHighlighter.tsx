"use client";

import { cn } from "@/lib/utils";

interface ChangeHighlighterProps {
  text: string;
  type: "added" | "removed" | "unchanged" | "modified";
  className?: string;
}

export function ChangeHighlighter({ text, type, className }: ChangeHighlighterProps) {
  const baseStyles = "px-1 rounded";
  
  const typeStyles = {
    added: "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300",
    removed: "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 line-through",
    unchanged: "text-foreground",
    modified: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300",
  };
  
  return (
    <span className={cn(baseStyles, typeStyles[type], className)}>
      {text}
    </span>
  );
}

