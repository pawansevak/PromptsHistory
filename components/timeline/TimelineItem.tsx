"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { VersionBadge } from "./VersionBadge";
import { ArrowRight, Calendar } from "lucide-react";
import type { PromptVersion } from "@/types";
import { cn } from "@/lib/utils";

interface TimelineItemProps {
  version: PromptVersion;
  index: number;
  isLast: boolean;
}

export function TimelineItem({ version, index, isLast }: TimelineItemProps) {
  const date = new Date(version.date);
  const formattedDate = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="relative flex gap-6"
    >
      {/* Timeline line */}
      <div className="flex flex-col items-center">
        <div className="relative">
          <div className="h-3 w-3 rounded-full bg-primary border-2 border-background shadow-sm" />
          {!isLast && (
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-0.5 h-full bg-border" />
          )}
        </div>
      </div>

      {/* Content card */}
      <div className="flex-1 pb-8">
        <Link href={`/diff/${version.model}/${version.version}`}>
          <Card className="hover:shadow-md transition-shadow cursor-pointer group">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <VersionBadge version={version.version} />
                    <span className="text-xs text-muted-foreground font-mono">
                      {version.commitSha.substring(0, 7)}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {version.commitMessage}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors flex-shrink-0" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <time dateTime={version.date}>{formattedDate}</time>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>
    </motion.div>
  );
}

