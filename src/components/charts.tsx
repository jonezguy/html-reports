import type { ChartPoint } from '@/lib/mock-data';

type ChartProps = {
  data: ChartPoint[];
  formatValue?: (value: number) => string;
  className?: string;
};

export function BarChart({
  data,
  formatValue = (value) => value.toLocaleString(),
  className = '',
}: ChartProps) {
  if (data.length === 0) {
    return (
      <div className={`flex h-64 items-center justify-center text-sm text-slate-400 ${className}`}>
        No data available
      </div>
    );
  }

  const max = Math.max(...data.map((item) => item.value), 1);

  return (
    <div className={className}>
      <div className="flex h-64 items-end gap-2 sm:gap-3">
        {data.map((item, index) => {
          const height = (item.value / max) * 100;

          return (
            <div
              key={`${item.label}-${index}`}
              className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
              title={`${item.label}: ${formatValue(item.value)}`}
            >
              <span className="text-xs font-medium text-slate-600">
                {formatValue(item.value)}
              </span>
              <div className="flex h-44 w-full items-end">
                <div
                  className="w-full max-w-12 rounded-t-lg bg-indigo-500"
                  style={{ height: `${height}%` }}
                />
              </div>
              <span className="h-4 truncate text-[11px] text-slate-500">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function LineChart({
  data,
  formatValue = (value) => value.toLocaleString(),
  className = '',
}: ChartProps) {
  if (data.length === 0) {
    return (
      <div className={`flex h-64 items-center justify-center text-sm text-slate-400 ${className}`}>
        No data available
      </div>
    );
  }

  const width = 640;
  const height = 240;
  const padding = { top: 24, right: 24, bottom: 36, left: 56 };
  const innerWidth = width - padding.left - padding.right;
  const innerHeight = height - padding.top - padding.bottom;
  const max = Math.max(...data.map((item) => item.value), 1);
  const step = data.length > 1 ? innerWidth / (data.length - 1) : 0;

  const points = data.map((item, index) => ({
    x: padding.left + index * step,
    y: padding.top + innerHeight - (item.value / max) * innerHeight,
    label: item.label,
    value: item.value,
  }));

  const linePoints = points.map((point) => `${point.x},${point.y}`).join(' ');
  const areaPoints = `${padding.left},${padding.top + innerHeight} ${linePoints} ${
    padding.left + innerWidth
  },${padding.top + innerHeight}`;
  const labelIndexes = Array.from(
    new Set([
      0,
      Math.floor((data.length - 1) / 2),
      data.length - 1,
    ]),
  );

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={`h-64 w-full ${className}`}
      role="img"
      aria-label="Line chart"
    >
      {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
        const y = padding.top + innerHeight - ratio * innerHeight;

        return (
          <g key={ratio}>
            <line
              x1={padding.left}
              x2={width - padding.right}
              y1={y}
              y2={y}
              stroke="#e2e8f0"
              strokeWidth="1"
            />
            <text
              x={padding.left - 10}
              y={y + 4}
              textAnchor="end"
              className="fill-slate-400 text-[11px]"
            >
              {formatValue(max * ratio)}
            </text>
          </g>
        );
      })}

      <polygon points={areaPoints} fill="#6366f1" fillOpacity="0.08" />
      <polyline
        points={linePoints}
        fill="none"
        stroke="#4f46e5"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {points.map((point) => (
        <circle
          key={`${point.label}-${point.x}`}
          cx={point.x}
          cy={point.y}
          r="4"
          fill="#ffffff"
          stroke="#4f46e5"
          strokeWidth="2"
        />
      ))}

      {labelIndexes.map((index) => {
        const point = points[index];

        return (
          <text
            key={`${point.label}-label`}
            x={point.x}
            y={height - 10}
            textAnchor="middle"
            className="fill-slate-500 text-[11px]"
          >
            {point.label}
          </text>
        );
      })}
    </svg>
  );
}
