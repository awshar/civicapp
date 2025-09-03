import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { ArrowLeft, Search, Phone, Mail, MapPin, Users, UserCheck } from 'lucide-react';
import { allMembers } from '../admin/memberData';

interface TeamDirectoryScreenProps {
  onBack: () => void;
  userRole: 'citizen' | 'volunteer' | 'admin';
}

export function TeamDirectoryScreen({ onBack, userRole }: TeamDirectoryScreenProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  // Filter members based on user role permissions
  const getVisibleMembers = () => {
    let members = allMembers;
    
    // Citizens can only see volunteers and other citizens
    if (userRole === 'citizen') {
      members = members.filter(m => m.role !== 'admin');
    }
    
    // Apply search filter
    if (searchTerm) {
      members = members.filter(member =>
        member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Apply role filter
    if (selectedFilter !== 'all') {
      members = members.filter(m => m.role === selectedFilter);
    }

    return members.filter(m => m.status === 'active'); // Only show active members
  };

  const visibleMembers = getVisibleMembers();

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-red-100 text-red-800';
      case 'volunteer': return 'bg-blue-100 text-blue-800';
      case 'citizen': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const roleStats = {
    volunteers: visibleMembers.filter(m => m.role === 'volunteer').length,
    citizens: visibleMembers.filter(m => m.role === 'citizen').length,
    admins: visibleMembers.filter(m => m.role === 'admin').length,
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b px-4 py-3 flex items-center sticky top-0 z-10">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-lg ml-2">Team Directory</h1>
      </div>

      <div className="p-4 space-y-4">
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-3 text-center">
              <div className="text-lg font-medium text-blue-600">{roleStats.volunteers}</div>
              <div className="text-xs text-muted-foreground">Volunteers</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3 text-center">
              <div className="text-lg font-medium text-green-600">{roleStats.citizens}</div>
              <div className="text-xs text-muted-foreground">Citizens</div>
            </CardContent>
          </Card>
          {userRole !== 'citizen' && (
            <Card>
              <CardContent className="p-3 text-center">
                <div className="text-lg font-medium text-red-600">{roleStats.admins}</div>
                <div className="text-xs text-muted-foreground">Admins</div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Search */}
        <Card>
          <CardContent className="p-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by name or specialty..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
          </CardContent>
        </Card>

        {/* Filter Buttons */}
        <div className="flex space-x-2 overflow-x-auto">
          <Button
            variant={selectedFilter === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedFilter('all')}
          >
            All
          </Button>
          <Button
            variant={selectedFilter === 'volunteer' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedFilter('volunteer')}
          >
            Volunteers
          </Button>
          <Button
            variant={selectedFilter === 'citizen' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedFilter('citizen')}
          >
            Citizens
          </Button>
          {userRole !== 'citizen' && (
            <Button
              variant={selectedFilter === 'admin' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedFilter('admin')}
            >
              Admins
            </Button>
          )}
        </div>

        {/* Members List */}
        <div className="space-y-3">
          {visibleMembers.map((member) => (
            <Card key={member.id}>
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={member.avatar} />
                    <AvatarFallback>{member.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-medium truncate">{member.name}</h4>
                      <Badge className={getRoleColor(member.role)} size="sm">
                        {member.role}
                      </Badge>
                    </div>
                    
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-3 h-3" />
                        <span>{member.location}</span>
                      </div>
                      {userRole !== 'citizen' && (
                        <>
                          <div className="flex items-center space-x-1">
                            <Mail className="w-3 h-3" />
                            <span className="truncate">{member.email}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Phone className="w-3 h-3" />
                            <span>{member.phone}</span>
                          </div>
                        </>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-1 mt-2">
                      {member.specialties.slice(0, 2).map((specialty, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {specialty}
                        </Badge>
                      ))}
                      {member.specialties.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{member.specialties.length - 2} more
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex space-x-3 text-xs text-muted-foreground">
                        <span>{member.tasksCompleted} tasks</span>
                        <span>{member.eventsAttended} events</span>
                      </div>
                      
                      {userRole !== 'citizen' && (
                        <div className="flex space-x-2">
                          <Button variant="ghost" size="sm">
                            <Phone className="w-3 h-3" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Mail className="w-3 h-3" />
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {visibleMembers.length === 0 && (
          <Card>
            <CardContent className="p-8 text-center">
              <Users className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="mb-2">No members found</h3>
              <p className="text-sm text-muted-foreground">
                Try adjusting your search or filter criteria.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}