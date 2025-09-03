import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { ArrowLeft, CheckSquare, Clock, Flag, Users, Trophy, Star } from 'lucide-react';

interface TasksScreenProps {
  onBack: () => void;
}

export function TasksScreen({ onBack }: TasksScreenProps) {
  const [activeTab, setActiveTab] = useState<'tasks' | 'leaderboard'>('tasks');

  const tasks = [
    {
      id: 1,
      title: 'Organize Community Garden Volunteers',
      description: 'Coordinate with 15 volunteers for the upcoming garden project',
      dueDate: 'Today',
      priority: 'high',
      status: 'in_progress',
      progress: 60,
      points: 50,
    },
    {
      id: 2,
      title: 'Collect Feedback on Park Renovation',
      description: 'Survey residents about the new playground equipment preferences',
      dueDate: 'Tomorrow',
      priority: 'medium',
      status: 'pending',
      progress: 25,
      points: 30,
    },
    {
      id: 3,
      title: 'Traffic Safety Presentation',
      description: 'Present traffic safety measures to the city council',
      dueDate: 'Dec 18',
      priority: 'high',
      status: 'pending',
      progress: 10,
      points: 75,
    },
    {
      id: 4,
      title: 'Water Quality Testing Results',
      description: 'Compile and distribute water quality test results to residents',
      dueDate: 'Dec 20',
      priority: 'low',
      status: 'completed',
      progress: 100,
      points: 40,
    },
  ];

  const leaderboard = [
    {
      rank: 1,
      name: 'Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
      points: 2850,
      tasksCompleted: 47,
      level: 'Community Champion',
    },
    {
      rank: 2,
      name: 'Michael Chen',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      points: 2650,
      tasksCompleted: 42,
      level: 'Active Volunteer',
    },
    {
      rank: 3,
      name: 'Emily Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      points: 2400,
      tasksCompleted: 38,
      level: 'Active Volunteer',
    },
    {
      rank: 4,
      name: 'You',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      points: 1950,
      tasksCompleted: 31,
      level: 'Rising Star',
    },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in_progress': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Trophy className="w-5 h-5 text-yellow-500" />;
      case 2: return <Trophy className="w-5 h-5 text-gray-400" />;
      case 3: return <Trophy className="w-5 h-5 text-orange-600" />;
      default: return <Star className="w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b px-4 py-3 flex items-center sticky top-0 z-10">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-lg ml-2">Tasks & Leadership</h1>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white border-b">
        <div className="flex">
          <button
            onClick={() => setActiveTab('tasks')}
            className={`flex-1 py-3 px-4 text-center ${
              activeTab === 'tasks'
                ? 'text-primary border-b-2 border-primary'
                : 'text-muted-foreground'
            }`}
          >
            <CheckSquare className="w-4 h-4 inline mr-1" />
            My Tasks
          </button>
          <button
            onClick={() => setActiveTab('leaderboard')}
            className={`flex-1 py-3 px-4 text-center ${
              activeTab === 'leaderboard'
                ? 'text-primary border-b-2 border-primary'
                : 'text-muted-foreground'
            }`}
          >
            <Trophy className="w-4 h-4 inline mr-1" />
            Leaderboard
          </button>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {activeTab === 'tasks' && (
          <>
            {/* Progress Summary */}
            <Card>
              <CardContent className="p-4">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-lg font-medium">8</div>
                    <div className="text-xs text-muted-foreground">Active</div>
                  </div>
                  <div>
                    <div className="text-lg font-medium">31</div>
                    <div className="text-xs text-muted-foreground">Completed</div>
                  </div>
                  <div>
                    <div className="text-lg font-medium">1,950</div>
                    <div className="text-xs text-muted-foreground">Points</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tasks List */}
            {tasks.map((task) => (
              <Card key={task.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="flex-1">{task.title}</h3>
                    <div className="flex flex-col space-y-1">
                      <Badge className={getPriorityColor(task.priority)}>
                        {task.priority} priority
                      </Badge>
                      <Badge className={getStatusColor(task.status)}>
                        {task.status === 'in_progress' ? 'In Progress' :
                         task.status === 'pending' ? 'Pending' : 'Completed'}
                      </Badge>
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-3">{task.description}</p>
                  
                  <div className="space-y-2 mb-3">
                    <div className="flex items-center justify-between text-sm">
                      <span>Progress</span>
                      <span>{task.progress}%</span>
                    </div>
                    <Progress value={task.progress} className="h-2" />
                  </div>

                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      Due {task.dueDate}
                    </div>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 mr-1" />
                      {task.points} points
                    </div>
                  </div>

                  {task.status !== 'completed' && (
                    <Button className="w-full mt-3" size="sm">
                      {task.status === 'pending' ? 'Start Task' : 'Continue'}
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </>
        )}

        {activeTab === 'leaderboard' && (
          <>
            {/* Your Rank */}
            <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3>Your Rank</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <Star className="w-5 h-5" />
                      <span className="text-lg font-medium">#4</span>
                      <span className="text-sm opacity-90">Rising Star</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-medium">1,950 pts</div>
                    <div className="text-sm opacity-90">31 tasks completed</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Leaderboard */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Trophy className="w-5 h-5 mr-2" />
                  Community Leaderboard
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {leaderboard.map((person) => (
                  <div 
                    key={person.rank} 
                    className={`flex items-center space-x-3 p-3 rounded-lg ${
                      person.name === 'You' ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      {getRankIcon(person.rank)}
                      <span className="font-medium">#{person.rank}</span>
                    </div>
                    
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={person.avatar} />
                      <AvatarFallback>{person.name[0]}</AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1">
                      <h4 className={person.name === 'You' ? 'font-medium' : ''}>
                        {person.name}
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        {person.level} • {person.tasksCompleted} tasks
                      </p>
                    </div>
                    
                    <div className="text-right">
                      <div className="font-medium">{person.points.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">points</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Achievement Preview */}
            <Card>
              <CardHeader>
                <CardTitle>Next Achievement</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div className="flex-1">
                    <h4>Community Leader</h4>
                    <p className="text-sm text-muted-foreground">Complete 40 tasks to unlock</p>
                    <Progress value={77.5} className="h-2 mt-2" />
                    <p className="text-xs text-muted-foreground mt-1">31/40 tasks completed</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}