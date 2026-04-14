import React, { useState } from 'react';
import { DashboardHeader } from '../../components/dashboard/DashboardHeader';
import { Card, CardContent } from '../../components/common/Card';
import { Button } from '../../components/common/Button';

export const OwnerMess: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="space-y-8 max-w-4xl">
      <DashboardHeader title="Mess Management" subtitle="Update your mess profile and operational status." />
      
      <Card>
        <CardContent className="p-8">
          <div className="flex justify-between items-center mb-8 pb-8 border-b border-gray-100">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Operational Status</h2>
              <p className="text-gray-500 text-sm">Toggle to open or close your mess for incoming orders.</p>
            </div>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className={`w-14 h-8 flex items-center rounded-full p-1 transition-colors duration-300 ${isOpen ? 'bg-green-500' : 'bg-red-500'}`}
            >
              <div className={`bg-white w-6 h-6 rounded-full shadow-md transform transition-transform duration-300 ${isOpen ? 'translate-x-6' : 'translate-x-0'}`}></div>
            </button>
          </div>

          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mess Name</label>
                <input type="text" defaultValue="Annapurna Pure Veg Mess" className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-primary focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mess Type</label>
                <select className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-primary focus:border-primary">
                  <option value="veg">Pure Veg</option>
                  <option value="non-veg">Non-Veg</option>
                  <option value="both">Veg & Non-Veg</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Address</label>
                <textarea rows={3} defaultValue="123 University Road, Knowledge Park, City" className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-primary focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Subscription Price (₹)</label>
                <input type="number" defaultValue={2500} className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-primary focus:border-primary" />
              </div>
            </div>
            <div className="pt-4">
              <Button type="button">Save Changes</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
