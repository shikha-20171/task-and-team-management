import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { readDatabase, writeDatabase } from '@/lib/server/database';
import type { Task } from '@/lib/types/dashboard';
import { validateTask, type TaskFormValues } from '@/lib/validation/tasks';

export async function POST(request: Request) {
  const body = (await request.json()) as TaskFormValues;
  const errors = validateTask(body);

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ message: 'Please correct the highlighted task details.', errors }, { status: 400 });
  }

  const database = await readDatabase();

  const nextTask: Task = {
    id: `task-${randomUUID()}`,
    ...body,
  };

  database.tasks.unshift(nextTask);
  await writeDatabase(database);

  return NextResponse.json(nextTask, { status: 201 });
}
