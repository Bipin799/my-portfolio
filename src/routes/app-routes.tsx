import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// projects-imports
import { DashboardLayout } from '../components/layout/dashboard-layout/dashboard-layout';
import { useAuth } from '../hooks/use-auth';
import Login from '../views/auth/login/login';
import Register from '../views/auth/register/register';
import Analytics from '../views/dashboard/analytics/analytics';
import Dashboard from '../views/dashboard/dashboard/dashboard';
import Profile from '../views/dashboard/profile/profile';
import Settings from '../views/dashboard/settings/settings';
import Users from '../views/dashboard/users/users';
import LandingView from '../views/landing/index';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

//-------------------------------------------- AppRoutes ---------------------------------------------

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingView />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="users" element={<Users />} />
          <Route path="settings" element={<Settings />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
