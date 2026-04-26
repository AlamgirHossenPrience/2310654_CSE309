'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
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

function updateQuestion(id: string, patch: Partial<Question>): Question[] | null {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return null;
  try {
    const questions: Question[] = JSON.parse(stored);
    const idx = questions.findIndex((q) => q.id === id);
    if (idx === -1) return null;
    Object.assign(questions[idx], patch);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(questions));
    return questions;
  } catch {
    return null;
  }
}

export default function MentorQuestionDetailPage() {
  const params = useParams();
  const [question, setQuestion] = useState<Question | null>(null);
  const [answer, setAnswer] = useState('');
  const [editing, setEditing] = useState(false);
  const [reply, setReply] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const questions: Question[] = JSON.parse(stored);
        setQuestion(questions.find((q) => q.id === params.id) || null);
      } catch {
        // ignore
      }
    }
  }, [params.id]);

  const handleSubmitAnswer = () => {
    if (!answer.trim()) return;
    const result = updateQuestion(params.id as string, {
      status: 'Answered',
      answer: answer.trim(),
      mentorName: 'Mentor',
    });
    if (result) {
      const updated = result.find((q) => q.id === params.id) || null;
      setQuestion(updated);
      setAnswer('');
      setEditing(false);
    }
  };

  const handleEditAnswer = () => {
    setAnswer(question?.answer || '');
    setEditing(true);
  };

  const handleSaveEdit = () => {
    if (!answer.trim()) return;
    const result = updateQuestion(params.id as string, { answer: answer.trim() });
    if (result) {
      const updated = result.find((q) => q.id === params.id) || null;
      setQuestion(updated);
      setAnswer('');
      setEditing(false);
    }
  };

  const handleReply = () => {
    if (!reply.trim() || !question) return;
    const newComments = [...(question.comments || []), reply.trim()];
    const result = updateQuestion(params.id as string, { comments: newComments });
    if (result) {
      const updated = result.find((q) => q.id === params.id) || null;
      setQuestion(updated);
      setReply('');
    }
  };

  if (!question) {
    return (
      <div className="py-12 text-center">
        <h1 className="text-xl font-bold text-foreground">Question not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The question you are looking for does not exist.
        </p>
        <Link href="/mentor/questions">
          <Button variant="outline" className="mt-4 gap-1.5">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Questions
          </Button>
        </Link>
      </div>
    );
  }

  const hasAnswer = question.status === 'Answered' && question.answer;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link href="/mentor/questions">
        <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground">
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Questions
        </Button>
      </Link>

      <section>
        <h1 className="text-xl font-bold text-foreground">{question.title}</h1>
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
        {!hasAnswer || editing ? (
          <Card>
            <CardContent className="space-y-4 p-6">
              <Textarea
                placeholder="Write your answer"
                value={editing ? answer : answer}
                onChange={(e) => setAnswer(e.target.value)}
                rows={5}
              />
              <Button onClick={editing ? handleSaveEdit : handleSubmitAnswer} disabled={!answer.trim()}>
                {editing ? 'Save Answer' : 'Submit Answer'}
              </Button>
              {editing && (
                <Button variant="outline" className="ml-2" onClick={() => { setEditing(false); setAnswer(''); }}>
                  Cancel
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="p-6">
              <p className="text-xs font-medium text-muted-foreground">Your Answer</p>
              <p className="mt-2 text-sm text-foreground">{question.answer}</p>
              <Button variant="outline" size="sm" className="mt-4" onClick={handleEditAnswer}>
                Edit Answer
              </Button>
            </CardContent>
          </Card>
        )}
      </section>

      <section>
        <h2 className="mb-3 text-sm font-semibold text-foreground">Comments</h2>
        {question.comments && question.comments.length > 0 && (
          <div className="mb-4 space-y-2">
            {question.comments.map((c, i) => (
              <Card key={i}>
                <CardContent className="p-4">
                  <p className="text-sm text-foreground">{c}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
        <div className="flex gap-2">
          <Input
            placeholder="Reply to student"
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleReply();
            }}
          />
          <Button size="icon" onClick={handleReply} disabled={!reply.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </section>
    </div>
  );
}
