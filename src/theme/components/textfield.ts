// material-ui
import { Theme, Components, alpha } from '@mui/material/styles';

// ----------------------------------------------------------------------

export default function textField(theme: Theme): Components['MuiTextField'] {
  return {
    styleOverrides: {
      root: {
        '& .MuiOutlinedInput-root': {
          borderRadius: 8,
          '& fieldset': {
            borderColor: alpha(theme.palette.grey[500], 0.24),
          },
          '&:hover fieldset': {
            borderColor: theme.palette.text.primary,
          },
          '&.Mui-focused fieldset': {
            borderColor: theme.palette.primary.main,
          },
        },
      },
    },
  };
}
