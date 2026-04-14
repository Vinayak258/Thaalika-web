import React from 'react';
import { Button } from '../common/Button';
import { Utensils, Store } from 'lucide-react';
import { Link } from 'react-router-dom';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-cream py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight">
              Smart Mess & Food <br className="hidden lg:block"/>
              <span className="text-primary">Subscription Platform</span><br/>
              for Students
            </h1>
            <p className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0">
              Discover affordable daily meals, subscribe seamlessly, and enjoy premium food experiences curated for students and professionals.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/explore">
                <Button size="lg" className="w-full sm:w-auto" leftIcon={<Utensils className="w-5 h-5"/>}>
                  Explore Messes
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto" leftIcon={<Store className="w-5 h-5"/>}>
                  Join as Mess Owner
                </Button>
              </Link>
            </div>
          </div>
          <div className="flex-1 relative w-full max-w-lg lg:max-w-none">
            {/* Minimal abstract illustration using CSS */}
            <div className="relative w-full aspect-square bg-orange-100 rounded-full flex items-center justify-center p-8">
               <div className="w-full h-full bg-white rounded-full shadow-lg flex items-center justify-center overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent"></div>
                  <Utensils className="w-32 h-32 text-primary" />
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
