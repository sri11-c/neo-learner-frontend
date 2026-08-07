'use client';

import React, { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { JourneyDecisionService } from '@/services/JourneyDecisionService';
import { Loader2 } from 'lucide-react';

const PUBLIC_ROUTES = ['/', '/login', '/register', '/forgot-password', '/reset-password'];

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const isPublicRoute = PUBLIC_ROUTES.includes(pathname);

  useEffect(() => {
    if (authLoading) return;

    if (!isPublicRoute) {
      if (!user) {
        router.push('/login');
        return;
      }

      // Bypass onboarding decisions for admin/teacher roles
      if (user.role === 'admin' || user.role === 'teacher') {
        return;
      }

      console.log("JOURNEY START, user =", user.email);
      const nextRoute = JourneyDecisionService.getJourneyRoute(user);
      console.log("JOURNEY RESULT, nextRoute =", nextRoute);
      
      const cleanPathname = pathname.split('?')[0];
      const cleanNextRoute = nextRoute.split('?')[0];

      if (cleanPathname !== cleanNextRoute) {
        // Allow sub-pages of /assessment when next route is /assessment
        if (cleanPathname.startsWith('/assessment') && cleanNextRoute.startsWith('/assessment')) {
          return;
        }
        // Allow sub-pages of dashboard when next route is /dashboard
        if (cleanNextRoute === '/dashboard' && (cleanPathname.startsWith('/lessons') || cleanPathname.startsWith('/learning-path') || cleanPathname.startsWith('/recommendations') || cleanPathname.startsWith('/profile-setup') || cleanPathname.startsWith('/roadmap') || cleanPathname.startsWith('/learn'))) {
          return;
        }

        router.push(nextRoute);
      }
    }
  }, [user, authLoading, pathname, isPublicRoute, router]);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
        <div className="space-y-4 text-center">
          <div className="w-10 h-10 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mx-auto" />
          <p className="text-slate-400 font-medium text-xs tracking-wider uppercase animate-pulse">
            Verifying credentials...
          </p>
        </div>
      </div>
    );
  }

  if (isPublicRoute) {
    return <>{children}</>;
  }

  if (!user) {
    return null;
  }

  if (user.role !== 'admin' && user.role !== 'teacher') {
    const nextRoute = JourneyDecisionService.getJourneyRoute(user);
    const cleanPathname = pathname.split('?')[0];
    const cleanNextRoute = nextRoute.split('?')[0];

    if (cleanPathname !== cleanNextRoute) {
      const isAssessmentSubPage = cleanPathname.startsWith('/assessment') && cleanNextRoute.startsWith('/assessment');
      const isDashboardSubPage = cleanNextRoute === '/dashboard' && (cleanPathname.startsWith('/lessons') || cleanPathname.startsWith('/learning-path') || cleanPathname.startsWith('/recommendations') || cleanPathname.startsWith('/profile-setup') || cleanPathname.startsWith('/roadmap') || cleanPathname.startsWith('/learn'));
      
      if (!isAssessmentSubPage && !isDashboardSubPage) {
        return null;
      }
    }
  }

  return <>{children}</>;
}
