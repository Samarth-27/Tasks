import { Badge } from "@/components/ui/badge";

export type Team = "engineering" | "design" | "marketing" | "sales";

interface TeamBadgeProps {
  team: Team;
}

const teamConfig = {
  engineering: {
    label: "Engineering",
    className: "bg-chart-1 text-white",
  },
  design: {
    label: "Design",
    className: "bg-chart-2 text-white", 
  },
  marketing: {
    label: "Marketing",
    className: "bg-chart-3 text-white",
  },
  sales: {
    label: "Sales",
    className: "bg-chart-4 text-white",
  },
};

export function TeamBadge({ team }: TeamBadgeProps) {
  const config = teamConfig[team];
  
  return (
    <Badge variant="secondary" className={config.className} data-testid={`badge-team-${team}`}>
      {config.label}
    </Badge>
  );
}