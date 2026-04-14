import React from 'react';
import { DashboardHeader } from '../../components/dashboard/DashboardHeader';
import { SubscriptionCard } from '../../components/dashboard/SubscriptionCard';

export const StudentSubscriptions: React.FC = () => {
  return (
    <div className="space-y-8">
      <DashboardHeader title="My Subscriptions" subtitle="Manage your current and past meal plans." />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <SubscriptionCard 
          messName="Annapurna Pure Veg Mess"
          planName="Monthly Lunch & Dinner"
          status="active"
          startDate="Oct 1, 2023"
          endDate="Oct 31, 2023"
          mealsRemaining={15}
        />
        <SubscriptionCard 
          messName="Spicy Delight"
          planName="Weekly Dinner"
          status="expired"
          startDate="Sep 10, 2023"
          endDate="Sep 17, 2023"
          mealsRemaining={0}
        />
      </div>
    </div>
  );
};
