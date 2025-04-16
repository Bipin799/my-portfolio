import React from 'react';
import { Box, Typography, IconButton, Link } from '@mui/material';
import { Facebook, Instagram, WhatsApp, Email } from '@mui/icons-material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: 'primary.dark',
        color: 'white',
        py: 4,
        mt: 'auto',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          maxWidth: 'md',
          mx: 'auto',
          px: 2,
        }}
      >
        <Box sx={{ mb: 2 }}>
          <IconButton
            color="inherit"
            component={Link}
            href="https://www.facebook.com/share/15mszAFrQW/"
            target="_blank"
            rel="noopener"
          >
            <Facebook />
          </IconButton>
          <IconButton
            color="inherit"
            component={Link}
            href="https://www.instagram.com/bipin.prajapati__?igsh=Y2hiM20wdXFscnM4"
            target="_blank"
            rel="noopener"
          >
            <Instagram />
          </IconButton>
          <IconButton
            color="inherit"
            component={Link}
            href="https://wa.me/7990081209"
            target="_blank"
            rel="noopener"
          >
            <WhatsApp />
          </IconButton>
          <IconButton
            color="inherit"
            component={Link}
            href="mailto:bipin79it@gmail.com"
          >
            <Email />
          </IconButton>
        </Box>
        <Typography variant="body2" align="center">
          © {new Date().getFullYear()} Bipin Prajapati. All rights reserved.
        </Typography>
        <Typography variant="body2" align="center" sx={{ mt: 1 }}>
          Made with React and Material-UI
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;