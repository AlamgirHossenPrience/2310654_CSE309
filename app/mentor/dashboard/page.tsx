'use client';

import { useAuth } from '@/lib/auth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Calendar, Star, Clock } from 'lucide-react';

export default function MentorDashboard() {
  const { email } = useAuth();

  const stats = [
    { label: 'Active Students', value: '24', icon: Users },
    { label: 'Sessions Today', value: '5', icon: Calendar },
    { label: 'Rating', value: '4.9', icon: Star },
    { label: 'Hours This Week', value: '18', icon: Clock },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Dashboard
        </h1>
        <p className="mt-1 text-muted-foreground">
          Welcome back, {email}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Today&apos;s Schedule</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { student: 'Alex Johnson', topic: 'Data Structures', time: '10:00 AM' },
                { student: 'Maria Garcia', topic: 'Algorithms', time: '11:30 AM' },
                { student: 'David Kim', topic: 'System Design', time: '2:00 PM' },
                { student: 'Emma Wilson', topic: 'Machine Learning', time: '3:30 PM' },
                { student: 'Ryan Patel', topic: 'Web Development', time: '5:00 PM' },
              ].map((session) => (
                <div
                  key={session.time}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div>
                    <p className="text-sm font-medium">{session.topic}</p>
                    <p className="text-xs text-muted-foreground">with {session.student}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{session.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Student Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { student: 'Sophie Lee', topic: 'React Patterns', urgency: 'High' },
                { student: 'James Brown', topic: 'SQL Optimization', urgency: 'Medium' },
                { student: 'Lily Chen', topic: 'Python Basics', urgency: 'Low' },
              ].map((request) => (
                <div
                  key={request.student}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div>
                    <p className="text-sm font-medium">{request.topic}</p>
                    <p className="text-xs text-muted-foreground">from {request.student}</p>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      request.urgency === 'High'
                        ? 'bg-destructive/10 text-destructive'
                        : request.urgency === 'Medium'
                        ? 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400'
                        : 'bg-primary/10 text-primary'
                    }`}
                  >
                    {request.urgency}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
