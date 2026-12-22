import type { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/card';
import { LoginForm } from '@/app/login/login-form';

export const metadata: Metadata = {
  title: 'Sign in',
  description: 'Sign in to HTML Reports',
};

export default function LoginPage() {
  return (
    <main className="flex min-h-screen bg-slate-950">
      <div className="hidden w-1/2 flex-col justify-between bg-gradient-to-br from-indigo-950 via-slate-950 to-slate-900 p-12 text-white lg:flex">
        <div>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500 text-sm font-bold">
            HR
          </div>
        </div>
        <div>
          <h1 className="max-w-md text-4xl font-semibold tracking-tight">
            Reporting suite for the whole team
          </h1>
          <p className="mt-4 max-w-lg text-lg text-slate-300">
            Secure dashboards, reusable report layouts, and BigQuery-backed data
            in one place.
          </p>
        </div>
        <p className="text-sm text-slate-400">
          Internal analytics workspace
        </p>
      </div>

      <div className="flex flex-1 items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500 text-sm font-bold text-white">
              HR
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Welcome back</CardTitle>
              <CardDescription>
                Sign in to access your reports and dashboards.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <LoginForm />
            </CardContent>
          </Card>

          <p className="mt-4 text-center text-xs text-slate-400">
            Access is protected by environment-configured credentials.
          </p>
        </div>
      </div>
    </main>
  );
}
