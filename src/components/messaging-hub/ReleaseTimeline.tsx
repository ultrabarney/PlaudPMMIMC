import clsx from 'clsx';
import { PRODUCT_RELEASES } from '../../data/mockData';
import { CONTENT_PIECES } from '../../data/mockData';
import { PriorityBadge } from './PriorityBadge';

const PRIORITY_RING: Record<string, string> = {
  P0: 'ring-red-400',
  P1: 'ring-orange-400',
  P2: 'ring-yellow-400',
  P3: 'ring-gray-300',
};

export function ReleaseTimeline() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-gray-900">Product Releases</h2>
        <p className="text-sm text-gray-500 mt-0.5">Active releases and their content coverage</p>
      </div>

      <div className="space-y-3">
        {PRODUCT_RELEASES.map((release) => {
          const pieces = CONTENT_PIECES.filter((c) => c.productRelease === release.id);
          const live = pieces.filter((c) => c.status === 'live' || c.status === 'completed').length;
          const total = pieces.length;
          const coverage = total > 0 ? Math.round((live / total) * 100) : 0;

          return (
            <div key={release.id} className={clsx('rounded-lg border p-4 hover:shadow-sm transition-shadow', PRIORITY_RING[release.priority].replace('ring-', 'border-'))}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-medium text-gray-900 text-sm">{release.name}</h3>
                    <PriorityBadge priority={release.priority} short />
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">{release.productArchetype} · Prep ETA {release.prepETA}</p>
                  {release.launchDate && (
                    <p className="text-xs text-gray-400 mt-0.5">Launch: {release.launchDate}</p>
                  )}
                </div>
                <div className="text-right shrink-0">
                  <p className="text-lg font-bold text-gray-900">{coverage}%</p>
                  <p className="text-xs text-gray-400">coverage</p>
                </div>
              </div>

              {total > 0 && (
                <div className="mt-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-500">{live}/{total} content pieces live/completed</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5">
                    <div
                      className={clsx('h-1.5 rounded-full transition-all', coverage === 100 ? 'bg-emerald-500' : 'bg-purple-500')}
                      style={{ width: `${coverage}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
