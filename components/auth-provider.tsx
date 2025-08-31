'use client';

import { createContext, useContext, useEffect, useState } from 'react';

interface DemoUser {
  id: string;
  email: string;
  user_metadata: { name: string };
  created_at: string;
}

interface AuthContextType {
  user: DemoUser | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signUp: (email: string, password: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error: any }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo user storage (in a real app, this would be handled by Supabase)
const DEMO_USERS_KEY = 'starbucks_demo_users';
const CURRENT_USER_KEY = 'starbucks_current_user';

function getDemoUsers() {
  if (typeof window === 'undefined') return [];
  const users = localStorage.getItem(DEMO_USERS_KEY);
  return users ? JSON.parse(users) : [];
}

function saveDemoUsers(users: any[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(users));
}

function getCurrentUser() {
  if (typeof window === 'undefined') return null;
  const user = localStorage.getItem(CURRENT_USER_KEY);
  return user ? JSON.parse(user) : null;
}

function saveCurrentUser(user: any) {
  if (typeof window === 'undefined') return;
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing user session
    const currentUser = getCurrentUser();
    setUser(currentUser);
    setLoading(false);
  }, []);

  const signIn = async (email: string, password: string) => {
    setLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const users = getDemoUsers();
    const user = users.find((u: any) => u.email === email && u.password === password);
    
    if (user) {
      const userSession = {
        id: user.id,
        email: user.email,
        user_metadata: { name: user.name || 'User' },
        created_at: user.created_at
      };
      setUser(userSession);
      saveCurrentUser(userSession);
      setLoading(false);
      return { error: null };
    } else {
      setLoading(false);
      return { error: { message: 'Invalid email or password' } };
    }
  };

  const signUp = async (email: string, password: string) => {
    setLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const users = getDemoUsers();
    const existingUser = users.find((u: any) => u.email === email);
    
    if (existingUser) {
      setLoading(false);
      return { error: { message: 'User already exists with this email' } };
    }
    
    const newUser = {
      id: crypto.randomUUID(),
      email,
      password,
      created_at: new Date().toISOString(),
      name: email.split('@')[0]
    };
    
    users.push(newUser);
    saveDemoUsers(users);
    
    const userSession = {
      id: newUser.id,
      email: newUser.email,
      user_metadata: { name: newUser.name },
      created_at: newUser.created_at
    };
    
    setUser(userSession);
    saveCurrentUser(userSession);
    setLoading(false);
    return { error: null };
  };

  const signOut = async () => {
    setUser(null);
    saveCurrentUser(null);
  };

  const resetPassword = async (email: string) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const users = getDemoUsers();
    const user = users.find((u: any) => u.email === email);
    
    if (user) {
      return { error: null };
    } else {
      return { error: { message: 'No user found with this email' } };
    }
  };

  const value = {
    user,
    loading,
    signIn,
    signUp,
    signOut,
    resetPassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export { AuthContext }