import React from 'react';
import { Card, CardContent } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Star, MapPin } from 'lucide-react';

export interface MessCardProps {
  id: string;
  name: string;
  imageUrl: string;
  type: 'veg' | 'non-veg' | 'both';
  distance: string;
  rating: number;
  monthlyPrice: number;
}

export const MessCard: React.FC<MessCardProps> = ({
  name,
  imageUrl,
  type,
  distance,
  rating,
  monthlyPrice
}) => {
  return (
    <Card hoverLift className="flex flex-col h-full group">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={imageUrl} 
          alt={name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 flex space-x-2">
           <Badge variant="gray" className="bg-white/90 backdrop-blur-sm text-gray-900 border-none shadow-sm">
             <MapPin className="w-3 h-3 mr-1" /> {distance}
           </Badge>
           <Badge variant="warning" className="bg-white/90 backdrop-blur-sm text-yellow-700 border-none shadow-sm">
             <Star className="w-3 h-3 mr-1 fill-current" /> {rating.toFixed(1)}
           </Badge>
        </div>
        <div className="absolute top-4 left-4">
           {type === 'veg' && <Badge variant="success">Pure Veg</Badge>}
           {type === 'non-veg' && <Badge variant="danger">Non-Veg</Badge>}
           {type === 'both' && <Badge variant="primary">Veg & Non-Veg</Badge>}
        </div>
      </div>
      <CardContent className="p-5 flex flex-col flex-1">
        <h3 className="text-lg font-bold text-gray-900 mb-1">{name}</h3>
        <div className="flex items-end justify-between mt-auto pt-4">
          <div>
            <p className="text-xs text-gray-500 uppercase font-semibold tracking-wider">Monthly Plan</p>
            <p className="text-xl font-extrabold text-primary">₹{monthlyPrice}</p>
          </div>
          <Button size="sm">View Menu</Button>
        </div>
      </CardContent>
    </Card>
  );
};
