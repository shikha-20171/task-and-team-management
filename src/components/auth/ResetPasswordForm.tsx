'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import AuthCard from '@/components/auth/AuthCard';
import Button from '@/components/ui/Button';
import FeedbackMessage from '@/components/ui/FeedbackMessage';
import InputField from '@/components/ui/InputField';
import { submitResetPassword } from '@/lib/api/auth';
import type { ResetPasswordFormValues } from '@/lib/types/auth';
import { validateResetPassword } from '@/lib/validation/auth';

const initialValues: ResetPasswordFormValues = {
  password: '',
  confirmPassword: '',
};

interface ResetPasswordFormProps {
  token: string;
}

export default function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const router = useRouter();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof ResetPasswordFormValues, string>>>({});
  const [status, setStatus] = useState<{ type: 'idle' | 'success' | 'error'; message: string }>({
    type: 'idle',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!token) {
      setStatus({ type: 'error', message: 'Reset token is missing. Please use the email link again.' });
      return;
    }

    const nextErrors = validateResetPassword(values);
    setErrors(nextErrors);
    setStatus({ type: 'idle', message: '' });

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await submitResetPassword(token, values);
      setStatus({ type: 'success', message: response.message });
      setTimeout(() => {
        router.push('/login');
      }, 1200);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Something went wrong while resetting the password.';
      setStatus({ type: 'error', message });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Reset password"
      subtitle="Create a new password for your account."
      footer={
        <p>
          <Link className="auth-link" href="/login">
            Back to login
          </Link>
        </p>
      }
    >
      <form className="auth-form" noValidate onSubmit={handleSubmit}>
        <InputField
          id="password"
          label="New password"
          type="password"
          autoComplete="new-password"
          placeholder="Enter at least 8 characters"
          value={values.password}
          error={errors.password}
          onChange={(event) => setValues((current) => ({ ...current, password: event.target.value }))}
        />
        <InputField
          id="confirmPassword"
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          placeholder="Re-enter your password"
          value={values.confirmPassword}
          error={errors.confirmPassword}
          onChange={(event) => setValues((current) => ({ ...current, confirmPassword: event.target.value }))}
        />
        <Button fullWidth disabled={isSubmitting} type="submit">
          {isSubmitting ? 'Updating password...' : 'Update password'}
        </Button>
        <FeedbackMessage status={status.type} message={status.message} />
      </form>
    </AuthCard>
  );
}
