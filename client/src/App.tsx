import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState } from "react";
import { RoadmapTimeline } from "@/components/RoadmapTimeline";
import { type Initiative } from "@/components/InitiativeCard";
import NotFound from "@/pages/not-found";

function RoadmapPage() {
  // todo: remove mock functionality - should be loaded from backend
  const [initiatives, setInitiatives] = useState<Initiative[]>([
    {
      id: "init-1",
      title: "Mobile App Redesign",
      description: "Complete redesign of the mobile application with focus on user experience and accessibility improvements.",
      priority: "high",
      team: "design", 
      quarter: "q1-2024"
    },
    {
      id: "init-2", 
      title: "API Performance Optimization",
      description: "Optimize database queries and implement caching to improve API response times by 50%.",
      priority: "medium",
      team: "engineering",
      quarter: "q1-2024"
    },
    {
      id: "init-3",
      title: "Customer Onboarding Campaign", 
      description: "Launch email marketing campaign to improve new customer activation rates.",
      priority: "medium",
      team: "marketing",
      quarter: "q2-2024"
    },
    {
      id: "init-4",
      title: "Sales Dashboard Integration",
      description: "Integrate CRM data with analytics dashboard for real-time sales tracking.",
      priority: "low",
      team: "sales",
      quarter: "q3-2024"
    }
  ]);

  return (
    <div className="container mx-auto p-6">
      <RoadmapTimeline 
        initiatives={initiatives}
        onInitiativesChange={setInitiatives}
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
