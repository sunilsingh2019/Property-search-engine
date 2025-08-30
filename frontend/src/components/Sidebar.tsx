import React, { useState } from 'react';
import { HomeIcon, PlusCircleIcon, Squares2X2Icon, BeakerIcon, WrenchScrewdriverIcon, EllipsisHorizontalIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';

interface NavItem {
  name: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

const navItems: NavItem[] = [
  { name: 'Home', icon: HomeIcon },
  { name: 'Create', icon: PlusCircleIcon },
  { name: 'Agents', icon: Squares2X2Icon },
  { name: 'Flows', icon: BeakerIcon },
  { name: 'Tools', icon: WrenchScrewdriverIcon },
];

export const Sidebar: React.FC = () => {
  const [active, setActive] = useState<string>('Home');

  return (
  <aside className="w-20 bg-white border-r border-gray-200/70 flex flex-col items-center py-3 gap-4 shadow-soft">
      {/* App switcher / brand icon placeholder */}
      <button
        aria-label="App launcher"
        className="h-9 w-9 bg-transparent flex items-center justify-center transition hover:bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-brand-400"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" className="text-gray-700">
          {Array.from({ length: 9 }).map((_, i) => {
            const x = (i % 3) * 7 + 1; // spacing
            const y = Math.floor(i / 3) * 7 + 1;
            return <circle key={i} cx={x} cy={y} r={1.5} />;
          })}
        </svg>
      </button>
      <nav className="flex flex-col items-center gap-2 flex-1 w-full">
        {navItems.map(item => {
          const selected = item.name === active;
          return (
            <button
              key={item.name}
              onClick={() => setActive(item.name)}
              title={item.name}
              className={clsx(
                'group flex flex-col items-center gap-1 w-full py-2 focus:outline-none',
                'text-[11px] font-medium tracking-tight transition-colors',
                selected ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'
              )}
            >
              <span
                className={clsx(
                  'inline-flex items-center justify-center h-9 w-9 rounded-2xl transition-all ring-1 ring-transparent',
                  selected
                    ? 'bg-neutral-50 ring-gray-200 shadow-sm'
                    : 'group-hover:bg-neutral-50'
                )}
              >
                <item.icon className="h-5 w-5" />
              </span>
              {item.name}
            </button>
          );
        })}
      </nav>
      <div className="pb-2">
        <button
          title="More"
          className="flex flex-col items-center gap-1 text-[11px] text-gray-500 hover:text-gray-900"
        >
          <span className="inline-flex items-center justify-center h-9 w-9 rounded-2xl hover:bg-neutral-50 ring-1 ring-transparent hover:ring-gray-200">
            <EllipsisHorizontalIcon className="h-5 w-5" />
          </span>
          ...
        </button>
      </div>
    </aside>
  );
};
