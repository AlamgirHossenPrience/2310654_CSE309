'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CircleCheck as CheckCircle2, Circle as XCircle } from 'lucide-react';

interface StudentProfile {
  department: string;
  cgpa: string;
  skills: string;
  interests: string;
}

const STORAGE_KEY = 'studentProfile';

export default function StudentProfilePage() {
  const [form, setForm] = useState<StudentProfile>({
    department: '',
    cgpa: '',
    skills: '',
    interests: '',
  });
  const [errors, setErrors] = useState<{ department?: string }>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setForm(JSON.parse(stored));
      } catch {
        // ignore invalid data
      }
    }
  }, []);

  const isComplete = form.department.trim() !== '';

  const handleChange = (field: keyof StudentProfile, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field === 'department') {
      setErrors((prev) => ({ ...prev, department: undefined }));
    }
    setSaved(false);
  };

  const handleSave = () => {
    const newErrors: { department?: string } = {};
    if (!form.department.trim()) {
      newErrors.department = 'Department is required';
    }
    setErrors(newErrors);

    if (newErrors.department) return;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
    setSaved(true);
  };

  return (
    <div className="mx-auto max-w-lg">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Profile</h1>
          <p className="mt-0.5 text-sm text-muted-foreground">Fill in your academic details</p>
        </div>
        <Badge
          variant={isComplete ? 'default' : 'outline'}
          className="gap-1.5"
        >
          {isComplete ? (
            <>
              <CheckCircle2 className="h-3 w-3" />
              Completed
            </>
          ) : (
            <>
              <XCircle className="h-3 w-3" />
              Incomplete
            </>
          )}
        </Badge>
      </div>

      <Card>
        <CardContent className="space-y-5 p-6">
          <div className="space-y-2">
            <Label htmlFor="department">
              Department <span className="text-destructive">*</span>
            </Label>
            <Input
              id="department"
              placeholder="e.g. Computer Science"
              value={form.department}
              onChange={(e) => handleChange('department', e.target.value)}
              aria-invalid={!!errors.department}
            />
            {errors.department && (
              <p className="text-xs text-destructive">{errors.department}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="cgpa">CGPA</Label>
            <Input
              id="cgpa"
              type="number"
              step="0.01"
              min="0"
              max="10"
              placeholder="e.g. 8.5"
              value={form.cgpa}
              onChange={(e) => handleChange('cgpa', e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="skills">Skills</Label>
            <Input
              id="skills"
              placeholder="e.g. Python, React, SQL"
              value={form.skills}
              onChange={(e) => handleChange('skills', e.target.value)}
            />
            <p className="text-xs text-muted-foreground">Comma separated</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="interests">Interests</Label>
            <Input
              id="interests"
              placeholder="e.g. Machine Learning, Web Development"
              value={form.interests}
              onChange={(e) => handleChange('interests', e.target.value)}
            />
            <p className="text-xs text-muted-foreground">Comma separated</p>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <Button onClick={handleSave}>Save Profile</Button>
            {saved && (
              <span className="text-sm text-emerald-600">Profile saved</span>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
