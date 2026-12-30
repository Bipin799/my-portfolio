'use client';

import { useEffect, type ReactNode } from 'react';

// third-party
import { DashboardLayout } from '@/components/layout/dashboard-layout/dashboard-layout';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';

export default function DashboardRootLayout({ children }: { children: ReactNode }) {
  const { isAuthenticated, initialized, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (initialized && !loading && !isAuthenticated) {
      router.replace('/login');
    }
  }, [initialized, loading, isAuthenticated, router]);

  if (!initialized || loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">
        Checking session...
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return <DashboardLayout>{children}</DashboardLayout>;
}
