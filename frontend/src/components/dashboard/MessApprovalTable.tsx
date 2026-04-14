import React from 'react';
import { Table } from '../common/Table';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Card, CardContent } from '../common/Card';

export interface MessApproval {
  id: string;
  messName: string;
  ownerName: string;
  requestedAt: string;
  status: 'pending' | 'approved' | 'rejected';
}

interface MessApprovalTableProps {
  approvals: MessApproval[];
  onAction?: (id: string, action: 'approve' | 'reject') => void;
}

export const MessApprovalTable: React.FC<MessApprovalTableProps> = ({ approvals, onAction }) => {
  const columns = [
    { header: 'Mess Name', accessor: (row: MessApproval) => <span className="font-medium text-gray-900">{row.messName}</span> },
    { header: 'Owner', accessor: 'ownerName' },
    { header: 'Requested', accessor: 'requestedAt' },
    { 
      header: 'Status', 
      accessor: (row: MessApproval) => (
        <Badge variant={row.status === 'pending' ? 'warning' : row.status === 'approved' ? 'success' : 'danger'} className="capitalize">
          {row.status}
        </Badge>
      ) 
    },
    {
      header: 'Actions',
      accessor: (row: MessApproval) => (
        <div className="flex gap-2">
          {row.status === 'pending' && (
            <>
              <Button size="sm" onClick={() => onAction && onAction(row.id, 'approve')}>Approve</Button>
              <Button size="sm" variant="outline" className="text-red-600 hover:bg-red-50 hover:border-red-200 border-gray-200" onClick={() => onAction && onAction(row.id, 'reject')}>Reject</Button>
            </>
          )}
          {row.status !== 'pending' && (
             <Button size="sm" variant="ghost">View Details</Button>
          )}
        </div>
      )
    }
  ];

  return (
    <Card>
      <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white rounded-t-2xl">
        <h3 className="text-lg font-bold text-gray-900">Mess Approvals</h3>
      </div>
      <CardContent className="p-0">
        <Table data={approvals} columns={columns} />
      </CardContent>
    </Card>
  );
};
