import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { ArrowLeft, Vote, Clock, Users, CheckCircle } from 'lucide-react';

interface PollsScreenProps {
  onBack: () => void;
}

export function PollsScreen({ onBack }: PollsScreenProps) {
  const [votedPolls, setVotedPolls] = useState<Record<number, number>>({});

  const polls = [
    {
      id: 1,
      title: 'Priority for Next Quarter Budget',
      description: 'Which area should receive the highest budget allocation?',
      options: [
        { id: 1, text: 'Healthcare Infrastructure', votes: 245 },
        { id: 2, text: 'Education & Schools', votes: 189 },
        { id: 3, text: 'Road & Transportation', votes: 156 },
        { id: 4, text: 'Environmental Projects', votes: 98 },
      ],
      totalVotes: 688,
      endDate: 'Dec 20, 2024',
      status: 'active',
    },
    {
      id: 2,
      title: 'Community Event Timing',
      description: 'What time works best for community gatherings?',
      options: [
        { id: 1, text: 'Morning (9 AM - 12 PM)', votes: 89 },
        { id: 2, text: 'Afternoon (2 PM - 5 PM)', votes: 134 },
        { id: 3, text: 'Evening (6 PM - 9 PM)', votes: 201 },
      ],
      totalVotes: 424,
      endDate: 'Dec 18, 2024',
      status: 'active',
    },
    {
      id: 3,
      title: 'New Park Location',
      description: 'Where should we build the new community park?',
      options: [
        { id: 1, text: 'North District (near schools)', votes: 156 },
        { id: 2, text: 'Central Area (city center)', votes: 234 },
        { id: 3, text: 'South District (residential)', votes: 189 },
      ],
      totalVotes: 579,
      endDate: 'Dec 15, 2024',
      status: 'ended',
      winner: 2,
    },
  ];

  const handleVote = (pollId: number, optionId: number) => {
    if (!votedPolls[pollId]) {
      setVotedPolls(prev => ({ ...prev, [pollId]: optionId }));
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'ended': return 'bg-gray-100 text-gray-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b px-4 py-3 flex items-center sticky top-0 z-10">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-lg ml-2">Polls & Voting</h1>
      </div>

      <div className="p-4 space-y-4">
        {polls.map((poll) => {
          const hasVoted = votedPolls[poll.id] || poll.status === 'ended';
          const userVote = votedPolls[poll.id];

          return (
            <Card key={poll.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-base mb-2">{poll.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">{poll.description}</p>
                  </div>
                  <Badge className={getStatusColor(poll.status)}>
                    {poll.status === 'active' ? 'Active' : 'Ended'}
                  </Badge>
                </div>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    {poll.totalVotes} votes
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    Ends {poll.endDate}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {poll.options.map((option) => {
                  const percentage = (option.votes / poll.totalVotes) * 100;
                  const isSelected = userVote === option.id;
                  const isWinner = poll.status === 'ended' && poll.winner === option.id;

                  return (
                    <div key={option.id} className="space-y-2">
                      <Button
                        variant={hasVoted ? "ghost" : "outline"}
                        className={`w-full justify-between h-auto p-3 ${
                          isSelected ? 'border-primary bg-primary/5' : ''
                        } ${isWinner ? 'border-green-500 bg-green-50' : ''}`}
                        onClick={() => handleVote(poll.id, option.id)}
                        disabled={hasVoted}
                      >
                        <div className="flex items-center">
                          <span>{option.text}</span>
                          {isSelected && <CheckCircle className="w-4 h-4 ml-2 text-primary" />}
                          {isWinner && <CheckCircle className="w-4 h-4 ml-2 text-green-600" />}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {hasVoted ? `${option.votes} (${percentage.toFixed(1)}%)` : ''}
                        </div>
                      </Button>
                      {hasVoted && (
                        <Progress value={percentage} className="h-2" />
                      )}
                    </div>
                  );
                })}

                {!hasVoted && poll.status === 'active' && (
                  <div className="pt-2">
                    <p className="text-sm text-muted-foreground text-center">
                      Select an option to cast your vote
                    </p>
                  </div>
                )}

                {hasVoted && poll.status === 'active' && (
                  <div className="pt-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-sm text-green-800 text-center">
                      ✓ Thank you for voting! Results will be visible after the poll ends.
                    </p>
                  </div>
                )}

                {poll.status === 'ended' && (
                  <div className="pt-2 p-3 bg-gray-50 border border-gray-200 rounded-lg">
                    <p className="text-sm text-gray-800 text-center">
                      Poll ended • Winning option: {poll.options.find(o => o.id === poll.winner)?.text}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}

        {/* Create Poll Button (for volunteers/admins) */}
        <Card className="border-dashed">
          <CardContent className="p-6 text-center">
            <Vote className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
            <h3 className="mb-2">Suggest a Poll</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Have a question for the community? Suggest a new poll topic.
            </p>
            <Button variant="outline">
              Suggest Poll Topic
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}