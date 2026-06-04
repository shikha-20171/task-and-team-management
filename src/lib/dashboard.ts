import { buildDashboardStats } from '@/lib/dashboard-stats';
import { buildProjectProgress } from '@/lib/project-progress';
import { readDatabase } from '@/lib/server/database';
import type { DashboardData } from '@/lib/types/dashboard';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getDashboardData(): Promise<DashboardData> {
  await delay(650);
  const database = await readDatabase();

  return {
    title: database.meta.title,
    description: database.meta.description,
    stats: buildDashboardStats(database.tasks, database.teamMembers),
    teamMembers: database.teamMembers,
    tasks: database.tasks,
    projectProgress: buildProjectProgress(database.tasks, database.meta.milestones),
  };
}
