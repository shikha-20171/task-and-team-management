'use client';

import { useState } from 'react';
import TeamMemberForm from '@/components/team/TeamMemberForm';
import TeamMembersList from '@/components/team/TeamMembersList';
import {
  validateTeamMember,
  type TeamMemberFormErrors,
  type TeamMemberFormValues,
} from '@/lib/validation/team-members';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { createTeamMember } from '@/store/dashboardSlice';

export default function TeamManager() {
  const dispatch = useAppDispatch();
  const members = useAppSelector((state) => state.dashboard.teamMembers);
  const [formErrors, setFormErrors] = useState<TeamMemberFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'idle' | 'success' | 'error'; message: string }>({
    type: 'idle',
    message: '',
  });

  async function handleSubmit(values: TeamMemberFormValues) {
    const errors = validateTeamMember(values);
    setFormErrors(errors);
    setStatus({ type: 'idle', message: '' });

    if (Object.keys(errors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      await dispatch(createTeamMember(values)).unwrap();
      setFormErrors({});
      setStatus({ type: 'success', message: 'Team member added successfully.' });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to add the member right now.';
      setStatus({ type: 'error', message });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="team-section">
      <div className="team-section__header">
        <div>
          <h2>Team Members</h2>
          <p>View the current team and add new members.</p>
        </div>
      </div>
      <div className="team-layout">
        <div className="team-panel">
          <span className="dashboard-header__eyebrow">Add Member</span>
          <h3>Add member</h3>
          <p>Enter the basic details for a new team member.</p>
          <TeamMemberForm
            errors={formErrors}
            isSubmitting={isSubmitting}
            onSubmit={handleSubmit}
            statusMessage={status.message}
            statusType={status.type}
          />
        </div>
        <div className="team-panel">
          <span className="dashboard-header__eyebrow">Member Directory</span>
          <h3>Current team</h3>
          <p>Role and email are shown for each member.</p>
          <TeamMembersList members={members} />
        </div>
      </div>
    </section>
  );
}
