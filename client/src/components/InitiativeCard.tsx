import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, GripVertical } from "lucide-react";
import { PriorityBadge, type Priority } from "./PriorityBadge";
import { TeamBadge, type Team } from "./TeamBadge";
import { StatusBadge, type Status } from "./StatusBadge";
import { type Initiative } from "@shared/schema";

interface InitiativeCardProps {
  initiative: Initiative;
  onEdit?: (initiative: Initiative) => void;
  isDragging?: boolean;
  dragHandleProps?: any;
}

export function InitiativeCard({ 
  initiative, 
  onEdit, 
  isDragging = false,
  dragHandleProps 
}: InitiativeCardProps) {
  return (
    <Card 
      className={`hover-elevate transition-all duration-200 ${
        isDragging ? "opacity-50 rotate-2 scale-105" : ""
      }`}
      data-testid={`card-initiative-${initiative.id}`}
    >
      <CardHeader className="flex flex-row items-center justify-between gap-2 pb-3">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <div 
            {...dragHandleProps}
            className="cursor-grab hover:cursor-grabbing p-1 -ml-1 hover-elevate rounded"
            data-testid="handle-drag"
          >
            <GripVertical className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <PriorityBadge priority={initiative.priority} />
            <TeamBadge team={initiative.team} />
            <StatusBadge status={initiative.status} />
          </div>
        </div>
        <Button
          size="icon"
          variant="ghost"
          onClick={() => onEdit?.(initiative)}
          data-testid="button-edit-initiative"
        >
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="pt-0">
        <h3 className="font-semibold text-sm mb-2 text-card-foreground" data-testid="text-initiative-title">
          {initiative.title}
        </h3>
        <p className="text-xs text-muted-foreground leading-relaxed" data-testid="text-initiative-description">
          {initiative.description}
        </p>
      </CardContent>
    </Card>
  );
}