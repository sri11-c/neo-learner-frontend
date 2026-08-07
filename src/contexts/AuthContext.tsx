'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { JourneyDecisionService } from '@/services/JourneyDecisionService';

interface LearnerProfile {
  id: string;
  user_id: string;
  full_name: string;
  age_group: string | null;
  avatar_key: string | null;
  native_language_id: string | null;
  target_language_id: string | null;
  current_level_id: string | null;
  proficiency_score: number;
  onboarding_completed: boolean;
  onboarding_step: number;
  interaction_mode: string | null;
  learning_goals: string | null;
}

interface User {
  id: string;
  email: string;
  role: string;
  is_active: boolean;
  profile: LearnerProfile | null;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, full_name: string, role: string) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<any>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const refreshUser = async () => {
    try {
      const response = await api.get('/auth/me');
      setUser(response.data);
      return response.data;
    } catch (error) {
      setUser(null);
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      return null;
    }
  };

  useEffect(() => {
    const initializeAuth = async () => {
      console.log("AUTH START, loading = true");
      const token = localStorage.getItem('access_token');
      if (token) {
        await refreshUser();
      }
      setLoading(false);
      console.log("AUTH COMPLETE, loading = false");
    };
    initializeAuth();
  }, []);

  const login = async (email: string, password: string, redirect: boolean = true) => {
    console.log("AUTH LOGIN START, loading = true");
    setLoading(true);
    try {
      const payload = {
        email,
        password
      };

      const response = await api.post('/auth/login-json', payload);

      const { access_token, refresh_token } = response.data;
      localStorage.setItem('access_token', access_token);
      localStorage.setItem('refresh_token', refresh_token);
      
      const currentUser = await refreshUser();
      console.log("AUTH LOGIN SUCCESS, loading = false");
      if (redirect) {
        const nextRoute = JourneyDecisionService.getJourneyRoute(currentUser);
        router.push(nextRoute);
      }
    } catch (error: any) {
      console.log('--- Login Failed ---', {
        url: '/api/v1/auth/login',
        headers: error.config?.headers,
        payload: error.config?.data,
        response: error.response?.data,
        validation_errors: error.response?.data?.detail
      });
      setLoading(false);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (email: string, password: string, full_name: string, role: string = 'learner') => {
    setLoading(true);
    try {
      const payload = { email, password, full_name, role };
      await api.post('/auth/register', payload);
      
      // Auto login after registration without redirecting to dashboard
      await login(email, password, false);
      
      const currentUser = await refreshUser();
      const nextRoute = JourneyDecisionService.getJourneyRoute(currentUser);
      router.push(nextRoute);
    } catch (error: any) {
      console.log('--- Registration Failed ---', {
        url: '/api/v1/auth/register',
        headers: error.config?.headers,
        payload: { email, full_name, role },
        response: error.response?.data,
        validation_errors: error.response?.data?.detail
      });
      setLoading(false);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setUser(null);
    router.push('/');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
