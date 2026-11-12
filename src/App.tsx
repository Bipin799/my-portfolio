import React from 'react';

// projects-imports
import { ThemeCustomizer } from './components/ThemeCustomizer';
import { TooltipProvider } from './components/ui/tooltip';
import { AppThemeProvider } from './contexts/theme-context';
import { StoreProvider } from './providers/store-provider';
import { AppRoutes } from './routes/app-routes';

function AppContent() {
  return (
    <TooltipProvider delayDuration={300}>
      <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
        <AppRoutes />
        <ThemeCustomizer />
      </div>
    </TooltipProvider>
  );
}

function App() {
  return (
    <StoreProvider>
      <AppThemeProvider>
        <AppContent />
      </AppThemeProvider>
    </StoreProvider>
  );
}

export default App;
