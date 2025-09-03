import React, { useState } from 'react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { 
  Bell, 
  Settings,
  ArrowLeft,
} from 'lucide-react';
import { MetricsCards } from './admin/MetricsCards';
import { EventsList } from './admin/EventsList';
import { VolunteersList } from './admin/VolunteersList';
import { AIInsights } from './admin/AIInsights';
import { IssuesTable } from './admin/IssuesTable';
import { MemberDirectory } from './admin/MemberDirectory';

interface AdminDashboardProps {
  onSwitchToMobile: () => void;
}

export function AdminDashboard({ onSwitchToMobile }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" onClick={onSwitchToMobile}>
              <ArrowLeft className="w-5 h-5 mr-1" />
              Back to App
            </Button>
            <Separator orientation="vertical" className="h-6" />
            <h1 className="text-xl font-semibold">Admin Dashboard</h1>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <Bell className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="sm">
              <Settings className="w-5 h-5" />
            </Button>
            <Avatar className="w-8 h-8">
              <AvatarImage src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face" />
              <AvatarFallback>SJ</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>

      <div className="p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="members">Members</TabsTrigger>
            <TabsTrigger value="issues">Issues</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <MetricsCards />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <EventsList />
              <VolunteersList />
            </div>
            <AIInsights />
          </TabsContent>

          <TabsContent value="events" className="space-y-6">
            <EventsList />
          </TabsContent>

          <TabsContent value="members" className="space-y-6">
            <MemberDirectory />
          </TabsContent>

          <TabsContent value="issues" className="space-y-6">
            <IssuesTable />
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <AIInsights />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}