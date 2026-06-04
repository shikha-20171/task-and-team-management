import TeamMemberCard from '@/components/team/TeamMemberCard';
import type { TeamMember } from '@/lib/types/dashboard';

interface TeamMembersListProps {
  members: TeamMember[];
}

export default function TeamMembersList({ members }: TeamMembersListProps) {
  return (
    <div className="team-grid">
      {members.map((member) => (
        <TeamMemberCard key={member.id} member={member} />
      ))}
    </div>
  );
}
