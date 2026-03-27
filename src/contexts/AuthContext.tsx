// contexts/AuthContext.tsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

interface User {
  id: string;
  name: string;
  email: string;
  created_at: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signUp: (email: string, password: string, name: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored session
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const signUp = async (email: string, password: string, name: string) => {
    try {
      // Check if user already exists
      const { data: existingUser, error: checkError } = await supabase
        .from('users')
        .select('email')
        .eq('email', email)
        .single();

      if (existingUser) {
        return { error: { message: 'User already exists' } };
      }

      // Insert new user with plain text password
      const { data, error } = await supabase
        .from('users')
        .insert([
          {
            name,
            email,
            password, // Storing plain text password (NOT RECOMMENDED)
          },
        ])
        .select('id, name, email, created_at')
        .single();

      if (error) throw error;

      // Store user in state and localStorage
      const userData = {
        id: data.id,
        name: data.name,
        email: data.email,
        created_at: data.created_at,
      };
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));

      return { error: null };
    } catch (error) {
      return { error };
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      // Get user by email and check password directly
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .eq('password', password) // Direct password comparison (NOT RECOMMENDED)
        .single();

      if (error || !data) {
        return { error: { message: 'Invalid email or password' } };
      }

      // Store user in state and localStorage
      const userData = {
        id: data.id,
        name: data.name,
        email: data.email,
        created_at: data.created_at,
      };
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));

      return { error: null };
    } catch (error) {
      return { error };
    }
  };

  const signOut = async () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};