'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import AuthCard from '@/components/auth/AuthCard';
import Button from '@/components/ui/Button';
import FeedbackMessage from '@/components/ui/FeedbackMessage';
import InputField from '@/components/ui/InputField';
import { submitRegister } from '@/lib/api/auth';
import { saveRegisteredUser } from '@/lib/auth-storage';
import type { RegisterFormValues } from '@/lib/types/auth';
import { validateRegister } from '@/lib/validation/auth';

const initialValues: RegisterFormValues = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
};

export default function RegisterForm() {
  const router = useRouter();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof RegisterFormValues, string>>>({});
  const [status, setStatus] = useState<{ type: 'idle' | 'success' | 'error'; message: string }>({
    type: 'idle',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateRegister(values);
    setErrors(nextErrors);
    setStatus({ type: 'idle', message: '' });

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await submitRegister(values);
      if (response.user) {
        saveRegisteredUser({
          id: response.user.id,
          name: response.user.name,
          email: response.user.email,
          signedUpAt: new Date().toISOString(),
        });
      }
      setStatus({ type: 'success', message: response.message });
      setTimeout(() => {
        router.push('/login');
      }, 1000);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Something went wrong while creating the account.';
      setStatus({ type: 'error', message });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Sign up"
      subtitle="Create your account with email and password."
      footer={
        <p>
          Already have an account?{' '}
          <Link className="auth-link" href="/login">
            Sign in
          </Link>
        </p>
      }
    >
      <form className="auth-form" noValidate onSubmit={handleSubmit}>
        <InputField
          id="name"
          label="Full name"
          type="text"
          autoComplete="name"
          placeholder="Enter your full name"
          value={values.name}
          error={errors.name}
          onChange={(event) => setValues((current) => ({ ...current, name: event.target.value }))}
        />
        <InputField
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@gmail.com"
          value={values.email}
          error={errors.email}
          onChange={(event) => setValues((current) => ({ ...current, email: event.target.value }))}
        />
        <InputField
          id="password"
          label="Password"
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
          onChange={(event) =>
            setValues((current) => ({ ...current, confirmPassword: event.target.value }))
          }
        />
        <Button fullWidth disabled={isSubmitting} type="submit">
          {isSubmitting ? 'Creating account...' : 'Create account'}
        </Button>
        <FeedbackMessage status={status.type} message={status.message} />
      </form>
    </AuthCard>
  );
}
