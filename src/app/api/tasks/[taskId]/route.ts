import { NextResponse } from 'next/server';
import { readDatabase, writeDatabase } from '@/lib/server/database';
import type { Task } from '@/lib/types/dashboard';
import { validateTask, type TaskFormValues } from '@/lib/validation/tasks';

interface RouteContext {
  params: Promise<{
    taskId: string;
  }>;
}

export async function PUT(request: Request, context: RouteContext) {
  const { taskId } = await context.params;
  const body = (await request.json()) as TaskFormValues;
  const errors = validateTask(body);

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ message: 'Please correct the highlighted task details.', errors }, { status: 400 });
  }

  const database = await readDatabase();

  const existingTask = database.tasks.find((task) => task.id === taskId);
  if (!existingTask) {
    return NextResponse.json({ message: 'Task not found.' }, { status: 404 });
  }

  const updatedTask: Task = {
    ...existingTask,
    ...body,
  };

  database.tasks = database.tasks.map((task) => (task.id === taskId ? updatedTask : task));
  await writeDatabase(database);

  return NextResponse.json(updatedTask);
}

export async function DELETE(_: Request, context: RouteContext) {
  const { taskId } = await context.params;
  const database = await readDatabase();
  const exists = database.tasks.some((task) => task.id === taskId);

  if (!exists) {
    return NextResponse.json({ message: 'Task not found.' }, { status: 404 });
  }

  database.tasks = database.tasks.filter((task) => task.id !== taskId);
  await writeDatabase(database);

  return NextResponse.json({ id: taskId });
}
