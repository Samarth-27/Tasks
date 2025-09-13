import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Edit2, Check, X } from "lucide-react";

interface QuarterHeaderProps {
  quarter: string;
  quarterId: string;
  quarterLabel: string;
  initiativeCount: number;
  onAddInitiative?: (quarter: string) => void;
  onUpdateQuarter?: (quarterId: string, newLabel: string) => void;
}

export function QuarterHeader({ 
  quarter, 
  quarterId,
  quarterLabel, 
  initiativeCount, 
  onAddInitiative,
  onUpdateQuarter 
}: QuarterHeaderProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editLabel, setEditLabel] = useState(quarterLabel);

  const handleStartEdit = () => {
    setEditLabel(quarterLabel);
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    if (editLabel.trim() && editLabel !== quarterLabel) {
      // Use the quarter ID for the update
      onUpdateQuarter?.(quarterId, editLabel.trim());
    }
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditLabel(quarterLabel);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      handleCancelEdit();
    }
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        {isEditing ? (
          <div className="flex items-center gap-2">
            <Input
              value={editLabel}
              onChange={(e) => setEditLabel(e.target.value)}
              onKeyDown={handleKeyDown}
              className="text-lg font-semibold h-8 min-w-32"
              data-testid={`input-edit-quarter-${quarter}`}
              autoFocus
            />
            <Button
              size="icon"
              variant="ghost"
              onClick={handleSaveEdit}
              className="h-8 w-8"
              data-testid="button-save-quarter"
            >
              <Check className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={handleCancelEdit}
              className="h-8 w-8"
              data-testid="button-cancel-quarter"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-semibold" data-testid={`text-quarter-${quarter}`}>
              {quarterLabel}
            </h3>
            <Button
              size="icon"
              variant="ghost"
              onClick={handleStartEdit}
              className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
              data-testid="button-edit-quarter"
            >
              <Edit2 className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
      <div className="flex items-center gap-3">
        <div className="text-sm text-muted-foreground" data-testid={`text-count-${quarter}`}>
          {initiativeCount} initiative{initiativeCount !== 1 ? 's' : ''}
        </div>
        <Button
          size="sm"
          onClick={() => onAddInitiative?.(quarter)}
          data-testid={`button-add-initiative-${quarter}`}
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Initiative
        </Button>
      </div>
    </div>
  );
}