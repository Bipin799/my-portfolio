import React from 'react';

// third-party
import { motion } from 'framer-motion';

// material-ui
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import FormControlLabel from '@mui/material/FormControlLabel';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// projects-imports
import { MainCard } from '../../../components/MainCard';

const Settings = () => {
  return (
    <MainCard sx={{ maxWidth: '600px', minHeight: '100vh', p: { xs: 2, md: 4 } }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold' }}>
        Settings
      </Typography>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <Paper sx={{ p: 4, borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <Typography variant="h6" gutterBottom>
            Preferences
          </Typography>
          <FormControlLabel
            control={<Switch defaultChecked />}
            label="Email Notifications"
            sx={{ display: 'block', mb: 2 }}
          />
          <FormControlLabel
            control={<Switch />}
            label="Dark Mode"
            sx={{ display: 'block', mb: 3 }}
          />

          <Divider sx={{ my: 3 }} />

          <Typography variant="h6" gutterBottom>
            Account Security
          </Typography>
          <Button variant="outlined" color="primary" sx={{ mt: 1 }}>
            Change Password
          </Button>

          <Divider sx={{ my: 3 }} />

          <Stack direction="row" sx={{ justifyContent: 'flex-end' }}>
            <Button variant="contained" color="primary">
              Save Changes
            </Button>
          </Stack>
        </Paper>
      </motion.div>
    </MainCard>
  );
};

export default Settings;
