import AuthShell from '@/components/auth/AuthShell';
import ResetPasswordForm from '@/components/auth/ResetPasswordForm';
import authContent from '@/data/auth-content.json';

interface ResetPasswordPageProps {
  searchParams?: Promise<{
    token?: string;
  }>;
}

export default async function ResetPasswordPage({ searchParams }: ResetPasswordPageProps) {
  const params = searchParams ? await searchParams : undefined;
  const token = params?.token ?? '';

  return (
    <AuthShell
      eyebrow="Account Access"
      title="Create a new password."
      description="Use the reset link from your email to choose a new password."
      metrics={authContent.metrics}
    >
      <ResetPasswordForm token={token} />
    </AuthShell>
  );
}
