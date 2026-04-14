import React from 'react';
import { DashboardHeader } from '../../components/dashboard/DashboardHeader';
import { MessCard, MessCardProps } from '../../components/public/MessCard';
import { SearchFilterBar } from '../../components/public/SearchFilterBar';

export const StudentMesses: React.FC = () => {
  const recommendations: MessCardProps[] = [
    { id: '1', name: 'Annapurna Pure Veg Mess', imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800', type: 'veg', distance: '0.5 km', rating: 4.8, monthlyPrice: 2500 },
    { id: '2', name: 'Spicy Delight Kitchen', imageUrl: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=800', type: 'both', distance: '1.2 km', rating: 4.5, monthlyPrice: 2800 },
    { id: '3', name: 'Home Style Food', imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800', type: 'veg', distance: '0.8 km', rating: 4.6, monthlyPrice: 2400 },
  ];

  return (
    <div className="space-y-8">
      <DashboardHeader 
        title="Discover Messes" 
        subtitle="Find and subscribe to the best messes around you." 
      />
      <SearchFilterBar />
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-6">Recommended for you</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendations.map(mess => (
            <MessCard key={mess.id} {...mess} />
          ))}
        </div>
      </div>
    </div>
  );
};
