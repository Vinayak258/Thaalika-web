import React from 'react';
import { StatsCard } from '../../components/common/StatsCard';
import { SubscriptionCard } from '../../components/dashboard/SubscriptionCard';
import { OrdersTable } from '../../components/dashboard/OrdersTable';
import { Utensils, Clock, Heart, ArrowUpRight } from 'lucide-react';
import { Button } from '../../components/common/Button';

export const StudentDashboard: React.FC = () => {
  const recentOrders = [
    { id: 'ORD-101', messName: 'Annapurna Pure Veg Mess', items: 'Lunch Thali', date: 'Oct 15, 2023 1:30 PM', status: 'delivered' as const, total: 120 },
    { id: 'ORD-102', messName: 'Annapurna Pure Veg Mess', items: 'Dinner Thali', date: 'Oct 14, 2023 8:15 PM', status: 'delivered' as const, total: 120 },
    { id: 'ORD-103', messName: 'Spicy Delight Kitchen', items: 'Chicken Biryani', date: 'Oct 12, 2023 2:00 PM', status: 'cancelled' as const, total: 180 },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome back, John! 👋</h1>
          <p className="text-gray-600">You have 15 meals remaining in your active subscription.</p>
        </div>
        <Button rightIcon={<ArrowUpRight className="w-4 h-4"/>}>Scan Today's Token</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Active Subscription" value="1 Plan" icon={<Utensils className="w-6 h-6"/>} />
        <StatsCard title="Meals This Week" value="8" icon={<Clock className="w-6 h-6"/>} trend={{ value: 12, isPositive: true }} />
        <StatsCard title="Pending Orders" value="0" icon={<Utensils className="w-6 h-6"/>} />
        <StatsCard title="Favorite Mess" value="Annapurna" icon={<Heart className="w-6 h-6"/>} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Active Plan</h2>
          <SubscriptionCard 
            messName="Annapurna Pure Veg Mess"
            planName="Monthly Lunch & Dinner"
            status="active"
            startDate="Oct 1, 2023"
            endDate="Oct 31, 2023"
            mealsRemaining={15}
          />
        </div>
        <div className="lg:col-span-2">
          <OrdersTable orders={recentOrders} isOwner={false} />
        </div>
      </div>
    </div>
  );
};
