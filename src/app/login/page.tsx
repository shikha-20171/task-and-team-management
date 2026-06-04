import AuthShell from '@/components/auth/AuthShell';
import LoginForm from '@/components/auth/LoginForm';
import authContent from '@/data/auth-content.json';

export default function LoginPage() {
  return (
    <AuthShell
      eyebrow={authContent.login.eyebrow}
      title={authContent.login.heroTitle}
      description={authContent.login.heroDescription}
      metrics={authContent.metrics}
    >
      <LoginForm />
    </AuthShell>
  );
}
