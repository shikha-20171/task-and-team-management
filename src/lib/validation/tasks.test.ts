import { describe, expect, it } from 'vitest';
import { getTaskFormValues, validateTask } from '@/lib/validation/tasks';

describe('validateTask', () => {
  it('returns errors for missing required fields', () => {
    expect(
      validateTask({
        title: '',
        description: 'short',
        priority: 'High',
        status: 'Pending',
        assignedUser: '',
        dueDate: '',
      }),
    ).toEqual({
      title: 'Task title is required.',
      description: 'Description must be at least 12 characters.',
      assignedUser: 'Assigned user is required.',
      dueDate: 'Due date is required.',
    });
  });

  it('accepts valid task values', () => {
    expect(
      validateTask({
        title: 'Prepare report',
        description: 'Prepare the weekly delivery report.',
        priority: 'Medium',
        status: 'In Progress',
        assignedUser: 'Ava Patel',
        dueDate: '2026-06-12',
      }),
    ).toEqual({});
  });

  it('maps an existing task into form values', () => {
    expect(
      getTaskFormValues({
        id: 'task-1',
        title: 'QA pass',
        description: 'Run the final QA pass for release.',
        priority: 'Low',
        status: 'Completed',
        assignedUser: 'Liam Chen',
        dueDate: '2026-06-03',
      }),
    ).toEqual({
      title: 'QA pass',
      description: 'Run the final QA pass for release.',
      priority: 'Low',
      status: 'Completed',
      assignedUser: 'Liam Chen',
      dueDate: '2026-06-03',
    });
  });
});
