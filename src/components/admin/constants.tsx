export const dashboardStats = {
  totalMembers: 1247,
  activeVolunteers: 89,
  todayAttendance: 156,
  monthlyDonations: 45600,
  openIssues: 23,
  eventsThisMonth: 8,
  sentimentScore: 82,
  engagementRate: 76,
};

export const recentEvents = [
  {
    id: 1,
    title: 'Community Town Hall',
    date: 'Today, 6:00 PM',
    attendees: 156,
    capacity: 200,
    status: 'ongoing',
  },
  {
    id: 2,
    title: 'Healthcare Initiative Launch',
    date: 'Tomorrow, 10:00 AM',
    attendees: 89,
    capacity: 150,
    status: 'upcoming',
  },
  {
    id: 3,
    title: 'Youth Leadership Workshop',
    date: 'Dec 15, 2:00 PM',
    attendees: 45,
    capacity: 60,
    status: 'upcoming',
  },
];

export const topVolunteers = [
  {
    name: 'Sarah Johnson',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
    tasksCompleted: 47,
    score: 2850,
    trend: '+12%',
  },
  {
    name: 'Michael Chen',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
    tasksCompleted: 42,
    score: 2650,
    trend: '+8%',
  },
  {
    name: 'Emily Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
    tasksCompleted: 38,
    score: 2400,
    trend: '+5%',
  },
];

export const issueReports = [
  {
    id: 1,
    title: 'Pothole on Main Street',
    category: 'Infrastructure',
    priority: 'high',
    status: 'in_progress',
    reportedBy: 'John Doe',
    reportedAt: '2 hours ago',
  },
  {
    id: 2,
    title: 'Street Light Not Working',
    category: 'Public Safety',
    priority: 'medium',
    status: 'pending',
    reportedBy: 'Jane Smith',
    reportedAt: '5 hours ago',
  },
  {
    id: 3,
    title: 'Water Supply Issue',
    category: 'Utilities',
    priority: 'high',
    status: 'resolved',
    reportedBy: 'Mike Johnson',
    reportedAt: '1 day ago',
  },
];

export const aiInsights = [
  {
    title: 'Sentiment Analysis',
    value: '82% Positive',
    trend: '+5%',
    description: 'Community sentiment has improved this month',
  },
  {
    title: 'Engagement Prediction',
    value: '76% Likely',
    trend: '+12%',
    description: 'Predicted turnout for upcoming events',
  },
  {
    title: 'Issue Resolution',
    value: '3.2 days',
    trend: '-15%',
    description: 'Average time to resolve reported issues',
  },
];