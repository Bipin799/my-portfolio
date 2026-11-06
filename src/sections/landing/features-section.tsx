import React from 'react';

// third-party
import { motion } from 'framer-motion';

// material-ui
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// assets
import SecurityIcon from '@mui/icons-material/Security';
import SpeedIcon from '@mui/icons-material/Speed';
import SyncIcon from '@mui/icons-material/Sync';

const features = [
  {
    icon: <SpeedIcon fontSize="large" color="primary" />,
    title: 'Lightning Fast',
    desc: 'Built on modern architecture ensuring blazing fast load times.',
  },
  {
    icon: <SecurityIcon fontSize="large" color="primary" />,
    title: 'Enterprise Security',
    desc: 'Bank-grade encryption protecting your data at all times.',
  },
  {
    icon: <SyncIcon fontSize="large" color="primary" />,
    title: 'Real-time Sync',
    desc: 'Collaborate with your team seamlessly in real-time.',
  },
];

//--------------------- FeaturesSection ---------------------

export function FeaturesSection() {
  return (
    <Box sx={{ py: 12, bgcolor: 'background.paper' }}>
      <Container maxWidth="lg">
        <Typography variant="h3" sx={{ textAlign: 'center', fontWeight: 'bold', mb: 8 }}>
          Why Choose Us?
        </Typography>
        <Grid container spacing={4}>
          {features.map((feat, index) => (
            <Grid size={{ xs: 12, md: 4 }} key={feat.title}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <Paper
                  sx={{
                    p: 4,
                    textAlign: 'center',
                    borderRadius: 4,
                    height: '100%',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                    transition: 'transform 0.3s',
                    '&:hover': { transform: 'translateY(-10px)' },
                  }}
                >
                  <Box sx={{ mb: 3, display: 'flex', justifyContent: 'center' }}>{feat.icon}</Box>
                  <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2 }}>
                    {feat.title}
                  </Typography>
                  <Typography color="textSecondary">{feat.desc}</Typography>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
