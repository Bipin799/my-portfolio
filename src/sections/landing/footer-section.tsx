import React from 'react';

// material-ui
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

//------------------------------------------ FooterSection -------------------------------------------

export function FooterSection() {
  return (
    <Box sx={{ py: 6, backgroundColor: '#212121', color: '#aaa' }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 'bold', mb: 2 }}>
              MyApp
            </Typography>
            <Typography variant="body2">
              © {new Date().getFullYear()} MyApp Inc. All rights reserved.
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }} sx={{ textAlign: { md: 'right' } }}>
            <Typography
              variant="body2"
              sx={{ cursor: 'pointer', display: 'inline', mr: 3, '&:hover': { color: '#fff' } }}
            >
              Privacy Policy
            </Typography>
            <Typography
              variant="body2"
              sx={{ cursor: 'pointer', display: 'inline', '&:hover': { color: '#fff' } }}
            >
              Terms of Service
            </Typography>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
