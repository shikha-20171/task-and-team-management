import { describe, expect, it } from 'vitest';
import type { DashboardData } from '@/lib/types/dashboard';
import dashboardReducer, {
  createTask,
  createTeamMember,
  deleteTask,
  hydrateDashboard,
  updateTask,
} from '@/store/dashboardSlice';

const dashboardFixture: DashboardData = {
  title: 'Project dashboard',
  description: 'Track tasks, team members, and current work status.',
  stats: [],
  projectProgress: {
    completionRate: 0,
    completedTaskCount: 0,
    totalTaskCount: 1,
    activeTaskCount: 1,
    overdueTaskCount: 0,
    nextDueTaskTitle: 'Finalize sprint backlog',
    nextDueTaskDate: '2026-06-05',
    milestones: [
      {
        id: 'milestone-001',
        title: 'Sprint planning sign-off',
        dueDate: '2026-06-04',
        status: 'Completed',
      },
    ],
  },
  teamMembers: [
    {
      id: 'member-001',
      name: 'Ava Patel',
      role: 'Product Manager',
      email: 'ava.patel@pulseboard.dev',
    },
  ],
  tasks: [
    {
      id: 'task-001',
      title: 'Finalize sprint backlog',
      description: 'Review incoming product requests and lock the work planned for the next sprint.',
      priority: 'High',
      status: 'In Progress',
      assignedUser: 'Ava Patel',
      dueDate: '2026-06-05',
    },
  ],
};

describe('dashboardSlice', () => {
  it('hydrates dashboard data and derives stats', () => {
    const state = dashboardReducer(undefined, hydrateDashboard(dashboardFixture));

    expect(state.title).toBe('Project dashboard');
    expect(state.isHydrated).toBe(true);
    expect(state.stats).toEqual([
      { label: 'Total Tasks', value: '1', tone: 'primary' },
      { label: 'Completed Tasks', value: '0', tone: 'success' },
      { label: 'Pending Tasks', value: '1', tone: 'warning' },
      { label: 'Total Team Members', value: '1', tone: 'info' },
    ]);
    expect(state.projectProgress?.completionRate).toBe(0);
  });

  it('adds, updates, and deletes tasks from async lifecycle actions', () => {
    const hydratedState = dashboardReducer(undefined, hydrateDashboard(dashboardFixture));

    const createdState = dashboardReducer(
      hydratedState,
      createTask.fulfilled(
        {
          id: 'task-002',
          title: 'Write release notes',
          description: 'Prepare release notes for the next dashboard deployment.',
          priority: 'Medium',
          status: 'Pending',
          assignedUser: 'Ava Patel',
          dueDate: '2026-06-06',
        },
        'request-1',
        {
          title: 'Write release notes',
          description: 'Prepare release notes for the next dashboard deployment.',
          priority: 'Medium',
          status: 'Pending',
          assignedUser: 'Ava Patel',
          dueDate: '2026-06-06',
        },
      ),
    );

    expect(createdState.tasks).toHaveLength(2);
    expect(createdState.stats[0].value).toBe('2');

    const updatedState = dashboardReducer(
      createdState,
      updateTask.fulfilled(
        {
          ...createdState.tasks[0],
          status: 'Completed',
        },
        'request-2',
        {
          taskId: createdState.tasks[0].id,
          values: {
            title: createdState.tasks[0].title,
            description: createdState.tasks[0].description,
            priority: createdState.tasks[0].priority,
            status: 'Completed',
            assignedUser: createdState.tasks[0].assignedUser,
            dueDate: createdState.tasks[0].dueDate,
          },
        },
      ),
    );

    expect(updatedState.stats[1].value).toBe('1');

    const deletedState = dashboardReducer(
      updatedState,
      deleteTask.fulfilled(updatedState.tasks[0].id, 'request-3', updatedState.tasks[0].id),
    );

    expect(deletedState.tasks).toHaveLength(1);
    expect(deletedState.stats[0].value).toBe('1');
  });

  it('adds a team member from the fulfilled async action', () => {
    const hydratedState = dashboardReducer(undefined, hydrateDashboard(dashboardFixture));
    const nextState = dashboardReducer(
      hydratedState,
      createTeamMember.fulfilled(
        {
          id: 'member-002',
          name: 'Noah Kim',
          role: 'UX Designer',
          email: 'noah.kim@pulseboard.dev',
        },
        'request-4',
        {
          name: 'Noah Kim',
          role: 'UX Designer',
          email: 'noah.kim@pulseboard.dev',
        },
      ),
    );

    expect(nextState.teamMembers).toHaveLength(2);
    expect(nextState.stats[3].value).toBe('2');
  });
});
