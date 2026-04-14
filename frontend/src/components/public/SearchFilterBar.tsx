import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Button } from '../common/Button';

export const SearchFilterBar: React.FC = () => {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 items-center">
      <div className="relative flex-1 w-full">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-11 pr-4 py-3 bg-gray-50 border-transparent rounded-xl text-gray-900 placeholder-gray-500 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all focus:outline-none sm:text-sm"
          placeholder="Search messes by name or location..."
        />
      </div>
      <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
        <Button variant="outline" size="sm" className="whitespace-nowrap bg-white text-gray-700 border-gray-200">
          Pure Veg First
        </Button>
        <Button variant="outline" size="sm" className="whitespace-nowrap bg-white text-gray-700 border-gray-200">
          Price: Low to High
        </Button>
        <Button variant="secondary" size="sm" leftIcon={<SlidersHorizontal className="w-4 h-4"/>}>
          Filters
        </Button>
      </div>
    </div>
  );
};
