'use client';

import { useRequireAuth } from '@/lib/auth';
import { MentorSidebar } from '@/components/mentor-sidebar';

export default function MentorLayout({ children }: { children: React.ReactNode }) {
  const { role, isLoading } = useRequireAuth();

  if (isLoading || !role) {
    return (
      <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </main>
    );
  }

  return (
    <div className="flex">
      <MentorSidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-5xl px-6 py-8 lg:px-8">
          {children}
        </div>
      </main>
    </div>
  );
}
