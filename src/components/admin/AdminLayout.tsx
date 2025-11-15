import React from 'react';
import Header from '../layout/Header';
import Sidebar from '../layout/Sidebar';
import AdminDashboard from './AdminDashboard';
import EmployeeDatabaseView from './EmployeeDatabaseView';
import EmployeeLoginView from './EmployeeLoginView';
import ClassDatabaseView from './ClassDatabaseView';
import ClientDatabaseView from './ClientDatabaseView';
import InternalMemosView from './InternalMemosView';
import ProjectsView from './ProjectsView';
import { User } from '../../types';

interface AdminLayoutProps {
  user: User;
  onLogout: () => void;
}

export default function AdminLayout({ user, onLogout }: AdminLayoutProps) {
  const [currentView, setCurrentView] = React.useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <AdminDashboard />;
      case 'employee-database':
        return <EmployeeDatabaseView />;
      case 'employee-login':
        return <EmployeeLoginView />;
      case 'class-database':
        return <ClassDatabaseView />;
      case 'client-database':
        return <ClientDatabaseView />;
      case 'internal-memos':
        return <InternalMemosView />;
      case 'projects':
        return <ProjectsView user={user} />;
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar
        currentView={currentView}
        onViewChange={setCurrentView}
        userRole="admin"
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