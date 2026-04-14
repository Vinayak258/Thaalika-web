import React from 'react';
import { Card, CardContent } from '../common/Card';
import { Table } from '../common/Table';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';

export interface Order {
  id: string;
  studentName?: string; // for owner views
  messName?: string;    // for student views
  date: string;
  items: string;
  status: 'pending' | 'preparing' | 'delivered' | 'cancelled';
  total?: number;
}

interface OrdersTableProps {
  orders: Order[];
  isOwner?: boolean;
  onUpdateStatus?: (id: string, newStatus: 'pending' | 'preparing' | 'delivered' | 'cancelled') => void;
}

export const OrdersTable: React.FC<OrdersTableProps> = ({ orders, isOwner = false, onUpdateStatus }) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending': return <Badge variant="warning">Pending</Badge>;
      case 'preparing': return <Badge variant="primary">Preparing</Badge>;
      case 'delivered': return <Badge variant="success">Delivered</Badge>;
      case 'cancelled': return <Badge variant="danger">Cancelled</Badge>;
      default: return <Badge variant="gray">{status}</Badge>;
    }
  };

  const columns = [
    { header: 'Order ID', accessor: (row: Order) => <span className="font-medium text-gray-900">#{row.id}</span> },
    { header: isOwner ? 'Student' : 'Mess', accessor: (row: Order) => row.studentName || row.messName || 'N/A' },
    { header: 'Items (Meal)', accessor: 'items' },
    { header: 'Date', accessor: 'date' },
    { header: 'Status', accessor: (row: Order) => getStatusBadge(row.status) },
  ];

  if (isOwner && onUpdateStatus) {
    columns.push({
      header: 'Actions',
      accessor: (row: Order) => (
        <div className="flex gap-2">
          {row.status === 'pending' && (
            <>
              <Button size="sm" onClick={() => onUpdateStatus(row.id, 'preparing')}>Accept</Button>
              <Button variant="outline" size="sm" onClick={() => onUpdateStatus(row.id, 'cancelled')}>Reject</Button>
            </>
          )}
          {row.status === 'preparing' && (
            <Button size="sm" variant="secondary" onClick={() => onUpdateStatus(row.id, 'delivered')}>Mark Delivered</Button>
          )}
        </div>
      )
    });
  } else if (!isOwner) {
    columns.push({
      header: 'Actions',
      accessor: () => (
        <Button variant="ghost" size="sm" className="text-primary hover:text-primary-dark">Reorder</Button>
      )
    });
  }

  return (
    <Card>
      <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white rounded-t-2xl">
        <h3 className="text-lg font-bold text-gray-900">Recent Orders</h3>
        <Button variant="outline" size="sm">View All</Button>
      </div>
      <CardContent className="p-0">
        <Table data={orders} columns={columns} />
      </CardContent>
    </Card>
  );
};
