// projects-imports
import * as colors from './colors';
import { darkPalette } from './dark';
import { lightPalette } from './light';

// ---------------------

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

export type ColorPreset = 'default' | 'purple' | 'cyan' | 'green' | 'orange' | 'red';

export function getPrimaryColors(preset: ColorPreset) {
  switch (preset) {
    case 'purple':
      return colors.secondary;
    case 'cyan':
      return colors.info;
    case 'green':
      return colors.success;
    case 'orange':
      return colors.warning;
    case 'red':
      return colors.error;
    case 'default':
    default:
      return colors.primary;
  }
}

export function getPalette(preset: ColorPreset = 'default', mode: 'light' | 'dark' = 'light') {
  const dynamicPrimary = getPrimaryColors(preset);
  const basePalette = mode === 'light' ? lightPalette : darkPalette;

  return {
    ...basePalette,
    primary: dynamicPrimary,
    mode,
  };
}
