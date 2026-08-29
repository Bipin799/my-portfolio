import React from 'react';

// material-ui
import CssBaseline from '@mui/material/CssBaseline';
import ThemeProvider from '@mui/material/ThemeProvider';

// projects-imports
import { AppThemeProvider } from './contexts/theme-context';
import { StoreProvider } from './providers/store-provider';
import { AppRoutes } from './routes/app-routes';
import { theme } from './theme/theme';

function App() {
  return (
    <StoreProvider>
      <AppThemeProvider>
        <ThemeProvider theme={theme} disableTransitionOnChange>
          <CssBaseline />
          <AppRoutes />
        </ThemeProvider>
      </AppThemeProvider>
    </StoreProvider>
  );
}

export default App;
