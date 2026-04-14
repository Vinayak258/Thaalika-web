import React from 'react';
import { Card, CardContent } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Calendar, Utensils } from 'lucide-react';

interface SubscriptionCardProps {
  messName: string;
  planName: string;
  status: 'active' | 'paused' | 'expired';
  startDate: string;
  endDate: string;
  mealsRemaining: number;
}

export const SubscriptionCard: React.FC<SubscriptionCardProps> = ({
  messName,
  planName,
  status,
  startDate,
  endDate,
  mealsRemaining
}) => {
  return (
    <Card hoverLift className="bg-gradient-to-br from-white to-orange-50/30 border border-orange-100">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">{messName}</h3>
            <p className="text-sm font-medium text-primary">{planName}</p>
          </div>
          <Badge variant={status === 'active' ? 'success' : status === 'paused' ? 'warning' : 'danger'} className="uppercase px-3 py-1 text-xs">
            {status}
          </Badge>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex items-center space-x-2 text-gray-600">
            <Calendar className="w-4 h-4" />
            <div className="text-sm">
              <p className="text-xs text-gray-400">Validity</p>
              <p className="font-semibold text-gray-800">{startDate} - {endDate}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-gray-600">
            <Utensils className="w-4 h-4" />
            <div className="text-sm">
              <p className="text-xs text-gray-400">Remaining Meals</p>
              <p className="font-semibold text-gray-800">{mealsRemaining}</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <Button className="flex-1">Show QR for Today</Button>
          <Button variant="outline" className="flex-1">Pause Plan</Button>
        </div>
      </CardContent>
    </Card>
  );
};
