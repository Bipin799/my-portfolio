import React from 'react';

// material-ui
import Box from '@mui/material/Box';

// projects-imports
import { LandingNavbar } from '../../components/common/header/landing-navbar';
import About from '../../sections/landing/About/About';
import Contact from '../../sections/landing/Contact/Contact';
import Gallery from '../../sections/landing/Gallery/Gallery';
import Home from '../../sections/landing/Home/Home';
import Skills from '../../sections/landing/Skills/Skills';

//------------------------------------------- LandingView --------------------------------------------

export function LandingView() {
  return (
    <Box sx={{ overflowX: 'hidden', bgcolor: 'background.default' }}>
      <LandingNavbar />

      {/* 
        Wrap sections in Box with id for smooth scrolling from navbar 
        Adding padding top so content is not hidden under fixed navbar
      */}
      <Box id="home" sx={{ pt: { xs: 8, md: 10 } }}>
        <Home />
      </Box>

      <Box id="about" sx={{ pt: 10 }}>
        <About />
      </Box>

      <Box id="skills" sx={{ pt: 10 }}>
        <Skills />
      </Box>

      <Box id="gallery" sx={{ pt: 10 }}>
        <Gallery />
      </Box>

      <Box id="contact" sx={{ pt: 10, pb: 4 }}>
        <Contact />
      </Box>
    </Box>
  );
}

export default LandingView;
