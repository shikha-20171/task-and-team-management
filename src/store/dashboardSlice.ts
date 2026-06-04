'use client';

import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {
  createTaskRequest,
  createTeamMemberRequest,
  deleteTaskRequest,
  updateTaskRequest,
} from '@/lib/api/dashboard';
import { buildDashboardStats } from '@/lib/dashboard-stats';
import { buildProjectProgress } from '@/lib/project-progress';
import type {
  DashboardData,
  DashboardStatistic,
  ProjectProgress,
  Task,
  TeamMember,
} from '@/lib/types/dashboard';
import type { TeamMemberFormValues } from '@/lib/validation/team-members';
import type { TaskFormValues } from '@/lib/validation/tasks';

interface DashboardState {
  title: string;
  description: string;
  tasks: Task[];
  teamMembers: TeamMember[];
  stats: DashboardStatistic[];
  projectProgress: ProjectProgress | null;
  isHydrated: boolean;
}

const initialState: DashboardState = {
  title: '',
  description: '',
  tasks: [],
  teamMembers: [],
  stats: [],
  projectProgress: null,
  isHydrated: false,
};

function syncStats(state: DashboardState) {
  state.stats = buildDashboardStats(state.tasks, state.teamMembers);
  if (state.projectProgress) {
    state.projectProgress = buildProjectProgress(state.tasks, state.projectProgress.milestones);
  }
}

export const createTask = createAsyncThunk('dashboard/createTask', async (values: TaskFormValues) => {
  return createTaskRequest(values);
});

export const updateTask = createAsyncThunk(
  'dashboard/updateTask',
  async ({ taskId, values }: { taskId: string; values: TaskFormValues }) => {
    return updateTaskRequest(taskId, values);
  },
);

export const deleteTask = createAsyncThunk('dashboard/deleteTask', async (taskId: string) => {
  await deleteTaskRequest(taskId);
  return taskId;
});

export const createTeamMember = createAsyncThunk(
  'dashboard/createTeamMember',
  async (values: TeamMemberFormValues) => {
    return createTeamMemberRequest(values);
  },
);

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    hydrateDashboard(state, action: PayloadAction<DashboardData>) {
      state.title = action.payload.title;
      state.description = action.payload.description;
      state.tasks = action.payload.tasks;
      state.teamMembers = action.payload.teamMembers;
      state.stats = buildDashboardStats(action.payload.tasks, action.payload.teamMembers);
      state.projectProgress = action.payload.projectProgress;
      state.isHydrated = true;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(createTask.fulfilled, (state, action) => {
      state.tasks.unshift(action.payload);
      syncStats(state);
    });
    builder.addCase(updateTask.fulfilled, (state, action) => {
      state.tasks = state.tasks.map((task) => (task.id === action.payload.id ? action.payload : task));
      syncStats(state);
    });
    builder.addCase(deleteTask.fulfilled, (state, action) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
      syncStats(state);
    });
    builder.addCase(createTeamMember.fulfilled, (state, action) => {
      state.teamMembers.unshift(action.payload);
      syncStats(state);
    });
  },
});

export const { hydrateDashboard } = dashboardSlice.actions;
export default dashboardSlice.reducer;
