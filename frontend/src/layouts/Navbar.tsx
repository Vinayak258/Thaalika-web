import React from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, User, Bell } from 'lucide-react';
import { Button } from '../components/common/Button';

export const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <NavLink to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">T</span>
              </div>
              <span className="font-bold text-xl text-gray-900 tracking-tight">THAALIKA</span>
            </NavLink>
          </div>
          
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" size="sm" rightIcon={<Bell className="w-4 h-4" />}>
              Notifications
            </Button>
            <Button size="sm" rightIcon={<User className="w-4 h-4" />}>
              Login
            </Button>
          </div>

          <div className="md:hidden flex items-center">
            <Button variant="ghost" size="sm">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};
