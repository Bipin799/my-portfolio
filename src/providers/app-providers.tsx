'use client';

import { useEffect, type ReactNode } from 'react';

// third-party
import { ThemeCustomizer } from '@/components/ThemeCustomizer';
import { TooltipProvider } from '@/components/ui/tooltip';
import { AppThemeProvider } from '@/contexts/theme-context';
import { useAuth } from '@/hooks/use-auth';
import { StoreProvider } from '@/providers/store-provider';

function SessionInitializer({ children }: { children: ReactNode }) {
  const { initializeSession } = useAuth();

  useEffect(() => {
    void initializeSession();
  }, [initializeSession]);

  return (
    <TooltipProvider delayDuration={300}>
      <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
        {children}
        <ThemeCustomizer />
      </div>
    </TooltipProvider>
  );
}

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <StoreProvider>
      <AppThemeProvider>
        <SessionInitializer>{children}</SessionInitializer>
      </AppThemeProvider>
    </StoreProvider>
  );
}
