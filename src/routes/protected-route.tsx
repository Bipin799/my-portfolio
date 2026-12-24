import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import { DashboardLayout } from '@/components/layout/dashboard-layout/dashboard-layout';
import { useAuth } from '@/hooks/use-auth';
import Analytics from '@/views/dashboard/analytics/analytics';
import ComponentsView from '@/views/dashboard/components/components-view';
import Dashboard from '@/views/dashboard/dashboard/dashboard';
import Profile from '@/views/dashboard/profile/profile';
import Settings from '@/views/dashboard/settings/settings';
import Users from '@/views/dashboard/users/users';

export function ProtectedRoutes() {
  const { isAuthenticated, initialized, error } = useAuth();

  if (!initialized) {
    return (
      <main className="flex min-h-screen items-center justify-center" role="status">
        <p className="text-sm text-muted-foreground">Checking your session...</p>
      </main>
    );
  }

  if (error && !isAuthenticated) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-3 p-6 text-center">
        <p className="text-sm text-destructive">{error}</p>
        <button className="text-sm font-semibold text-primary underline" onClick={() => window.location.reload()}>
          Try again
        </button>
      </main>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="users" element={<Users />} />
        <Route path="components" element={<ComponentsView />} />
        <Route path="settings" element={<Settings />} />
        <Route path="profile" element={<Profile />} />
      </Route>
    </Routes>
  );
}

export default ProtectedRoutes;
