'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import type { UserAuth } from '@/lib/workspace/types';

interface AuthContextType {
  user: UserAuth | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, pass: string) => void;
  loginWithProvider: (provider: 'google' | 'github') => void;
  signup: (email: string, pass: string, name: string) => void;
  logout: () => void;
}

const AUTH_STORAGE_KEY = 'vector_auth_session_v1';

const DEFAULT_DEMO_USER: UserAuth = {
  id: 'usr-founder-1',
  name: 'Alex Founder',
  email: 'alex@vector.ai',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120',
  provider: 'email',
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserAuth | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(AUTH_STORAGE_KEY);
      if (stored) {
        setUser(JSON.parse(stored) as UserAuth);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = (email: string) => {
    const newUser: UserAuth = {
      id: `usr-${Date.now()}`,
      name: email.split('@')[0] || 'Founder',
      email,
      avatar: DEFAULT_DEMO_USER.avatar,
      provider: 'email',
    };
    setUser(newUser);
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newUser));
    } catch {
      /* ignore */
    }
  };

  const loginWithProvider = (provider: 'google' | 'github') => {
    const newUser: UserAuth = {
      id: `usr-${provider}-${Date.now()}`,
      name: provider === 'google' ? 'Google Founder' : 'GitHub Dev Founder',
      email: `founder@${provider}.com`,
      avatar: DEFAULT_DEMO_USER.avatar,
      provider,
    };
    setUser(newUser);
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newUser));
    } catch {
      /* ignore */
    }
  };

  const signup = (email: string, _pass: string, name: string) => {
    const newUser: UserAuth = {
      id: `usr-${Date.now()}`,
      name: name || 'Founder',
      email,
      avatar: DEFAULT_DEMO_USER.avatar,
      provider: 'email',
    };
    setUser(newUser);
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newUser));
    } catch {
      /* ignore */
    }
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      /* ignore */
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      isLoading,
      login,
      loginWithProvider,
      signup,
      logout,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
