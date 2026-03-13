import clsx from 'clsx';
import type { ReactNode } from 'react';

interface MetricCardProps {
  label: string;
  value: string | number;
  sub?: string;
  icon?: ReactNode;
  trend?: number; // positive = up, negative = down
  color?: 'purple' | 'blue' | 'green' | 'orange';
}

const COLOR_MAP = {
  purple: 'bg-purple-50 text-purple-600',
  blue: 'bg-blue-50 text-blue-600',
  green: 'bg-emerald-50 text-emerald-600',
  orange: 'bg-orange-50 text-orange-600',
};

export function MetricCard({ label, value, sub, icon, trend, color = 'purple' }: MetricCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <div className="flex items-start justify-between mb-3">
        {icon && (
          <div className={clsx('w-9 h-9 rounded-lg flex items-center justify-center', COLOR_MAP[color])}>
            {icon}
          </div>
        )}
        {trend !== undefined && (
          <span className={clsx('text-xs font-medium px-2 py-0.5 rounded-full', trend >= 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600')}>
            {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      <p className="text-sm text-gray-500 mt-0.5">{label}</p>
      {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
    </div>
  );
}
