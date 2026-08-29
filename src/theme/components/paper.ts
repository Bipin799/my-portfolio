// material-ui
import { Theme, Components } from '@mui/material/styles';

export default function paper(_theme: Theme): Components['MuiPaper'] {
  return {
    defaultProps: {
      elevation: 0,
    },
    styleOverrides: {
      root: {
        backgroundImage: 'none',
      },
    },
  };
}
