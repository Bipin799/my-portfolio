// material-ui
import { Theme, Components, alpha } from '@mui/material/styles';

// ----------------------------------------------------------------------

export default function drawer(_theme: Theme): Components['MuiDrawer'] {
  return {
    styleOverrides: {
      paper: ({ theme }) => ({
        borderRight: `1px dashed ${alpha(theme.palette.grey[500], 0.24)}`,
        backgroundColor: theme.palette.background.default,
        boxShadow: `2px 0 24px ${alpha(theme.palette.common.black, 0.04)}`,
        ...(theme as unknown as Theme).applyStyles('dark', {
          backgroundColor: theme.palette.background.default,
          borderRight: `1px dashed ${alpha(theme.palette.common.white, 0.12)}`,
        }),
      }),
    },
  };
}
