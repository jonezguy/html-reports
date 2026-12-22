import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { Card, CardContent } from '@/components/card';

export function KpiCard({
  label,
  value,
  delta,
  helper,
  positive = true,
}: {
  label: string;
  value: string;
  delta?: string;
  helper?: string;
  positive?: boolean;
}) {
  const Icon = positive ? ArrowUpRight : ArrowDownRight;

  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-slate-500">{label}</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
              {value}
            </p>
          </div>
          {delta ? (
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${
                positive
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-rose-50 text-rose-700'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {delta}
            </span>
          ) : null}
        </div>
        {helper ? <p className="mt-3 text-xs text-slate-400">{helper}</p> : null}
      </CardContent>
    </Card>
  );
}
