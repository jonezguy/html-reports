import 'server-only';

import { cache } from 'react';
import { redirect } from 'next/navigation';
import { getSession, type SessionUser } from '@/lib/session';

export const verifySession = cache(async (): Promise<SessionUser> => {
  const session = await getSession();

  if (!session) {
    redirect('/login');
  }

  return session;
});
