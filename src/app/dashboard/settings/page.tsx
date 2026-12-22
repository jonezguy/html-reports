import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/card';
import { PageHeader } from '@/components/page-header';
import { verifySession } from '@/lib/dal';

export default async function SettingsPage() {
  const session = await verifySession();

  return (
    <>
      <PageHeader
        title="Settings"
        description="Workspace and authentication configuration."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>Current signed-in user</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-slate-500">Name</span>
              <span className="font-medium text-slate-900">{session.name}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-slate-500">Username</span>
              <span className="font-medium text-slate-900">{session.username}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-slate-500">User ID</span>
              <span className="font-medium text-slate-900">{session.userId}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Authentication</CardTitle>
            <CardDescription>Session and credential configuration</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-slate-500">Method</span>
              <span className="font-medium text-slate-900">Username and password</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-slate-500">Session</span>
              <span className="font-medium text-slate-900">Signed HTTP-only cookie</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-slate-500">Expiration</span>
              <span className="font-medium text-slate-900">7 days</span>
            </div>
            <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-500">
              Credentials are read from AUTH_USERNAME, AUTH_PASSWORD, and
              SESSION_SECRET environment variables.
            </p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
