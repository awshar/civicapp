import React from 'react';
import { Card, CardContent } from '../ui/card';
import { Users, MapPin, DollarSign, AlertTriangle } from 'lucide-react';
import { dashboardStats } from './constants';

export function MetricsCards() {
  const metrics = [
    {
      icon: Users,
      label: 'Total Members',
      value: dashboardStats.totalMembers.toLocaleString(),
      trend: '+12% this month',
      color: 'text-blue-600',
    },
    {
      icon: MapPin,
      label: 'Today\'s Attendance',
      value: dashboardStats.todayAttendance.toString(),
      trend: '+8% vs yesterday',
      color: 'text-green-600',
    },
    {
      icon: DollarSign,
      label: 'Monthly Donations',
      value: `₹${dashboardStats.monthlyDonations.toLocaleString()}`,
      trend: '+25% this month',
      color: 'text-yellow-600',
    },
    {
      icon: AlertTriangle,
      label: 'Open Issues',
      value: dashboardStats.openIssues.toString(),
      trend: '-5% this week',
      color: 'text-red-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => {
        const Icon = metric.icon;
        return (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <Icon className={`w-5 h-5 ${metric.color}`} />
                <span className="text-sm text-muted-foreground">{metric.label}</span>
              </div>
              <div className="text-2xl font-bold mt-2">{metric.value}</div>
              <div className="text-sm text-green-600 mt-1">{metric.trend}</div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}