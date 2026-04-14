import React from 'react';
import { Card, CardContent } from '../common/Card';
import { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

interface QuickActionCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  to: string;
  color?: string;
}

export const QuickActionCard: React.FC<QuickActionCardProps> = ({ 
  title, description, icon: Icon, to, color = 'bg-primary text-white' 
}) => {
  return (
    <Link to={to} className="block group h-full">
      <Card hoverLift className="h-full border border-gray-100 transition-colors group-hover:border-primary/30">
        <CardContent className="p-6 flex items-start gap-4 h-full">
          <div className={`p-4 rounded-xl ${color}`}>
            <Icon className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-1 group-hover:text-primary transition-colors">{title}</h3>
            <p className="text-sm text-gray-500">{description}</p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
