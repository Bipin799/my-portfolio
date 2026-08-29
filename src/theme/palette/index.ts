// material-ui
import { ColorSystemOptions } from '@mui/material/styles';

// projects-imports
import * as colors from './colors';
import { darkPalette } from './dark';
import { lightPalette } from './light';

// ----------------------------------------------------------------------

// Module augmentation for MUI theme
declare module '@mui/material/styles' {
  interface PaletteColor {
    lighter?: string;
    darker?: string;
  }
  interface SimplePaletteColorOptions {
    lighter?: string;
    darker?: string;
  }
  interface TypeBackground {
    neutral?: string;
  }
}

export * from './colors';
export { lightPalette } from './light';
export { darkPalette } from './dark';

export const themeConfig = {
  classesPrefix: 'minimal',
  fontFamily: {
    primary: 'DM Sans Variable, sans-serif',
    secondary: 'Barlow, sans-serif',
  },
  palette: {
    primary: colors.primary,
    secondary: colors.secondary,
    info: colors.info,
    success: colors.success,
    warning: colors.warning,
    error: colors.error,
    grey: colors.grey,
    common: colors.common,
  },
  cssVariables: {
    cssVarPrefix: '',
    colorSchemeSelector: 'data-color-scheme',
  },
};

export default function colorSchemes(): Record<'light' | 'dark', ColorSystemOptions> {
  return {
    light: {
      palette: lightPalette,
    },
    dark: {
      palette: darkPalette,
    },
  };
}
