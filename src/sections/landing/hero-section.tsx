import React from 'react';
import { useNavigate } from 'react-router-dom';

// third-party
import { motion } from 'framer-motion';

// material-ui
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

//------------------------------------------- HeroSection --------------------------------------------

export function HeroSection() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #f4f6f8 0%, #e3f2fd 100%)',
        textAlign: 'center',
        pt: 10,
      }}
    >
      <Container maxWidth="md">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Typography variant="h2" sx={{ fontWeight: 'bold', color: '#1976d2', mb: 3 }}>
            Build Faster. Scale Smarter.
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Typography variant="h5" color="textSecondary" sx={{ mb: 5, lineHeight: 1.6 }}>
            The all-in-one platform for modern teams. Experience seamless integration, powerful
            analytics, and unmatched performance.
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Button
            variant="contained"
            size="large"
            sx={{ px: 5, py: 1.5, fontSize: '1.1rem', borderRadius: 8, mr: 2 }}
            onClick={() => navigate('/register')}
          >
            Get Started Free
          </Button>
          <Button
            variant="outlined"
            size="large"
            sx={{ px: 5, py: 1.5, fontSize: '1.1rem', borderRadius: 8 }}
            onClick={() => navigate('/login')}
          >
            Login
          </Button>
        </motion.div>
      </Container>
    </Box>
  );
}
