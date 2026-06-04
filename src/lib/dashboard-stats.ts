import type { DashboardStatistic, Task, TeamMember } from '@/lib/types/dashboard';

export function buildDashboardStats(tasks: Task[], members: TeamMember[]): DashboardStatistic[] {
  const completedTasks = tasks.filter((task) => task.status === 'Completed').length;
  const pendingTasks = tasks.filter((task) => task.status !== 'Completed').length;

  return [
    { label: 'Total Tasks', value: String(tasks.length), tone: 'primary' },
    { label: 'Completed Tasks', value: String(completedTasks), tone: 'success' },
    { label: 'Pending Tasks', value: String(pendingTasks), tone: 'warning' },
    { label: 'Total Team Members', value: String(members.length), tone: 'info' },
  ];
}
