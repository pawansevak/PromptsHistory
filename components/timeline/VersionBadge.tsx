import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface VersionBadgeProps {
  version: string;
  significance?: "low" | "medium" | "high";
  className?: string;
}

export function VersionBadge({ version, significance, className }: VersionBadgeProps) {
  const variant = significance === "high" 
    ? "default" 
    : significance === "medium" 
    ? "secondary" 
    : "outline";
  
  return (
    <Badge variant={variant} className={cn("font-mono text-xs", className)}>
      {version}
    </Badge>
  );
}

