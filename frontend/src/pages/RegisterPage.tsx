import React, { useState } from 'react';
import { AuthFormLayout } from '../components/public/AuthFormLayout';
import { Button } from '../components/common/Button';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User } from 'lucide-react';

export const RegisterPage: React.FC = () => {
  const [role, setRole] = useState<'student' | 'owner'>('student');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
       setIsLoading(false);
       navigate(`/login`);
    }, 1000);
  };

  return (
    <AuthFormLayout 
      title="Create an Account" 
      subtitle="Join THAALIKA today and transform your food experience."
    >
      <div className="flex space-x-2 bg-gray-100 p-1 rounded-xl mb-6">
        <button 
          type="button"
          onClick={() => setRole('student')}
          className={`flex-1 py-1.5 text-sm font-semibold rounded-lg transition-all ${role === 'student' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'}`}
        >
          Student
        </button>
        <button 
          type="button"
          onClick={() => setRole('owner')}
          className={`flex-1 py-1.5 text-sm font-semibold rounded-lg transition-all ${role === 'owner' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'}`}
        >
          Mess Owner
        </button>
      </div>

      <form onSubmit={handleRegister} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="h-5 w-5 text-gray-400" />
            </div>
            <input 
              type="text" 
              required
              className="block w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-xl focus:ring-primary focus:border-primary sm:text-sm"
              placeholder="John Doe"
            />
          </div>
        </div>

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
          <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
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

        <Button type="submit" size="lg" className="w-full mt-2" isLoading={isLoading}>
          Create Account
        </Button>

        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account? <Link to="/login" className="font-semibold text-primary hover:text-primary-dark">Sign in</Link>
        </p>
      </form>
    </AuthFormLayout>
  );
};
