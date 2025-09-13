import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, Play } from "lucide-react";

export type Status = "not_started" | "in_progress" | "completed";

interface StatusBadgeProps {
  status: Status;
}

const statusConfig = {
  not_started: {
    label: "Not Started",
    className: "bg-muted text-muted-foreground",
    icon: Clock,
  },
  in_progress: {
    label: "In Progress",
    className: "bg-chart-4 text-white",
    icon: Play,
  },
  completed: {
    label: "Completed",
    className: "bg-chart-5 text-white",
    icon: CheckCircle,
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status] || statusConfig.not_started; // Fallback to not_started
  const Icon = config.icon;
  
  return (
    <Badge className={config.className} data-testid={`badge-status-${status}`}>
      <Icon className="h-3 w-3 mr-1" />
      {config.label}
    </Badge>
  );
}