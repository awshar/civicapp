import React from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Plus, Eye } from 'lucide-react';
import { recentEvents } from './constants';
import { getStatusColor } from './utils';

export function EventsList() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Recent Events</CardTitle>
        <Button size="sm">
          <Plus className="w-4 h-4 mr-1" />
          New Event
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {recentEvents.map((event) => (
          <div key={event.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <h4 className="font-medium">{event.title}</h4>
              <p className="text-sm text-muted-foreground">{event.date}</p>
              <div className="flex items-center space-x-2 mt-1">
                <Badge className={getStatusColor(event.status)}>
                  {event.status}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {event.attendees}/{event.capacity} attendees
                </span>
              </div>
            </div>
            <Button variant="ghost" size="sm">
              <Eye className="w-4 h-4" />
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}