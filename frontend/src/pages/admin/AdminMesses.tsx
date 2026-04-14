import React, { useState } from 'react';
import { DashboardHeader } from '../../components/dashboard/DashboardHeader';
import { MessApprovalTable, MessApproval } from '../../components/dashboard/MessApprovalTable';

export const AdminMesses: React.FC = () => {
  const [messes, setMesses] = useState<MessApproval[]>([
    { id: '1', messName: 'Annapurna Pure Veg', ownerName: 'Anand Sharma', requestedAt: 'Sep 10, 2023', status: 'approved' },
    { id: '2', messName: 'Spicy Delight Kitchen', ownerName: 'Rajiv Kumar', requestedAt: 'Sep 12, 2023', status: 'approved' },
    { id: '3', messName: 'Punjabi Tadka', ownerName: 'Simran Singh', requestedAt: 'Oct 16, 2023', status: 'pending' },
    { id: '4', messName: 'South Indian Cafe', ownerName: 'Raj nair', requestedAt: 'Oct 15, 2023', status: 'pending' },
    { id: '5', messName: 'Raju Dhaba', ownerName: 'Raju Rastogi', requestedAt: 'Oct 10, 2023', status: 'rejected' },
  ]);

  const handleAction = (id: string, action: 'approve' | 'reject') => {
    setMesses(messes.map(m => m.id === id ? { ...m, status: action === 'approve' ? 'approved' : 'rejected' } : m));
  };

  return (
    <div className="space-y-8">
      <DashboardHeader title="Mess Directory & Approvals" subtitle="Manage all mess listings and pending approvals." />
      <MessApprovalTable approvals={messes} onAction={handleAction} />
    </div>
  );
};
