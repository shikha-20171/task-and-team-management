import AuthShell from '@/components/auth/AuthShell';
import ForgotPasswordForm from '@/components/auth/ForgotPasswordForm';
import authContent from '@/data/auth-content.json';

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      eyebrow={authContent.forgotPassword.eyebrow}
      title={authContent.forgotPassword.heroTitle}
      description={authContent.forgotPassword.heroDescription}
      metrics={authContent.metrics}
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
