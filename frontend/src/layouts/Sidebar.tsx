import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Utensils, Settings, LogOut } from 'lucide-react';

interface SidebarProps {
  role: 'student' | 'owner' | 'admin';
}

export const Sidebar: React.FC<SidebarProps> = ({ role }) => {
  const getNavItems = () => {
    switch (role) {
      case 'student':
        return [
          { label: 'Dashboard', path: '/dashboard/student', icon: LayoutDashboard },
          { label: 'My Subscriptions', path: '/dashboard/student/subscriptions', icon: Utensils },
          { label: 'Settings', path: '/dashboard/student/settings', icon: Settings },
        ];
      case 'owner':
        return [
          { label: 'Dashboard', path: '/dashboard/owner', icon: LayoutDashboard },
          { label: 'Students', path: '/dashboard/owner/students', icon: Users },
          { label: 'Menu', path: '/dashboard/owner/menu', icon: Utensils },
          { label: 'Settings', path: '/dashboard/owner/settings', icon: Settings },
        ];
      case 'admin':
        return [
          { label: 'Dashboard', path: '/dashboard/admin', icon: LayoutDashboard },
          { label: 'Users', path: '/dashboard/admin/users', icon: Users },
          { label: 'Mess Approvals', path: '/dashboard/admin/approvals', icon: Utensils },
        ];
      default:
        return [];
    }
  };

  const navItems = getNavItems();

  return (
    <aside className="w-64 bg-white border-r border-gray-100 flex flex-col h-screen sticky top-0">
      <div className="h-16 flex items-center px-6 border-b border-gray-100">
        <NavLink to="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">T</span>
          </div>
          <span className="font-bold text-xl text-gray-900 tracking-tight">THAALIKA</span>
        </NavLink>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-3 py-2.5 rounded-xl font-medium transition-colors duration-200 ${
                  isActive 
                    ? 'bg-orange-50 text-primary' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-100">
        <button className="flex items-center space-x-3 px-3 py-2.5 w-full rounded-xl font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors duration-200">
          <LogOut className="w-5 h-5 flex-shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};
