interface LegendItem {
  label: string;
  color: string; // tailwind bg class
}

interface AreaChartProps {
  data: number[];
  series: { key: string; values: number[]; color: string }[];
  labels: LegendItem[];
  formatValue: (v: number) => string;
  height?: number;
}

export function AreaChart({ data, series, labels, formatValue, height = 240 }: AreaChartProps) {
  const width = 800;
  const pad = { top: 12, right: 12, bottom: 28, left: 8 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;
  const max = Math.max(...data, 1) * 1.05;
  const n = data.length;

  const x = (i: number) => pad.left + (n <= 1 ? innerW / 2 : (i / (n - 1)) * innerW);
  const y = (v: number) => pad.top + innerH - (v / max) * innerH;

  const toPoints = (values: number[]) =>
    values.map((v, i) => `${x(i).toFixed(2)},${y(v).toFixed(2)}`).join(' ');

  return (
    <div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full"
        role="img"
        aria-label={labels.map((l) => l.label).join(' and ') + ' over time'}
        preserveAspectRatio="none"
      >
        {[0.25, 0.5, 0.75, 1].map((f) => (
          <line
            key={f}
            x1={pad.left}
            x2={width - pad.right}
            y1={y(max * f)}
            y2={y(max * f)}
            className="stroke-slate-200 dark:stroke-slate-800"
            strokeWidth="1"
          />
        ))}
        {series.map((s) => (
          <polygon
            key={s.key}
            points={`${toPoints(s.values)} ${width - pad.right},${y(0)} ${pad.left},${y(0)}`}
            className={`${s.color} opacity-[0.16] transition-all duration-300`}
          />
        ))}
        {series.map((s) => (
          <polyline
            key={s.key}
            points={toPoints(s.values)}
            fill="none"
            className={`${s.color} transition-all duration-300`}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
      </svg>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
        {labels.map((l) => (
          <span key={l.label} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <span className={`h-2.5 w-2.5 rounded-full ${l.color}`} />
            {l.label}
          </span>
        ))}
      </div>
      <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">
        Peak: {formatValue(Math.max(...data, 0))}
      </p>
    </div>
  );
}
