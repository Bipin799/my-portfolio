// material-ui
import { createTheme } from '@mui/material/styles';

// projects-imports
import components from './components';
import colorSchemes from './palette';
import typography from './typography';

// Module augmentation to allow custom variants in TypeScript
declare module '@mui/material/Button' {
  interface ButtonPropsVariantOverrides {
    soft: true;
  }
}

declare module '@mui/material/Paper' {
  interface PaperPropsVariantOverrides {
    glass: true;
  }
}

// Create a base theme to pass into overrides
const baseTheme = createTheme({
  cssVariables: true,
  colorSchemes: colorSchemes(),
  typography: typography(),
  shape: {
    borderRadius: 8,
  },
});

export const theme = createTheme(baseTheme, {
  components: components(baseTheme),
});

export default theme;
