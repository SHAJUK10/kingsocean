import React from 'react';
import LoginForm from './components/auth/LoginForm';
import AdminLayout from './components/admin/AdminLayout';
import EmployeeLayout from './components/employee/EmployeeLayout';
import { User, UserRole } from './types';

function App() {
  const [currentUser, setCurrentUser] = React.useState<User | null>(null);
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);

  const handleLogin = (role: UserRole) => {
    const userData: User = {
      id: role === 'admin' ? '1' : '2',
      name: role === 'admin' ? 'Admin User' : 'John Doe',
      email: role === 'admin' ? 'admin@kingsocean.in' : 'john.doe@kingsocean.in',
      role: role
    };
    
    setCurrentUser(userData);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsLoggedIn(false);
  };

  if (!isLoggedIn || !currentUser) {
    return <LoginForm onLogin={handleLogin} />;
  }

  if (currentUser.role === 'admin') {
    return <AdminLayout user={currentUser} onLogout={handleLogout} />;
  } else {
    return <EmployeeLayout user={currentUser} onLogout={handleLogout} />;
  }
}

export default App;