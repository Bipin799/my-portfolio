import React from 'react';

// third-party
import { motion } from 'framer-motion';

// material-ui
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// projects-imports
import { MainCard } from '../../../components/MainCard';

const Profile = () => {
  return (
    <MainCard sx={{ maxWidth: '800px', mx: 'auto', minHeight: '100vh', p: { xs: 2, md: 4 } }}>
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Paper
          sx={{
            p: 4,
            borderRadius: 3,
            boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
            textAlign: 'center',
            mb: 4,
          }}
        >
          <Avatar
            sx={{
              width: 100,
              height: 100,
              mx: 'auto',
              mb: 2,
              bgcolor: 'primary.main',
              fontSize: '2.5rem',
            }}
          >
            A
          </Avatar>
          <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
            Admin User
          </Typography>
          <Typography color="textSecondary">bipin79it@gmail.com</Typography>
        </Paper>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Paper sx={{ p: 4, borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <Typography variant="h6" gutterBottom>
            Edit Profile
          </Typography>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField fullWidth label="First Name" defaultValue="Admin" margin="normal" />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField fullWidth label="Last Name" defaultValue="User" margin="normal" />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                label="Email"
                defaultValue="bipin79it@gmail.com"
                margin="normal"
              />
            </Grid>
          </Grid>
          <Stack direction="row" sx={{ justifyContent: 'flex-end', mt: 3 }}>
            <Button variant="contained">Update Profile</Button>
          </Stack>
        </Paper>
      </motion.div>
    </MainCard>
  );
};

export default Profile;
