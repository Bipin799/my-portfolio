// material-ui
import { PaletteOptions } from '@mui/material/styles';

// projects-imports
import { primary, secondary, info, success, warning, error, grey, common } from './colors';

// ----------------------------------------------------------------------

export const darkPalette: PaletteOptions = {
  mode: 'dark',
  primary,
  secondary,
  info,
  success,
  warning,
  error,
  grey,
  common,
  text: {
    primary: '#FFFFFF',
    secondary: grey[500],
    disabled: grey[600],
  },
  background: {
    paper: grey[800],
    default: grey[900],
    neutral: '#28323D',
  },
  action: {
    active: grey[500],
    hover: 'rgba(145, 158, 171, 0.08)',
    selected: 'rgba(145, 158, 171, 0.16)',
    disabled: 'rgba(145, 158, 171, 0.8)',
    disabledBackground: 'rgba(145, 158, 171, 0.24)',
    focus: 'rgba(145, 158, 171, 0.24)',
    hoverOpacity: 0.08,
    disabledOpacity: 0.48,
  },
  divider: 'rgba(145, 158, 171, 0.12)',
};
