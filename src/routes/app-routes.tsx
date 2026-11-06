import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// projects-imports
import Login from '../views/auth/login/login';
import Register from '../views/auth/register/register';
import LandingView from '../views/landing/index';
import { ProtectedRoutes } from './protected-route';

//--------------------- AppRoutes ---------------------

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingView />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Dashboard Routes */}
        <Route path="/dashboard/*" element={<ProtectedRoutes />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
