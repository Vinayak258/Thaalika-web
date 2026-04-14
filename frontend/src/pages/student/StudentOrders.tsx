import React from 'react';
import { DashboardHeader } from '../../components/dashboard/DashboardHeader';
import { OrdersTable } from '../../components/dashboard/OrdersTable';

export const StudentOrders: React.FC = () => {
  const history = [
    { id: 'ORD-104', messName: 'Spicy Delight', items: 'Paneer Wrap', date: 'Oct 16, 2023 2:30 PM', status: 'preparing' as const, total: 150 },
    { id: 'ORD-101', messName: 'Annapurna Pure Veg Mess', items: 'Lunch Thali', date: 'Oct 15, 2023 1:30 PM', status: 'delivered' as const, total: 120 },
    { id: 'ORD-102', messName: 'Annapurna Pure Veg Mess', items: 'Dinner Thali', date: 'Oct 14, 2023 8:15 PM', status: 'delivered' as const, total: 120 },
    { id: 'ORD-103', messName: 'Spicy Delight Kitchen', items: 'Chicken Biryani', date: 'Oct 12, 2023 2:00 PM', status: 'cancelled' as const, total: 180 },
  ];

  return (
    <div className="space-y-8">
      <DashboardHeader title="Order History" subtitle="Track your recent meals and digital orders." />
      <OrdersTable orders={history} isOwner={false} />
    </div>
  );
};
