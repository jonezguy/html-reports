'use server';

import { redirect } from 'next/navigation';
import { verifyCredentials } from '@/lib/auth';
import { createSession, deleteSession } from '@/lib/session';

export type LoginState = {
  error?: string;
} | undefined;

export async function login(
  _previousState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const username = String(formData.get('username') ?? '');
  const password = String(formData.get('password') ?? '');
  const user = verifyCredentials(username, password);

  if (!user) {
    return { error: 'Invalid username or password.' };
  }

  await createSession(user);
  redirect('/dashboard');
}

export async function logout() {
  await deleteSession();
  redirect('/login');
}
