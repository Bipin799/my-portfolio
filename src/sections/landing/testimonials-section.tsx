import React from 'react';

// third-party
import { motion } from 'framer-motion';

// material-ui
import Avatar from '@mui/material/Avatar';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

const reviews = [
  {
    name: 'Sarah Jenkins',
    role: 'CTO, TechCorp',
    text: 'This platform completely revolutionized our workflow. Absolutely incredible.',
  },
  {
    name: 'David Chen',
    role: 'Lead Developer',
    text: 'The best developer experience I have ever had. The UI is stunning and fast.',
  },
];

//--------------------- TestimonialsSection ---------------------

export function TestimonialsSection() {
  return (
    <Box sx={{ py: 12, bgcolor: 'background.default' }}>
      <Container maxWidth="md">
        <Typography variant="h3" sx={{ textAlign: 'center', fontWeight: 'bold', mb: 8 }}>
          Trusted by Leaders
        </Typography>
        <Grid container spacing={4}>
          {reviews.map((review, index) => (
            <Grid size={{ xs: 12, sm: 6 }} key={review.name}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <Paper sx={{ p: 4, borderRadius: 4, boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
                  <Typography variant="body1" sx={{ fontStyle: 'italic', mb: 4 }}>
                    "{review.text}"
                  </Typography>
                  <Stack direction="row" sx={{ alignItems: 'center', gap: 2 }}>
                    <Avatar>{review.name.charAt(0)}</Avatar>
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                        {review.name}
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        {review.role}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
