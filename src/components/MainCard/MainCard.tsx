import React, { ReactNode } from 'react';

// material-ui
import Container from '@mui/material/Container';
import Box, { BoxProps } from '@mui/material/Box';

// projects-imports
import { useAppTheme } from '../../contexts/theme-context';

export interface MainCardProps extends BoxProps {
  children: ReactNode;
}

export function MainCard({ children, ...other }: MainCardProps) {
  const { themeWidth } = useAppTheme();

  return (
    <Container
      maxWidth={themeWidth === 'fluid' ? false : 'xl'}
      disableGutters={themeWidth === 'fluid'}
      sx={{ transition: 'all 0.3s ease-in-out' }}
    >
      <Box {...other}>{children}</Box>
    </Container>
  );
}
