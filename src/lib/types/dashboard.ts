export type TaskPriority = 'Low' | 'Medium' | 'High';

export type TaskStatus = 'Pending' | 'In Progress' | 'Completed';

export interface DashboardStatistic {
  label: string;
  value: string;
  tone: 'primary' | 'success' | 'warning' | 'info';
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  email: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  assignedUser: string;
  dueDate: string;
}

export interface ProjectMilestone {
  id: string;
  title: string;
  dueDate: string;
  status: 'Planned' | 'In Progress' | 'Completed';
}

export interface ProjectProgress {
  completionRate: number;
  completedTaskCount: number;
  totalTaskCount: number;
  activeTaskCount: number;
  overdueTaskCount: number;
  nextDueTaskTitle: string;
  nextDueTaskDate: string;
  milestones: ProjectMilestone[];
}

export interface DashboardData {
  title: string;
  description: string;
  stats: DashboardStatistic[];
  teamMembers: TeamMember[];
  tasks: Task[];
  projectProgress: ProjectProgress;
}
