import React from 'react';
import { DashboardHeader } from '../../components/dashboard/DashboardHeader';
import { StatsCard } from '../../components/common/StatsCard';
import { RevenueChart } from '../../components/dashboard/RevenueChart';
import { MessApprovalTable } from '../../components/dashboard/MessApprovalTable';
import { Users, Store, CheckSquare, TrendingUp } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const growthData = [
    { name: 'Jan', value: 120 },
    { name: 'Feb', value: 250 },
    { name: 'Mar', value: 400 },
    { name: 'Apr', value: 850 },
    { name: 'May', value: 1200 },
    { name: 'Jun', value: 2100 },
  ];

  const recentApprovals = [
    { id: 'MESS-105', messName: 'Punjabi Tadka', ownerName: 'Simran Singh', requestedAt: 'Oct 16, 2023', status: 'pending' as const },
    { id: 'MESS-106', messName: 'South Indian Cafe', ownerName: 'Raj nair', requestedAt: 'Oct 15, 2023', status: 'pending' as const },
  ];

  return (
    <div className="space-y-8">
      <DashboardHeader title="Admin Dashboard" subtitle="Platform overview and key metrics." />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Total Users" value="2,450" icon={<Users className="w-6 h-6"/>} trend={{ value: 12, isPositive: true }} />
        <StatsCard title="Active Messes" value="142" icon={<Store className="w-6 h-6"/>} trend={{ value: 5, isPositive: true }} />
        <StatsCard title="Today's Orders" value="3,840" icon={<TrendingUp className="w-6 h-6"/>} trend={{ value: 15, isPositive: true }} />
        <StatsCard title="Pending Approvals" value="12" icon={<CheckSquare className="w-6 h-6"/>} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <RevenueChart data={growthData} title="Platform Growth (Users)" />
        </div>
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 h-full">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Latest Registrations</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">A</div>
                <div><p className="font-bold text-gray-900 text-sm">Akash Kumar</p><p className="text-xs text-gray-500">Student • 2 hours ago</p></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-warning/10 flex items-center justify-center text-warning font-bold">S</div>
                <div><p className="font-bold text-gray-900 text-sm">Simran Singh</p><p className="text-xs text-gray-500">Owner • 5 hours ago</p></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <MessApprovalTable approvals={recentApprovals} onAction={() => {}} />
    </div>
  );
};
