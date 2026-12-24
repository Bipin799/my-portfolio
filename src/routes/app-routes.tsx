import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// third-party
import Login from '@/views/auth/login/login';
import Register from '@/views/auth/register/register';
import LandingView from '@/views/landing/index';
import { DashboardLayout } from '@/components/layout/dashboard-layout/dashboard-layout';
import Analytics from '@/views/dashboard/analytics/analytics';
import ComponentsView from '@/views/dashboard/components/components-view';
import Dashboard from '@/views/dashboard/dashboard/dashboard';
import Profile from '@/views/dashboard/profile/profile';
import Settings from '@/views/dashboard/settings/settings';
import Users from '@/views/dashboard/users/users';

// projects-imports
import { ProtectedRoutes } from './protected-route';

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingView />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Dashboard Routes */}
        <Route element={<ProtectedRoutes />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="users" element={<Users />} />
            <Route path="components" element={<ComponentsView />} />
            <Route path="settings" element={<Settings />} />
            <Route path="profile" element={<Profile />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
