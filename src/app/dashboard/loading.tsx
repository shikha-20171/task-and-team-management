import DashboardHeader from '@/components/dashboard/DashboardHeader';
import ProjectProgressSkeleton from '@/components/dashboard/ProjectProgressSkeleton';
import StatsGridSkeleton from '@/components/dashboard/StatsGridSkeleton';
import TaskManagerSkeleton from '@/components/tasks/TaskManagerSkeleton';
import TeamManagerSkeleton from '@/components/team/TeamManagerSkeleton';

export default function DashboardLoading() {
  return (
    <main className="dashboard-page">
      <DashboardHeader
        title="Project dashboard"
        description="Loading tasks, team updates, and project progress."
      />
      <StatsGridSkeleton />
      <ProjectProgressSkeleton />
      <TaskManagerSkeleton />
      <TeamManagerSkeleton />
    </main>
  );
}
