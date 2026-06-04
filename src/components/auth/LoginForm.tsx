'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import AuthCard from '@/components/auth/AuthCard';
import Button from '@/components/ui/Button';
import CheckboxField from '@/components/ui/CheckboxField';
import FeedbackMessage from '@/components/ui/FeedbackMessage';
import InputField from '@/components/ui/InputField';
import { submitLogin } from '@/lib/api/auth';
import { saveAuthSession } from '@/lib/auth-storage';
import type { LoginFormValues } from '@/lib/types/auth';
import { validateLogin } from '@/lib/validation/auth';

const initialValues: LoginFormValues = {
  email: '',
  password: '',
  rememberMe: false,
};

export default function LoginForm() {
  const router = useRouter();
  const [values, setValues] = useState<LoginFormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof LoginFormValues, string>>>({});
  const [status, setStatus] = useState<{ type: 'idle' | 'success' | 'error'; message: string }>({
    type: 'idle',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateLogin(values);
    setErrors(nextErrors);
    setStatus({ type: 'idle', message: '' });

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await submitLogin(values);
      if (response.user) {
        saveAuthSession({
          user: response.user,
          rememberMe: values.rememberMe,
          loggedInAt: new Date().toISOString(),
        });
      }
      setStatus({ type: 'success', message: response.message });
      router.push('/dashboard');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Something went wrong while signing in.';
      setStatus({ type: 'error', message });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Login"
      subtitle="Sign in to continue to your dashboard."
      footer={
        <p>
          New user?{' '}
          <Link className="auth-link" href="/signup">
            Create an account
          </Link>
        </p>
      }
    >
      <form className="auth-form" noValidate onSubmit={handleSubmit}>
        <InputField
          id="email"
          label="Work email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={values.email}
          error={errors.email}
          onChange={(event) => setValues((current) => ({ ...current, email: event.target.value }))}
        />
        <InputField
          id="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter at least 8 characters"
          value={values.password}
          error={errors.password}
          onChange={(event) => setValues((current) => ({ ...current, password: event.target.value }))}
        />
        <div className="auth-form__row">
          <CheckboxField
            id="rememberMe"
            label="Keep me signed in"
            checked={values.rememberMe}
            onChange={(event) =>
              setValues((current) => ({ ...current, rememberMe: event.target.checked }))
            }
          />
          <Link className="auth-link" href="/forgot-password">
            Forgot password?
          </Link>
        </div>
        <Button fullWidth disabled={isSubmitting} type="submit">
          {isSubmitting ? 'Signing in...' : 'Sign in'}
        </Button>
        <FeedbackMessage status={status.type} message={status.message} />
      </form>
    </AuthCard>
  );
}
