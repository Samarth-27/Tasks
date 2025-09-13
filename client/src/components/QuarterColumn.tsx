import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { InitiativeCard, type Initiative } from "./InitiativeCard";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { SortableInitiativeCard } from "./SortableInitiativeCard";

interface QuarterColumnProps {
  quarter: string;
  quarterLabel: string;
  initiatives: Initiative[];
  onAddInitiative?: (quarter: string) => void;
  onEditInitiative?: (initiative: Initiative) => void;
}

export function QuarterColumn({ 
  quarter, 
  quarterLabel, 
  initiatives, 
  onAddInitiative,
  onEditInitiative 
}: QuarterColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: quarter,
  });

  return (
    <Card className="flex-1 min-w-80" data-testid={`column-quarter-${quarter}`}>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold" data-testid={`text-quarter-${quarter}`}>
            {quarterLabel}
          </CardTitle>
          <Button
            size="sm"
            onClick={() => onAddInitiative?.(quarter)}
            data-testid={`button-add-initiative-${quarter}`}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Initiative
          </Button>
        </div>
        <div className="text-sm text-muted-foreground" data-testid={`text-count-${quarter}`}>
          {initiatives.length} initiative{initiatives.length !== 1 ? 's' : ''}
        </div>
      </CardHeader>
      <CardContent>
        <div
          ref={setNodeRef}
          className={`min-h-96 space-y-3 transition-colors duration-200 p-2 -m-2 rounded-md ${
            isOver ? "bg-accent/50" : ""
          }`}
          data-testid={`dropzone-${quarter}`}
        >
          <SortableContext items={initiatives.map(i => i.id)} strategy={verticalListSortingStrategy}>
            {initiatives.map((initiative) => (
              <SortableInitiativeCard
                key={initiative.id}
                initiative={initiative}
                onEdit={onEditInitiative}
              />
            ))}
          </SortableContext>
          {initiatives.length === 0 && (
            <div className="flex items-center justify-center h-32 text-muted-foreground text-sm">
              No initiatives planned
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}