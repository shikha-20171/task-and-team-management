import type { ProjectMilestone, ProjectProgress, Task } from '@/lib/types/dashboard';

function compareDates(left: string, right: string) {
  return new Date(left).getTime() - new Date(right).getTime();
}

export function buildProjectProgress(tasks: Task[], milestones: ProjectMilestone[]): ProjectProgress {
  const completedTaskCount = tasks.filter((task) => task.status === 'Completed').length;
  const activeTaskCount = tasks.filter((task) => task.status === 'In Progress').length;
  const overdueTaskCount = tasks.filter(
    (task) => task.status !== 'Completed' && compareDates(task.dueDate, new Date().toISOString().slice(0, 10)) < 0,
  ).length;
  const totalTaskCount = tasks.length;
  const completionRate = totalTaskCount === 0 ? 0 : Math.round((completedTaskCount / totalTaskCount) * 100);
  const nextDueTask = [...tasks]
    .filter((task) => task.status !== 'Completed')
    .sort((left, right) => compareDates(left.dueDate, right.dueDate))[0];

  return {
    completionRate,
    completedTaskCount,
    totalTaskCount,
    activeTaskCount,
    overdueTaskCount,
    nextDueTaskTitle: nextDueTask?.title ?? 'No pending tasks',
    nextDueTaskDate: nextDueTask?.dueDate ?? 'All caught up',
    milestones,
  };
}
