import { NextResponse } from 'next/server';
import { readDatabase, writeDatabase } from '@/lib/server/database';
import { hashResetToken, isResetTokenExpired } from '@/lib/server/password-reset';

interface ResetPasswordRequestBody {
  token?: string;
  password?: string;
}

export async function POST(request: Request) {
  const body = (await request.json()) as ResetPasswordRequestBody;

  if (!body.token || !body.password) {
    return NextResponse.json({ message: 'Reset token and password are required.' }, { status: 400 });
  }

  if (body.password.length < 8) {
    return NextResponse.json({ message: 'Password must be at least 8 characters.' }, { status: 400 });
  }

  const nextPassword = body.password;
  const database = await readDatabase();
  const hashedToken = hashResetToken(body.token);

  const matchedUser = database.users.find(
    (user) => user.resetPasswordToken === hashedToken && !isResetTokenExpired(user.resetPasswordTokenExpiresAt),
  );

  if (!matchedUser) {
    return NextResponse.json({ message: 'This reset link is invalid or has expired.' }, { status: 400 });
  }

  database.users = database.users.map((user) =>
    user.id === matchedUser.id
      ? {
          ...user,
          password: nextPassword,
          resetPasswordToken: undefined,
          resetPasswordTokenExpiresAt: undefined,
        }
      : user,
  );

  await writeDatabase(database);

  return NextResponse.json({
    message: 'Password updated successfully. You can now log in with your new password.',
  });
}
