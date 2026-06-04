import DashboardClient from '@/components/dashboard/DashboardClient';
import { getDashboardData } from '@/lib/dashboard';

export default async function DashboardPage() {
  const dashboard = await getDashboardData();

  return <DashboardClient initialData={dashboard} />;
}
