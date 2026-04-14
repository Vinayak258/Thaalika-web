import React from 'react';
import { DashboardHeader } from '../../components/dashboard/DashboardHeader';
import { StatsCard } from '../../components/common/StatsCard';
import { RevenueChart } from '../../components/dashboard/RevenueChart';
import { OrdersTable } from '../../components/dashboard/OrdersTable';
import { Users, TrendingUp, CalendarDays, ShoppingBag } from 'lucide-react';

export const OwnerDashboard: React.FC = () => {
  const revenueData = [
    { name: 'Mon', value: 4000 },
    { name: 'Tue', value: 3000 },
    { name: 'Wed', value: 5000 },
    { name: 'Thu', value: 4500 },
    { name: 'Fri', value: 6000 },
    { name: 'Sat', value: 7000 },
    { name: 'Sun', value: 8500 },
  ];

  const recentOrders = [
    { id: 'ORD-104', studentName: 'Rahul Verma', items: 'Paneer Wrap', date: 'Oct 16, 2023 2:30 PM', status: 'preparing' as const, total: 150 },
    { id: 'ORD-101', studentName: 'Sneha Patel', items: 'Lunch Thali', date: 'Oct 15, 2023 1:30 PM', status: 'pending' as const, total: 120 },
  ];

  return (
    <div className="space-y-8">
      <DashboardHeader title="Owner Dashboard" subtitle="Manage your mess, orders, and revenue." />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Total Revenue" value="₹38,000" icon={<TrendingUp className="w-6 h-6"/>} trend={{ value: 8, isPositive: true }} />
        <StatsCard title="Total Students" value="124" icon={<Users className="w-6 h-6"/>} />
        <StatsCard title="Active Subs" value="89" icon={<CalendarDays className="w-6 h-6"/>} trend={{ value: 4, isPositive: true }} />
        <StatsCard title="Today's Orders" value="45" icon={<ShoppingBag className="w-6 h-6"/>} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <RevenueChart data={revenueData} title="Weekly Revenue Overview" />
        </div>
        <div className="lg:col-span-1">
          {/* Top selling meals or notifications */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 h-full">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Top Selling Meals</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-medium text-gray-700">Special Veg Thali</span>
                <span className="text-primary font-bold">142 orders</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium text-gray-700">Paneer Tikka Roll</span>
                <span className="text-primary font-bold">89 orders</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium text-gray-700">Egg Biryani</span>
                <span className="text-primary font-bold">64 orders</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <OrdersTable orders={recentOrders} isOwner={true} onUpdateStatus={() => {}} />
    </div>
  );
};
