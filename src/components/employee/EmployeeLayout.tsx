import React from 'react';
import Header from '../layout/Header';
import Sidebar from '../layout/Sidebar';
import EmployeeDashboard from './EmployeeDashboard';
import ProfileView from './ProfileView';
import { User } from '../../types';

interface EmployeeLayoutProps {
  user: User;
  onLogout: () => void;
}

export default function EmployeeLayout({ user, onLogout }: EmployeeLayoutProps) {
  const [currentView, setCurrentView] = React.useState('tasks');
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  const renderContent = () => {
    switch (currentView) {
      case 'tasks':
        return <EmployeeDashboard />;
      case 'profile':
        return <ProfileView />;
      default:
        return <EmployeeDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar
        currentView={currentView}
        onViewChange={setCurrentView}
        userRole="employee"
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Header user={user} onLogout={onLogout} onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        
        <main className="flex-1 p-6 overflow-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}