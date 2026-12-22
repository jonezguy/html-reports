import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Badge } from '@/components/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/card';
import { PageHeader } from '@/components/page-header';
import { reportCatalog, type Report } from '@/lib/mock-data';

const statusTone = {
  Live: 'green',
  Draft: 'amber',
  Planned: 'slate',
} as const;

function ReportCard({ report }: { report: Report }) {
  const content = (
    <Card className={`h-full transition ${report.href ? 'hover:border-indigo-200 hover:shadow-md' : 'opacity-80'}`}>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div>
            <CardTitle>{report.title}</CardTitle>
            <CardDescription>{report.description}</CardDescription>
          </div>
          <Badge tone={statusTone[report.status]}>{report.status}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {report.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between text-sm text-slate-500">
          <span>{report.owner}</span>
          <span>Updated {report.updated}</span>
        </div>
        {report.href ? (
          <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-indigo-600">
            Open report
            <ArrowRight className="h-4 w-4" />
          </div>
        ) : (
          <p className="mt-4 text-sm text-slate-400">Coming soon</p>
        )}
      </CardContent>
    </Card>
  );

  if (!report.href) {
    return content;
  }

  return <Link href={report.href}>{content}</Link>;
}

export default function ReportsPage() {
  return (
    <>
      <PageHeader
        title="Report Catalog"
        description="Reusable report layouts and data stories."
      />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {reportCatalog.map((report) => (
          <ReportCard key={report.title} report={report} />
        ))}
      </div>
    </>
  );
}
