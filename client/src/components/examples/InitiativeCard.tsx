import { InitiativeCard } from '../InitiativeCard';

export default function InitiativeCardExample() {
  const mockInitiative = {
    id: "init-1",
    title: "Mobile App Redesign",
    description: "Complete redesign of the mobile application with focus on user experience and accessibility improvements.",
    priority: "high" as const,
    team: "design" as const,
    quarter: "q1-2024"
  };

  return (
    <div className="p-4 max-w-sm">
      <InitiativeCard 
        initiative={mockInitiative}
        onEdit={(init) => console.log('Edit initiative:', init)}
      />
    </div>
  );
}