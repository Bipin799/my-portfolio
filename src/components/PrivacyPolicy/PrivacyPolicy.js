import React from 'react';
import { Container, Typography, Box, List, ListItem, ListItemText } from '@mui/material';

const PrivacyPolicy = () => {
  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Typography variant="h3" gutterBottom sx={{ fontWeight: 700, mb: 4 }}>
        Privacy Policy
      </Typography>
      
      <Typography variant="body1" paragraph>
        Last Updated: September 1, 2023
      </Typography>
      
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
          1. Information We Collect
        </Typography>
        <Typography variant="body1" paragraph>
          We may collect personal information such as your name, email address, and contact details when you:
        </Typography>
        <List dense>
          <ListItem>
            <ListItemText primary="Fill out our contact form" />
          </ListItem>
          <ListItem>
            <ListItemText primary="Subscribe to our newsletter" />
          </ListItem>
          <ListItem>
            <ListItemText primary="Register for an account" />
          </ListItem>
        </List>
      </Box>
      
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
          2. How We Use Your Information
        </Typography>
        <Typography variant="body1" paragraph>
          We use the information we collect to:
        </Typography>
        <List dense>
          <ListItem>
            <ListItemText primary="Provide and maintain our services" />
          </ListItem>
          <ListItem>
            <ListItemText primary="Respond to your inquiries" />
          </ListItem>
          <ListItem>
            <ListItemText primary="Improve user experience" />
          </ListItem>
        </List>
      </Box>
      
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
          3. Data Security
        </Typography>
        <Typography variant="body1" paragraph>
          We implement appropriate security measures to protect against unauthorized access, alteration, or destruction of your personal information.
        </Typography>
      </Box>
      
      <Typography variant="body1">
        For any questions about this Privacy Policy, please contact us at privacy@example.com.
      </Typography>
    </Container>
  );
};

export default PrivacyPolicy;