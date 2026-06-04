import type { Task, TaskPriority, TaskStatus } from '@/lib/types/dashboard';

export interface TaskFormValues {
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  assignedUser: string;
  dueDate: string;
}

export type TaskFormErrors = Partial<Record<keyof TaskFormValues, string>>;

export const taskPriorityOptions: TaskPriority[] = ['High', 'Medium', 'Low'];
export const taskStatusOptions: TaskStatus[] = ['Pending', 'In Progress', 'Completed'];

export function getTaskFormValues(task?: Task): TaskFormValues {
  return {
    title: task?.title ?? '',
    description: task?.description ?? '',
    priority: task?.priority ?? 'Medium',
    status: task?.status ?? 'Pending',
    assignedUser: task?.assignedUser ?? '',
    dueDate: task?.dueDate ?? '',
  };
}

export function validateTask(values: TaskFormValues): TaskFormErrors {
  const errors: TaskFormErrors = {};

  if (!values.title.trim()) {
    errors.title = 'Task title is required.';
  }

  if (!values.description.trim()) {
    errors.description = 'Description is required.';
  } else if (values.description.trim().length < 12) {
    errors.description = 'Description must be at least 12 characters.';
  }

  if (!values.assignedUser.trim()) {
    errors.assignedUser = 'Assigned user is required.';
  }

  if (!values.dueDate) {
    errors.dueDate = 'Due date is required.';
  }

  return errors;
}
