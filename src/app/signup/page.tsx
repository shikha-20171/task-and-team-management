import AuthShell from '@/components/auth/AuthShell';
import RegisterForm from '@/components/auth/RegisterForm';
import authContent from '@/data/auth-content.json';

export default function SignupPage() {
  return (
    <AuthShell
      eyebrow="Create Account"
      title="Create your account."
      description="Register with your email so you can sign in and reset your password later."
      metrics={authContent.metrics}
    >
      <RegisterForm />
    </AuthShell>
  );
}
