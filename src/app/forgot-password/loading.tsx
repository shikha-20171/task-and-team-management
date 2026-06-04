import AuthShell from '@/components/auth/AuthShell';
import AuthSkeletonCard from '@/components/auth/AuthSkeletonCard';
import authContent from '@/data/auth-content.json';

export default function ForgotPasswordLoading() {
  return (
    <AuthShell
      eyebrow={authContent.forgotPassword.eyebrow}
      title={authContent.forgotPassword.heroTitle}
      description={authContent.forgotPassword.heroDescription}
      metrics={authContent.metrics}
    >
      <AuthSkeletonCard />
    </AuthShell>
  );
}
