import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { type Priority } from "./PriorityBadge";
import { type Team } from "./TeamBadge";
import { type Status } from "./StatusBadge";
import { type Initiative } from "@shared/schema";

interface EditInitiativeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initiative: Initiative | null;
  onUpdate: (id: string, updates: {
    title?: string;
    description?: string;
    priority?: Priority;
    team?: Team;
    quarter?: string;
    status?: Status;
  }) => void;
  onDelete?: (id: string) => void;
}

export function EditInitiativeDialog({ 
  open, 
  onOpenChange, 
  initiative, 
  onUpdate,
  onDelete 
}: EditInitiativeDialogProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [team, setTeam] = useState<Team>("engineering");
  const [quarter, setQuarter] = useState("");
  const [status, setStatus] = useState<Status>("not_started");

  // Reset form when initiative changes
  useEffect(() => {
    if (initiative) {
      setTitle(initiative.title);
      setDescription(initiative.description);
      setPriority(initiative.priority);
      setTeam(initiative.team);
      setQuarter(initiative.quarter);
      setStatus(initiative.status);
    }
  }, [initiative]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!initiative || !title.trim()) return;

    onUpdate(initiative.id, {
      title: title.trim(),
      description: description.trim(),
      priority,
      team,
      quarter,
      status,
    });

    onOpenChange(false);
  };

  const handleDelete = () => {
    if (!initiative) return;
    
    if (confirm("Are you sure you want to delete this initiative?")) {
      onDelete?.(initiative.id);
      onOpenChange(false);
    }
  };

  const handleCancel = () => {
    if (initiative) {
      setTitle(initiative.title);
      setDescription(initiative.description);
      setPriority(initiative.priority);
      setTeam(initiative.team);
      setQuarter(initiative.quarter);
      setStatus(initiative.status);
    }
    onOpenChange(false);
  };

  if (!initiative) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" data-testid="dialog-edit-initiative">
        <DialogHeader>
          <DialogTitle>Edit Initiative</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="edit-title">Title</Label>
            <Input
              id="edit-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter initiative title"
              data-testid="input-edit-title"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="edit-description">Description</Label>
            <Textarea
              id="edit-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the initiative objectives and scope"
              rows={3}
              data-testid="input-edit-description"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="edit-priority">Priority</Label>
              <Select value={priority} onValueChange={(value: Priority) => setPriority(value)}>
                <SelectTrigger data-testid="select-edit-priority">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="high">High Priority</SelectItem>
                  <SelectItem value="medium">Medium Priority</SelectItem>
                  <SelectItem value="low">Low Priority</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-team">Team</Label>
              <Select value={team} onValueChange={(value: Team) => setTeam(value)}>
                <SelectTrigger data-testid="select-edit-team">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="engineering">Engineering</SelectItem>
                  <SelectItem value="design">Design</SelectItem>
                  <SelectItem value="marketing">Marketing</SelectItem>
                  <SelectItem value="sales">Sales</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="edit-quarter">Quarter</Label>
              <Select value={quarter} onValueChange={setQuarter}>
                <SelectTrigger data-testid="select-edit-quarter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="q1-2024">Q1 2024</SelectItem>
                  <SelectItem value="q2-2024">Q2 2024</SelectItem>
                  <SelectItem value="q3-2024">Q3 2024</SelectItem>
                  <SelectItem value="q4-2024">Q4 2024</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-status">Status</Label>
              <Select value={status} onValueChange={(value: Status) => setStatus(value)}>
                <SelectTrigger data-testid="select-edit-status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="not_started">Not Started</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <Button 
              type="button" 
              variant="destructive"
              onClick={handleDelete}
              data-testid="button-delete"
            >
              Delete
            </Button>
            <div className="flex gap-2">
              <Button 
                type="button" 
                variant="outline" 
                onClick={handleCancel}
                data-testid="button-cancel-edit"
              >
                Cancel
              </Button>
              <Button 
                type="submit"
                data-testid="button-save"
              >
                Save Changes
              </Button>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}