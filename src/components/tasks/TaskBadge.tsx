import type { TaskPriority, TaskStatus } from '@/lib/types/dashboard';

interface TaskBadgeProps {
  value: TaskPriority | TaskStatus;
  kind: 'priority' | 'status';
}

export default function TaskBadge({ value, kind }: TaskBadgeProps) {
  const normalized = value.toLowerCase().replace(/\s+/g, '-');

  return <span className={`task-badge task-badge--${kind} task-badge--${normalized}`}>{value}</span>;
}
