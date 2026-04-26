'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Send } from 'lucide-react';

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

export default function QuestionDetailPage() {
  const params = useParams();
  const [question, setQuestion] = useState<Question | null>(null);
  const [comment, setComment] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const questions: Question[] = JSON.parse(stored);
        const found = questions.find((q) => q.id === params.id);
        setQuestion(found || null);
      } catch {
        // ignore
      }
    }
  }, [params.id]);

  const handleAddComment = () => {
    if (!comment.trim() || !question) return;

    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return;

    try {
      const questions: Question[] = JSON.parse(stored);
      const idx = questions.findIndex((q) => q.id === params.id);
      if (idx === -1) return;

      questions[idx].comments = [...(questions[idx].comments || []), comment.trim()];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(questions));
      setQuestion({ ...questions[idx] });
      setComment('');
    } catch {
      // ignore
    }
  };

  if (!question) {
    return (
      <div className="py-12 text-center">
        <h1 className="text-xl font-bold text-foreground">Question not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The question you are looking for does not exist.
        </p>
        <Link href="/student/questions">
          <Button variant="outline" className="mt-4 gap-1.5">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Questions
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link href="/student/questions">
        <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground">
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Questions
        </Button>
      </Link>

      <section>
        <div className="flex items-start justify-between gap-3">
          <h1 className="text-xl font-bold text-foreground">{question.title}</h1>
          <Badge
            variant={question.status === 'Answered' ? 'default' : 'outline'}
            className="shrink-0 text-xs"
          >
            {question.status}
          </Badge>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{question.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {question.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </section>

      <section>
        {question.status === 'Answered' && question.answer ? (
          <Card>
            <CardContent className="p-6">
              <p className="text-xs font-medium text-muted-foreground">
                Answered by {question.mentorName}
              </p>
              <p className="mt-2 text-sm text-foreground">{question.answer}</p>
            </CardContent>
          </Card>
        ) : (
          <p className="text-sm text-muted-foreground">Awaiting mentor response</p>
        )}
      </section>

      <section>
        <h2 className="mb-3 text-sm font-semibold text-foreground">Follow-up</h2>
        <div className="flex gap-2">
          <Input
            placeholder="Add follow-up comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAddComment();
            }}
          />
          <Button size="icon" onClick={handleAddComment} disabled={!comment.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
        {question.comments && question.comments.length > 0 && (
          <div className="mt-4 space-y-2">
            {question.comments.map((c, i) => (
              <Card key={i}>
                <CardContent className="p-4">
                  <p className="text-sm text-foreground">{c}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
