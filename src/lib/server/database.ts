import { promises as fs } from 'node:fs';
import path from 'node:path';
import type { ProjectMilestone, Task, TeamMember } from '@/lib/types/dashboard';

interface StoredUser {
  id: string;
  name: string;
  email: string;
  password: string;
  resetPasswordToken?: string;
  resetPasswordTokenExpiresAt?: string;
}

interface DatabaseShape {
  meta: {
    title: string;
    description: string;
    milestones: ProjectMilestone[];
  };
  users: StoredUser[];
  teamMembers: TeamMember[];
  tasks: Task[];
}

const dbFilePath = path.join(process.cwd(), 'data', 'app-db.json');

export async function readDatabase(): Promise<DatabaseShape> {
  const file = await fs.readFile(dbFilePath, 'utf8');
  return JSON.parse(file) as DatabaseShape;
}

export async function writeDatabase(data: DatabaseShape) {
  await fs.writeFile(dbFilePath, JSON.stringify(data, null, 2));
}

export type { DatabaseShape, StoredUser };
