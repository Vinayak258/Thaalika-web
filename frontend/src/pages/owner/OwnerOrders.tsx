import React, { useState } from 'react';
import { DashboardHeader } from '../../components/dashboard/DashboardHeader';
import { OrdersTable, Order } from '../../components/dashboard/OrdersTable';

export const OwnerOrders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([
    { id: 'ORD-101', studentName: 'Sneha Patel', items: 'Lunch Thali', date: 'Oct 15, 2023 1:30 PM', status: 'pending', total: 120 },
    { id: 'ORD-104', studentName: 'Rahul Verma', items: 'Paneer Wrap', date: 'Oct 16, 2023 2:30 PM', status: 'preparing', total: 150 },
    { id: 'ORD-102', studentName: 'Ankit Kumar', items: 'Dinner Thali', date: 'Oct 14, 2023 8:15 PM', status: 'delivered', total: 120 },
    { id: 'ORD-103', studentName: 'Priya Sharma', items: 'Chole Bhature', date: 'Oct 12, 2023 2:00 PM', status: 'cancelled', total: 180 },
  ]);

  const handleUpdateStatus = (id: string, newStatus: string) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus as any } : o));
  };

  return (
    <div className="space-y-8">
      <DashboardHeader title="Order Management" subtitle="Manage incoming orders and update statuses." />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between border-l-4 border-l-warning">
           <div><p className="text-gray-500 text-sm">Pending</p><p className="text-2xl font-bold">1</p></div>
         </div>
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between border-l-4 border-l-primary">
           <div><p className="text-gray-500 text-sm">Preparing</p><p className="text-2xl font-bold">1</p></div>
         </div>
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between border-l-4 border-l-success">
           <div><p className="text-gray-500 text-sm">Delivered Today</p><p className="text-2xl font-bold">1</p></div>
         </div>
      </div>

      <OrdersTable orders={orders} isOwner={true} onUpdateStatus={handleUpdateStatus} />
    </div>
  );
};
