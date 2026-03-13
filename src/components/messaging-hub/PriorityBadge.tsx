import clsx from 'clsx';
import type { Priority } from '../../types';

const CONFIG: Record<Priority, { label: string; classes: string }> = {
  P0: { label: 'P0 — Strategic', classes: 'bg-red-100 text-red-700 border-red-200' },
  P1: { label: 'P1 — Core', classes: 'bg-orange-100 text-orange-700 border-orange-200' },
  P2: { label: 'P2 — Experience', classes: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
  P3: { label: 'P3 — Backend', classes: 'bg-gray-100 text-gray-600 border-gray-200' },
};

export function PriorityBadge({ priority, short }: { priority: Priority; short?: boolean }) {
  const cfg = CONFIG[priority];
  return (
    <span className={clsx('inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border', cfg.classes)}>
      {short ? priority : cfg.label}
    </span>
  );
}

export const PRIORITY_DOT: Record<Priority, string> = {
  P0: 'bg-red-500',
  P1: 'bg-orange-500',
  P2: 'bg-yellow-500',
  P3: 'bg-gray-400',
};
