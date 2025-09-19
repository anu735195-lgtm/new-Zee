import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { LogIn, User, Lock, UserPlus } from 'lucide-react';
import { createManagerUser } from '../utils/createManagerUser';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const success = await login(email, password);
      if (!success) {
        setError('Invalid credentials. Please try again.');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('demo123');
  };

  const handleManagerCredentials = () => {
    setEmail('shajusrt10@gmail.com');
    setPassword('Shaju@123');
  };

  const handleCreateManagerUser = async () => {
    setLoading(true);
    setError('');
    
    try {
      const result = await createManagerUser();
      if (result.success) {
        setError('');
        // Automatically fill in the credentials after successful creation
        handleManagerCredentials();
        alert('Manager user created successfully! You can now login with the credentials below.');
      } else {
        if (result.error?.includes('already registered')) {
          setError('Manager user already exists. You can login with the credentials.');
          handleManagerCredentials();
        } else {
          setError(`Failed to create manager user: ${result.error}`);
        }
      }
    } catch (err) {
      setError('Failed to create manager user. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
              <LogIn className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">XeeTrack</h1>
            <p className="text-gray-600 mt-2">Project Management System</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Enter your password"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-600 mb-4 text-center">Manager Account:</p>
            <div className="space-y-3">
              <button
                type="button"
                onClick={handleCreateManagerUser}
                disabled={loading}
                className="w-full p-3 bg-green-50 hover:bg-green-100 border border-green-200 rounded-lg text-sm transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <UserPlus className="w-4 h-4 mr-2 text-green-600" />
                <span className="text-green-700 font-medium">
                  {loading ? 'Creating Manager User...' : 'Create Manager User'}
                </span>
              </button>
              
              <button
                type="button"
                onClick={handleManagerCredentials}
                className="w-full p-3 text-left bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg text-sm transition-colors"
              >
                <div className="font-medium text-blue-800">Manager Login</div>
                <div className="text-blue-600 text-xs">shajusrt10@gmail.com</div>
              </button>
            </div>
            
            <div className="mt-6 pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-500 text-center">
                First time? Click "Create Manager User" to register, then use "Manager Login" to fill credentials.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 text-center">
        <p className="text-xs text-gray-400">© 2025 XeeTrack. All rights reserved.</p>
      </div>
    </div>
  );
}