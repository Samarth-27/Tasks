import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { RoadmapTimeline } from "@/components/RoadmapTimeline";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest } from "./lib/queryClient";
import { type Initiative } from "@shared/schema";
import NotFound from "@/pages/not-found";

function RoadmapPage() {
  const { data: initiatives = [], isLoading } = useQuery({
    queryKey: ["/api/initiatives"],
    queryFn: () => fetch("/api/initiatives").then((res) => res.json()) as Promise<Initiative[]>,
  });

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch("/api/initiatives", {
        method: "POST",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) throw new Error('Failed to create initiative');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/initiatives"] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, ...data }: any) => {
      const response = await fetch(`/api/initiatives/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) throw new Error('Failed to update initiative');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/initiatives"] });
    },
  });

  const handleCreateInitiative = (newInitiative: any) => {
    createMutation.mutate(newInitiative);
  };

  const handleUpdateInitiative = (id: string, updates: any) => {
    updateMutation.mutate({ id, ...updates });
  };

  const handleInitiativesChange = (updatedInitiatives: Initiative[]) => {
    // For drag and drop, we need to update quarters for moved initiatives
    const currentData = initiatives;
    
    for (const updated of updatedInitiatives) {
      const current = currentData.find(init => init.id === updated.id);
      if (current && current.quarter !== updated.quarter) {
        handleUpdateInitiative(updated.id, { quarter: updated.quarter });
      }
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">Loading roadmap...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <RoadmapTimeline 
        initiatives={initiatives}
        onInitiativesChange={handleInitiativesChange}
        onCreateInitiative={handleCreateInitiative}
      />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={RoadmapPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
