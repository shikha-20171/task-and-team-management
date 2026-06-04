import { NextResponse } from 'next/server';
import { buildResetLink, sendPasswordResetEmail } from '@/lib/server/mailer';
import { readDatabase, writeDatabase } from '@/lib/server/database';
import { createResetToken } from '@/lib/server/password-reset';

interface ForgotPasswordRequestBody {
  email?: string;
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function POST(request: Request) {
  const body = (await request.json()) as ForgotPasswordRequestBody;
  await delay(900);
  const database = await readDatabase();

  if (!body.email) {
    return NextResponse.json({ message: 'Email is required.' }, { status: 400 });
  }

  const matchedUser = database.users.find((user) => user.email.toLowerCase() === body.email?.toLowerCase());

  if (!matchedUser) {
    return NextResponse.json({ message: 'This email is not registered.' }, { status: 404 });
  }

  const token = createResetToken();
  const resetLink = buildResetLink(token.plainToken);
  const resetPath = `/reset-password?token=${token.plainToken}`;

  database.users = database.users.map((user) =>
    user.id === matchedUser.id
      ? {
          ...user,
          resetPasswordToken: token.hashedToken,
          resetPasswordTokenExpiresAt: token.expiresAt,
        }
      : user,
  );

  await writeDatabase(database);

  try {
    await sendPasswordResetEmail(matchedUser.email, resetLink);

    return NextResponse.json({
      message: `Reset link sent to ${body.email}. Please check your inbox.`,
      resetPath,
    });
  } catch (error) {
    console.error('forgot-password email error', error);
    const isConfigMissing = error instanceof Error && error.message === 'MAILER_CONFIG_MISSING';
    const message = isConfigMissing
      ? 'Email service is not configured, but you can reset your password now.'
      : 'Email could not be sent right now, but you can still reset your password now.';

    return NextResponse.json({
      message,
      resetPath,
    });
  }
}
