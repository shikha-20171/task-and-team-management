import { createHash, randomBytes } from 'node:crypto';

const TOKEN_VALIDITY_IN_MINUTES = 30;

export function hashResetToken(token: string) {
  return createHash('sha256').update(token).digest('hex');
}

export function createResetToken() {
  const plainToken = randomBytes(32).toString('hex');

  return {
    plainToken,
    hashedToken: hashResetToken(plainToken),
    expiresAt: new Date(Date.now() + TOKEN_VALIDITY_IN_MINUTES * 60 * 1000).toISOString(),
  };
}

export function isResetTokenExpired(expiresAt?: string) {
  if (!expiresAt) {
    return true;
  }

  return new Date(expiresAt).getTime() < Date.now();
}
