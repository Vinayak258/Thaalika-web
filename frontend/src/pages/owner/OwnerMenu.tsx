import React, { useState } from 'react';
import { DashboardHeader } from '../../components/dashboard/DashboardHeader';
import { Table } from '../../components/common/Table';
import { Card, CardContent } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { Plus } from 'lucide-react';

export const OwnerMenu: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'breakfast' | 'lunch' | 'dinner'>('lunch');

  const menuItems = [
    { id: '1', name: 'Special Veg Thali', price: 120, type: 'veg', isAvailable: true },
    { id: '2', name: 'Aloo Paratha (2pcs)', price: 60, type: 'veg', isAvailable: true },
    { id: '3', name: 'Paneer Butter Masala', price: 150, type: 'veg', isAvailable: false },
  ];

  const columns = [
    { header: 'Item Name', accessor: (row: any) => <span className="font-medium text-gray-900">{row.name}</span> },
    { header: 'Type', accessor: (row: any) => <Badge variant={row.type === 'veg' ? 'success' : 'danger'}>{row.type === 'veg' ? 'Veg' : 'Non-Veg'}</Badge> },
    { header: 'Price', accessor: (row: any) => `₹${row.price}` },
    { header: 'Status', accessor: (row: any) => <Badge variant={row.isAvailable ? 'primary' : 'gray'}>{row.isAvailable ? 'Available' : 'Out of Stock'}</Badge> },
    { header: 'Actions', accessor: () => <div className="space-x-2"><Button size="sm" variant="outline">Edit</Button><Button size="sm" variant="ghost" className="text-red-500 hover:bg-red-50 hover:border-red-200 border-gray-200">Delete</Button></div> }
  ];

  return (
    <div className="space-y-8">
      <DashboardHeader 
        title="Menu Management" 
        subtitle="Manage your daily menu offerings."
        action={<Button leftIcon={<Plus className="w-4 h-4"/>}>Add Menu Item</Button>}
      />

      <div className="flex space-x-2 bg-gray-100 p-1 rounded-xl max-w-md">
        {(['breakfast', 'lunch', 'dinner'] as const).map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg capitalize transition-all ${activeTab === tab ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <Card>
        <CardContent className="p-0">
           <Table data={menuItems} columns={columns} />
        </CardContent>
      </Card>
    </div>
  );
};
