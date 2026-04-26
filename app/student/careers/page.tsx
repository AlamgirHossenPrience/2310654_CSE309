'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Briefcase, ArrowRight } from 'lucide-react';

interface StudentProfile {
  department: string;
  cgpa: string;
  skills: string;
  interests: string;
}

interface Career {
  id: string;
  title: string;
  description: string;
  requiredSkills: string[];
  departments: string[];
  interests: string[];
}

const careers: Career[] = [
  {
    id: 'software-engineer',
    title: 'Software Engineer',
    description: 'Develops software applications and systems',
    requiredSkills: ['JavaScript', 'React', 'Node.js'],
    departments: ['CSE'],
    interests: ['Programming', 'Development'],
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    description: 'Analyzes data to support decision making',
    requiredSkills: ['Python', 'Excel', 'SQL'],
    departments: ['CSE', 'BBA'],
    interests: ['Data', 'Analysis'],
  },
  {
    id: 'marketing-manager',
    title: 'Marketing Manager',
    description: 'Manages marketing strategies and campaigns',
    requiredSkills: ['Communication', 'SEO', 'Content Writing'],
    departments: ['BBA'],
    interests: ['Marketing', 'Business'],
  },
];

function getMatches(profile: StudentProfile) {
  const userDept = profile.department.trim().toLowerCase();
  const userInterests = profile.interests
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);

  const best: Career[] = [];
  const alternative: Career[] = [];

  for (const career of careers) {
    const deptMatch = career.departments.some(
      (d) => d.toLowerCase() === userDept
    );
    const interestMatch = career.interests.some((i) =>
      userInterests.includes(i.toLowerCase())
    );

    if (deptMatch && interestMatch) {
      best.push(career);
    } else if (deptMatch) {
      alternative.push(career);
    }
  }

  return { best, alternative };
}

export default function StudentCareers() {
  const [profile, setProfile] = useState<StudentProfile | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('studentProfile');
    if (stored) {
      try {
        setProfile(JSON.parse(stored));
      } catch {
        // ignore
      }
    }
  }, []);

  if (!profile || !profile.department.trim()) {
    return (
      <div className="py-12 text-center">
        <Briefcase className="mx-auto h-10 w-10 text-muted-foreground" />
        <h1 className="mt-4 text-xl font-bold text-foreground">Career Suggestions</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Please complete your profile first
        </p>
        <Link href="/student/profile">
          <Button className="mt-4">Complete Profile</Button>
        </Link>
      </div>
    );
  }

  const { best, alternative } = getMatches(profile);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-xl font-bold text-foreground">Career Suggestions</h1>
      </div>

      <section>
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Best Matches
        </h2>
        {best.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {best.map((career) => (
              <Card key={career.id}>
                <CardContent className="space-y-3 p-5">
                  <h3 className="text-base font-semibold text-foreground">{career.title}</h3>
                  <p className="text-sm text-muted-foreground">{career.description}</p>
                  <Link href={`/student/careers/${career.id}`}>
                    <Button variant="outline" size="sm" className="gap-1.5">
                      View Details
                      <ArrowRight className="h-3 w-3" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            No careers match both your department and interests. Try updating your profile.
          </p>
        )}
      </section>

      <section>
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Alternative Options
        </h2>
        {alternative.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {alternative.map((career) => (
              <Card key={career.id}>
                <CardContent className="space-y-3 p-5">
                  <h3 className="text-base font-semibold text-foreground">{career.title}</h3>
                  <p className="text-sm text-muted-foreground">{career.description}</p>
                  <Link href={`/student/careers/${career.id}`}>
                    <Button variant="outline" size="sm" className="gap-1.5">
                      View Details
                      <ArrowRight className="h-3 w-3" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            No alternative matches found for your department.
          </p>
        )}
      </section>
    </div>
  );
}
