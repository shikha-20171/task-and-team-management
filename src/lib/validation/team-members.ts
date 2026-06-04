import type { TeamMember } from '@/lib/types/dashboard';

export interface TeamMemberFormValues {
  name: string;
  role: string;
  email: string;
}

export type TeamMemberFormErrors = Partial<Record<keyof TeamMemberFormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function getTeamMemberFormValues(member?: TeamMember): TeamMemberFormValues {
  return {
    name: member?.name ?? '',
    role: member?.role ?? '',
    email: member?.email ?? '',
  };
}

export function validateTeamMember(values: TeamMemberFormValues): TeamMemberFormErrors {
  const errors: TeamMemberFormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Member name is required.';
  }

  if (!values.role.trim()) {
    errors.role = 'Role is required.';
  }

  if (!values.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_PATTERN.test(values.email)) {
    errors.email = 'Enter a valid email address.';
  }

  return errors;
}
