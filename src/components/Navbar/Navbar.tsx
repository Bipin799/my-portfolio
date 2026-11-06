import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// third-party
import { motion } from 'framer-motion';

// material-ui
import { useTheme, useMediaQuery } from '@mui/material';
import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// assets
import {
  Menu as MenuIcon,
  Home as HomeIcon,
  Person as AboutIcon,
  Build as SkillsIcon,
  Collections as GalleryIcon,
  Email as ContactIcon,
} from '@mui/icons-material';

const Navbar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [anchorEl, setAnchorEl] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const open = Boolean(anchorEl);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const navItems = [
    { label: 'Home', path: '/', icon: <HomeIcon /> },
    { label: 'About', path: '/about', icon: <AboutIcon /> },
    { label: 'Skills', path: '/skills', icon: <SkillsIcon /> },
    { label: 'Gallery', path: '/gallery', icon: <GalleryIcon /> },
    { label: 'Contact', path: '/contact', icon: <ContactIcon /> },
  ];

  return (
    <AppBar
      position="fixed"
      elevation={scrolled ? 4 : 0}
      sx={{
        bgcolor: scrolled ? 'background.paper' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        transition: 'all 0.3s ease',
        py: scrolled ? 0 : 1,
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <Stack direction="row" sx={{ flexGrow: 1, alignItems: 'center' }}>
            <Typography
              variant="h6"
              component={Link}
              to="/"
              sx={{
                fontWeight: 800,
                letterSpacing: 1,
                textDecoration: 'none',
                color: 'text.primary',
                display: 'flex',
                alignItems: 'center',
                gap: 1,
              }}
            >
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                BP
              </motion.span>
              <Box
                component="span"
                sx={{
                  width: 8,
                  height: 8,
                  bgcolor: 'primary.main',
                  borderRadius: '50%',
                  mx: 1,
                }}
              />
              <motion.span
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                Portfolio
              </motion.span>
            </Typography>
          </Stack>

          {!isMobile && (
            <Stack direction="row">
              {navItems.map((item, index) => (
                <Button
                  key={item.label}
                  component={Link}
                  to={item.path}
                  startIcon={item.icon}
                  sx={{
                    mx: 1,
                    color: 'text.primary',
                    fontWeight: 600,
                    '&:hover': {
                      color: 'primary.main',
                    },
                    transition: 'all 0.2s ease',
                  }}
                >
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {item.label}
                  </motion.div>
                </Button>
              ))}
            </Stack>
          )}

          {isMobile && (
            <>
              <IconButton
                size="large"
                edge="end"
                color="inherit"
                aria-label="menu"
                onClick={handleMenuOpen}
                sx={{ color: 'text.primary' }}
              >
                <MenuIcon />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={handleMenuClose}
                slotProps={{
                  paper: {
                    sx: {
                      mt: 5,
                      minWidth: 200,
                      borderRadius: 2,
                      boxShadow: theme.shadows[10],
                    },
                  },
                }}
              >
                {navItems.map((item) => (
                  <MenuItem
                    key={item.label}
                    component={Link}
                    to={item.path}
                    onClick={handleMenuClose}
                    sx={{
                      py: 1.5,
                      px: 3,
                      '&:hover': {
                        bgcolor: 'action.hover',
                      },
                    }}
                  >
                    <Stack direction="row" sx={{ alignItems: 'center' }}>
                      <Box sx={{ mr: 2, color: 'primary.main' }}>{item.icon}</Box>
                      {item.label}
                    </Stack>
                  </MenuItem>
                ))}
              </Menu>
            </>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;
