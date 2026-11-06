import React from 'react';

// third-party
import { motion } from 'framer-motion';

// material-ui
import { useTheme } from '@mui/material';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// assets
import {
  Facebook,
  Instagram,
  WhatsApp,
  Email,
  GitHub,
  LinkedIn,
  Code,
  Favorite,
} from '@mui/icons-material';

const Footer = () => {
  const theme = useTheme();
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: <Facebook />,
      label: 'Facebook',
      href: 'https://www.facebook.com/share/15mszAFrQW/',
      color: '#1877F2',
    },
    {
      icon: <Instagram />,
      label: 'Instagram',
      href: 'https://www.instagram.com/bipin.prajapati__?igsh=Y2hiM20wdXFscnM4',
      color: '#E4405F',
    },
    {
      icon: <WhatsApp />,
      label: 'WhatsApp',
      href: 'https://wa.me/7990081209',
      color: '#25D366',
    },
    {
      icon: <Email />,
      label: 'Email',
      href: 'mailto:bipin79it@gmail.com',
      color: '#EA4335',
    },
    {
      icon: <GitHub />,
      label: 'GitHub',
      href: 'https://github.com/Bipin799/',
      color: '#181717',
    },
    {
      icon: <LinkedIn />,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/bipin-prajapati-79au',
      color: '#0A66C2',
    },
  ];

  const footerLinks = [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/gallery' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ];

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: theme.palette.mode === 'dark' ? 'background.paper' : 'primary.dark',
        color: 'text.primary',
        py: 6,
        mt: 'auto',
        borderTop: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
              Bipin
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              Frontend Developer specializing in React, JavaScript, and modern web technologies.
              Creating beautiful, responsive, and user-friendly web applications.
            </Typography>
            <Stack direction="row" sx={{ gap: 1 }}>
              {socialLinks.map((social, index) => (
                <Tooltip key={index} title={social.label} arrow>
                  <motion.div whileHover={{ y: -2 }}>
                    <IconButton
                      aria-label={social.label}
                      component={Link}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        color: 'text.primary',
                        '&:hover': {
                          backgroundColor: social.color,
                          color: 'common.white',
                        },
                      }}
                    >
                      {social.icon}
                    </IconButton>
                  </motion.div>
                </Tooltip>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 6, md: 2 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
              Quick Links
            </Typography>
            {footerLinks.slice(0, 3).map((link, index) => (
              <Link
                key={index}
                href={link.href}
                color="inherit"
                underline="hover"
                sx={{
                  display: 'block',
                  mb: 1,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    color: 'primary.main',
                    transform: 'translateX(4px)',
                  },
                }}
              >
                {link.label}
              </Link>
            ))}
          </Grid>

          <Grid size={{ xs: 6, md: 2 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
              Legal
            </Typography>
            {footerLinks.slice(3).map((link, index) => (
              <Link
                key={index}
                href={link.href}
                color="inherit"
                underline="hover"
                sx={{
                  display: 'block',
                  mb: 1,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    color: 'primary.main',
                    transform: 'translateX(4px)',
                  },
                }}
              >
                {link.label}
              </Link>
            ))}
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
              Get In Touch
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              <Email sx={{ verticalAlign: 'middle', mr: 1 }} />
              bipin79it@gmail.com
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              <WhatsApp sx={{ verticalAlign: 'middle', mr: 1 }} />
              +91 7990081209
            </Typography>
            <Typography variant="body2">Based in India</Typography>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, borderColor: 'divider' }} />

        <Stack sx={{ alignItems: 'center', gap: 0.5 }}>
          <Typography variant="body2" align="center">
            © {currentYear} Bipin. All rights reserved.
          </Typography>
          <Typography variant="body2" align="center" sx={{ mt: 1 }}>
            Made with <Favorite fontSize="small" color="error" /> and <Code fontSize="small" />{' '}
            using React & Material-UI
          </Typography>
          <Typography variant="caption" align="center" sx={{ display: 'block', mt: 1 }}>
            Version {import.meta.env.VITE_APP_VERSION || '1.0.0'}
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;
