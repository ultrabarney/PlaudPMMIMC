import { MessageSquare, Eye, MousePointerClick, TrendingUp, Zap } from 'lucide-react';
import { Header } from '../components/layout/Header';
import { MetricCard } from '../components/messaging-hub/MetricCard';
import { ChannelMatrix } from '../components/messaging-hub/ChannelMatrix';
import { ContentPerformanceTable } from '../components/messaging-hub/ContentPerformanceTable';
import { ChannelPerformanceChart } from '../components/messaging-hub/ChannelPerformanceChart';
import { ReleaseTimeline } from '../components/messaging-hub/ReleaseTimeline';
import { CONTENT_PIECES } from '../data/mockData';

function useSummaryMetrics() {
  let totalImpressions = 0, totalClicks = 0, totalConversions = 0, totalEngagement = 0;
  CONTENT_PIECES.forEach((c) => {
    Object.values(c.metrics).forEach((m) => {
      totalImpressions += m.impressions ?? 0;
      totalClicks += m.clicks ?? 0;
      totalConversions += m.conversions ?? 0;
      totalEngagement += m.engagement ?? 0;
    });
  });
  const ctr = totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : 0;
  return { totalImpressions, totalClicks, totalConversions, totalEngagement, ctr };
}

function fmt(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}

export function MessagingHub() {
  const m = useSummaryMetrics();
  const activeContent = CONTENT_PIECES.filter((c) => c.status === 'live' || c.status === 'scheduled').length;

  return (
    <div className="flex-1 bg-gray-50 overflow-auto">
      <Header
        title="Messaging Hub"
        subtitle="Track content performance across all IMC channels"
      />

      <div className="p-6 space-y-6">
        {/* KPI Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-5 gap-4">
          <MetricCard
            label="Total Impressions"
            value={fmt(m.totalImpressions)}
            sub="All channels combined"
            icon={<Eye size={18} />}
            trend={12}
            color="purple"
          />
          <MetricCard
            label="Total Clicks"
            value={fmt(m.totalClicks)}
            sub="Across all content"
            icon={<MousePointerClick size={18} />}
            trend={8}
            color="blue"
          />
          <MetricCard
            label="Avg CTR"
            value={`${m.ctr.toFixed(1)}%`}
            sub="Click-through rate"
            icon={<TrendingUp size={18} />}
            trend={2}
            color="green"
          />
          <MetricCard
            label="Conversions"
            value={fmt(m.totalConversions)}
            sub="Actions driven"
            icon={<Zap size={18} />}
            trend={15}
            color="orange"
          />
          <MetricCard
            label="Active Content"
            value={activeContent}
            sub="Live or scheduled"
            icon={<MessageSquare size={18} />}
            color="purple"
          />
        </div>

        {/* Chart + Release sidebar */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <ChannelPerformanceChart />
          </div>
          <div>
            <ReleaseTimeline />
          </div>
        </div>

        {/* Channel Matrix */}
        <ChannelMatrix />

        {/* Content Performance Table */}
        <ContentPerformanceTable />
      </div>
    </div>
  );
}
