import { Database } from 'lucide-react';
import { Badge } from '@/components/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/card';
import { PageHeader } from '@/components/page-header';
import { dataSources, type DataSource } from '@/lib/mock-data';

const statusTone = {
  Mock: 'amber',
  Planned: 'slate',
  Connected: 'green',
} as const;

function DataSourceCard({ source }: { source: DataSource }) {
  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
              <Database className="h-5 w-5" />
            </div>
            <div>
              <CardTitle>{source.name}</CardTitle>
              <CardDescription>{source.description}</CardDescription>
            </div>
          </div>
          <Badge tone={statusTone[source.status]}>{source.status}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-slate-500">{source.detail}</p>
      </CardContent>
    </Card>
  );
}

export default function DataSourcesPage() {
  return (
    <>
      <PageHeader
        title="Data Sources"
        description="Connections that will power reports and dashboards."
      />

      <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
        Mock data mode is enabled. Reports are currently rendered from static
        sample datasets while BigQuery integration is planned.
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {dataSources.map((source) => (
          <DataSourceCard key={source.name} source={source} />
        ))}
      </div>
    </>
  );
}
