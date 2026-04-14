import React from 'react';
import { Card, CardContent } from '../common/Card';
import { Calendar, Search, Smartphone, Users } from 'lucide-react';

export const FeatureGrid: React.FC = () => {
  const features = [
    {
      title: 'Seamless Subscriptions',
      description: 'Subscribe to your favorite mess on a weekly or monthly basis without cash hassle.',
      icon: Calendar,
      color: 'bg-orange-100 text-orange-600'
    },
    {
      title: 'Nearby Mess Discovery',
      description: 'Easily find the best-rated messes around your college or PG.',
      icon: Search,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      title: 'Digital Orders & QR',
      description: 'Daily token management through simple QR scans at the mess counter.',
      icon: Smartphone,
      color: 'bg-green-100 text-green-600'
    },
    {
      title: 'Role Dashboards',
      description: 'Dedicated powerful dashboards for students, owners, and admins.',
      icon: Users,
      color: 'bg-purple-100 text-purple-600'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Platform Features</h2>
          <p className="mt-4 text-lg text-gray-600">Everything you need to manage your daily food needs securely.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <Card key={idx} hoverLift className="bg-gray-50/50 border border-gray-100 h-full">
                <CardContent className="p-8">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${feature.color}`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
