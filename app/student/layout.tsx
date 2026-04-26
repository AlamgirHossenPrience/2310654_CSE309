'use client';

import { useRequireAuth } from '@/lib/auth';
import { StudentSidebar } from '@/components/student-sidebar';

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  const { role, isLoading } = useRequireAuth();

  if (isLoading || !role) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <StudentSidebar />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {children}
      </main>
    </div>
  );
}
