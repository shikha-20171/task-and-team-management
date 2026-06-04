import { NextResponse } from 'next/server';
import { readDatabase } from '@/lib/server/database';

interface LoginRequestBody {
  email?: string;
  password?: string;
  rememberMe?: boolean;
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function POST(request: Request) {
  const body = (await request.json()) as LoginRequestBody;
  await delay(900);
  const database = await readDatabase();

  if (!body.email || !body.password) {
    return NextResponse.json({ message: 'Email and password are required.' }, { status: 400 });
  }

  const matchedUser = database.users.find(
    (user) => user.email.toLowerCase() === body.email?.toLowerCase() && user.password === body.password,
  );

  if (!matchedUser) {
    return NextResponse.json({ message: 'Invalid email or password.' }, { status: 401 });
  }

  return NextResponse.json({
    message: `Welcome back, ${matchedUser.name}.`,
    user: {
      id: matchedUser.id,
      name: matchedUser.name,
      email: matchedUser.email,
    },
  });
}
