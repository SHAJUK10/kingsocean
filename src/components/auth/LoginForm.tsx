import React from 'react';
import { Ship, User, Lock } from 'lucide-react';
import { UserRole } from '../../types';

interface LoginFormProps {
  onLogin: (role: UserRole) => void;
}

export default function LoginForm({ onLogin }: LoginFormProps) {
  const [selectedRole, setSelectedRole] = React.useState<UserRole>('admin');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(selectedRole);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-xl p-8">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <img 
              src="https://kingsocean.in/wp-content/uploads/2023/07/Kings-Ocean-logo.png" 
              alt="Kings Ocean Logo" 
              className="h-16"
            />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Kings Ocean Marine Service</h1>
          <p className="text-gray-600 mt-2">Management System Login</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Role
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSelectedRole('admin')}
                className={`p-4 border-2 rounded-lg text-center transition-all ${
                  selectedRole === 'admin'
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Ship className="h-6 w-6 mx-auto mb-2" />
                <div className="font-medium">Admin</div>
                <div className="text-xs text-gray-500">Full Access</div>
              </button>
              
              <button
                type="button"
                onClick={() => setSelectedRole('employee')}
                className={`p-4 border-2 rounded-lg text-center transition-all ${
                  selectedRole === 'employee'
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <User className="h-6 w-6 mx-auto mb-2" />
                <div className="font-medium">Employee</div>
                <div className="text-xs text-gray-500">Task Management</div>
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <div className="relative">
              <User className="h-5 w-5 absolute left-3 top-3 text-gray-400" />
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder={selectedRole === 'admin' ? 'admin@kingsocean.in' : 'employee@kingsocean.in'}
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="h-5 w-5 absolute left-3 top-3 text-gray-400" />
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your password"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Login as {selectedRole === 'admin' ? 'Admin' : 'Employee'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Demo Credentials:</p>
          <p>Admin: admin@kingsocean.in / admin123</p>
          <p>Employee: employee@kingsocean.in / emp123</p>
        </div>
      </div>
    </div>
  );
}