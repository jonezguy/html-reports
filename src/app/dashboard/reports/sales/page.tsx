import { Badge } from '@/components/badge';
import { BarChart } from '@/components/charts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/card';
import { KpiCard } from '@/components/kpi-card';
import { PageHeader } from '@/components/page-header';
import {
  salesRegions,
  salesRows,
  salesStatuses,
} from '@/lib/mock-data';
import {
  formatCurrency as currency,
  formatNumber as count,
} from '@/lib/format';

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

const statusTone = {
  Completed: 'green',
  Pending: 'amber',
  Refunded: 'red',
} as const;

export default async function SalesReportPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const query = (first(params.q) ?? '').trim().toLowerCase();
  const region = first(params.region) ?? 'All';
  const status = first(params.status) ?? 'All';

  const filteredRows = salesRows.filter((row) => {
    if (region !== 'All' && row.region !== region) return false;
    if (status !== 'All' && row.status !== status) return false;
    if (
      query &&
      ![row.id, row.customer, row.product, row.region].some((value) =>
        value.toLowerCase().includes(query),
      )
    ) {
      return false;
    }

    return true;
  });

  const revenue = filteredRows.reduce((sum, row) => sum + row.amount, 0);
  const averageOrderValue = filteredRows.length
    ? revenue / filteredRows.length
    : 0;
  const pendingCount = filteredRows.filter((row) => row.status === 'Pending').length;

  const regionTotals = salesRegions
    .filter((option) => option !== 'All')
    .map((option) => ({
      label: option,
      value: filteredRows
        .filter((row) => row.region === option)
        .reduce((sum, row) => sum + row.amount, 0),
    }));

  return (
    <>
      <PageHeader
        title="Sales Performance"
        description="Revenue and order details with region, status, and text filters."
      />

      <Card className="mb-6">
        <CardContent className="p-5">
          <form method="get" className="grid gap-3 md:grid-cols-[1fr_180px_180px_auto]">
            <div>
              <label htmlFor="q" className="mb-1 block text-xs font-medium text-slate-500">
                Search
              </label>
              <input
                id="q"
                name="q"
                defaultValue={first(params.q) ?? ''}
                placeholder="Customer, product, region, or order ID"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>
            <div>
              <label htmlFor="region" className="mb-1 block text-xs font-medium text-slate-500">
                Region
              </label>
              <select
                id="region"
                name="region"
                defaultValue={region}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              >
                {salesRegions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="status" className="mb-1 block text-xs font-medium text-slate-500">
                Status
              </label>
              <select
                id="status"
                name="status"
                defaultValue={status}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              >
                {salesStatuses.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-end gap-2">
              <button
                type="submit"
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                Apply
              </button>
              <a
                href="/dashboard/reports/sales"
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                Reset
              </a>
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Rows" value={count(filteredRows.length)} />
        <KpiCard label="Revenue" value={currency(revenue)} />
        <KpiCard label="Avg. order value" value={currency(averageOrderValue)} />
        <KpiCard label="Pending orders" value={count(pendingCount)} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Sales detail</CardTitle>
            <p className="mt-1 text-sm text-slate-500">
              {filteredRows.length} matching records
            </p>
          </CardHeader>
          <CardContent className="overflow-x-auto p-0">
            <table className="min-w-full divide-y divide-slate-100 text-sm">
              <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3">Order</th>
                  <th className="px-5 py-3">Date</th>
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-5 py-3">Product</th>
                  <th className="px-5 py-3">Region</th>
                  <th className="px-5 py-3">Amount</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredRows.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50">
                    <td className="px-5 py-3 font-medium text-slate-900">{row.id}</td>
                    <td className="px-5 py-3 text-slate-600">{row.date}</td>
                    <td className="px-5 py-3 text-slate-600">{row.customer}</td>
                    <td className="px-5 py-3 text-slate-600">{row.product}</td>
                    <td className="px-5 py-3 text-slate-600">{row.region}</td>
                    <td className="px-5 py-3 text-slate-900">{currency(row.amount)}</td>
                    <td className="px-5 py-3">
                      <Badge tone={statusTone[row.status]}>{row.status}</Badge>
                    </td>
                  </tr>
                ))}
                {filteredRows.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-5 py-10 text-center text-slate-400">
                      No sales rows match the selected filters.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Revenue by region</CardTitle>
            <p className="mt-1 text-sm text-slate-500">Filtered result set</p>
          </CardHeader>
          <CardContent>
            <BarChart data={regionTotals} formatValue={currency} />
          </CardContent>
        </Card>
      </div>
    </>
  );
}
