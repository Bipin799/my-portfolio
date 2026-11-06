import React from 'react';

// material-ui
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';

// projects-imports
import { ThemeCustomizer } from './components/ThemeCustomizer';
import { AppThemeProvider, useAppTheme } from './contexts/theme-context';
import { StoreProvider } from './providers/store-provider';
import { AppRoutes } from './routes/app-routes';
import { createCustomTheme } from './theme/theme';

function AppContent() {
  const { colorPreset, mode, themeWidth } = useAppTheme();
  const theme = React.useMemo(
    () => createCustomTheme(colorPreset, mode, themeWidth),
    [colorPreset, mode, themeWidth]
  );

  return (
    <ThemeProvider theme={theme} disableTransitionOnChange>
      <CssBaseline />
      <AppRoutes />
      <ThemeCustomizer />
    </ThemeProvider>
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
