'use client';

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { User, Briefcase, ChartBar as BarChart3, CircleHelp as HelpCircle } from 'lucide-react';

const quickActions = [
  {
    title: 'Complete Profile',
    description: 'Fill in your details to get better recommendations',
    href: '/student/profile',
    icon: User,
  },
  {
    title: 'View Career Suggestions',
    description: 'Explore careers matched to your skills and interests',
    href: '/student/careers',
    icon: Briefcase,
  },
  {
    title: 'Track Your Skills',
    description: 'Monitor your progress and identify skill gaps',
    href: '/student/progress',
    icon: BarChart3,
  },
  {
    title: 'Ask a Question',
    description: 'Get answers from experienced mentors',
    href: '/student/questions',
    icon: HelpCircle,
  },
];

const infoBlocks = [
  {
    title: 'Career Suggestions',
    description: 'Get careers based on your department and interests',
  },
  {
    title: 'Skill Gap',
    description: 'See what skills you need',
  },
  {
    title: 'Mentorship',
    description: 'Ask mentors your questions',
  },
];

export default function StudentDashboard() {
  return (
    <div className="space-y-8">
      <div className="rounded-lg border bg-card p-6">
        <h1 className="text-xl font-bold text-foreground">Welcome, Student</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Use this platform to explore careers, track skills, and get mentorship.
        </p>
      </div>

      <div>
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Quick Actions
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {quickActions.map((action) => (
            <Link key={action.href} href={action.href}>
              <Card className="h-full transition-colors hover:border-primary/40 hover:bg-muted/30">
                <CardContent className="flex items-start gap-4 p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <action.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{action.title}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{action.description}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          How It Works
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {infoBlocks.map((block) => (
            <div key={block.title} className="rounded-lg border bg-card p-5">
              <p className="text-sm font-semibold text-foreground">{block.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">{block.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
