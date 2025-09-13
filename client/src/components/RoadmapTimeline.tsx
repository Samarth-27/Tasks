import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { DndContext, DragEndEvent, DragOverEvent, DragStartEvent, DragOverlay } from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { QuarterColumn } from "./QuarterColumn";
import { InitiativeCard, type Initiative } from "./InitiativeCard";
import { AddInitiativeDialog } from "./AddInitiativeDialog";
import { EditInitiativeDialog } from "./EditInitiativeDialog";
import { type Priority } from "./PriorityBadge";
import { type Team } from "./TeamBadge";
import { type Quarter } from "@shared/schema";

interface RoadmapTimelineProps {
  initiatives: Initiative[];
  onInitiativesChange: (initiatives: Initiative[]) => void;
  onCreateInitiative?: (initiative: any) => void;
  onUpdateInitiative?: (id: string, updates: any) => void;
  onDeleteInitiative?: (id: string) => void;
  onUpdateQuarter?: (quarterId: string, newLabel: string) => void;
}

export function RoadmapTimeline({ 
  initiatives, 
  onInitiativesChange, 
  onCreateInitiative,
  onUpdateInitiative,
  onDeleteInitiative,
  onUpdateQuarter 
}: RoadmapTimelineProps) {
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedQuarter, setSelectedQuarter] = useState("");
  const [selectedInitiative, setSelectedInitiative] = useState<Initiative | null>(null);
  const [activeInitiative, setActiveInitiative] = useState<Initiative | null>(null);

  // Fetch quarters from API
  const { data: quarters = [] } = useQuery({
    queryKey: ["/api/quarters"],
    queryFn: () => fetch("/api/quarters").then((res) => res.json()) as Promise<Quarter[]>,
  });

  const handleAddInitiative = (quarter: string) => {
    setSelectedQuarter(quarter);
    setAddDialogOpen(true);
  };

  const handleCreateInitiative = (newInitiative: {
    title: string;
    description: string;
    priority: Priority;
    team: Team;
    quarter: string;
  }) => {
    if (onCreateInitiative) {
      onCreateInitiative(newInitiative);
    } else {
      console.log("Initiative created:", newInitiative);
    }
  };

  const handleEditInitiative = (initiative: Initiative) => {
    setSelectedInitiative(initiative);
    setEditDialogOpen(true);
  };

  const handleUpdateInitiativeDialog = (id: string, updates: any) => {
    if (onUpdateInitiative) {
      onUpdateInitiative(id, updates);
    }
  };

  const handleDeleteInitiativeDialog = (id: string) => {
    if (onDeleteInitiative) {
      onDeleteInitiative(id);
    }
  };

  const getInitiativesForQuarter = (quarterName: string) => {
    return initiatives.filter(init => init.quarter === quarterName);
  };

  function handleDragStart(event: DragStartEvent) {
    const { active } = event;
    const initiative = initiatives.find(init => init.id === active.id);
    setActiveInitiative(initiative || null);
  }

  function handleDragOver(event: DragOverEvent) {
    // Handle dragging between containers
    const { active, over } = event;
    
    if (!over) return;
    
    const activeId = active.id as string;
    const overId = over.id as string;

    // Find the containers
    const activeContainer = findContainer(activeId);
    const overContainer = findContainer(overId) || overId;

    if (!activeContainer || !overContainer || activeContainer === overContainer) {
      return;
    }

    const updatedInitiatives = initiatives.map(init => {
      if (init.id === activeId) {
        return { ...init, quarter: overContainer };
      }
      return init;
    });

    onInitiativesChange(updatedInitiatives);
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveInitiative(null);

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeContainer = findContainer(activeId);
    const overContainer = findContainer(overId) || overId;

    if (!activeContainer || !overContainer) {
      return;
    }

    const activeIndex = initiatives.findIndex(init => init.id === activeId);
    const overIndex = initiatives.findIndex(init => init.id === overId);

    if (activeContainer === overContainer) {
      // Reordering within the same container
      const containerItems = initiatives.filter(init => init.quarter === activeContainer);
      const activeItemIndex = containerItems.findIndex(init => init.id === activeId);
      const overItemIndex = containerItems.findIndex(init => init.id === overId);
      
      if (activeItemIndex !== overItemIndex) {
        const reorderedItems = arrayMove(containerItems, activeItemIndex, overItemIndex);
        const otherItems = initiatives.filter(init => init.quarter !== activeContainer);
        onInitiativesChange([...otherItems, ...reorderedItems]);
      }
    }

    console.log("Drag ended - moved initiative:", activeId, "to:", overContainer);
  }

  function findContainer(id: string) {
    if (quarters.some(q => q.id === id)) {
      return id;
    }
    
    const initiative = initiatives.find(init => init.id === id);
    return initiative?.quarter;
  }

  return (
    <div className="space-y-6" data-testid="roadmap-timeline">
      <div className="border-b pb-4">
        <h1 className="text-2xl font-bold text-foreground">Product Roadmap</h1>
        <p className="text-muted-foreground">Plan and visualize quarterly initiatives</p>
      </div>
      
      <DndContext
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-6 overflow-x-auto pb-4">
          {quarters.map((quarter) => (
            <QuarterColumn
              key={quarter.id}
              quarter={quarter.name}
              quarterId={quarter.id}
              quarterLabel={quarter.label}
              initiatives={getInitiativesForQuarter(quarter.name)}
              onAddInitiative={handleAddInitiative}
              onEditInitiative={handleEditInitiative}
              onUpdateQuarter={onUpdateQuarter}
            />
          ))}
        </div>
        
        <DragOverlay>
          {activeInitiative ? (
            <InitiativeCard
              initiative={activeInitiative}
              isDragging={true}
            />
          ) : null}
        </DragOverlay>
      </DndContext>

      <AddInitiativeDialog
        open={addDialogOpen}
        onOpenChange={setAddDialogOpen}
        quarter={selectedQuarter}
        onAdd={handleCreateInitiative}
      />

      <EditInitiativeDialog
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        initiative={selectedInitiative}
        onUpdate={handleUpdateInitiativeDialog}
        onDelete={handleDeleteInitiativeDialog}
      />
    </div>
  );
}