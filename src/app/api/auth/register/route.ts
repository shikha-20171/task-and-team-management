import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { readDatabase, writeDatabase } from '@/lib/server/database';

interface RegisterRequestBody {
  name?: string;
  email?: string;
  password?: string;
}

export async function POST(request: Request) {
  const body = (await request.json()) as RegisterRequestBody;

  if (!body.name || !body.email || !body.password) {
    return NextResponse.json({ message: 'Name, email, and password are required.' }, { status: 400 });
  }

  if (body.password.length < 8) {
    return NextResponse.json({ message: 'Password must be at least 8 characters.' }, { status: 400 });
  }

  const database = await readDatabase();
  const emailExists = database.users.some(
    (user) => user.email.toLowerCase() === body.email?.toLowerCase(),
  );

  if (emailExists) {
    return NextResponse.json({ message: 'An account with this email already exists.' }, { status: 409 });
  }

  database.users.unshift({
    id: `user-${randomUUID()}`,
    name: body.name,
    email: body.email,
    password: body.password,
  });

  await writeDatabase(database);

  return NextResponse.json({
    message: 'Account created successfully. You can now sign in.',
    user: {
      id: database.users[0].id,
      name: database.users[0].name,
      email: database.users[0].email,
    },
  });
}
