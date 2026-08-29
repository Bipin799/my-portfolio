// material-ui
import { Theme, Components, alpha } from '@mui/material/styles';

// ----------------------------------------------------------------------

export default function card(theme: Theme): Components['MuiCard'] {
  return {
    styleOverrides: {
      root: {
        borderRadius: 16,
        boxShadow: `0 4px 20px ${alpha(theme.palette.common.black, 0.05)}`,
      },
    },
    variants: [
      {
        props: { variant: 'outlined' },
        style: {
          border: `1px solid ${alpha(theme.palette.grey[500], 0.24)}`,
          boxShadow: 'none',
        },
      },
      {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        props: { variant: 'glass' as any },
        style: ({ theme }) => ({
          backgroundColor: alpha(theme.palette.background.paper, 0.72),
          backdropFilter: 'blur(10px)',
          border: `1px solid ${alpha(theme.palette.grey[500], 0.16)}`,
          boxShadow: `0 8px 32px ${alpha(theme.palette.common.black, 0.08)}`,
          ...(theme as unknown as Theme).applyStyles('dark', {
            backgroundColor: alpha(theme.palette.background.paper, 0.72),
            border: `1px solid ${alpha(theme.palette.common.white, 0.12)}`,
            boxShadow: `0 8px 32px ${alpha(theme.palette.common.black, 0.48)}`,
          }),
        }),
      },
    ],
  };
}
