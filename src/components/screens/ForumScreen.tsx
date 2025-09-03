import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { ArrowLeft, MessageSquare, ThumbsUp, MessageCircle, Plus, Send } from 'lucide-react';

interface ForumScreenProps {
  onBack: () => void;
}

export function ForumScreen({ onBack }: ForumScreenProps) {
  const [currentView, setCurrentView] = useState<'list' | 'post' | 'create'>('list');
  const [selectedPost, setSelectedPost] = useState<any>(null);
  const [newComment, setNewComment] = useState('');

  const forumPosts = [
    {
      id: 1,
      title: 'Community Garden Initiative - Need Volunteers',
      content: 'We are planning to start a community garden in the central park. Looking for volunteers to help with planning and maintenance. This will be a great way to bring the community together and promote sustainable living.',
      author: {
        name: 'Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
        role: 'Volunteer'
      },
      category: 'Environment',
      likes: 23,
      comments: 8,
      timestamp: '2 hours ago',
      pinned: true,
    },
    {
      id: 2,
      title: 'Traffic Signal Installation Update',
      content: 'Great news! The new traffic signal at the Main Street intersection will be installed next week. Thank you to everyone who supported this initiative.',
      author: {
        name: 'Michael Chen',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
        role: 'Admin'
      },
      category: 'Infrastructure',
      likes: 45,
      comments: 12,
      timestamp: '1 day ago',
      pinned: false,
    },
    {
      id: 3,
      title: 'Seeking Input: New Playground Equipment',
      content: 'The city is allocating budget for new playground equipment. What features would you like to see? Swings, slides, climbing structures? Let us know your thoughts!',
      author: {
        name: 'Emily Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
        role: 'Citizen'
      },
      category: 'Recreation',
      likes: 31,
      comments: 18,
      timestamp: '3 days ago',
      pinned: false,
    },
  ];

  const comments = [
    {
      id: 1,
      postId: 1,
      author: {
        name: 'David Kim',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      },
      content: 'Count me in! I have experience with organic gardening and would love to help.',
      timestamp: '1 hour ago',
      likes: 5,
    },
    {
      id: 2,
      postId: 1,
      author: {
        name: 'Lisa Wang',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face',
      },
      content: 'This is such a wonderful idea! What time commitment are we looking at?',
      timestamp: '45 minutes ago',
      likes: 3,
    },
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Environment': return 'bg-green-100 text-green-800';
      case 'Infrastructure': return 'bg-blue-100 text-blue-800';
      case 'Recreation': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handlePostClick = (post: any) => {
    setSelectedPost(post);
    setCurrentView('post');
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      // Add comment logic here
      setNewComment('');
    }
  };

  if (currentView === 'create') {
    return (
      <div className="min-h-screen bg-background">
        <div className="bg-white border-b px-4 py-3 flex items-center sticky top-0 z-10">
          <Button variant="ghost" size="sm" onClick={() => setCurrentView('list')}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg ml-2">New Discussion</h1>
        </div>
        <div className="p-4 space-y-4">
          <Input placeholder="Discussion title" />
          <Textarea placeholder="What would you like to discuss?" rows={6} />
          <Button className="w-full">Post Discussion</Button>
        </div>
      </div>
    );
  }

  if (currentView === 'post' && selectedPost) {
    const postComments = comments.filter(c => c.postId === selectedPost.id);
    
    return (
      <div className="min-h-screen bg-background">
        <div className="bg-white border-b px-4 py-3 flex items-center sticky top-0 z-10">
          <Button variant="ghost" size="sm" onClick={() => setCurrentView('list')}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg ml-2">Discussion</h1>
        </div>
        
        <div className="p-4 space-y-4">
          {/* Original Post */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-start space-x-3 mb-3">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={selectedPost.author.avatar} />
                  <AvatarFallback>{selectedPost.author.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h4>{selectedPost.author.name}</h4>
                    <Badge variant="secondary" className="text-xs">{selectedPost.author.role}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{selectedPost.timestamp}</p>
                </div>
                <Badge className={getCategoryColor(selectedPost.category)}>
                  {selectedPost.category}
                </Badge>
              </div>
              
              <h3 className="mb-2">{selectedPost.title}</h3>
              <p className="text-sm text-muted-foreground mb-3">{selectedPost.content}</p>
              
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <button className="flex items-center space-x-1">
                  <ThumbsUp className="w-4 h-4" />
                  <span>{selectedPost.likes}</span>
                </button>
                <div className="flex items-center space-x-1">
                  <MessageCircle className="w-4 h-4" />
                  <span>{selectedPost.comments} comments</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Comments */}
          <div className="space-y-3">
            {postComments.map((comment) => (
              <Card key={comment.id}>
                <CardContent className="p-3">
                  <div className="flex items-start space-x-3">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={comment.author.avatar} />
                      <AvatarFallback>{comment.author.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h5 className="text-sm">{comment.author.name}</h5>
                        <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
                      </div>
                      <p className="text-sm mb-2">{comment.content}</p>
                      <button className="flex items-center space-x-1 text-xs text-muted-foreground">
                        <ThumbsUp className="w-3 h-3" />
                        <span>{comment.likes}</span>
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Add Comment */}
          <Card>
            <CardContent className="p-3">
              <div className="flex space-x-2">
                <Input
                  placeholder="Write a comment..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="flex-1"
                />
                <Button size="sm" onClick={handleAddComment}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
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
          <h1 className="text-lg ml-2">Discussion Forum</h1>
        </div>
        <Button size="sm" onClick={() => setCurrentView('create')}>
          <Plus className="w-4 h-4 mr-1" />
          Post
        </Button>
      </div>

      <div className="p-4 space-y-4">
        {forumPosts.map((post) => (
          <Card 
            key={post.id} 
            className={`cursor-pointer hover:shadow-md transition-shadow ${post.pinned ? 'border-primary' : ''}`}
            onClick={() => handlePostClick(post)}
          >
            <CardContent className="p-4">
              <div className="flex items-start space-x-3 mb-3">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={post.author.avatar} />
                  <AvatarFallback>{post.author.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h4>{post.author.name}</h4>
                    <Badge variant="secondary" className="text-xs">{post.author.role}</Badge>
                    {post.pinned && <Badge variant="default" className="text-xs">Pinned</Badge>}
                  </div>
                  <p className="text-xs text-muted-foreground">{post.timestamp}</p>
                </div>
                <Badge className={getCategoryColor(post.category)}>
                  {post.category}
                </Badge>
              </div>
              
              <h3 className="mb-2">{post.title}</h3>
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{post.content}</p>
              
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <ThumbsUp className="w-4 h-4" />
                  <span>{post.likes}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MessageCircle className="w-4 h-4" />
                  <span>{post.comments}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}