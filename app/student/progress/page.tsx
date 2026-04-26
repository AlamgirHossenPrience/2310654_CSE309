'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { ArrowRight, RotateCcw, Trophy, Target } from 'lucide-react';

interface Skill {
  name: string;
  completed: boolean;
  completedAt: string | null;
}

interface ProgressData {
  careerTitle: string;
  skills: Skill[];
}

const STORAGE_KEY = 'progressData';

export default function StudentProgress() {
  const [data, setData] = useState<ProgressData | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setData(JSON.parse(stored));
      } catch {
        // ignore
      }
    }
  }, []);

  const save = (updated: ProgressData) => {
    setData(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const toggleSkill = (index: number) => {
    if (!data) return;
    const skills = [...data.skills];
    if (skills[index].completed) {
      skills[index] = { ...skills[index], completed: false, completedAt: null };
    } else {
      skills[index] = {
        ...skills[index],
        completed: true,
        completedAt: new Date().toLocaleDateString(),
      };
    }
    save({ ...data, skills });
  };

  const resetProgress = () => {
    if (!data) return;
    save({
      ...data,
      skills: data.skills.map((s) => ({
        ...s,
        completed: false,
        completedAt: null,
      })),
    });
  };

  if (!data || data.skills.length === 0) {
    return (
      <div className="py-12 text-center">
        <Target className="mx-auto h-10 w-10 text-muted-foreground" />
        <h1 className="mt-4 text-xl font-bold text-foreground">Progress Tracker</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          No skills tracked yet. Go to Career page and add skills.
        </p>
        <Link href="/student/careers">
          <Button className="mt-4 gap-1.5">
            View Careers
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </div>
    );
  }

  const total = data.skills.length;
  const completedCount = data.skills.filter((s) => s.completed).length;
  const remaining = total - completedCount;
  const percent = Math.round((completedCount / total) * 100);

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <section>
        <h1 className="text-xl font-bold text-foreground">Progress Tracker</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Tracking Career: {data.careerTitle}
        </p>
      </section>

      <section>
        <Card>
          <CardContent className="divide-y p-0">
            {data.skills.map((skill, i) => (
              <label
                key={skill.name}
                className="flex cursor-pointer items-center gap-3 px-5 py-3.5 transition-colors hover:bg-muted/50"
              >
                <Checkbox
                  checked={skill.completed}
                  onCheckedChange={() => toggleSkill(i)}
                />
                <span
                  className={`flex-1 text-sm font-medium ${
                    skill.completed
                      ? 'text-emerald-600 line-through dark:text-emerald-400'
                      : 'text-foreground'
                  }`}
                >
                  {skill.name}
                </span>
                <span
                  className={`text-xs font-medium ${
                    skill.completed
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-muted-foreground'
                  }`}
                >
                  {skill.completed ? 'Completed' : 'Pending'}
                </span>
              </label>
            ))}
          </CardContent>
        </Card>
      </section>

      <section>
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-foreground">{total}</p>
                <p className="text-xs text-muted-foreground">Total Skills</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  {completedCount}
                </p>
                <p className="text-xs text-muted-foreground">Completed</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{remaining}</p>
                <p className="text-xs text-muted-foreground">Remaining</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <section>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">Progress</p>
              <p className="text-sm font-bold text-foreground">{percent}%</p>
            </div>
            <Progress value={percent} className="mt-3" />
          </CardContent>
        </Card>
      </section>

      {percent === 100 && (
        <section>
          <Card className="border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/30">
            <CardContent className="flex items-center gap-3 p-5">
              <Trophy className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
                Congratulations! You have completed all required skills.
              </p>
            </CardContent>
          </Card>
        </section>
      )}

      <section>
        <Button variant="outline" className="gap-1.5" onClick={resetProgress}>
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Progress
        </Button>
      </section>
    </div>
  );
}
