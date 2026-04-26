'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { cn } from '@/lib/utils';
import { CircleHelp as HelpCircle, LogOut } from 'lucide-react';

const navItems = [
  { href: '/mentor/questions', label: 'Questions', icon: HelpCircle },
];

export function MentorSidebar() {
  const pathname = usePathname();
  const { logout, email } = useAuth();

  return (
    <aside className="flex h-[calc(100vh-4rem)] w-64 flex-col border-r border-border bg-card">
      <Link href="/" className="flex items-center gap-3 border-b border-border px-6 py-5 transition-colors hover:bg-accent">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <HelpCircle className="h-4 w-4" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-foreground">Career Navigation Platform</p>
          <p className="truncate text-xs text-muted-foreground">{email}</p>
        </div>
      </Link>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-3">
        <button
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <LogOut className="h-4 w-4" />
          Sign out
        </button>
      </div>
    </aside>
  );
}
