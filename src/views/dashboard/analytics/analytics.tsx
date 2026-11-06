import React from 'react';

// third-party
import { motion } from 'framer-motion';

// material-ui
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// projects-imports
import { MainCard } from '../../../components/MainCard';

const Analytics = () => {
  return (
    <MainCard sx={{ minHeight: '100vh', borderRadius: 3, p: { xs: 2, md: 4 } }}>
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
                  bgcolor: 'background.paper',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                  borderRadius: 3,
                }}
              >
                <Stack
                  direction="column"
                  sx={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100%',
                    width: '100%',
                  }}
                >
                  <CardContent sx={{ width: '100%', textAlign: 'center' }}>
                    <Typography color="textSecondary">Chart Placeholder {item}</Typography>
                    <Box
                      sx={{
                        height: 150,
                        width: '80%',
                        margin: '0 auto',
                        bgcolor: 'action.disabledBackground',
                        mt: 2,
                        borderRadius: 2,
                      }}
                    />
                  </CardContent>
                </Stack>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </MainCard>
  );
};

export default Analytics;
