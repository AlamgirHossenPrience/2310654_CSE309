'use client';

import { useAuth } from '@/lib/auth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { User, Mail, Star, BookOpen } from 'lucide-react';

export default function MentorProfile() {
  const { email } = useAuth();
  const initials = email ? email.charAt(0).toUpperCase() : 'M';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Profile</h1>
        <p className="mt-1 text-muted-foreground">Manage your mentor profile and expertise</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardContent className="flex flex-col items-center gap-4 pt-6">
            <Avatar className="h-20 w-20">
              <AvatarFallback className="text-2xl">{initials}</AvatarFallback>
            </Avatar>
            <div className="text-center">
              <p className="text-lg font-semibold">{email}</p>
              <p className="text-sm text-muted-foreground">Mentor</p>
            </div>
            <div className="grid w-full grid-cols-2 gap-3 pt-2">
              <div className="rounded-lg border p-3 text-center">
                <p className="text-lg font-bold">24</p>
                <p className="text-xs text-muted-foreground">Students</p>
              </div>
              <div className="rounded-lg border p-3 text-center">
                <p className="text-lg font-bold">4.9</p>
                <p className="text-xs text-muted-foreground">Rating</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">Professional Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input id="firstName" placeholder="First name" className="pl-9" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" placeholder="Last name" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input id="email" value={email || ''} className="pl-9" readOnly />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="expertise">Expertise</Label>
              <div className="relative">
                <BookOpen className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input id="expertise" placeholder="e.g. Data Structures, System Design" className="pl-9" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <textarea
                id="bio"
                rows={3}
                placeholder="Share your experience and mentoring style..."
                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>
            <Button className="mt-2">Save Changes</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
