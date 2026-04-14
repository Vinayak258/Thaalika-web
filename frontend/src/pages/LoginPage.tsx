import React, { useState } from 'react';
import { AuthFormLayout } from '../components/public/AuthFormLayout';
import { Button } from '../components/common/Button';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const [role, setRole] = useState<'student' | 'owner'>('student');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Mock login -> JWT later
    setTimeout(() => {
       setIsLoading(false);
       navigate(`/dashboard/${role}`);
    }, 1000);
  };

  return (
    <AuthFormLayout 
      title="Welcome Back" 
      subtitle="Sign in to your THAALIKA account to continue."
    >
      <div className="flex space-x-2 bg-gray-100 p-1 rounded-xl mb-8">
        <button 
          type="button"
          onClick={() => setRole('student')}
          className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${role === 'student' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'}`}
        >
          Student
        </button>
        <button 
          type="button"
          onClick={() => setRole('owner')}
          className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${role === 'owner' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'}`}
        >
          Mess Owner
        </button>
      </div>

      <form onSubmit={handleLogin} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className="h-5 w-5 text-gray-400" />
            </div>
            <input 
              type="email" 
              required
              className="block w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-xl focus:ring-primary focus:border-primary sm:text-sm"
              placeholder="you@example.com"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <a href="#" className="text-sm font-medium text-primary hover:text-primary-dark">Forgot password?</a>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-gray-400" />
            </div>
            <input 
              type="password" 
              required
              className="block w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-xl focus:ring-primary focus:border-primary sm:text-sm"
              placeholder="••••••••"
            />
          </div>
        </div>

        <div className="flex items-center">
          <input type="checkbox" id="remember" className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded" />
          <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">Remember me</label>
        </div>

        <Button type="submit" size="lg" className="w-full" isLoading={isLoading}>
          Sign In
        </Button>

        <p className="text-center text-sm text-gray-600 mt-6">
          Don't have an account? <Link to="/register" className="font-semibold text-primary hover:text-primary-dark">Sign up</Link>
        </p>
      </form>
    </AuthFormLayout>
  );
};
