import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// third-party
import { motion } from 'framer-motion';

// material-ui
import { useScrollTrigger, useTheme, useMediaQuery } from '@mui/material';
import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// assets
import logo from '../../../logo.svg';
import EmailIcon from '@mui/icons-material/Email';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import MenuIcon from '@mui/icons-material/Menu';

const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Portfolio', id: 'gallery' },
  { label: 'Skills', id: 'skills' },
  { label: 'Contact', id: 'contact' },
];

//--------------------- LandingNavbar ---------------------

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
    navigate('/dashboard');
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        background: trigger
          ? theme.palette.mode === 'dark'
            ? 'rgba(15, 23, 42, 0.85)'
            : 'rgba(255, 255, 255, 0.85)'
          : 'transparent',
        boxShadow: trigger ? theme.shadows[8] : 'none',
        backdropFilter: trigger ? 'blur(16px)' : 'none',
        borderBottom: trigger ? `1px solid ${theme.palette.divider}` : 'none',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        color: trigger ? 'text.primary' : 'inherit',
      }}
    >
      <Toolbar
        sx={{
          justifyContent: 'space-between',
          px: { xs: 2, md: 6 },
          py: trigger ? 0.5 : 2,
          transition: 'padding 0.4s ease',
        }}
      >
        {/* LEFT SIDE: Contact Info / Socials */}
        <Stack direction="row" sx={{ flex: 1, alignItems: 'center', gap: 1 }}>
          {!isMobile && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <IconButton
                size="small"
                href="mailto:contact@example.com"
                sx={{
                  color: 'text.primary',
                  '&:hover': { color: 'primary.main', transform: 'translateY(-2px)' },
                  transition: 'all 0.2s',
                }}
              >
                <EmailIcon fontSize="small" />
              </IconButton>
              <IconButton
                size="small"
                href="https://linkedin.com/in/bipin-prajapati-79au"
                target="_blank"
                sx={{
                  color: 'text.primary',
                  '&:hover': { color: 'primary.main', transform: 'translateY(-2px)' },
                  transition: 'all 0.2s',
                }}
              >
                <LinkedInIcon fontSize="small" />
              </IconButton>
              <IconButton
                size="small"
                href="https://github.com/Bipin799/"
                target="_blank"
                sx={{
                  color: 'text.primary',
                  '&:hover': { color: 'primary.main', transform: 'translateY(-2px)' },
                  transition: 'all 0.2s',
                }}
              >
                <GitHubIcon fontSize="small" />
              </IconButton>
            </motion.div>
          )}
        </Stack>

        {/* CENTER: Logo */}
        <Stack
          direction="row"
          sx={{ flex: 1, justifyContent: 'center', alignItems: 'center', cursor: 'pointer' }}
          onClick={() => scrollToSection('home')}
          component={motion.div}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <img
            src={logo}
            alt="Logo"
            style={{
              height: trigger ? 32 : 40,
              width: 'auto',
              transition: 'height 0.4s ease',
              marginRight: '8px',
            }}
          />
          <Typography
            variant="h5"
            noWrap
            sx={{
              fontWeight: 800,
              letterSpacing: '.15rem',
              background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              display: { xs: 'none', sm: 'block' },
            }}
          >
            BIPIN
          </Typography>
        </Stack>

        {/* RIGHT SIDE: Navigation Menus */}
        <Stack direction="row" sx={{ flex: 1, justifyContent: 'flex-end', alignItems: 'center' }}>
          {isMobile ? (
            <Box>
              <IconButton
                size="large"
                aria-label="menu"
                onClick={handleOpenNavMenu}
                color="inherit"
              >
                <MenuIcon sx={{ color: trigger ? 'text.primary' : 'text.primary' }} />
              </IconButton>
              <Menu
                anchorEl={anchorElNav}
                open={Boolean(anchorElNav)}
                onClose={handleCloseNavMenu}
                sx={{ display: { xs: 'block', md: 'none' } }}
              >
                {navItems.map((item) => (
                  <MenuItem key={item.label} onClick={() => scrollToSection(item.id)}>
                    <Typography sx={{ textAlign: 'center', fontWeight: 600, fontFamily: 'Outfit' }}>
                      {item.label}
                    </Typography>
                  </MenuItem>
                ))}
                <MenuItem onClick={handleDashboardClick}>
                  <Typography
                    sx={{ textAlign: 'center', fontWeight: 700, fontFamily: 'Outfit' }}
                    color="primary"
                  >
                    Dashboard
                  </Typography>
                </MenuItem>
              </Menu>
            </Box>
          ) : (
            <Stack direction="row" sx={{ gap: 2, alignItems: 'center' }}>
              {navItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <Button
                    onClick={() => scrollToSection(item.id)}
                    sx={{
                      color: 'text.primary',
                      fontWeight: 600,
                      fontFamily: 'Outfit',
                      fontSize: '0.95rem',
                      position: 'relative',
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        bottom: 4,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: 0,
                        height: 2,
                        backgroundColor: 'primary.main',
                        transition: 'width 0.3s ease',
                      },
                      '&:hover': {
                        color: 'primary.main',
                        background: 'transparent',
                        '&::after': { width: '80%' },
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
              >
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleDashboardClick}
                  sx={{
                    borderRadius: 8,
                    px: 3,
                    py: 1,
                    fontWeight: 800,
                    fontFamily: 'Outfit',
                    textTransform: 'none',
                    boxShadow: `0 8px 16px -4px ${theme.palette.primary.main}80`,
                    '&:hover': {
                      boxShadow: `0 12px 20px -4px ${theme.palette.primary.main}99`,
                      transform: 'translateY(-2px)',
                    },
                    transition: 'all 0.3s',
                  }}
                >
                  Dashboard
                </Button>
              </motion.div>
            </Stack>
          )}
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
