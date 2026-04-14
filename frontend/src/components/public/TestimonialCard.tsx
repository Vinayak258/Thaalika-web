import React from 'react';
import { Card, CardContent } from '../common/Card';
import { Star } from 'lucide-react';

interface TestimonialCardProps {
  name: string;
  role: string;
  content: string;
  rating: number;
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({ name, role, content, rating }) => {
  return (
    <Card hoverLift className="h-full">
      <CardContent className="p-8 flex flex-col h-full">
        <div className="flex items-center space-x-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={`w-5 h-5 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-200'}`} />
          ))}
        </div>
        <p className="text-gray-600 italic mb-6 flex-1">"{content}"</p>
        <div className="flex items-center space-x-3 mt-auto">
          <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
            {name.charAt(0)}
          </div>
          <div>
            <h4 className="font-bold text-gray-900 text-sm">{name}</h4>
            <p className="text-xs text-gray-500">{role}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
