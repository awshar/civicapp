import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { ArrowLeft, Send, Search, Phone, Video, MoreVertical, Shield, Lock } from 'lucide-react';

interface ChatScreenProps {
  onBack: () => void;
}

export function ChatScreen({ onBack }: ChatScreenProps) {
  const [selectedChat, setSelectedChat] = useState<any>(null);
  const [message, setMessage] = useState('');

  const conversations = [
    {
      id: 1,
      name: 'Priya Sharma',
      lastMessage: 'Thanks for organizing the community meeting!',
      time: '2 min ago',
      unread: 2,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
      online: true,
    },
    {
      id: 2,
      name: 'Rajesh Kumar',
      lastMessage: 'Can you help with the infrastructure project?',
      time: '15 min ago',
      unread: 0,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      online: false,
    },
    {
      id: 3,
      name: 'Community Group',
      lastMessage: 'New event posted for next weekend',
      time: '1 hour ago',
      unread: 5,
      avatar: null,
      online: false,
      isGroup: true,
    },
    {
      id: 4,
      name: 'Anita Patel',
      lastMessage: 'The education workshop was great!',
      time: '3 hours ago',
      unread: 0,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      online: true,
    },
    {
      id: 5,
      name: 'Delhi Volunteers',
      lastMessage: 'Meeting tomorrow at 10 AM',
      time: 'Yesterday',
      unread: 1,
      avatar: null,
      online: false,
      isGroup: true,
    },
  ];

  const messages = [
    {
      id: 1,
      text: 'Hi! Thanks for joining our community initiative.',
      sender: 'other',
      time: '10:30 AM',
    },
    {
      id: 2,
      text: 'Happy to be part of this! How can I help?',
      sender: 'me',
      time: '10:32 AM',
    },
    {
      id: 3,
      text: 'We have a community clean-up drive this weekend. Would you like to volunteer?',
      sender: 'other',
      time: '10:35 AM',
    },
    {
      id: 4,
      text: 'Absolutely! Count me in. What time and location?',
      sender: 'me',
      time: '10:36 AM',
    },
    {
      id: 5,
      text: 'Great! Saturday 8 AM at Lodhi Gardens. Please bring gloves if you have them.',
      sender: 'other',
      time: '10:38 AM',
    },
  ];

  const handleSendMessage = () => {
    if (message.trim()) {
      // Add message logic here
      setMessage('');
    }
  };

  if (selectedChat) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        {/* Chat Header */}
        <div className="bg-white border-b px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm" onClick={() => setSelectedChat(null)}>
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <Avatar className="w-10 h-10">
                <AvatarImage src={selectedChat.avatar} />
                <AvatarFallback>{selectedChat.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-base">{selectedChat.name}</h2>
                <p className="text-xs text-muted-foreground">
                  {selectedChat.online ? 'Online' : 'Last seen 2 hours ago'}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm">
                <Phone className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm">
                <Video className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm">
                <MoreVertical className="w-5 h-5" />
              </Button>
            </div>
          </div>
          
          {/* End-to-End Encryption Indicator */}
          <div className="flex items-center justify-center mt-2 py-2 bg-green-50 rounded-lg border border-green-100">
            <Lock className="w-3 h-3 text-green-600 mr-1" />
            <span className="text-xs text-green-700 font-medium">End-to-End Encrypted</span>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 space-y-4 overflow-y-auto">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[70%] p-3 rounded-lg ${
                  msg.sender === 'me'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}
              >
                <p className="text-sm">{msg.text}</p>
                <div className="flex items-center justify-between mt-1">
                  <p className={`text-xs ${
                    msg.sender === 'me' ? 'text-blue-100' : 'text-gray-500'
                  }`}>
                    {msg.time}
                  </p>
                  <Lock className={`w-3 h-3 ml-2 ${
                    msg.sender === 'me' ? 'text-blue-200' : 'text-gray-400'
                  }`} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="bg-white border-t p-4">
          <div className="flex items-center space-x-2">
            <Input
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-1"
            />
            <Button onClick={handleSendMessage} disabled={!message.trim()}>
              <Send className="w-4 h-4" />
            </Button>
          </div>
          
          {/* Encryption Notice at Bottom */}
          <div className="flex items-center justify-center mt-2">
            <Shield className="w-3 h-3 text-gray-400 mr-1" />
            <span className="text-xs text-gray-500">Messages are end-to-end encrypted</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b px-4 py-3 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-lg">Messages</h1>
          </div>
          <Button variant="ghost" size="sm">
            <Search className="w-5 h-5" />
          </Button>
        </div>
        
        {/* Global Encryption Notice */}
        <div className="flex items-center justify-center py-2 bg-blue-50 rounded-lg border border-blue-100">
          <Shield className="w-4 h-4 text-blue-600 mr-2" />
          <span className="text-sm text-blue-700 font-medium">All conversations are End-to-End Encrypted</span>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search conversations..." className="pl-9" />
        </div>

        {/* Conversations */}
        <div className="space-y-2">
          {conversations.map((conversation) => (
            <Card 
              key={conversation.id}
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => setSelectedChat(conversation)}
            >
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={conversation.avatar} />
                      <AvatarFallback>
                        {conversation.isGroup ? 'G' : conversation.name[0]}
                      </AvatarFallback>
                    </Avatar>
                    {conversation.online && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-medium truncate">{conversation.name}</h3>
                        <Lock className="w-3 h-3 text-green-600" />
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-muted-foreground">{conversation.time}</span>
                        {conversation.unread > 0 && (
                          <Badge variant="destructive" className="text-xs">
                            {conversation.unread}
                          </Badge>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
                      {conversation.lastMessage}
                    </p>
                    <div className="flex items-center mt-1">
                      <span className="text-xs text-green-600 font-medium">End-to-End Encrypted</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}