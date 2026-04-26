'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, CircleCheck as CheckCircle2, Circle as XCircle, List } from 'lucide-react';

interface Career {
  id: string;
  title: string;
  description: string;
  requiredSkills: string[];
  departments: string[];
  interests: string[];
}

interface StudentProfile {
  department: string;
  cgpa: string;
  skills: string;
  interests: string;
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

export default function CareerDetailPage() {
  const params = useParams();
  const career = careers.find((c) => c.id === params.id);
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [saved, setSaved] = useState(false);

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

  if (!career) {
    return (
      <div className="py-12 text-center">
        <h1 className="text-xl font-bold text-foreground">Career not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The career you are looking for does not exist.
        </p>
        <Link href="/student/careers">
          <Button variant="outline" className="mt-4 gap-1.5">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Careers
          </Button>
        </Link>
      </div>
    );
  }

  const studentSkills = profile?.skills
    ? profile.skills
        .split(',')
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean)
    : [];

  const skillsYouHave = career.requiredSkills.filter((s) =>
    studentSkills.includes(s.toLowerCase())
  );
  const missingSkills = career.requiredSkills.filter(
    (s) => !studentSkills.includes(s.toLowerCase())
  );

  const handleTrackMissing = () => {
    const progressData = {
      careerTitle: career.title,
      skills: missingSkills.map((name) => ({
        name,
        completed: false,
        completedAt: null,
      })),
    };
    localStorage.setItem('progressData', JSON.stringify(progressData));
    setSaved(true);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link href="/student/careers">
        <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground">
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Careers
        </Button>
      </Link>

      <section>
        <h1 className="text-xl font-bold text-foreground">{career.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{career.description}</p>
        <div className="mt-4">
          <h2 className="mb-2 text-sm font-semibold text-foreground">Required Skills</h2>
          <ul className="list-disc pl-5 space-y-1">
            {career.requiredSkills.map((skill) => (
              <li key={skill} className="text-sm text-muted-foreground">{skill}</li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Skill Gap Analysis
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="p-5">
              <div className="mb-3 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <h3 className="text-sm font-semibold text-foreground">Skills You Have</h3>
              </div>
              {skillsYouHave.length > 0 ? (
                <ul className="space-y-1.5">
                  {skillsYouHave.map((skill) => (
                    <li key={skill} className="text-sm text-muted-foreground">{skill}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">None matched</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <div className="mb-3 flex items-center gap-2">
                <XCircle className="h-4 w-4 text-destructive" />
                <h3 className="text-sm font-semibold text-foreground">Missing Skills</h3>
              </div>
              {missingSkills.length > 0 ? (
                <ul className="space-y-1.5">
                  {missingSkills.map((skill) => (
                    <li key={skill} className="text-sm text-muted-foreground">{skill}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">None -- you have them all!</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <div className="mb-3 flex items-center gap-2">
                <List className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">All Required Skills</h3>
              </div>
              <ul className="space-y-1.5">
                {career.requiredSkills.map((skill) => (
                  <li key={skill} className="text-sm text-muted-foreground">{skill}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      <section>
        <Button onClick={handleTrackMissing} disabled={missingSkills.length === 0}>
          Track Missing Skills
        </Button>
        {saved && (
          <span className="ml-3 text-sm text-emerald-600">Saved to progress tracker</span>
        )}
      </section>
    </div>
  );
}
