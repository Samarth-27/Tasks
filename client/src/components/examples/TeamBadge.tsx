import { TeamBadge } from '../TeamBadge';

export default function TeamBadgeExample() {
  return (
    <div className="flex gap-2 p-4">
      <TeamBadge team="engineering" />
      <TeamBadge team="design" />
      <TeamBadge team="marketing" />
      <TeamBadge team="sales" />
    </div>
  );
}