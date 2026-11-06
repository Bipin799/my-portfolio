// material-ui
import { Theme, Components, alpha } from '@mui/material/styles';

// ---------------------

export default function button(theme: Theme): Components['MuiButton'] {
  return {
    defaultProps: {
      disableElevation: true,
    },
    styleOverrides: {
      root: {
        textTransform: 'none',
        borderRadius: 8,
        fontWeight: 600,
      },
      sizeSmall: {
        padding: '4px 12px',
        fontSize: '0.8125rem',
      },
      sizeMedium: {
        padding: '8px 20px',
        fontSize: '0.875rem',
      },
      sizeLarge: {
        padding: '11px 24px',
        fontSize: '0.9375rem',
      },
      outlined: {
        borderColor: alpha(theme.palette.grey[500], 0.24),
        '&:hover': {
          borderColor: theme.palette.text.primary,
          backgroundColor: alpha(theme.palette.text.primary, 0.04),
        },
      },
    },
    variants: [
      {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        props: { variant: 'soft' as any },
        style: ({ theme }: { theme: any }) => ({
          backgroundColor: alpha(theme.palette.primary.main, 0.16),
          color: theme.palette.primary.dark,
          '&:hover': {
            backgroundColor: alpha(theme.palette.primary.main, 0.24),
          },
          ...(theme as unknown as Theme).applyStyles('dark', {
            backgroundColor: alpha(theme.palette.primary.main, 0.16),
            color: theme.palette.primary.light,
            '&:hover': {
              backgroundColor: alpha(theme.palette.primary.main, 0.24),
            },
          }),
        }),
      },
    ],
  };
}
