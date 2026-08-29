import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// material-ui
import { useScrollTrigger, useTheme, useMediaQuery } from '@mui/material';
import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// assets
import MenuIcon from '@mui/icons-material/Menu';

const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Gallery', id: 'gallery' },
  { label: 'Contact', id: 'contact' },
];

//------------------------------------------ LandingNavbar -------------------------------------------

export function LandingNavbar() {
  const [anchorElNav, setAnchorElNav] = useState<null | HTMLElement>(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();

  // Make navbar transparent at top, solid on scroll
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 50,
  });

  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const scrollToSection = (id: string) => {
    handleCloseNavMenu();
    const element = document.getElementById(id);
    if (element) {
      // Offset for fixed header
      const y = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleDashboardClick = () => {
    handleCloseNavMenu();
    // AppRoutes' <ProtectedRoute> will automatically redirect to /login if not authenticated!
    navigate('/dashboard');
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        background: trigger ? 'rgba(255, 255, 255, 0.9)' : 'transparent',
        boxShadow: trigger ? theme.shadows[4] : 'none',
        backdropFilter: trigger ? 'blur(10px)' : 'none',
        transition: 'all 0.3s ease-in-out',
        color: trigger ? 'text.primary' : 'inherit',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, md: 6 } }}>
        <Typography
          variant="h6"
          noWrap
          sx={{
            fontWeight: 800,
            letterSpacing: '.1rem',
            color: trigger ? 'primary.main' : 'text.primary',
            textDecoration: 'none',
            cursor: 'pointer',
          }}
          onClick={() => scrollToSection('home')}
        >
          PORTFOLIO
        </Typography>

        {isMobile ? (
          <Box>
            <IconButton
              size="large"
              aria-label="menu"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
            >
              <MenuIcon sx={{ color: trigger ? 'text.primary' : 'text.primary' }} />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              keepMounted
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ display: { xs: 'block', md: 'none' } }}
            >
              {navItems.map((item) => (
                <MenuItem key={item.label} onClick={() => scrollToSection(item.id)}>
                  <Typography sx={{ textAlign: 'center', fontWeight: 600 }}>
                    {item.label}
                  </Typography>
                </MenuItem>
              ))}
              <MenuItem onClick={handleDashboardClick}>
                <Typography sx={{ textAlign: 'center', fontWeight: 700 }} color="primary">
                  Dashboard
                </Typography>
              </MenuItem>
            </Menu>
          </Box>
        ) : (
          <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
            {navItems.map((item) => (
              <Button
                key={item.label}
                onClick={() => scrollToSection(item.id)}
                sx={{
                  color: trigger ? 'text.primary' : 'text.primary',
                  fontWeight: 600,
                  '&:hover': { color: 'primary.main', background: 'transparent' },
                }}
              >
                {item.label}
              </Button>
            ))}
            <Button
              variant="contained"
              color="primary"
              onClick={handleDashboardClick}
              sx={{
                borderRadius: 2,
                px: 3,
                fontWeight: 'bold',
                boxShadow: theme.shadows[4],
              }}
            >
              Dashboard
            </Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
}
