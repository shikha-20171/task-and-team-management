import type { DashboardData, Task, TeamMember } from '@/lib/types/dashboard';
import type { TeamMemberFormValues } from '@/lib/validation/team-members';
import type { TaskFormValues } from '@/lib/validation/tasks';

async function parseResponse<T>(response: Response): Promise<T> {
  const payload = (await response.json()) as T & { message?: string };

  if (!response.ok) {
    throw new Error(payload.message ?? 'Request failed.');
  }

  return payload;
}

export async function fetchDashboard() {
  const response = await fetch('/api/dashboard', { cache: 'no-store' });
  return parseResponse<DashboardData>(response);
}

export async function createTaskRequest(values: TaskFormValues) {
  const response = await fetch('/api/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  });

  return parseResponse<Task>(response);
}

export async function updateTaskRequest(taskId: string, values: TaskFormValues) {
  const response = await fetch(`/api/tasks/${taskId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  });

  return parseResponse<Task>(response);
}

export async function deleteTaskRequest(taskId: string) {
  const response = await fetch(`/api/tasks/${taskId}`, {
    method: 'DELETE',
  });

  return parseResponse<{ id: string }>(response);
}

export async function createTeamMemberRequest(values: TeamMemberFormValues) {
  const response = await fetch('/api/team-members', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  });

  return parseResponse<TeamMember>(response);
}
