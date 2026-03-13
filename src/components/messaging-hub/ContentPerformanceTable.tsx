import { useState } from 'react';
import { ChevronDown, ChevronRight, ExternalLink, TrendingUp } from 'lucide-react';
import clsx from 'clsx';
import { CONTENT_PIECES, PRODUCT_RELEASES } from '../../data/mockData';
import { CHANNELS, GROUP_COLORS } from '../../data/channels';
import { PriorityBadge } from './PriorityBadge';
import type { ContentStatus, Priority } from '../../types';

const STATUS_CONFIG: Record<ContentStatus, { label: string; classes: string }> = {
  draft: { label: 'Draft', classes: 'bg-gray-100 text-gray-600' },
  scheduled: { label: 'Scheduled', classes: 'bg-blue-100 text-blue-700' },
  live: { label: 'Live', classes: 'bg-emerald-100 text-emerald-700' },
  completed: { label: 'Completed', classes: 'bg-purple-100 text-purple-700' },
  paused: { label: 'Paused', classes: 'bg-yellow-100 text-yellow-700' },
};

function fmt(n?: number): string {
  if (n === undefined) return '—';
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}

function fmtPct(n?: number): string {
  if (n === undefined) return '—';
  return `${n.toFixed(1)}%`;
}

interface Filters {
  priority: Priority | 'all';
  status: ContentStatus | 'all';
  group: string;
}

export function ContentPerformanceTable() {
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [filters, setFilters] = useState<Filters>({ priority: 'all', status: 'all', group: 'all' });

  const toggle = (id: string) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const filtered = CONTENT_PIECES.filter((c) => {
    if (filters.priority !== 'all' && c.priority !== filters.priority) return false;
    if (filters.status !== 'all' && c.status !== filters.status) return false;
    if (filters.group !== 'all') {
      const channelIds = CHANNELS.filter((ch) => ch.group === filters.group).map((ch) => ch.id);
      if (!c.channels.some((id) => channelIds.includes(id))) return false;
    }
    return true;
  });

  // Aggregate totals for header metrics
  const totals = CONTENT_PIECES.reduce(
    (acc, c) => {
      Object.values(c.metrics).forEach((m) => {
        acc.impressions += m.impressions ?? 0;
        acc.clicks += m.clicks ?? 0;
        acc.conversions += m.conversions ?? 0;
        acc.engagement += m.engagement ?? 0;
      });
      return acc;
    },
    { impressions: 0, clicks: 0, conversions: 0, engagement: 0 }
  );

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      {/* Summary bar */}
      <div className="px-5 py-4 border-b border-gray-200 flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-base font-semibold text-gray-900">Content Performance</h2>
          <p className="text-sm text-gray-500 mt-0.5">{filtered.length} content pieces · expand rows to see per-channel metrics</p>
        </div>
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <span><span className="font-semibold text-gray-900">{fmt(totals.impressions)}</span> impressions</span>
          <span><span className="font-semibold text-gray-900">{fmt(totals.clicks)}</span> clicks</span>
          <span><span className="font-semibold text-gray-900">{fmt(totals.conversions)}</span> conversions</span>
          <span><span className="font-semibold text-gray-900">{fmt(totals.engagement)}</span> engagements</span>
        </div>
      </div>

      {/* Filters */}
      <div className="px-5 py-3 border-b border-gray-100 flex items-center gap-3 flex-wrap">
        <select
          value={filters.priority}
          onChange={(e) => setFilters((f) => ({ ...f, priority: e.target.value as Priority | 'all' }))}
          className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-purple-400"
        >
          <option value="all">All Priorities</option>
          <option value="P0">P0 — Strategic</option>
          <option value="P1">P1 — Core</option>
          <option value="P2">P2 — Experience</option>
          <option value="P3">P3 — Backend</option>
        </select>

        <select
          value={filters.status}
          onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value as ContentStatus | 'all' }))}
          className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-purple-400"
        >
          <option value="all">All Statuses</option>
          <option value="draft">Draft</option>
          <option value="scheduled">Scheduled</option>
          <option value="live">Live</option>
          <option value="completed">Completed</option>
        </select>

        <select
          value={filters.group}
          onChange={(e) => setFilters((f) => ({ ...f, group: e.target.value }))}
          className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-purple-400"
        >
          <option value="all">All Channel Groups</option>
          <option value="PMM">PMM</option>
          <option value="UserComms">User Comms</option>
          <option value="CommunityOps">Community Ops</option>
          <option value="Ads">Ads</option>
          <option value="Social">Social Media</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide">Content</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide">Priority</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide">Status</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide">Channels</th>
              <th className="text-right px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide">Impressions</th>
              <th className="text-right px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide">Clicks</th>
              <th className="text-right px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide">Avg CTR</th>
              <th className="text-right px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide">Conversions</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {filtered.map((content) => {
              const release = PRODUCT_RELEASES.find((r) => r.id === content.productRelease);
              const channelObjs = CHANNELS.filter((c) => content.channels.includes(c.id));
              const isExpanded = expanded.has(content.id);

              // Aggregate metrics across all channels
              const aggMetrics = Object.values(content.metrics).reduce(
                (acc: { impressions: number; clicks: number; conversions: number }, m) => ({
                  impressions: acc.impressions + (m.impressions ?? 0),
                  clicks: acc.clicks + (m.clicks ?? 0),
                  conversions: acc.conversions + (m.conversions ?? 0),
                }),
                { impressions: 0, clicks: 0, conversions: 0 }
              );
              const ctrVals = Object.values(content.metrics).map((m) => m.ctr).filter((v): v is number => v !== undefined);
              const avgCtr = ctrVals.length ? ctrVals.reduce((a, b) => a + b, 0) / ctrVals.length : undefined;

              const statusCfg = STATUS_CONFIG[content.status];

              return (
                <>
                  <tr
                    key={content.id}
                    className={clsx(
                      'border-t border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors',
                      isExpanded && 'bg-purple-50/30'
                    )}
                    onClick={() => toggle(content.id)}
                  >
                    <td className="px-5 py-3">
                      <div className="flex items-start gap-2">
                        <span className="mt-0.5 text-gray-400">
                          {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                        </span>
                        <div>
                          <p className="font-medium text-gray-900">{content.title}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{release?.name} · {content.publishDate ?? 'No date set'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <PriorityBadge priority={content.priority} short />
                    </td>
                    <td className="px-4 py-3">
                      <span className={clsx('px-2 py-0.5 rounded text-xs font-medium', statusCfg.classes)}>
                        {statusCfg.label}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {channelObjs.slice(0, 3).map((ch) => (
                          <span key={ch.id} className={clsx('px-1.5 py-0.5 rounded text-xs border', GROUP_COLORS[ch.group])}>
                            {ch.name}
                          </span>
                        ))}
                        {channelObjs.length > 3 && (
                          <span className="px-1.5 py-0.5 rounded text-xs bg-gray-100 text-gray-500">+{channelObjs.length - 3}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right font-medium text-gray-900">{fmt(aggMetrics.impressions)}</td>
                    <td className="px-4 py-3 text-right text-gray-700">{fmt(aggMetrics.clicks)}</td>
                    <td className="px-4 py-3 text-right">
                      {avgCtr !== undefined ? (
                        <span className={clsx('font-medium', avgCtr >= 10 ? 'text-emerald-600' : avgCtr >= 5 ? 'text-yellow-600' : 'text-gray-600')}>
                          {fmtPct(avgCtr)}
                        </span>
                      ) : '—'}
                    </td>
                    <td className="px-4 py-3 text-right text-gray-700">{fmt(aggMetrics.conversions) === '0' ? '—' : fmt(aggMetrics.conversions)}</td>
                    <td className="px-4 py-3 text-center">
                      <ExternalLink size={13} className="text-gray-300 hover:text-gray-500" onClick={(e) => e.stopPropagation()} />
                    </td>
                  </tr>

                  {/* Expanded per-channel breakdown */}
                  {isExpanded && (
                    <tr key={`${content.id}-expanded`} className="border-t border-purple-100">
                      <td colSpan={9} className="px-5 pb-4 pt-2 bg-purple-50/20">
                        <div className="ml-6">
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                            <TrendingUp size={12} />
                            Per-Channel Breakdown
                          </p>
                          <div className="grid grid-cols-1 gap-2">
                            {channelObjs.map((ch) => {
                              const m = content.metrics[ch.id];
                              if (!m) return (
                                <div key={ch.id} className="flex items-center gap-3 py-2 px-3 bg-white rounded-lg border border-gray-100 text-xs text-gray-400">
                                  <span className={clsx('px-2 py-0.5 rounded border', GROUP_COLORS[ch.group])}>{ch.name}</span>
                                  <span>No metrics yet</span>
                                </div>
                              );
                              return (
                                <div key={ch.id} className="flex items-center gap-4 py-2 px-3 bg-white rounded-lg border border-gray-100 text-xs flex-wrap">
                                  <span className={clsx('px-2 py-0.5 rounded border font-medium shrink-0', GROUP_COLORS[ch.group])}>{ch.name}</span>
                                  {m.impressions !== undefined && <span className="text-gray-500"><span className="font-medium text-gray-800">{fmt(m.impressions)}</span> impr.</span>}
                                  {m.clicks !== undefined && <span className="text-gray-500"><span className="font-medium text-gray-800">{fmt(m.clicks)}</span> clicks</span>}
                                  {m.ctr !== undefined && (
                                    <span className={clsx('font-medium', m.ctr >= 10 ? 'text-emerald-600' : m.ctr >= 5 ? 'text-yellow-600' : 'text-gray-600')}>
                                      {fmtPct(m.ctr)} CTR
                                    </span>
                                  )}
                                  {m.opens !== undefined && <span className="text-gray-500"><span className="font-medium text-gray-800">{fmt(m.opens)}</span> opens</span>}
                                  {m.openRate !== undefined && <span className="text-gray-500"><span className="font-medium text-gray-800">{fmtPct(m.openRate)}</span> open rate</span>}
                                  {m.engagement !== undefined && <span className="text-gray-500"><span className="font-medium text-gray-800">{fmt(m.engagement)}</span> engagements</span>}
                                  {m.conversions !== undefined && <span className="text-gray-500"><span className="font-medium text-emerald-600">{fmt(m.conversions)}</span> conversions</span>}
                                  {m.reach !== undefined && <span className="text-gray-500"><span className="font-medium text-gray-800">{fmt(m.reach)}</span> reach</span>}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="py-12 text-center text-gray-400 text-sm">No content matches your filters.</div>
        )}
      </div>
    </div>
  );
}
