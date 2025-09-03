import React from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import { Separator } from '../ui/separator';
import { 
  ArrowLeft, 
  User, 
  Settings, 
  Bell, 
  Shield, 
  HelpCircle, 
  LogOut, 
  Globe,
  Moon,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Award,
  BarChart3
} from 'lucide-react';

interface ProfileScreenProps {
  userRole: 'citizen' | 'volunteer' | 'admin';
  onSwitchToAdmin?: () => void;
  onBack: () => void;
}

export function ProfileScreen({ userRole, onSwitchToAdmin, onBack }: ProfileScreenProps) {
  const userStats = {
    tasksCompleted: 31,
    eventsAttended: 12,
    issuesReported: 5,
    totalDonated: 2500,
    communityRank: 4,
    joinDate: 'March 2024',
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header with Back Button */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        {/* Navigation Header */}
        <div className="px-4 py-3 flex items-center border-b border-white/20">
          <Button variant="ghost" size="sm" onClick={onBack} className="text-white hover:bg-white/20 p-2">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg ml-2">Profile & Settings</h1>
        </div>
        
        {/* Profile Header */}
        <div className="px-4 py-6">
          <div className="flex items-center space-x-4">
            <Avatar className="w-20 h-20 border-4 border-white">
              <AvatarImage src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face" />
              <AvatarFallback>SJ</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h1 className="text-xl">Surender Jaglan</h1>
              <div className="flex items-center space-x-2 mt-1">
                <Badge variant="secondary" className="bg-white/20 text-white border-0">
                  {userRole.charAt(0).toUpperCase() + userRole.slice(1)}
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-0">
                  <Award className="w-3 h-3 mr-1" />
                  Community Champion
                </Badge>
              </div>
              <p className="text-sm opacity-90 mt-1">Member since {userStats.joinDate}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Quick Stats */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="w-5 h-5 mr-2" />
              Your Impact
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <div className="text-lg font-medium text-blue-600">{userStats.tasksCompleted}</div>
                <div className="text-xs text-muted-foreground">Tasks Completed</div>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <div className="text-lg font-medium text-green-600">{userStats.eventsAttended}</div>
                <div className="text-xs text-muted-foreground">Events Attended</div>
              </div>
              <div className="text-center p-3 bg-orange-50 rounded-lg">
                <div className="text-lg font-medium text-orange-600">#{userStats.communityRank}</div>
                <div className="text-xs text-muted-foreground">Community Rank</div>
              </div>
              <div className="text-center p-3 bg-purple-50 rounded-lg">
                <div className="text-lg font-medium text-purple-600">₹{userStats.totalDonated}</div>
                <div className="text-xs text-muted-foreground">Total Donated</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <User className="w-5 h-5 mr-2" />
              Personal Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center space-x-3">
              <Phone className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm">+91 98765 43215</span>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm">surender.jaglan@email.com</span>
            </div>
            <div className="flex items-center space-x-3">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm">Rohini, Delhi</span>
            </div>
            <div className="flex items-center space-x-3">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm">Joined {userStats.joinDate}</span>
            </div>
          </CardContent>
        </Card>

        {/* App Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Settings className="w-5 h-5 mr-2" />
              App Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Bell className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">Push Notifications</span>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Moon className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">Dark Mode</span>
              </div>
              <Switch />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Globe className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">Language</span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-sm text-muted-foreground">Hindi</span>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Admin Access */}
        {userRole === 'admin' && onSwitchToAdmin && (
          <Card>
            <CardContent className="p-4">
              <Button onClick={onSwitchToAdmin} className="w-full" variant="outline">
                <Shield className="w-4 h-4 mr-2" />
                Switch to Admin Dashboard
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Support & Legal */}
        <Card>
          <CardContent className="p-4 space-y-3">
            <Button variant="ghost" className="w-full justify-start">
              <HelpCircle className="w-4 h-4 mr-2" />
              Help & Support
              <ChevronRight className="w-4 h-4 ml-auto" />
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <Shield className="w-4 h-4 mr-2" />
              Privacy Policy
              <ChevronRight className="w-4 h-4 ml-auto" />
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <Settings className="w-4 h-4 mr-2" />
              Terms of Service
              <ChevronRight className="w-4 h-4 ml-auto" />
            </Button>
          </CardContent>
        </Card>

        {/* Logout */}
        <Card>
          <CardContent className="p-4">
            <Button variant="destructive" className="w-full">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </CardContent>
        </Card>

        {/* App Version */}
        <div className="text-center text-xs text-muted-foreground py-4">
          Civic Engagement App v1.0.0
        </div>

        {/* Bottom padding for safe area */}
        <div className="h-20" />
      </div>
    </div>
  );
}