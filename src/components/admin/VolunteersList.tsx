import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { topVolunteers } from './constants';

export function VolunteersList() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Volunteers</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {topVolunteers.map((volunteer, index) => (
          <div key={index} className="flex items-center space-x-3">
            <span className="text-sm font-medium text-muted-foreground w-6">#{index + 1}</span>
            <Avatar className="w-10 h-10">
              <AvatarImage src={volunteer.avatar} />
              <AvatarFallback>{volunteer.name[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h4 className="font-medium">{volunteer.name}</h4>
              <p className="text-sm text-muted-foreground">{volunteer.tasksCompleted} tasks completed</p>
            </div>
            <div className="text-right">
              <div className="font-medium">{volunteer.score}</div>
              <div className="text-sm text-green-600">{volunteer.trend}</div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}