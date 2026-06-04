import { describe, expect, it } from 'vitest';
import { getTeamMemberFormValues, validateTeamMember } from '@/lib/validation/team-members';

describe('validateTeamMember', () => {
  it('returns errors for blank fields and invalid email', () => {
    expect(
      validateTeamMember({
        name: '',
        role: '',
        email: 'invalid-email',
      }),
    ).toEqual({
      name: 'Member name is required.',
      role: 'Role is required.',
      email: 'Enter a valid email address.',
    });
  });

  it('accepts valid member values', () => {
    expect(
      validateTeamMember({
        name: 'Mia Garcia',
        role: 'Operations Lead',
        email: 'mia.garcia@pulseboard.dev',
      }),
    ).toEqual({});
  });

  it('maps an existing member into form values', () => {
    expect(
      getTeamMemberFormValues({
        id: 'member-1',
        name: 'Noah Kim',
        role: 'UX Designer',
        email: 'noah.kim@pulseboard.dev',
      }),
    ).toEqual({
      name: 'Noah Kim',
      role: 'UX Designer',
      email: 'noah.kim@pulseboard.dev',
    });
  });
});
