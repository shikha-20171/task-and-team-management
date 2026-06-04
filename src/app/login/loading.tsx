import AuthShell from '@/components/auth/AuthShell';
import AuthSkeletonCard from '@/components/auth/AuthSkeletonCard';
import authContent from '@/data/auth-content.json';

export default function LoginLoading() {
  return (
    <AuthShell
      eyebrow={authContent.login.eyebrow}
      title={authContent.login.heroTitle}
      description={authContent.login.heroDescription}
      metrics={authContent.metrics}
    >
      <AuthSkeletonCard />
    </AuthShell>
  );
}
