import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { InitiativeCard, type Initiative } from "./InitiativeCard";

interface SortableInitiativeCardProps {
  initiative: Initiative;
  onEdit?: (initiative: Initiative) => void;
}

export function SortableInitiativeCard({ initiative, onEdit }: SortableInitiativeCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: initiative.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style}>
      <InitiativeCard
        initiative={initiative}
        onEdit={onEdit}
        isDragging={isDragging}
        dragHandleProps={{ ...attributes, ...listeners }}
      />
    </div>
  );
}