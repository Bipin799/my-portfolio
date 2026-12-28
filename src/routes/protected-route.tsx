import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

// third-party
import { useAuth } from '@/hooks/use-auth';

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
        <button
          className="text-sm font-semibold text-primary underline"
          onClick={() => window.location.reload()}
        >
          Try again
        </button>
      </main>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoutes;
