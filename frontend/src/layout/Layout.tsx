import React from 'react';
import { Sidebar } from '../components/Sidebar';
import { Topbar } from '../components/Topbar';

export const Layout: React.FC<React.PropsWithChildren> = ({ children }) => {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-gray-50">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Topbar />
  <main className="flex-1 overflow-y-auto p-6 space-y-12">{children}</main>
      </div>
    </div>
  );
};
