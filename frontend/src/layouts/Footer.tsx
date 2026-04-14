import React from 'react';
import { NavLink } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">T</span>
              </div>
              <span className="font-bold text-xl text-gray-900 tracking-tight">THAALIKA</span>
            </div>
            <p className="text-gray-500 text-sm max-w-sm">
              Smart Mess & Food Subscription Platform. Bridging the gap between students and mess owners with premium, seamless experiences.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><NavLink to="/students" className="hover:text-primary transition-colors">For Students</NavLink></li>
              <li><NavLink to="/owners" className="hover:text-primary transition-colors">For Mess Owners</NavLink></li>
              <li><NavLink to="/pricing" className="hover:text-primary transition-colors">Pricing</NavLink></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><NavLink to="/about" className="hover:text-primary transition-colors">About Us</NavLink></li>
              <li><NavLink to="/contact" className="hover:text-primary transition-colors">Contact</NavLink></li>
              <li><NavLink to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</NavLink></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} THAALIKA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
