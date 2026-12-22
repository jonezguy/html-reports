import { Badge } from '@/components/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/card';
import { PageHeader } from '@/components/page-header';
import { marketingChannels, marketingFunnel } from '@/lib/mock-data';
import {
  formatCurrency as currency,
  formatNumber as count,
  formatPercent as pct,
} from '@/lib/format';

export default function MarketingReportPage() {
  const topStageValue = marketingFunnel[0]?.value ?? 1;

  return (
    <>
      <PageHeader
        title="Marketing Funnel"
        description="Conversion performance and channel efficiency."
      />

      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Conversion funnel</CardTitle>
            <CardDescription>
              Sessions through purchase for the current period.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            {marketingFunnel.map((stage, index) => {
              const width = (stage.value / topStageValue) * 100;

              return (
                <div key={stage.stage}>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-900">{stage.stage}</p>
                      <p className="text-xs text-slate-400">
                        {index === 0
                          ? 'Entry point'
                          : `${pct(stage.conversion)} of sessions`}
                      </p>
                    </div>
                    <p className="text-sm font-semibold text-slate-700">
                      {count(stage.value)}
                    </p>
                  </div>
                  <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-indigo-500"
                      style={{ width: `${width}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Funnel summary</CardTitle>
            <CardDescription>Purchase efficiency</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-slate-500">Overall conversion</p>
              <p className="mt-1 text-2xl font-semibold text-slate-950">
                {pct((marketingFunnel[marketingFunnel.length - 1].value / topStageValue) * 100)}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Purchases</p>
              <p className="mt-1 text-2xl font-semibold text-slate-950">
                {count(marketingFunnel[marketingFunnel.length - 1].value)}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Sessions</p>
              <p className="mt-1 text-2xl font-semibold text-slate-950">
                {count(topStageValue)}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Channel efficiency</CardTitle>
          <CardDescription>
            Spend, conversions, revenue, and return on ad spend.
          </CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto p-0">
          <table className="min-w-full divide-y divide-slate-100 text-sm">
            <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">Channel</th>
                <th className="px-5 py-3">Spend</th>
                <th className="px-5 py-3">Conversions</th>
                <th className="px-5 py-3">Revenue</th>
                <th className="px-5 py-3">ROAS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {marketingChannels.map((channel) => (
                <tr key={channel.channel} className="hover:bg-slate-50">
                  <td className="px-5 py-3 font-medium text-slate-900">{channel.channel}</td>
                  <td className="px-5 py-3 text-slate-600">
                    {channel.spend === 0 ? '—' : currency(channel.spend)}
                  </td>
                  <td className="px-5 py-3 text-slate-600">{count(channel.conversions)}</td>
                  <td className="px-5 py-3 text-slate-900">{currency(channel.revenue)}</td>
                  <td className="px-5 py-3">
                    {channel.spend === 0 ? (
                      <Badge tone="blue">Organic</Badge>
                    ) : (
                      <span className="font-medium text-slate-700">{channel.roas.toFixed(1)}x</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </>
  );
}
