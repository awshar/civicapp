import React, { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Switch } from '../ui/switch';
import { 
  ArrowLeft, 
  MapPin, 
  Navigation, 
  Users, 
  Activity, 
  Clock, 
  Route,
  Zap,
  Eye,
  Settings,
  Filter,
  RefreshCw,
  Target,
  TrendingUp,
  Calendar,
  AlertTriangle
} from 'lucide-react';

interface MapsScreenProps {
  onBack: () => void;
  userRole: 'citizen' | 'volunteer' | 'admin';
}

export function MapsScreen({ onBack, userRole }: MapsScreenProps) {
  const [isLocationEnabled, setIsLocationEnabled] = useState(true);
  const [isTrackingActive, setIsTrackingActive] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState<any>(null);
  const [mapView, setMapView] = useState<'live' | 'coverage' | 'history'>('live');

  // Mock team data
  const teams = [
    {
      id: 1,
      name: 'Team Alpha',
      leader: 'Priya Sharma',
      members: 5,
      status: 'active',
      location: 'Rohini Sector 15',
      lastUpdate: '2 min ago',
      area: 'North Delhi',
      coverage: 78,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face'
    },
    {
      id: 2,
      name: 'Team Beta',
      leader: 'Rajesh Kumar',
      members: 8,
      status: 'moving',
      location: 'Pitampura Metro',
      lastUpdate: '5 min ago',
      area: 'Northwest Delhi',
      coverage: 92,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face'
    },
    {
      id: 3,
      name: 'Team Gamma',
      leader: 'Anita Patel',
      members: 6,
      status: 'stationary',
      location: 'Janakpuri West',
      lastUpdate: '12 min ago',
      area: 'West Delhi',
      coverage: 65,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face'
    },
    {
      id: 4,
      name: 'Team Delta',
      leader: 'Suresh Gupta',
      members: 4,
      status: 'offline',
      location: 'Last seen: Laxmi Nagar',
      lastUpdate: '1 hour ago',
      area: 'East Delhi',
      coverage: 45,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'moving': return 'bg-blue-500';
      case 'stationary': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'Active';
      case 'moving': return 'Moving';
      case 'stationary': return 'Stationary';
      case 'offline': return 'Offline';
      default: return 'Unknown';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b px-4 py-3 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-lg font-medium">Team Tracking</h1>
              <p className="text-sm text-muted-foreground">Real-time location & coverage</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <Filter className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="sm">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Map View Controls */}
      <div className="p-4 bg-white border-b">
        <Tabs value={mapView} onValueChange={(value: any) => setMapView(value)}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="live">Live Tracking</TabsTrigger>
            <TabsTrigger value="coverage">Area Coverage</TabsTrigger>
            <TabsTrigger value="history">Movement History</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Map Container */}
      <div className="relative">
        <div className="h-64 bg-gradient-to-br from-green-100 via-blue-50 to-purple-100 flex items-center justify-center border-b">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-2" />
            <p className="text-gray-600 font-medium">Interactive Map View</p>
            <p className="text-sm text-gray-500">Real-time team locations and coverage areas</p>
          </div>
        </div>

        {/* Map Overlay Controls */}
        <div className="absolute top-4 right-4 flex flex-col space-y-2">
          <Button size="sm" variant="secondary" className="bg-white shadow-md">
            <Target className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="secondary" className="bg-white shadow-md">
            <RefreshCw className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="secondary" className="bg-white shadow-md">
            <Navigation className="w-4 h-4" />
          </Button>
        </div>

        {/* Live Tracking Toggle */}
        <div className="absolute top-4 left-4 bg-white rounded-lg p-3 shadow-md">
          <div className="flex items-center space-x-2">
            <Switch 
              checked={isTrackingActive} 
              onCheckedChange={setIsTrackingActive}
            />
            <div className="flex items-center space-x-1">
              <div className={`w-2 h-2 rounded-full ${isTrackingActive ? 'bg-green-500' : 'bg-gray-400'}`}></div>
              <span className="text-sm font-medium">Live Tracking</span>
            </div>
          </div>
        </div>
      </div>

      {/* Current Tab Content */}
      <div className="p-4">
        {mapView === 'live' && (
          <div className="space-y-4">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Active Teams</p>
                      <p className="text-2xl font-bold text-green-600">3</p>
                    </div>
                    <Users className="w-8 h-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Members</p>
                      <p className="text-2xl font-bold text-blue-600">23</p>
                    </div>
                    <Activity className="w-8 h-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Team List */}
            <div className="space-y-3">
              <h3 className="font-medium text-gray-900">Live Team Locations</h3>
              {teams.map((team) => (
                <Card 
                  key={team.id} 
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => setSelectedTeam(team)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={team.avatar} />
                        <AvatarFallback>{team.leader[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">{team.name}</h4>
                          <Badge 
                            variant="secondary" 
                            className={`${getStatusColor(team.status)} text-white text-xs`}
                          >
                            {getStatusText(team.status)}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600">Led by {team.leader}</p>
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground mt-1">
                          <span className="flex items-center">
                            <Users className="w-3 h-3 mr-1" />
                            {team.members} members
                          </span>
                          <span className="flex items-center">
                            <MapPin className="w-3 h-3 mr-1" />
                            {team.location}
                          </span>
                          <span className="flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {team.lastUpdate}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {mapView === 'coverage' && (
          <div className="space-y-4">
            <div className="text-center p-6 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg">
              <TrendingUp className="w-12 h-12 text-purple-600 mx-auto mb-2" />
              <h3 className="font-medium text-gray-900 mb-2">Area Coverage Analytics</h3>
              <p className="text-sm text-gray-600">Track which areas have been covered by teams</p>
            </div>

            {/* Coverage Stats */}
            <div className="grid grid-cols-1 gap-4">
              {teams.map((team) => (
                <Card key={team.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={team.avatar} />
                          <AvatarFallback>{team.leader[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-medium">{team.name}</h4>
                          <p className="text-sm text-muted-foreground">{team.area}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-green-600">{team.coverage}%</p>
                        <p className="text-xs text-muted-foreground">Coverage</p>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full" 
                        style={{ width: `${team.coverage}%` }}
                      ></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {mapView === 'history' && (
          <div className="space-y-4">
            <div className="text-center p-6 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg">
              <Route className="w-12 h-12 text-orange-600 mx-auto mb-2" />
              <h3 className="font-medium text-gray-900 mb-2">Movement History</h3>
              <p className="text-sm text-gray-600">View team movement patterns and routes</p>
            </div>

            {/* History Timeline */}
            <div className="space-y-3">
              <h3 className="font-medium text-gray-900">Recent Activities</h3>
              {[
                { time: '2:30 PM', team: 'Team Alpha', action: 'Started canvassing in Rohini Sector 15', type: 'start' },
                { time: '2:15 PM', team: 'Team Beta', action: 'Completed coverage of Pitampura area', type: 'complete' },
                { time: '1:45 PM', team: 'Team Gamma', action: 'Break time at community center', type: 'break' },
                { time: '1:30 PM', team: 'Team Alpha', action: 'Moving to next area via Metro route', type: 'move' },
                { time: '12:45 PM', team: 'Team Delta', action: 'Reported technical issue, going offline', type: 'issue' }
              ].map((activity, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className={`w-3 h-3 rounded-full mt-1 ${
                    activity.type === 'start' ? 'bg-green-500' :
                    activity.type === 'complete' ? 'bg-blue-500' :
                    activity.type === 'break' ? 'bg-yellow-500' :
                    activity.type === 'move' ? 'bg-purple-500' :
                    'bg-red-500'
                  }`}></div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-sm">{activity.team}</p>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{activity.action}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* My Location Card (for individual users) */}
      {userRole !== 'admin' && (
        <div className="p-4 border-t bg-white">
          <Card className="bg-gradient-to-r from-blue-50 to-green-50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                    <Navigation className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-medium">Your Location</h4>
                    <p className="text-sm text-muted-foreground">Rohini, Delhi</p>
                  </div>
                </div>
                <Switch 
                  checked={isLocationEnabled} 
                  onCheckedChange={setIsLocationEnabled}
                />
              </div>
              <div className="mt-3 text-xs text-gray-600">
                <p>Location sharing helps coordinate team activities and ensures safety</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}