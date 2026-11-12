import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// third-party
import { DashboardLayout } from '@/components/layout/dashboard-layout/dashboard-layout';
import { useAuth } from '@/hooks/use-auth';
import Analytics from '@/views/dashboard/analytics/analytics';
import ComponentsView from '@/views/dashboard/components/components-view';
import Dashboard from '@/views/dashboard/dashboard/dashboard';
import Profile from '@/views/dashboard/profile/profile';
import Settings from '@/views/dashboard/settings/settings';
import Users from '@/views/dashboard/users/users';

export function ProtectedRoutes() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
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
