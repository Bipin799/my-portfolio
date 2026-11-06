import React from 'react';

// third-party
import { motion } from 'framer-motion';

// material-ui
import { useTheme } from '@mui/material';
import Box from '@mui/material/Box';

// projects-imports
import { LandingNavbar } from '../../components/common/header/landing-navbar';
import About from '../../sections/landing/About/About';
import Contact from '../../sections/landing/Contact/Contact';
import Gallery from '../../sections/landing/Gallery/Gallery';
import Home from '../../sections/landing/Home/Home';
import Skills from '../../sections/landing/Skills/Skills';

//--------------------- Background Blobs ---------------------
const BackgroundBlobs = () => {
  const theme = useTheme();
  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: 'hidden',
        zIndex: -1,
        background:
          theme.palette.mode === 'dark'
            ? `radial-gradient(circle at 50% 50%, ${theme.palette.background.default} 0%, ${theme.palette.common.black} 100%)`
            : `radial-gradient(circle at 50% 50%, ${theme.palette.common.white} 0%, ${theme.palette.background.default} 100%)`,
      }}
    >
      {/* Top Left Primary Blob */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
          x: ['-10%', '10%', '-10%'],
          y: ['-10%', '10%', '-10%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          position: 'absolute',
          top: '-15%',
          left: '-10%',
          width: '50vw',
          height: '50vw',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${theme.palette.primary.main} 0%, transparent 70%)`,
          opacity: theme.palette.mode === 'dark' ? 0.15 : 0.08,
          filter: 'blur(80px)',
        }}
      />

      {/* Bottom Right Secondary Blob */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, -90, 0],
          x: ['10%', '-10%', '10%'],
          y: ['10%', '-10%', '10%'],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          position: 'absolute',
          bottom: '-20%',
          right: '-10%',
          width: '60vw',
          height: '60vw',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${theme.palette.secondary.main} 0%, transparent 70%)`,
          opacity: theme.palette.mode === 'dark' ? 0.15 : 0.08,
          filter: 'blur(100px)',
        }}
      />

      {/* Center Accent Blob */}
      <motion.div
        animate={{
          scale: [1, 1.5, 1],
          x: ['0%', '20%', '-20%', '0%'],
          y: ['0%', '-20%', '20%', '0%'],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          position: 'absolute',
          top: '30%',
          left: '30%',
          width: '40vw',
          height: '40vw',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${theme.palette.info.main} 0%, transparent 70%)`,
          opacity: theme.palette.mode === 'dark' ? 0.1 : 0.05,
          filter: 'blur(120px)',
        }}
      />
    </Box>
  );
};

//--------------------- LandingView ---------------------

export function LandingView() {
  return (
    <Box sx={{ overflowX: 'hidden', position: 'relative', minHeight: '100vh' }}>
      <BackgroundBlobs />
      <LandingNavbar />

      <Box id="home" sx={{ pt: { xs: 12, md: 16 } }}>
        <Home />
      </Box>

      {/* Decorative Divider */}
      <Box
        sx={{
          width: '100%',
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(148, 163, 184, 0.2), transparent)',
        }}
      />

      <Box id="about" sx={{ pt: 12, pb: 6 }}>
        <About />
      </Box>

      <Box id="skills" sx={{ pt: 12, pb: 6 }}>
        <Skills />
      </Box>

      <Box
        sx={{
          width: '100%',
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(148, 163, 184, 0.2), transparent)',
        }}
      />

      <Box id="gallery" sx={{ pt: 12, pb: 6 }}>
        <Gallery />
      </Box>

      <Box id="contact" sx={{ pt: 12, pb: 12 }}>
        <Contact />
      </Box>
    </Box>
  );
}

export default LandingView;
