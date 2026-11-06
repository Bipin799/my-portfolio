import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

// third-party
import { motion } from 'framer-motion';

// material-ui
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

const Register = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/login');
    }, 1500);
  };

  return (
    <Stack
      direction="column"
      sx={{
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        bgcolor: 'background.default',
        p: 2,
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <Paper
          sx={{
            p: 5,
            borderRadius: 3,
            maxWidth: 450,
            width: '100%',
            boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
          }}
        >
          <Typography variant="h4" sx={{ fontWeight: 'bold', textAlign: 'center', mb: 1 }}>
            Create Account
          </Typography>
          <Typography color="textSecondary" sx={{ textAlign: 'center', mb: 4 }}>
            Join our platform today
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField fullWidth label="Full Name" margin="normal" required />
            <TextField fullWidth label="Email Address" type="email" margin="normal" required />
            <TextField fullWidth label="Password" type="password" margin="normal" required />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              disabled={loading}
              sx={{ mt: 3, mb: 2, py: 1.5, fontWeight: 'bold' }}
            >
              {loading ? 'Creating account...' : 'Register'}
            </Button>
          </form>

          <Typography variant="body2" sx={{ textAlign: 'center', mt: 2 }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'inherit', textDecoration: 'none' }}>
              <Typography
                component="span"
                color="primary.main"
                sx={{ '&:hover': { textDecoration: 'underline' } }}
              >
                Login here
              </Typography>
            </Link>
          </Typography>
        </Paper>
      </motion.div>
    </Stack>
  );
};

export default Register;
