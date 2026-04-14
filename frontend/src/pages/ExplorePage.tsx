import React, { useEffect, useState } from 'react';
import { Navbar } from '../layouts/Navbar';
import { Footer } from '../layouts/Footer';
import { MessCard, MessCardProps } from '../components/public/MessCard';
import { SearchFilterBar } from '../components/public/SearchFilterBar';
import { messService } from '../services/messService';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { EmptyState } from '../components/common/EmptyState';
import toast from 'react-hot-toast';

export const ExplorePage: React.FC = () => {
  const [messes, setMesses] = useState<MessCardProps[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMesses = async () => {
      try {
        const data = await messService.getAllMesses();
        // Assume API returns valid array, otherwise fallback
        if (Array.isArray(data)) {
           setMesses(data);
        } else {
           throw new Error('Invalid response format');
        }
      } catch (err) {
        // Fallback to mock data for UI demo when backend is offline
        toast.error('Could not connect to backend. Showing sample offline data.', { id: 'offline-toast' });
        setMesses([
          { id: '1', name: 'Annapurna Pure Veg Mess', imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800', type: 'veg', distance: '0.5 km', rating: 4.8, monthlyPrice: 2500 },
          { id: '2', name: 'Spicy Delight Kitchen', imageUrl: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=800', type: 'both', distance: '1.2 km', rating: 4.5, monthlyPrice: 2800 },
          { id: '3', name: 'Home Style Food', imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800', type: 'veg', distance: '0.8 km', rating: 4.6, monthlyPrice: 2400 },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchMesses();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Navbar />
      
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10 text-center">
          <h1 className="text-4xl text-gray-900 font-bold mb-4 font-outfit">Explore nearby messes</h1>
          <p className="text-gray-600 text-lg">Find the perfect meal plan that tastes just like home.</p>
        </div>

        <SearchFilterBar />

        {loading ? (
           <div className="py-20 flex justify-center"><LoadingSpinner /></div>
        ) : messes.length === 0 ? (
           <EmptyState title="No messes found" message="Try adjusting your search filters to find what you're looking for." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {messes.map((mess) => (
              <MessCard key={mess.id} {...mess} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};
