'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';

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

const defaultQuestions: Question[] = [
  {
    id: '1',
    title: 'How do I become a Software Engineer?',
    description: 'I am a CSE student. What skills should I focus on?',
    tags: ['Software Engineering'],
    status: 'Answered',
    answer: 'Focus on Data Structures, Algorithms, and build real projects.',
    mentorName: 'Rahim Ahmed',
    comments: [],
  },
  {
    id: '2',
    title: 'Is Data Analysis a good career in Bangladesh?',
    description: 'I am interested in data but not sure about job opportunities.',
    tags: ['Data Analysis'],
    status: 'Awaiting Answer',
    answer: '',
    mentorName: '',
    comments: [],
  },
];

export default function StudentQuestions() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setQuestions(JSON.parse(stored));
      } catch {
        setQuestions(defaultQuestions);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultQuestions));
      }
    } else {
      setQuestions(defaultQuestions);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultQuestions));
    }
  }, []);

  const handleSubmit = () => {
    if (!title.trim()) return;

    const newQuestion: Question = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      tags: tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      status: 'Awaiting Answer',
      answer: '',
      mentorName: '',
      comments: [],
    };

    const updated = [newQuestion, ...questions];
    setQuestions(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setTitle('');
    setDescription('');
    setTags('');
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">Questions</h1>
      </div>

      <section>
        <Card>
          <CardContent className="space-y-4 p-6">
            <div className="space-y-2">
              <Label htmlFor="q-title">Title</Label>
              <Input
                id="q-title"
                placeholder="e.g. How do I prepare for interviews?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="q-desc">Description</Label>
              <Textarea
                id="q-desc"
                placeholder="Describe your question in detail"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="q-tags">Tags</Label>
              <Input
                id="q-tags"
                placeholder="e.g. Software Engineering, Career"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">Comma separated</p>
            </div>
            <Button onClick={handleSubmit} disabled={!title.trim()}>
              Submit Question
            </Button>
          </CardContent>
        </Card>
      </section>

      <section className="space-y-3">
        {questions.map((q) => (
          <Link key={q.id} href={`/student/questions/${q.id}`}>
            <Card className="transition-colors hover:bg-muted/50">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-foreground">{q.title}</h3>
                    <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">
                      {q.description}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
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
                </div>
                {q.status === 'Answered' && q.mentorName && (
                  <p className="mt-2 text-xs text-muted-foreground">
                    Answered by {q.mentorName}
                  </p>
                )}
              </CardContent>
            </Card>
          </Link>
        ))}
        {questions.length === 0 && (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No questions yet. Ask one above.
          </p>
        )}
      </section>
    </div>
  );
}
