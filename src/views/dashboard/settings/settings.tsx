import React from 'react';

// third-party
import { motion } from 'framer-motion';

// material-ui
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import FormControlLabel from '@mui/material/FormControlLabel';
import Paper from '@mui/material/Paper';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

const Settings = () => {
  return (
    <Box sx={{ maxWidth: '600px' }}>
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

          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button variant="contained" color="primary">
              Save Changes
            </Button>
          </Box>
        </Paper>
      </motion.div>
    </Box>
  );
};

export default Settings;
