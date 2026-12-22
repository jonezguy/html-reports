import type { ReactNode } from 'react';
import { LogOut } from 'lucide-react';
import { logout } from '@/app/actions/auth';
import { Badge } from '@/components/badge';
import { Sidebar } from '@/components/sidebar';
import { verifySession } from '@/lib/dal';

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await verifySession();

  return (
    <div className="min-h-screen bg-slate-100">
      <Sidebar userName={session.name} />

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Workspace
              </p>
              <p className="text-sm font-semibold text-slate-950">
                Reporting Suite
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Badge tone="amber">Mock data</Badge>
              <span className="hidden text-sm text-slate-500 sm:block">
                {session.name}
              </span>
              <form action={logout}>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-950"
                >
                  <LogOut className="h-4 w-4" />
                  Sign out
                </button>
              </form>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
