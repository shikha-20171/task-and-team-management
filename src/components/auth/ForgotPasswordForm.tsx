'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import AuthCard from '@/components/auth/AuthCard';
import Button from '@/components/ui/Button';
import FeedbackMessage from '@/components/ui/FeedbackMessage';
import InputField from '@/components/ui/InputField';
import { submitForgotPassword } from '@/lib/api/auth';
import type { ForgotPasswordFormValues } from '@/lib/types/auth';
import { validateForgotPassword } from '@/lib/validation/auth';

const initialValues: ForgotPasswordFormValues = {
  email: '',
};

export default function ForgotPasswordForm() {
  const router = useRouter();
  const [values, setValues] = useState<ForgotPasswordFormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof ForgotPasswordFormValues, string>>>({});
  const [resetPath, setResetPath] = useState('');
  const [status, setStatus] = useState<{ type: 'idle' | 'success' | 'error'; message: string }>({
    type: 'idle',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateForgotPassword(values);
    setErrors(nextErrors);
    setResetPath('');
    setStatus({ type: 'idle', message: '' });

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await submitForgotPassword(values);
      setResetPath(response.resetPath ?? '');
      setStatus({ type: 'success', message: response.message });
      if (response.resetPath) {
        setTimeout(() => {
          router.push(response.resetPath!);
        }, 900);
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Something went wrong while preparing the reset link.';
      setStatus({ type: 'error', message });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Forgot password"
      subtitle="Enter your email address to continue."
      footer={
        <p>
          <Link className="auth-link" href="/login">
            Back to login
          </Link>
          {' | '}
          <Link className="auth-link" href="/signup">
            Create account
          </Link>
        </p>
      }
    >
      <form className="auth-form" noValidate onSubmit={handleSubmit}>
        <InputField
          id="recoveryEmail"
          label="Work email"
          type="email"
          autoComplete="email"
          placeholder="name@company.com"
          hint="Use the email associated with your team workspace."
          value={values.email}
          error={errors.email}
          onChange={(event) => setValues({ email: event.target.value })}
        />
        <Button fullWidth disabled={isSubmitting} type="submit">
          {isSubmitting ? 'Preparing link...' : 'Send reset link'}
        </Button>
        <FeedbackMessage status={status.type} message={status.message} />
        {resetPath ? (
          <div className="auth-form__actions">
            <Button fullWidth type="button" onClick={() => router.push(resetPath)}>
              Reset password now
            </Button>
            <p className="auth-form__note">If the page does not open automatically, use this button.</p>
          </div>
        ) : null}
      </form>
    </AuthCard>
  );
}
