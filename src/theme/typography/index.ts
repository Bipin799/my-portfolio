// material-ui
import { ThemeOptions } from '@mui/material/styles';

// ----------------------------------------------------------------------

export default function typography(): ThemeOptions['typography'] {
  return {
    fontFamily:
      '"DM Sans Variable", "DM Sans", "Barlow", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
  };
}
