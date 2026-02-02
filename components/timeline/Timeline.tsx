"use client";

import { motion } from "framer-motion";
import { TimelineItem } from "./TimelineItem";
import type { PromptVersion } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface TimelineProps {
  versions: PromptVersion[];
  model: string;
}

export function Timeline({ versions, model }: TimelineProps) {
  if (versions.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>No versions found</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            No prompt versions available for {model}. Check back later or sync data from GitHub.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-0">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">
            {model.charAt(0).toUpperCase() + model.slice(1)} Prompt Evolution
          </h2>
          <p className="text-muted-foreground">
            {versions.length} version{versions.length !== 1 ? "s" : ""} tracked
          </p>
        </div>
      </motion.div>

      <div className="relative">
        {versions.map((version, index) => (
          <TimelineItem
            key={version.id}
            version={version}
            index={index}
            isLast={index === versions.length - 1}
          />
        ))}
      </div>
    </div>
  );
}

