import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { CHANNELS } from '../../data/channels';
import { CONTENT_PIECES } from '../../data/mockData';

const GROUP_BAR_COLORS: Record<string, string> = {
  PMM: '#9333ea',
  UserComms: '#3b82f6',
  CommunityOps: '#10b981',
  Ads: '#f97316',
  Social: '#ec4899',
};

function buildChannelData(metric: 'impressions' | 'clicks' | 'conversions' | 'engagement') {
  return CHANNELS.map((ch) => {
    let total = 0;
    CONTENT_PIECES.forEach((c) => {
      const m = c.metrics[ch.id];
      if (m) total += (m[metric] as number | undefined) ?? 0;
    });
    return { name: ch.name, value: total, group: ch.group };
  })
    .filter((d) => d.value > 0)
    .sort((a, b) => b.value - a.value)
    .slice(0, 12);
}

function fmt(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}

const METRICS = ['impressions', 'clicks', 'conversions', 'engagement'] as const;
type Metric = typeof METRICS[number];

const METRIC_LABELS: Record<Metric, string> = {
  impressions: 'Impressions',
  clicks: 'Clicks',
  conversions: 'Conversions',
  engagement: 'Engagement',
};

import { useState } from 'react';

export function ChannelPerformanceChart() {
  const [metric, setMetric] = useState<Metric>('impressions');
  const data = buildChannelData(metric);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-semibold text-gray-900">Channel Performance</h2>
          <p className="text-sm text-gray-500 mt-0.5">Top channels by {METRIC_LABELS[metric].toLowerCase()}</p>
        </div>
        <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
          {METRICS.map((m) => (
            <button
              key={m}
              onClick={() => setMetric(m)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                metric === m ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {METRIC_LABELS[m]}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} margin={{ top: 4, right: 8, left: 8, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 11, fill: '#6b7280' }}
            angle={-35}
            textAnchor="end"
            interval={0}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tickFormatter={fmt}
            tick={{ fontSize: 11, fill: '#6b7280' }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            formatter={(v) => [fmt(Number(v)), METRIC_LABELS[metric]]}
            contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: '12px' }}
          />
          <Bar dataKey="value" radius={[4, 4, 0, 0]}>
            {data.map((entry, i) => (
              <Cell key={i} fill={GROUP_BAR_COLORS[entry.group] ?? '#9333ea'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 mt-2 justify-center">
        {Object.entries(GROUP_BAR_COLORS).map(([group, color]) => (
          <div key={group} className="flex items-center gap-1.5 text-xs text-gray-500">
            <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: color }} />
            {group === 'UserComms' ? 'User Comms' : group === 'CommunityOps' ? 'Community Ops' : group}
          </div>
        ))}
      </div>
    </div>
  );
}
