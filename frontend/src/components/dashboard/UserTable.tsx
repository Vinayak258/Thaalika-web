import React from 'react';
import { Table } from '../common/Table';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Card, CardContent } from '../common/Card';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'owner' | 'admin';
  status: 'active' | 'suspended';
  joinedAt: string;
}

interface UserTableProps {
  users: User[];
  onToggleStatus?: (id: string, currentStatus: string) => void;
  onDelete?: (id: string) => void;
}

export const UserTable: React.FC<UserTableProps> = ({ users, onToggleStatus, onDelete }) => {
  const columns = [
    { header: 'Name', accessor: (row: User) => <span className="font-medium text-gray-900">{row.name}</span> },
    { header: 'Email', accessor: 'email' },
    { 
      header: 'Role', 
      accessor: (row: User) => (
        <Badge variant={row.role === 'admin' ? 'primary' : row.role === 'owner' ? 'warning' : 'gray'} className="capitalize">
          {row.role}
        </Badge>
      )
    },
    { 
      header: 'Status', 
      accessor: (row: User) => (
        <Badge variant={row.status === 'active' ? 'success' : 'danger'} className="capitalize">
          {row.status}
        </Badge>
      ) 
    },
    { header: 'Joined', accessor: 'joinedAt' },
    {
      header: 'Actions',
      accessor: (row: User) => (
        <div className="flex gap-2">
           <Button 
             size="sm" 
             variant={row.status === 'active' ? 'outline' : 'secondary'}
             onClick={() => onToggleStatus && onToggleStatus(row.id, row.status)}
           >
             {row.status === 'active' ? 'Suspend' : 'Activate'}
           </Button>
           <Button size="sm" variant="outline" className="text-red-600 hover:bg-red-50 hover:border-red-200" onClick={() => onDelete && onDelete(row.id)}>
             Delete
           </Button>
        </div>
      )
    }
  ];

  return (
    <Card>
      <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white rounded-t-2xl">
        <h3 className="text-lg font-bold text-gray-900">User Management</h3>
      </div>
      <CardContent className="p-0">
        <Table data={users} columns={columns} />
      </CardContent>
    </Card>
  );
};
