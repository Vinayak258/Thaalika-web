import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';

interface DashboardLayoutProps {
  role: 'student' | 'owner' | 'admin';
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ role }) => {
  return (
    <div className="flex bg-cream min-h-screen">
      <Sidebar role={role} />
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* We can place a Dashboard top header here if needed, or rely on Sidebar */}
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-end px-6 sticky top-0 z-30">
          <div className="flex items-center space-x-4">
             <div className="w-9 h-9 bg-orange-100 text-primary-dark rounded-full flex items-center justify-center font-bold">
               {role.charAt(0).toUpperCase()}
             </div>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
