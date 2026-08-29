// material-ui
import { PaletteOptions } from '@mui/material/styles';

// projects-imports
import { primary, secondary, info, success, warning, error, grey, common } from './colors';

// ----------------------------------------------------------------------

export const lightPalette: PaletteOptions = {
  mode: 'light',
  primary,
  secondary,
  info,
  success,
  warning,
  error,
  grey,
  common,
  text: {
    primary: grey[800],
    secondary: grey[600],
    disabled: grey[500],
  },
  background: {
    paper: '#FFFFFF',
    default: '#FFFFFF',
    neutral: grey[200],
  },
  action: {
    active: grey[600],
    hover: 'rgba(145, 158, 171, 0.08)',
    selected: 'rgba(145, 158, 171, 0.16)',
    disabled: 'rgba(145, 158, 171, 0.8)',
    disabledBackground: 'rgba(145, 158, 171, 0.24)',
    focus: 'rgba(145, 158, 171, 0.24)',
    hoverOpacity: 0.08,
    disabledOpacity: 0.48,
  },
  divider: 'rgba(145, 158, 171, 0.2)',
};
