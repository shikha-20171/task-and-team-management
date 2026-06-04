import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { readDatabase, writeDatabase } from '@/lib/server/database';
import type { TeamMember } from '@/lib/types/dashboard';
import { validateTeamMember, type TeamMemberFormValues } from '@/lib/validation/team-members';

export async function POST(request: Request) {
  const body = (await request.json()) as TeamMemberFormValues;
  const errors = validateTeamMember(body);

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ message: 'Please correct the member details.', errors }, { status: 400 });
  }

  const database = await readDatabase();
  const emailExists = database.teamMembers.some(
    (member) => member.email.toLowerCase() === body.email.toLowerCase(),
  );

  if (emailExists) {
    return NextResponse.json({ message: 'A team member with this email already exists.' }, { status: 409 });
  }

  const nextMember: TeamMember = {
    id: `member-${randomUUID()}`,
    ...body,
  };

  database.teamMembers.unshift(nextMember);
  await writeDatabase(database);

  return NextResponse.json(nextMember, { status: 201 });
}
