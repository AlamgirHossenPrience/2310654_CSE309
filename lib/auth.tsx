'use client';

import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';

type Role = 'student' | 'mentor' | null;

interface AuthContextType {
  role: Role;
  email: string | null;
  login: (email: string, role: 'student' | 'mentor') => void;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  role: null,
  email: null,
  login: () => {},
  logout: () => {},
  isLoading: true,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<Role>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const storedRole = localStorage.getItem('role') as Role;
    const storedEmail = localStorage.getItem('email');
    setRole(storedRole);
    setEmail(storedEmail);
    setIsLoading(false);
  }, []);

  const login = useCallback((userEmail: string, userRole: 'student' | 'mentor') => {
    localStorage.setItem('role', userRole);
    localStorage.setItem('email', userEmail);
    setRole(userRole);
    setEmail(userEmail);
    router.push(`/${userRole}/dashboard`);
  }, [router]);

  const logout = useCallback(() => {
    localStorage.removeItem('role');
    localStorage.removeItem('email');
    setRole(null);
    setEmail(null);
    router.push('/login');
  }, [router]);

  return (
    <AuthContext.Provider value={{ role, email, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export function useRequireAuth() {
  const { role, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !role) {
      router.push('/login');
    }
  }, [role, isLoading, router]);

  return { role, isLoading };
}
