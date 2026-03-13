import { LayoutDashboard, MessageSquare, BarChart2, Megaphone, Calendar, Users } from 'lucide-react';
import clsx from 'clsx';

const NAV = [
  { label: 'Overview', icon: LayoutDashboard, active: false, soon: true },
  { label: 'Messaging Hub', icon: MessageSquare, active: true, soon: false },
  { label: 'Campaign Hub', icon: Megaphone, active: false, soon: true },
  { label: 'Content Calendar', icon: Calendar, active: false, soon: true },
  { label: 'Analytics', icon: BarChart2, active: false, soon: true },
  { label: 'Competitive Intel', icon: Users, active: false, soon: true },
];

export function Sidebar() {
  return (
    <aside className="w-56 min-h-screen bg-gray-900 text-white flex flex-col py-6 px-3 shrink-0">
      <div className="px-3 mb-8">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-7 h-7 rounded-lg bg-purple-500 flex items-center justify-center text-xs font-bold">P</div>
          <span className="font-semibold text-sm">PlaudPMM</span>
        </div>
        <p className="text-gray-500 text-xs">IMC & PMM Dashboard</p>
      </div>

      <nav className="flex-1 space-y-1">
        {NAV.map((item) => (
          <button
            key={item.label}
            className={clsx(
              'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors text-left',
              item.active
                ? 'bg-purple-600 text-white'
                : 'text-gray-400 hover:bg-gray-800 hover:text-white',
              item.soon && !item.active && 'opacity-50 cursor-default'
            )}
          >
            <item.icon size={16} />
            <span>{item.label}</span>
            {item.soon && !item.active && (
              <span className="ml-auto text-xs bg-gray-700 text-gray-400 px-1.5 py-0.5 rounded">soon</span>
            )}
          </button>
        ))}
      </nav>

      <div className="px-3 pt-4 border-t border-gray-800">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-purple-400 flex items-center justify-center text-xs font-bold text-white">JK</div>
          <div>
            <p className="text-xs text-white font-medium">JJ Kwan</p>
            <p className="text-xs text-gray-500">Head of PMM & IMC</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
