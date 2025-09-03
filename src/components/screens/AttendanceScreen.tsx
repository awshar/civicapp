import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { ArrowLeft, MapPin, Clock, CheckCircle, XCircle, Radio } from 'lucide-react';

interface AttendanceScreenProps {
  onBack: () => void;
}

export function AttendanceScreen({ onBack }: AttendanceScreenProps) {
  const [isInGeofence, setIsInGeofence] = useState(false);
  const [hasCheckedIn, setHasCheckedIn] = useState(false);

  const currentEvent = {
    title: 'Community Town Hall',
    location: 'City Hall, Main Auditorium',
    time: 'Today, 6:00 PM - 8:00 PM',
    geofenceRadius: 50, // meters
  };

  const attendanceHistory = [
    {
      id: 1,
      event: 'Healthcare Initiative Launch',
      date: 'Dec 10, 2024',
      checkInTime: '10:15 AM',
      checkOutTime: '12:30 PM',
      status: 'present',
    },
    {
      id: 2,
      event: 'Infrastructure Planning Meet',
      date: 'Dec 8, 2024',
      checkInTime: '3:45 PM',
      checkOutTime: '5:20 PM',
      status: 'present',
    },
    {
      id: 3,
      event: 'Budget Discussion',
      date: 'Dec 5, 2024',
      checkInTime: '—',
      checkOutTime: '—',
      status: 'absent',
    },
  ];

  const handleCheckIn = () => {
    if (isInGeofence) {
      setHasCheckedIn(true);
    }
  };

  const toggleGeofence = () => {
    setIsInGeofence(!isInGeofence);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b px-4 py-3 flex items-center sticky top-0 z-10">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-lg ml-2">Attendance Check-in</h1>
      </div>

      <div className="p-4 space-y-6">
        {/* Current Event */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Radio className="w-5 h-5 mr-2" />
              Current Event
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="mb-2">{currentEvent.title}</h3>
              <div className="space-y-1 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  {currentEvent.location}
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  {currentEvent.time}
                </div>
              </div>
            </div>

            {/* Geofence Status */}
            <div className="p-4 rounded-lg border">
              <div className="flex items-center justify-between mb-3">
                <h4>Location Status</h4>
                <Badge variant={isInGeofence ? 'default' : 'secondary'}>
                  {isInGeofence ? 'Inside Zone' : 'Outside Zone'}
                </Badge>
              </div>
              
              {/* Mock Map View */}
              <div className="relative h-32 bg-gray-100 rounded-lg overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-green-100">
                  {/* Geofence Circle */}
                  <div 
                    className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                      w-20 h-20 rounded-full border-2 border-dashed 
                      ${isInGeofence ? 'border-green-500 bg-green-100' : 'border-gray-400 bg-gray-100'}`}
                  >
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <MapPin className="w-4 h-4 text-red-500" />
                    </div>
                  </div>
                  
                  {/* User Location */}
                  <div 
                    className={`absolute w-3 h-3 rounded-full bg-blue-500 
                      ${isInGeofence ? 'top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2' : 'top-2 right-2'}`}
                  />
                </div>
              </div>

              <p className="text-sm text-muted-foreground mt-2">
                {isInGeofence 
                  ? `You are within ${currentEvent.geofenceRadius}m of the event location.`
                  : `Move within ${currentEvent.geofenceRadius}m of the event location to check in.`
                }
              </p>

              {/* Test Button */}
              <Button 
                variant="outline" 
                size="sm" 
                onClick={toggleGeofence}
                className="mt-2"
              >
                {isInGeofence ? 'Simulate: Move Outside' : 'Simulate: Move Inside'}
              </Button>
            </div>

            {/* Check-in Button */}
            <Button 
              onClick={handleCheckIn}
              disabled={!isInGeofence || hasCheckedIn}
              className="w-full"
              size="lg"
            >
              {hasCheckedIn ? (
                <>
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Checked In Successfully
                </>
              ) : (
                <>
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Check In to Event
                </>
              )}
            </Button>

            {hasCheckedIn && (
              <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-800">
                  ✓ Checked in at {new Date().toLocaleTimeString()}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Attendance History */}
        <Card>
          <CardHeader>
            <CardTitle>Attendance History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {attendanceHistory.map((record) => (
                <div key={record.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <h4 className="text-sm">{record.event}</h4>
                    <p className="text-xs text-muted-foreground">{record.date}</p>
                  </div>
                  <div className="text-right mr-3">
                    <p className="text-xs text-muted-foreground">
                      {record.status === 'present' 
                        ? `${record.checkInTime} - ${record.checkOutTime}`
                        : 'Not attended'
                      }
                    </p>
                  </div>
                  <div>
                    {record.status === 'present' ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-500" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}