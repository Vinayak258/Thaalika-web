import React from 'react';
import { NavLink } from 'react-router-dom';

interface AuthFormLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
  imageNode?: React.ReactNode;
}

export const AuthFormLayout: React.FC<AuthFormLayoutProps> = ({ 
  children, 
  title, 
  subtitle,
  imageNode
}) => {
  return (
    <div className="min-h-screen bg-cream flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-5xl mx-auto flex flex-col lg:flex-row bg-white rounded-3xl shadow-xl overflow-hidden">
        
        {/* Left Side Branding/Illustration */}
        <div className="lg:w-1/2 bg-orange-50 hidden lg:flex flex-col justify-center items-center p-12 relative overflow-hidden">
          <div className="absolute top-8 left-8 flex items-center space-x-2">
            <NavLink to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">T</span>
              </div>
              <span className="font-bold text-xl text-gray-900 tracking-tight">THAALIKA</span>
            </NavLink>
          </div>
          
          <div className="z-10 text-center mt-8">
             <h2 className="text-3xl font-bold text-gray-900 mb-4 tracking-tight">Your Daily Meal,<br/>Simplified.</h2>
             <p className="text-gray-600 max-w-sm mx-auto">Join the premium food-tech platform connecting students with the best local food.</p>
          </div>
          
          <div className="mt-12 relative w-64 h-64">
            {imageNode || (
              <div className="w-full h-full bg-white rounded-full flex items-center justify-center shadow-lg">
                <div className="w-48 h-48 bg-orange-100 rounded-full flex items-center justify-center">
                  <span className="text-5xl" role="img" aria-label="Food">🍲</span>
                </div>
              </div>
            )}
          </div>
          
          {/* Decorative shapes */}
          <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-orange-300/20 rounded-full blur-3xl"></div>
        </div>
        
        {/* Right Side Auth Card */}
        <div className="lg:w-1/2 w-full p-8 md:p-12 border-l border-gray-100 flex flex-col justify-center">
           <div className="lg:hidden flex items-center space-x-2 mb-8 justify-center">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">T</span>
              </div>
              <span className="font-bold text-xl text-gray-900">THAALIKA</span>
           </div>
           
           <h2 className="text-2xl lg:text-3xl font-extrabold text-gray-900 mb-2">{title}</h2>
           <p className="text-gray-500 mb-8">{subtitle}</p>
           
           {children}
        </div>

      </div>
    </div>
  );
};
