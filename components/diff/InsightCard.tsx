"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, Info, TrendingUp } from "lucide-react";
import type { Insight } from "@/types";
import { cn } from "@/lib/utils";

interface InsightCardProps {
  insight: Insight;
}

export function InsightCard({ insight }: InsightCardProps) {
  const significanceConfig = {
    high: {
      icon: TrendingUp,
      color: "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300",
      label: "High Impact",
    },
    medium: {
      icon: AlertCircle,
      color: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300",
      label: "Medium Impact",
    },
    low: {
      icon: Info,
      color: "bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300",
      label: "Low Impact",
    },
  };

  const config = significanceConfig[insight.significance];
  const Icon = config.icon;

  return (
    <Card className="border-l-4 border-l-primary">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <CardTitle className="text-lg">Why This Change Matters</CardTitle>
          <Badge variant="outline" className={cn("flex items-center gap-1", config.color)}>
            <Icon className="h-3 w-3" />
            {config.label}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h4 className="text-sm font-semibold mb-1 text-muted-foreground">What Changed</h4>
          <p className="text-sm">{insight.whatChanged}</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-1 text-muted-foreground">Why It Matters</h4>
          <p className="text-sm">{insight.whyItMatters}</p>
        </div>
      </CardContent>
    </Card>
  );
}

