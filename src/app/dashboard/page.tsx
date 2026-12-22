import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Badge } from '@/components/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/card';
import { BarChart, LineChart } from '@/components/charts';
import { KpiCard } from '@/components/kpi-card';
import { PageHeader } from '@/components/page-header';
import {
  channelPerformance,
  monthlyRevenue,
  overviewKpis,
  recentOrders,
} from '@/lib/mock-data';
import {
  formatCurrency as currency,
  formatNumber as count,
  formatPercent as pct,
} from '@/lib/format';

const statusTone = {
  Completed: 'green',
  Pending: 'amber',
  Refunded: 'red',
} as const;

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Overview"
        description="High-level business performance using sample data."
      >
        <Link
          href="/dashboard/reports"
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Browse reports
          <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {overviewKpis.map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Revenue trend</CardTitle>
            <p className="mt-1 text-sm text-slate-500">
              Monthly revenue, last 12 months
            </p>
          </CardHeader>
          <CardContent>
            <LineChart data={monthlyRevenue} formatValue={currency} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Channel performance</CardTitle>
            <p className="mt-1 text-sm text-slate-500">
              Revenue by acquisition channel
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {channelPerformance.map((channel) => (
                <div key={channel.name}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-700">{channel.name}</span>
                    <span className="text-slate-500">{currency(channel.revenue)}</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-indigo-500"
                      style={{
                        width: `${(channel.revenue / channelPerformance[0].revenue) * 100}%`,
                      }}
                    />
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    {count(channel.orders)} orders • {pct(channel.conversion)} conversion
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Recent orders</CardTitle>
            <p className="mt-1 text-sm text-slate-500">
              Latest transactions across all regions
            </p>
          </CardHeader>
          <CardContent className="overflow-x-auto p-0">
            <table className="min-w-full divide-y divide-slate-100 text-sm">
              <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3">Order</th>
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-5 py-3">Product</th>
                  <th className="px-5 py-3">Region</th>
                  <th className="px-5 py-3">Amount</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50">
                    <td className="px-5 py-3 font-medium text-slate-900">{order.id}</td>
                    <td className="px-5 py-3 text-slate-600">{order.customer}</td>
                    <td className="px-5 py-3 text-slate-600">{order.product}</td>
                    <td className="px-5 py-3 text-slate-600">{order.region}</td>
                    <td className="px-5 py-3 text-slate-900">{currency(order.amount)}</td>
                    <td className="px-5 py-3">
                      <Badge tone={statusTone[order.status]}>{order.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Revenue by month</CardTitle>
            <p className="mt-1 text-sm text-slate-500">Sample trend</p>
          </CardHeader>
          <CardContent>
            <BarChart data={monthlyRevenue.slice(-6)} formatValue={currency} />
          </CardContent>
        </Card>
      </div>
    </>
  );
}
