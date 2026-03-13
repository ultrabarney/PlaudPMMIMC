import { CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { CHANNELS, GROUP_HEADER_COLORS } from '../../data/channels';
import type { Priority, ChannelGroup } from '../../types';

const PRIORITIES: Priority[] = ['P0', 'P1', 'P2', 'P3'];

const PRIORITY_LABELS: Record<Priority, { title: string; sub: string; eta: string }> = {
  P0: { title: 'Strategic Release', sub: 'E.g. Sigma, Plaud 4.0 Teams', eta: '≥3 months' },
  P1: { title: 'Core Functions', sub: 'E.g. Auto speaker labeling', eta: '≈1 month' },
  P2: { title: 'Experience Optimization', sub: 'E.g. Highlight Feature', eta: '≈2 weeks' },
  P3: { title: 'System/Backend', sub: 'E.g. Bug fix, Minor UI', eta: 'N/A' },
};

const GROUP_ORDER: ChannelGroup[] = ['PMM', 'UserComms', 'CommunityOps', 'Ads', 'Social'];
const GROUP_LABELS: Record<ChannelGroup, string> = {
  PMM: 'PMM',
  UserComms: 'User Comms',
  CommunityOps: 'Community Ops',
  Ads: 'Ads',
  Social: 'Social Media',
};

function StatusIcon({ enabled, hasNote }: { enabled: boolean; hasNote?: boolean }) {
  if (enabled && hasNote) return <AlertCircle size={16} className="text-yellow-500" />;
  if (enabled) return <CheckCircle2 size={16} className="text-emerald-500" />;
  return <XCircle size={16} className="text-gray-300" />;
}

export function ChannelMatrix() {
  const channelsByGroup = GROUP_ORDER.map((group) => ({
    group,
    channels: CHANNELS.filter((c) => c.group === group),
  }));

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-200">
        <h2 className="text-base font-semibold text-gray-900">Channel Activation Matrix</h2>
        <p className="text-sm text-gray-500 mt-0.5">Which channels activate per product priority tier</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50">
              <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide w-56">
                Channel
              </th>
              {PRIORITIES.map((p) => (
                <th key={p} className="px-4 py-3 text-center">
                  <div className="flex flex-col items-center gap-0.5">
                    <span className="text-xs font-bold text-gray-900">{p}</span>
                    <span className="text-xs text-gray-500 font-normal">{PRIORITY_LABELS[p].title}</span>
                    <span className="text-xs text-purple-600 font-normal">{PRIORITY_LABELS[p].eta}</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {channelsByGroup.map(({ group, channels }) => (
              <>
                <tr key={`group-${group}`} className="border-t border-gray-100">
                  <td colSpan={5} className="px-5 py-2">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${GROUP_HEADER_COLORS[group]}`} />
                      <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                        {GROUP_LABELS[group]}
                      </span>
                    </div>
                  </td>
                </tr>
                {channels.map((channel) => (
                  <tr key={channel.id} className="border-t border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-2.5">
                      <div>
                        <span className="text-gray-800 font-medium">{channel.name}</span>
                        {channel.owner && (
                          <span className="ml-2 text-xs text-gray-400">@{channel.owner}</span>
                        )}
                        {channel.note && (
                          <p className="text-xs text-gray-400 mt-0.5">{channel.note}</p>
                        )}
                      </div>
                    </td>
                    {PRIORITIES.map((p) => {
                      const enabled = channel.enabledForPriorities.includes(p);
                      // Channels with notes about conditional P3 use
                      const hasNote = !enabled && !!channel.note && p === 'P3';
                      return (
                        <td key={p} className="px-4 py-2.5 text-center">
                          <div className="flex justify-center">
                            <StatusIcon enabled={enabled} hasNote={hasNote} />
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-5 py-3 border-t border-gray-100 flex items-center gap-4 text-xs text-gray-500">
        <span className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-emerald-500" /> Active</span>
        <span className="flex items-center gap-1.5"><AlertCircle size={13} className="text-yellow-500" /> Conditional (see note)</span>
        <span className="flex items-center gap-1.5"><XCircle size={13} className="text-gray-300" /> Not applicable</span>
      </div>
    </div>
  );
}
