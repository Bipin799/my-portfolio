// material-ui
import { createTheme, Theme } from '@mui/material/styles';

// projects-imports
import components from './components';
import { ColorPreset, getPalette } from './palette';
import typography from './typography';

// Create a base theme function to pass into overrides
const createBaseTheme = (
  colorPreset: ColorPreset = 'default',
  mode: 'light' | 'dark' = 'light',
  themeWidth: 'fluid' | 'boxed' = 'boxed'
) =>
  createTheme({
    palette: getPalette(colorPreset, mode),
    typography: typography(),
    shape: {
      borderRadius: 8,
    },
    components: {
      MuiContainer: {
        defaultProps: {
          maxWidth: themeWidth === 'fluid' ? false : 'lg',
        },
        styleOverrides: {
          root: {
            ...(themeWidth === 'fluid' && {
              maxWidth: '100% !important',
            }),
          },
        },
      },
    },
  });

const themeCache = new Map<string, Theme>();

export const createCustomTheme = (
  colorPreset: ColorPreset = 'default',
  mode: 'light' | 'dark' = 'light',
  themeWidth: 'fluid' | 'boxed' = 'boxed'
) => {
  const cacheKey = `${colorPreset}-${mode}-${themeWidth}`;
  if (themeCache.has(cacheKey)) {
    return themeCache.get(cacheKey);
  }

  const baseTheme = createBaseTheme(colorPreset, mode, themeWidth);
  const newTheme = createTheme(baseTheme, {
    components: components(baseTheme),
  });

  themeCache.set(cacheKey, newTheme);
  return newTheme;
};

// Fallback default theme
export const theme = createCustomTheme('default', 'light');
export default theme;
