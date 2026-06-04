'use client';

import { useEffect } from 'react';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import ProjectProgress from '@/components/dashboard/ProjectProgress';
import StatsGrid from '@/components/dashboard/StatsGrid';
import TaskManager from '@/components/tasks/TaskManager';
import TeamManager from '@/components/team/TeamManager';
import type { DashboardData } from '@/lib/types/dashboard';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { hydrateDashboard } from '@/store/dashboardSlice';

interface DashboardClientProps {
  initialData: DashboardData;
}

export default function DashboardClient({ initialData }: DashboardClientProps) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(hydrateDashboard(initialData));
  }, [dispatch, initialData]);

  return <DashboardShell />;
}

function DashboardShell() {
  const { title, description, stats, projectProgress } = useAppSelector((state) => state.dashboard);

  return (
    <main className="dashboard-page">
      <DashboardHeader title={title} description={description} />
      <StatsGrid stats={stats} />
      {projectProgress ? <ProjectProgress initialProgress={projectProgress} /> : null}
      <TaskManager />
      <TeamManager />
    </main>
  );
}
