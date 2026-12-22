import 'server-only';

import { timingSafeEqual } from 'node:crypto';
import type { SessionUser } from '@/lib/session';

function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);

  return (
    leftBuffer.length === rightBuffer.length &&
    timingSafeEqual(leftBuffer, rightBuffer)
  );
}

export function verifyCredentials(
  username: string,
  password: string,
): SessionUser | null {
  const expectedUsername = process.env.AUTH_USERNAME;
  const expectedPassword = process.env.AUTH_PASSWORD;

  if (!expectedUsername || !expectedPassword) {
    return null;
  }

  const usernameMatches = safeEqual(username, expectedUsername);
  const passwordMatches = safeEqual(password, expectedPassword);

  if (!usernameMatches || !passwordMatches) {
    return null;
  }

  return {
    userId: process.env.AUTH_USER_ID || expectedUsername,
    username: expectedUsername,
    name: process.env.AUTH_DISPLAY_NAME || expectedUsername,
  };
}
