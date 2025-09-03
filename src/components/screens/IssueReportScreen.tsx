import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';
import { ArrowLeft, Camera, MapPin, AlertTriangle, CheckCircle, Clock, Eye } from 'lucide-react';

interface IssueReportScreenProps {
  onBack: () => void;
}

export function IssueReportScreen({ onBack }: IssueReportScreenProps) {
  const [currentView, setCurrentView] = useState<'form' | 'list'>('list');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    photos: [] as string[],
    location: 'Current Location (GPS)',
  });

  const categories = [
    'Road & Infrastructure',
    'Water Supply',
    'Electricity',
    'Waste Management',
    'Public Safety',
    'Healthcare',
    'Education',
    'Other',
  ];

  const reportedIssues = [
    {
      id: 1,
      title: 'Pothole on Main Street',
      description: 'Large pothole causing traffic issues near the community center',
      category: 'Road & Infrastructure',
      status: 'in_progress',
      reportedAt: '2 days ago',
      photos: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop'],
      location: 'Main Street, Block A',
      priority: 'high',
    },
    {
      id: 2,
      title: 'Street Light Not Working',
      description: 'Multiple street lights out on Elm Avenue creating safety concerns',
      category: 'Public Safety',
      status: 'pending',
      reportedAt: '5 days ago',
      photos: ['https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=300&h=200&fit=crop'],
      location: 'Elm Avenue',
      priority: 'medium',
    },
    {
      id: 3,
      title: 'Water Leakage',
      description: 'Continuous water leakage from main pipeline',
      category: 'Water Supply',
      status: 'resolved',
      reportedAt: '1 week ago',
      photos: [],
      location: 'Park Road',
      priority: 'high',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'in_progress': return 'bg-blue-100 text-blue-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handlePhotoAdd = () => {
    // Simulate photo capture
    const mockPhoto = `https://images.unsplash.com/photo-${Date.now()}?w=300&h=200&fit=crop`;
    setFormData(prev => ({
      ...prev,
      photos: [...prev.photos, mockPhoto]
    }));
  };

  const handleSubmit = () => {
    if (formData.title && formData.description && formData.category) {
      // Reset form and go back to list
      setFormData({
        title: '',
        description: '',
        category: '',
        photos: [],
        location: 'Current Location (GPS)',
      });
      setCurrentView('list');
    }
  };

  if (currentView === 'form') {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-white border-b px-4 py-3 flex items-center sticky top-0 z-10">
          <Button variant="ghost" size="sm" onClick={() => setCurrentView('list')}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg ml-2">Report New Issue</h1>
        </div>

        <div className="p-4 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Issue Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm mb-2">Title</label>
                <Input
                  placeholder="Brief description of the issue"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Category</label>
                <Select value={formData.category} onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select issue category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm mb-2">Description</label>
                <Textarea
                  placeholder="Provide detailed description of the issue"
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Location & Photos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <MapPin className="w-5 h-5 text-blue-600 mr-2" />
                <div>
                  <p className="text-sm font-medium">Auto-detected Location</p>
                  <p className="text-xs text-muted-foreground">{formData.location}</p>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm">Photos</label>
                  <Button variant="outline" size="sm" onClick={handlePhotoAdd}>
                    <Camera className="w-4 h-4 mr-1" />
                    Add Photo
                  </Button>
                </div>
                
                {formData.photos.length > 0 && (
                  <div className="grid grid-cols-2 gap-2">
                    {formData.photos.map((photo, index) => (
                      <div key={index} className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                        <img src={photo} alt={`Issue photo ${index + 1}`} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Button 
            onClick={handleSubmit}
            disabled={!formData.title || !formData.description || !formData.category}
            className="w-full"
            size="lg"
          >
            <AlertTriangle className="w-5 h-5 mr-2" />
            Submit Issue Report
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg ml-2">Issue Reports</h1>
        </div>
        <Button onClick={() => setCurrentView('form')}>
          <AlertTriangle className="w-4 h-4 mr-1" />
          Report
        </Button>
      </div>

      <div className="p-4 space-y-4">
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-3 text-center">
              <div className="text-lg">8</div>
              <div className="text-xs text-muted-foreground">Reported</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3 text-center">
              <div className="text-lg">5</div>
              <div className="text-xs text-muted-foreground">In Progress</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3 text-center">
              <div className="text-lg">12</div>
              <div className="text-xs text-muted-foreground">Resolved</div>
            </CardContent>
          </Card>
        </div>

        {/* Issues List */}
        {reportedIssues.map((issue) => (
          <Card key={issue.id}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="flex-1">{issue.title}</h3>
                <div className="flex flex-col space-y-1">
                  <Badge className={getStatusColor(issue.status)}>
                    {issue.status === 'in_progress' ? 'In Progress' : 
                     issue.status === 'pending' ? 'Pending' : 'Resolved'}
                  </Badge>
                  <Badge variant="outline" className={getPriorityColor(issue.priority)}>
                    {issue.priority} priority
                  </Badge>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground mb-3">{issue.description}</p>
              
              <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-3">
                <span className="flex items-center">
                  <MapPin className="w-3 h-3 mr-1" />
                  {issue.location}
                </span>
                <span className="flex items-center">
                  <Clock className="w-3 h-3 mr-1" />
                  {issue.reportedAt}
                </span>
              </div>

              {issue.photos.length > 0 && (
                <div className="grid grid-cols-2 gap-2 mb-3">
                  {issue.photos.map((photo, index) => (
                    <div key={index} className="aspect-video bg-gray-100 rounded overflow-hidden">
                      <img src={photo} alt={`Issue photo ${index + 1}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              )}

              <div className="flex items-center text-xs text-muted-foreground">
                <span className="flex items-center">
                  <Badge variant="outline" className="mr-2">{issue.category}</Badge>
                  Issue ID: #{issue.id.toString().padStart(4, '0')}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}