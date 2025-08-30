import React from 'react';
import { Cog6ToothIcon, QuestionMarkCircleIcon } from '@heroicons/react/24/outline';

export const Topbar: React.FC = () => {
  return (
    <header className="h-14 border-b border-gray-200 bg-white/95 backdrop-blur flex items-center justify-between px-5">
      <div className="flex items-center gap-3 select-none">
        <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-xs font-bold shadow-sm ring-1 ring-white/40">CS</div>
        <span className="font-semibold tracking-tight text-gray-800 hidden sm:inline">Copilot Studio</span>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 rounded hover:bg-gray-100" aria-label="Settings"><Cog6ToothIcon className="h-5 w-5 text-gray-600" /></button>
        <button className="p-2 rounded hover:bg-gray-100" aria-label="Help"><QuestionMarkCircleIcon className="h-5 w-5 text-gray-600" /></button>
        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-sm font-medium">AS</div>
      </div>
    </header>
  );
};
