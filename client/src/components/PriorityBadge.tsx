import { Badge } from "@/components/ui/badge";

export type Priority = "high" | "medium" | "low";

interface PriorityBadgeProps {
  priority: Priority;
}

const priorityConfig = {
  high: {
    label: "High",
    className: "bg-destructive text-destructive-foreground",
  },
  medium: {
    label: "Medium", 
    className: "bg-chart-4 text-white",
  },
  low: {
    label: "Low",
    className: "bg-chart-5 text-white",
  },
};

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const config = priorityConfig[priority];
  
  return (
    <Badge className={config.className} data-testid={`badge-priority-${priority}`}>
      {config.label}
    </Badge>
  );
}