import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Home, 
  MessageCircle, 
  CheckSquare, 
  TrendingUp, 
  Menu, 
  Bell, 
  Search,
  Calendar,
  MapPin,
  AlertTriangle,
  DollarSign,
  Vote,
  MessageSquare,
  Shield,
  BarChart3,
  Users,
  Map
} from 'lucide-react';
import { EventsScreen } from './screens/EventsScreen';
import { AttendanceScreen } from './screens/AttendanceScreen';
import { DonationsScreen } from './screens/DonationsScreen';
import { PollsScreen } from './screens/PollsScreen';
import { IssueReportScreen } from './screens/IssueReportScreen';
import { ForumScreen } from './screens/ForumScreen';
import { ChatScreen } from './screens/ChatScreen';
import { TasksScreen } from './screens/TasksScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { TeamDirectoryScreen } from './screens/TeamDirectoryScreen';
import { MapsScreen } from './screens/MapsScreen';
// import vunoLogo from 'figma:asset/244f8c21cb13d03cc18b228af7ed1a18471ac929.png';

interface MobileAppProps {
  userRole: 'citizen' | 'volunteer' | 'admin';
  onSwitchToAdmin?: () => void;
}

export function MobileApp({ userRole, onSwitchToAdmin }: MobileAppProps) {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [bottomNav, setBottomNav] = useState('home');

  // Handle bottom navigation changes
  useEffect(() => {
    if (bottomNav !== 'home') {
      setCurrentScreen(bottomNav);
    }
  }, [bottomNav]);

  const features = [
    {
      id: 'events',
      title: 'Events & Meetings',
      description: 'Upcoming events and campaign speeches',
      icon: Calendar,
      color: 'bg-blue-500',
    },
    {
      id: 'attendance',
      title: 'Attendance Check-in',
      description: 'Mark your presence at events',
      icon: MapPin,
      color: 'bg-green-500',
    },
    {
      id: 'issues',
      title: 'Report Issue',
      description: 'Report problems in your area',
      icon: AlertTriangle,
      color: 'bg-red-500',
    },
    {
      id: 'donations',
      title: 'Donate',
      description: 'Support the cause',
      icon: DollarSign,
      color: 'bg-yellow-500',
    },
    {
      id: 'polls',
      title: 'Poll/Vote',
      description: 'Participate in community voting',
      icon: Vote,
      color: 'bg-purple-500',
    },
    {
      id: 'team',
      title: 'Team Directory',
      description: 'Connect with volunteers and members',
      icon: Users,
      color: 'bg-indigo-500',
    },
  ];

  const handleFeatureClick = (featureId: string) => {
    setCurrentScreen(featureId);
    setBottomNav('home'); // Reset bottom nav when navigating from features
  };

  const handleBottomNavClick = (navId: string) => {
    setBottomNav(navId);
    if (navId === 'home') {
      setCurrentScreen('home');
    }
  };

  const handleBackToHome = () => {
    setCurrentScreen('home');
    setBottomNav('home');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'events':
        return <EventsScreen onBack={handleBackToHome} />;
      case 'attendance':
        return <AttendanceScreen onBack={handleBackToHome} />;
      case 'donations':
        return <DonationsScreen onBack={handleBackToHome} />;
      case 'polls':
        return <PollsScreen onBack={handleBackToHome} />;
      case 'issues':
        return <IssueReportScreen onBack={handleBackToHome} />;
      case 'forum':
        return <ForumScreen onBack={handleBackToHome} />;
      case 'team':
        return <TeamDirectoryScreen onBack={handleBackToHome} userRole={userRole} />;
      case 'chat':
        return <ChatScreen onBack={handleBackToHome} />;
      case 'tasks':
        return <TasksScreen onBack={handleBackToHome} />;
      case 'maps':
        return <MapsScreen onBack={handleBackToHome} userRole={userRole} />;
      case 'insights':
        return (
          <div className="p-4">
            <h2>Insights coming soon...</h2>
            <Button onClick={handleBackToHome} className="mt-4">Back to Home</Button>
          </div>
        );
      case 'profile':
        return (
          <ProfileScreen 
            userRole={userRole} 
            onSwitchToAdmin={onSwitchToAdmin}
            onBack={handleBackToHome}
          />
        );
      case 'home':
      default:
        return null;
    }
  };

  // If not on home screen, render the selected screen
  if (currentScreen !== 'home') {
    return (
      <div className="min-h-screen bg-background">
        {renderScreen()}
      </div>
    );
  }

  // Home screen
  return (
    <div className="min-h-screen bg-background">
      {/* Clean Header with VUNO Logo */}
      <div className="bg-white border-b border-gray-100">
        <div className="px-4 py-6">
          {/* Top Navigation Row */}
          <div className="flex items-center justify-between mb-6">
            <Avatar className="w-10 h-10">
              <AvatarImage src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face" />
              <AvatarFallback>SJ</AvatarFallback>
            </Avatar>
            
            <Badge variant="secondary" className="bg-gray-100 text-gray-700 border-gray-200">
              {userRole.charAt(0).toUpperCase() + userRole.slice(1)}
            </Badge>

            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" className="text-gray-600 hover:bg-gray-100">
                <Search className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-600 hover:bg-gray-100 relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border border-white"></span>
              </Button>
            </div>
          </div>
          
          {/* VUNO Logo */}
          <div className="text-center">
            {/* <img 
              src={vunoLogo} 
              alt="VUNO - Volunteer United Network Orchestration" 
              className="h-20 mx-auto"
            /> */}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4">
        <div className="mb-6">
          <h2 className="text-xl mb-2 text-gray-800">Good morning, Surender!</h2>
          <p className="text-muted-foreground">What would you like to do today?</p>
        </div>

        {/* Emergency SOS Button */}
        <Card className="mb-6 bg-gradient-to-r from-red-500 to-red-600 text-white">
          <CardContent className="p-4">
            <Button 
              className="w-full bg-white text-red-600 hover:bg-gray-100"
              size="lg"
            >
              <Shield className="w-5 h-5 mr-2" />
              Emergency SOS
            </Button>
            <p className="text-center text-sm mt-2 opacity-90">
              Tap for immediate assistance
            </p>
          </CardContent>
        </Card>

        {/* Feature Grid */}
        <div className="grid grid-cols-2 gap-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={feature.id}
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => handleFeatureClick(feature.id)}
              >
                <CardContent className="p-4">
                  <div className={`w-12 h-12 ${feature.color} rounded-lg flex items-center justify-center mb-3`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Stats */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-3 text-center">
              <div className="text-lg font-medium">12</div>
              <div className="text-xs text-muted-foreground">Events Attended</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3 text-center">
              <div className="text-lg font-medium">5</div>
              <div className="text-xs text-muted-foreground">Issues Reported</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3 text-center">
              <div className="text-lg font-medium">₹2,500</div>
              <div className="text-xs text-muted-foreground">Total Donated</div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom Navigation with Maps Tab */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t">
        <div className="flex">
          {[
            { id: 'home', icon: Home, label: 'Home' },
            { id: 'maps', icon: Map, label: 'Maps' },
            { id: 'chat', icon: MessageCircle, label: 'Chat' },
            { id: 'tasks', icon: CheckSquare, label: 'Tasks' },
            { id: 'insights', icon: TrendingUp, label: 'Insights' },
            { id: 'profile', icon: Menu, label: 'Menu' },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = bottomNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleBottomNavClick(item.id)}
                className={`flex-1 py-2 px-1 flex flex-col items-center space-y-1 ${
                  isActive ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-xs">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Padding for bottom nav */}
      <div className="h-16" />
    </div>
  );
}