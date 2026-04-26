'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface Question {
  id: string;
  title: string;
  description: string;
  tags: string[];
  status: 'Answered' | 'Awaiting Answer';
  answer: string;
  mentorName: string;
  comments: string[];
}

const STORAGE_KEY = 'questions';

type FilterOption = 'all' | 'Awaiting Answer' | 'Answered';

export default function MentorQuestions() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [filter, setFilter] = useState<FilterOption>('all');

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setQuestions(JSON.parse(stored));
      } catch {
        // ignore
      }
    }
  }, []);

  const total = questions.length;
  const unanswered = questions.filter((q) => q.status === 'Awaiting Answer').length;

  const filtered =
    filter === 'all' ? questions : questions.filter((q) => q.status === filter);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <section>
        <h1 className="text-xl font-bold text-foreground">Student Questions</h1>
        <div className="mt-2 flex items-center gap-4 text-sm text-muted-foreground">
          <span>{total} Total</span>
          <span>{unanswered} Unanswered</span>
        </div>
      </section>

      <section>
        <Select value={filter} onValueChange={(v) => setFilter(v as FilterOption)}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="Awaiting Answer">Awaiting Answer</SelectItem>
            <SelectItem value="Answered">Answered</SelectItem>
          </SelectContent>
        </Select>
      </section>

      <section className="space-y-3">
        {filtered.map((q) => (
          <Link key={q.id} href={`/mentor/questions/${q.id}`}>
            <Card
              className={`transition-colors hover:bg-muted/50 ${
                q.status === 'Awaiting Answer' ? 'border-amber-300 bg-amber-50/50 dark:bg-amber-950/20' : ''
              }`}
            >
              <CardContent className="flex items-center justify-between gap-3 p-5">
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-foreground">{q.title}</h3>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {q.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                <Badge
                  variant={q.status === 'Answered' ? 'default' : 'outline'}
                  className="shrink-0 text-xs"
                >
                  {q.status}
                </Badge>
              </CardContent>
            </Card>
          </Link>
        ))}
        {filtered.length === 0 && (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No questions found.
          </p>
        )}
      </section>
    </div>
  );
}
