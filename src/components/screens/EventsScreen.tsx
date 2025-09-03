import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ArrowLeft, Calendar, MapPin, Clock, Users, Plus } from 'lucide-react';

interface EventsScreenProps {
  onBack: () => void;
}

export function EventsScreen({ onBack }: EventsScreenProps) {
  const [selectedTab, setSelectedTab] = useState('upcoming');

  const upcomingEvents = [
    {
      id: 1,
      title: 'Community Clean-up Drive',
      date: 'Dec 20, 2024',
      time: '8:00 AM',
      location: 'Lodhi Gardens, Delhi',
      attendees: 45,
      maxAttendees: 50,
      organizer: 'Priya Sharma',
      organizerAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
      description: 'Join us for a community clean-up drive at Lodhi Gardens. Help make our neighborhood cleaner and greener.',
      category: 'Environment',
    },
    {
      id: 2,
      title: 'Town Hall Meeting',
      date: 'Dec 22, 2024',
      time: '6:00 PM',
      location: 'Community Center, Rohini',
      attendees: 120,
      maxAttendees: 150,
      organizer: 'Rajesh Kumar',
      organizerAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      description: 'Monthly town hall meeting to discuss local issues and upcoming projects.',
      category: 'Governance',
    },
    {
      id: 3,
      title: 'Youth Skill Development Workshop',
      date: 'Dec 25, 2024',
      time: '10:00 AM',
      location: 'Delhi University, North Campus',
      attendees: 35,
      maxAttendees: 40,
      organizer: 'Anita Patel',
      organizerAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      description: 'Free skill development workshop for youth covering digital literacy and career guidance.',
      category: 'Education',
    },
  ];

  const pastEvents = [
    {
      id: 4,
      title: 'Digital Literacy Program',
      date: 'Dec 15, 2024',
      time: '2:00 PM',
      location: 'Library, Karol Bagh',
      attendees: 28,
      maxAttendees: 30,
      organizer: 'Kavita Jain',
      organizerAvatar: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=400&h=400&fit=crop&crop=face',
      description: 'Basic computer skills workshop for senior citizens.',
      category: 'Education',
    },
    {
      id: 5,
      title: 'Blood Donation Camp',
      date: 'Dec 10, 2024',
      time: '9:00 AM',
      location: 'Red Cross Society, Connaught Place',
      attendees: 85,
      maxAttendees: 100,
      organizer: 'Meera Gupta',
      organizerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face',
      description: 'Blood donation camp organized in partnership with Red Cross Society.',
      category: 'Healthcare',
    },
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Environment': return 'bg-green-100 text-green-800';
      case 'Governance': return 'bg-blue-100 text-blue-800';
      case 'Education': return 'bg-purple-100 text-purple-800';
      case 'Healthcare': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const EventCard = ({ event, isPast = false }: { event: any; isPast?: boolean }) => (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-base mb-2">{event.title}</CardTitle>
            <Badge className={getCategoryColor(event.category)} variant="secondary">
              {event.category}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Calendar className="w-4 h-4" />
          <span>{event.date}</span>
          <Clock className="w-4 h-4 ml-2" />
          <span>{event.time}</span>
        </div>
        
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4" />
          <span>{event.location}</span>
        </div>

        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Users className="w-4 h-4" />
          <span>{event.attendees}/{event.maxAttendees} attendees</span>
        </div>

        <p className="text-sm text-muted-foreground">{event.description}</p>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center space-x-2">
            <Avatar className="w-6 h-6">
              <AvatarImage src={event.organizerAvatar} />
              <AvatarFallback>{event.organizer[0]}</AvatarFallback>
            </Avatar>
            <span className="text-sm">Organized by {event.organizer}</span>
          </div>
          
          {!isPast && (
            <Button size="sm">
              {event.attendees < event.maxAttendees ? 'Join Event' : 'Waitlist'}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg">Events & Meetings</h1>
        </div>
        <Button size="sm">
          <Plus className="w-4 h-4 mr-1" />
          Create
        </Button>
      </div>

      <div className="p-4">
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="past">Past Events</TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-medium">Upcoming Events ({upcomingEvents.length})</h2>
              <Button variant="outline" size="sm">Filter</Button>
            </div>
            
            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="past" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-medium">Past Events ({pastEvents.length})</h2>
              <Button variant="outline" size="sm">Filter</Button>
            </div>
            
            <div className="space-y-4">
              {pastEvents.map((event) => (
                <EventCard key={event.id} event={event} isPast />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}