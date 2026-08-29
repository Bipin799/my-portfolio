import React from 'react';

// third-party
import { motion } from 'framer-motion';

// material-ui
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

const Analytics = () => {
  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold' }}>
        Analytics
      </Typography>
      <Grid container spacing={3}>
        {[1, 2, 3, 4].map((item, index) => (
          <Grid size={{ xs: 12, md: 6 }} key={item}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <Card
                sx={{
                  height: 250,
                  display: 'flex',
                  alignItems: 'center',
                  justifyItems: 'center',
                  backgroundColor: '#fff',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                  borderRadius: 3,
                }}
              >
                <CardContent sx={{ width: '100%', textAlign: 'center' }}>
                  <Typography color="textSecondary">Chart Placeholder {item}</Typography>
                  <Box
                    sx={{
                      height: 150,
                      width: '80%',
                      margin: '0 auto',
                      backgroundColor: '#e0e0e0',
                      mt: 2,
                      borderRadius: 2,
                    }}
                  />
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Analytics;
