// material-ui
import type { CommonColors } from '@mui/material/styles';

// ---------------------

export type PaletteColorExtended = {
  lighter: string;
  light: string;
  main: string;
  dark: string;
  darker: string;
  contrastText: string;
};

export const primary: PaletteColorExtended = {
  lighter: '#C7D2FE',
  light: '#818CF8',
  main: '#4F46E5', // Indigo 600
  dark: '#3730A3',
  darker: '#312E81',
  contrastText: '#FFFFFF',
};

export const secondary: PaletteColorExtended = {
  lighter: '#CCFBF1',
  light: '#5EEAD4',
  main: '#0D9488', // Teal 600
  dark: '#0F766E',
  darker: '#115E59',
  contrastText: '#FFFFFF',
};

export const info: PaletteColorExtended = {
  lighter: '#CAFDF5',
  light: '#61F3F3',
  main: '#00B8D9',
  dark: '#006C9C',
  darker: '#003768',
  contrastText: '#FFFFFF',
};

export const success: PaletteColorExtended = {
  lighter: '#D3FCD2',
  light: '#77ED8B',
  main: '#22C55E',
  dark: '#118D57',
  darker: '#065E49',
  contrastText: '#FFFFFF',
};

export const warning: PaletteColorExtended = {
  lighter: '#FFF5CC',
  light: '#FFD666',
  main: '#FFAB00',
  dark: '#B76E00',
  darker: '#7A4100',
  contrastText: '#1C252E',
};

export const error: PaletteColorExtended = {
  lighter: '#FFE9D5',
  light: '#FFAC82',
  main: '#FF5630',
  dark: '#B71D18',
  darker: '#7A0916',
  contrastText: '#FFFFFF',
};

export const grey = {
  '50': '#F8FAFC',
  '100': '#F1F5F9',
  '200': '#E2E8F0',
  '300': '#CBD5E1',
  '400': '#94A3B8',
  '500': '#64748B',
  '600': '#475569',
  '700': '#334155',
  '800': '#1E293B',
  '900': '#0F172A',
};

export const common: Pick<CommonColors, 'black' | 'white'> = {
  black: '#000000',
  white: '#FFFFFF',
};
