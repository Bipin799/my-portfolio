import React from 'react';
import { useNavigate } from 'react-router-dom';

// third-party
import { motion } from 'framer-motion';

// material-ui
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

//-------------------------------------------- CtaSection --------------------------------------------

export function CtaSection() {
  const navigate = useNavigate();

  return (
    <Box sx={{ py: 12, backgroundColor: '#1976d2', color: '#fff', textAlign: 'center' }}>
      <Container maxWidth="md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 3 }}>
            Ready to get started?
          </Typography>
          <Typography variant="h6" sx={{ mb: 5, opacity: 0.9 }}>
            Join thousands of users and elevate your productivity today.
          </Typography>
          <Button
            variant="contained"
            size="large"
            sx={{
              backgroundColor: '#fff',
              color: '#1976d2',
              px: 6,
              py: 1.5,
              fontSize: '1.2rem',
              borderRadius: 8,
              '&:hover': { backgroundColor: '#f0f0f0' },
            }}
            onClick={() => navigate('/register')}
          >
            Create Free Account
          </Button>
        </motion.div>
      </Container>
    </Box>
  );
}
