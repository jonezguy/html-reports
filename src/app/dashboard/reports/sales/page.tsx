import { Card, CardContent, CardHeader, CardTitle } from '@/components/card';
import { PageHeader } from '@/components/page-header';
import {
  adSalesFilters,
  adSalesKpis,
  adSalesPacing,
  adSalesTable,
} from '@/lib/mock-data';
import {
  formatCurrency as currency,
  formatPercent as pct,
} from '@/lib/format';

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function SalesReportPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;

  const filters = {
    gm: first(params.gm) ?? 'All',
    ppg: first(params.ppg) ?? 'All',
    gcp: first(params.gcp) ?? 'All',
    revenueType: first(params.revenueType) ?? 'All',
    adtype: first(params.adtype) ?? 'All',
    industry: first(params.industry) ?? 'All',
    revenuePillar: first(params.revenuePillar) ?? 'All',
    revenueGroupSubtype: first(params.revenueGroupSubtype) ?? 'All',
    revenueSplit: first(params.revenueSplit) ?? 'All',
    tubiFlag: first(params.tubiFlag) ?? 'All',
  };

  const now = new Date();
  const refreshedAt = now.toLocaleString('en-AU', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return (
    <>
      <PageHeader
        title="Adsales Performance Dashboard"
        description="FY27 — bookings, pipeline, and pacing to budget."
      />

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Filters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <form method="get" className="space-y-3">
              <div>
                <label htmlFor="gm" className="mb-1 block text-xs font-medium text-slate-500">
                  GM
                </label>
                <select
                  id="gm"
                  name="gm"
                  defaultValue={filters.gm}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                >
                  {adSalesFilters.gm.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="ppg" className="mb-1 block text-xs font-medium text-slate-500">
                  PPG
                </label>
                <select
                  id="ppg"
                  name="ppg"
                  defaultValue={filters.ppg}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                >
                  {adSalesFilters.ppg.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="gcp" className="mb-1 block text-xs font-medium text-slate-500">
                  GCP
                </label>
                <select
                  id="gcp"
                  name="gcp"
                  defaultValue={filters.gcp}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                >
                  {adSalesFilters.gcp.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="revenueType" className="mb-1 block text-xs font-medium text-slate-500">
                  Revenue Type
                </label>
                <select
                  id="revenueType"
                  name="revenueType"
                  defaultValue={filters.revenueType}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                >
                  {adSalesFilters.revenueType.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="adtype" className="mb-1 block text-xs font-medium text-slate-500">
                  Adtype
                </label>
                <select
                  id="adtype"
                  name="adtype"
                  defaultValue={filters.adtype}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                >
                  {adSalesFilters.adtype.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="industry" className="mb-1 block text-xs font-medium text-slate-500">
                  Industry
                </label>
                <select
                  id="industry"
                  name="industry"
                  defaultValue={filters.industry}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                >
                  {adSalesFilters.industry.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="revenuePillar" className="mb-1 block text-xs font-medium text-slate-500">
                  Revenue Pillar
                </label>
                <select
                  id="revenuePillar"
                  name="revenuePillar"
                  defaultValue={filters.revenuePillar}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                >
                  {adSalesFilters.revenuePillar.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="revenueGroupSubtype" className="mb-1 block text-xs font-medium text-slate-500">
                  Revenue Group Subtype
                </label>
                <select
                  id="revenueGroupSubtype"
                  name="revenueGroupSubtype"
                  defaultValue={filters.revenueGroupSubtype}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                >
                  {adSalesFilters.revenueGroupSubtype.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="revenueSplit" className="mb-1 block text-xs font-medium text-slate-500">
                  Revenue Split
                </label>
                <select
                  id="revenueSplit"
                  name="revenueSplit"
                  defaultValue={filters.revenueSplit}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                >
                  {adSalesFilters.revenueSplit.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="tubiFlag" className="mb-1 block text-xs font-medium text-slate-500">
                  Tubi Flag
                </label>
                <select
                  id="tubiFlag"
                  name="tubiFlag"
                  defaultValue={filters.tubiFlag}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                >
                  {adSalesFilters.tubiFlag.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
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

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Adsales Performance Dashboard — FY27</CardTitle>
                  <p className="mt-1 text-sm text-slate-500">
                    News Corp Australia
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                  >
                    Reset
                  </button>
                  <button
                    type="button"
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                  >
                    Info
                  </button>
                </div>
              </div>
              <p className="mt-2 text-xs text-slate-400">
                Refreshed at {refreshedAt}
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                {adSalesKpis.map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                  >
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                      {kpi.label}
                    </p>
                    <p className="mt-2 text-xl font-semibold text-slate-950">
                      {kpi.value}
                    </p>
                    {kpi.delta ? (
                      <p
                        className={`mt-1 text-xs font-medium ${
                          (kpi.deltaValue ?? 0) >= 0
                            ? 'text-emerald-600'
                            : 'text-rose-600'
                        }`}
                      >
                        {kpi.delta}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Performance by period</CardTitle>
            </CardHeader>
            <CardContent className="overflow-x-auto p-0">
              <table className="min-w-full divide-y divide-slate-100 text-sm">
                <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-3">Period</th>
                    <th className="px-5 py-3 text-right">Total Bookings</th>
                    <th className="px-5 py-3 text-right">Sales Pipeline</th>
                    <th className="px-5 py-3 text-right">Finance Pipeline</th>
                    <th className="px-5 py-3 text-right">Sales Budget TY</th>
                    <th className="px-5 py-3 text-right">
                      Sales Booked $ of Budget
                    </th>
                    <th className="px-5 py-3 text-right">
                      Sales Booked % of Budget
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {adSalesTable.map((row) => (
                    <tr key={row.period} className="hover:bg-slate-50">
                      <td className="px-5 py-3 font-medium text-slate-900">
                        {row.period}
                      </td>
                      <td className="px-5 py-3 text-right text-slate-600">
                        {currency(row.totalBookings)}
                      </td>
                      <td className="px-5 py-3 text-right text-slate-600">
                        {currency(row.salesPipeline)}
                      </td>
                      <td className="px-5 py-3 text-right text-slate-600">
                        {currency(row.financePipeline)}
                      </td>
                      <td className="px-5 py-3 text-right text-slate-600">
                        {currency(row.salesBudgetTY)}
                      </td>
                      <td
                        className={`px-5 py-3 text-right font-medium ${
                          row.salesBookedDollarBudget >= 0
                            ? 'text-emerald-600'
                            : 'text-rose-600'
                        }`}
                      >
                        {currency(row.salesBookedDollarBudget)}
                      </td>
                      <td
                        className={`px-5 py-3 text-right font-medium ${
                          row.salesBookedPercentBudget >= 0
                            ? 'text-emerald-600'
                            : 'text-rose-600'
                        }`}
                      >
                        {pct(row.salesBookedPercentBudget)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Sales Pacing to Budget M</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {adSalesPacing.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                  >
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                      {item.label}
                    </p>
                    <p className="mt-2 text-lg font-semibold text-slate-950">
                      {item.value}
                    </p>
                    <p
                      className={`mt-1 text-sm font-medium ${
                        item.positive === undefined
                          ? 'text-slate-500'
                          : item.positive
                          ? 'text-emerald-600'
                          : 'text-rose-600'
                      }`}
                    >
                      {item.percent}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
