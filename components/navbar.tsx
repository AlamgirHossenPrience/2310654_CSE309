'use client';

import Link from 'next/link';
import { useAuth } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { LogOut, GraduationCap, Users } from 'lucide-react';

export function Navbar() {
  const { role, email, logout, isLoading } = useAuth();

  return (
    <nav className="border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="text-lg font-bold text-foreground">
            Career Navigation Platform
          </Link>

          <div className="flex items-center space-x-4">
            {isLoading ? (
              <div className="h-4 w-20 animate-pulse rounded bg-muted" />
            ) : role ? (
              <>
                <Link
                  href={`/${role}/dashboard`}
                  className="flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  {role === 'student' ? (
                    <GraduationCap className="h-4 w-4" />
                  ) : (
                    <Users className="h-4 w-4" />
                  )}
                  Dashboard
                </Link>
                <span className="hidden text-sm text-muted-foreground sm:inline">
                  {email}
                </span>
                <Button variant="ghost" size="sm" onClick={logout}>
                  <LogOut className="mr-1.5 h-4 w-4" />
                  Sign out
                </Button>
              </>
            ) : (
              <Link
                href="/login"
                className="rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                Sign in
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
