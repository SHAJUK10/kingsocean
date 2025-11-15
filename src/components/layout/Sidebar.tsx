import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  UserCheck, 
  Database, 
  Package, 
  Activity,
  CheckSquare,
  User,
  Menu,
  X
} from 'lucide-react';
import { UserRole } from '../../types';

interface SidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
  userRole: UserRole;
  isOpen: boolean;
  onToggle: () => void;
}

export default function Sidebar({ currentView, onViewChange, userRole, isOpen, onToggle }: SidebarProps) {
  const adminMenuItems = [
    { id: 'dashboard', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'employee-database', label: 'Employee Management', icon: UserCheck },
    { id: 'employee-login', label: 'Employee Login Management', icon: User },
    { id: 'class-database', label: 'Class Database', icon: Database },
    { id: 'client-database', label: 'Clients', icon: Users },
    { id: 'internal-memos', label: 'Internal Memos & Notices', icon: Activity },
    { id: 'projects', label: 'Projects', icon: Package }
  ];

  const employeeMenuItems = [
    { id: 'tasks', label: 'My Tasks', icon: CheckSquare },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  const menuItems = userRole === 'admin' ? adminMenuItems : employeeMenuItems;

  return (
    <>
      {/* Mobile toggle button */}
      <button
        onClick={onToggle}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-blue-900 text-white rounded-lg shadow-lg"
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:relative inset-y-0 left-0 z-40
        w-64 bg-blue-900 text-white transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        flex-shrink-0
      `}>
        <div className="p-6 border-b border-blue-800">
          <div className="bg-white p-2 rounded-lg mb-4 inline-block">
            <a href="https://kingsocean.in" target="_blank" rel="noopener noreferrer">
              <img 
                src="https://kingsocean.in/wp-content/uploads/2023/07/Kings-Ocean-logo.png" 
                alt="Kings Ocean Logo" 
                className="h-10"
              />
            </a>
          </div>
          <h2 className="text-lg font-semibold">Marine Service</h2>
          <p className="text-blue-200 text-sm">Management System</p>
        </div>

        <nav className="mt-6">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => {
                  onViewChange(item.id);
                  if (window.innerWidth < 1024) onToggle();
                }}
                className={`
                  w-full flex items-center space-x-3 px-6 py-3 text-left transition-colors
                  ${isActive 
                    ? 'bg-blue-800 border-r-2 border-blue-400 text-white' 
                    : 'text-blue-200 hover:bg-blue-800 hover:text-white'
                  }
                `}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
}