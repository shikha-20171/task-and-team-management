import type { TeamMember } from '@/lib/types/dashboard';

interface TeamMemberCardProps {
  member: TeamMember;
}

export default function TeamMemberCard({ member }: TeamMemberCardProps) {
  const initials = member.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="team-card">
      <div className="team-card__header">
        <div className="team-card__avatar" aria-hidden="true">
          {initials}
        </div>
        <div>
          <h3>{member.name}</h3>
          <p>{member.role}</p>
        </div>
      </div>
      <a className="team-card__email" href={`mailto:${member.email}`}>
        {member.email}
      </a>
    </article>
  );
}
