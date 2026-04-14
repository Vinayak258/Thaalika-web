import React, { useState } from 'react';
import { DashboardHeader } from '../../components/dashboard/DashboardHeader';
import { UserTable, User } from '../../components/dashboard/UserTable';

export const AdminUsers: React.FC = () => {
  const [users, setUsers] = useState<User[]>([
    { id: '1', name: 'Rahul Verma', email: 'rahul@example.com', role: 'student', status: 'active', joinedAt: 'Oct 10, 2023' },
    { id: '2', name: 'Sneha Patel', email: 'sneha@example.com', role: 'student', status: 'active', joinedAt: 'Oct 11, 2023' },
    { id: '3', name: 'Anand Sharma', email: 'anand.owner@example.com', role: 'owner', status: 'active', joinedAt: 'Sep 25, 2023' },
    { id: '4', name: 'Vikram Singh', email: 'vikram@example.com', role: 'student', status: 'suspended', joinedAt: 'Sep 15, 2023' },
  ]);

  const toggleStatus = (id: string, currentStatus: string) => {
    setUsers(users.map(u => u.id === id ? { ...u, status: currentStatus === 'active' ? 'suspended' : 'active' } : u));
  };

  const deleteUser = (id: string) => {
    setUsers(users.filter(u => u.id !== id));
  };

  return (
    <div className="space-y-8">
      <DashboardHeader title="User Management" subtitle="View and manage all platform users." />
      <UserTable users={users} onToggleStatus={toggleStatus} onDelete={deleteUser} />
    </div>
  );
};
