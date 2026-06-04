'use client';

import { useEffect, useState } from 'react';
import Button from '@/components/ui/Button';
import FeedbackMessage from '@/components/ui/FeedbackMessage';
import InputField from '@/components/ui/InputField';
import type { TeamMemberFormErrors, TeamMemberFormValues } from '@/lib/validation/team-members';

interface TeamMemberFormProps {
  errors: TeamMemberFormErrors;
  isSubmitting: boolean;
  statusMessage: string;
  statusType: 'idle' | 'success' | 'error';
  onSubmit: (values: TeamMemberFormValues) => Promise<void>;
}

const initialValues: TeamMemberFormValues = {
  name: '',
  role: '',
  email: '',
};

export default function TeamMemberForm({
  errors,
  isSubmitting,
  statusMessage,
  statusType,
  onSubmit,
}: TeamMemberFormProps) {
  const [values, setValues] = useState<TeamMemberFormValues>(initialValues);

  useEffect(() => {
    if (statusType === 'success') {
      setValues(initialValues);
    }
  }, [statusType]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await onSubmit(values);
  }

  return (
    <form className="team-form" noValidate onSubmit={handleSubmit}>
      <InputField
        id="memberName"
        label="Full Name"
        value={values.name}
        error={errors.name}
        onChange={(event) => setValues((current) => ({ ...current, name: event.target.value }))}
      />
      <InputField
        id="memberRole"
        label="Role"
        value={values.role}
        error={errors.role}
        onChange={(event) => setValues((current) => ({ ...current, role: event.target.value }))}
      />
      <InputField
        id="memberEmail"
        label="Email"
        type="email"
        value={values.email}
        error={errors.email}
        onChange={(event) => setValues((current) => ({ ...current, email: event.target.value }))}
      />
      <Button disabled={isSubmitting} type="submit">
        {isSubmitting ? 'Adding...' : 'Add New Member'}
      </Button>
      <FeedbackMessage message={statusMessage} status={statusType} />
    </form>
  );
}
