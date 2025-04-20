import React from 'react';
import { Container, Typography, Box, List, ListItem, ListItemText } from '@mui/material';

const TermsOfService = () => {
  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Typography variant="h3" gutterBottom sx={{ fontWeight: 700, mb: 4 }}>
        Terms of Service
      </Typography>
      
      <Typography variant="body1" paragraph>
        Last Updated: September 1, 2023
      </Typography>
      
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
          1. Acceptance of Terms
        </Typography>
        <Typography variant="body1" paragraph>
          By accessing or using this website, you agree to be bound by these Terms of Service.
        </Typography>
      </Box>
      
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
          2. User Responsibilities
        </Typography>
        <Typography variant="body1" paragraph>
          You agree not to:
        </Typography>
        <List dense>
          <ListItem>
            <ListItemText primary="Use the website for any unlawful purpose" />
          </ListItem>
          <ListItem>
            <ListItemText primary="Attempt to gain unauthorized access to any part of the website" />
          </ListItem>
          <ListItem>
            <ListItemText primary="Upload or transmit any harmful code" />
          </ListItem>
        </List>
      </Box>
      
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
          3. Intellectual Property
        </Typography>
        <Typography variant="body1" paragraph>
          All content on this website is the property of the website owner and protected by copyright laws.
        </Typography>
      </Box>
      
      <Typography variant="body1">
        We reserve the right to modify these terms at any time. Your continued use of the website constitutes acceptance of the modified terms.
      </Typography>
    </Container>
  );
};

export default TermsOfService;