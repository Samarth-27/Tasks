import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { QuarterHeader } from "./QuarterHeader";
import { type Initiative } from "@shared/schema";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { SortableInitiativeCard } from "./SortableInitiativeCard";

interface QuarterColumnProps {
  quarter: string;
  quarterId: string;
  quarterLabel: string;
  initiatives: Initiative[];
  onAddInitiative?: (quarter: string) => void;
  onEditInitiative?: (initiative: Initiative) => void;
  onUpdateQuarter?: (quarterId: string, newLabel: string) => void;
}

export function QuarterColumn({ 
  quarter, 
  quarterId,
  quarterLabel, 
  initiatives, 
  onAddInitiative,
  onEditInitiative,
  onUpdateQuarter 
}: QuarterColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: quarter,
  });

  return (
    <Card className="flex-1 min-w-80 group" data-testid={`column-quarter-${quarter}`}>
      <CardHeader className="pb-4">
        <QuarterHeader
          quarter={quarter}
          quarterId={quarterId}
          quarterLabel={quarterLabel}
          initiativeCount={initiatives.length}
          onAddInitiative={onAddInitiative}
          onUpdateQuarter={onUpdateQuarter}
        />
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