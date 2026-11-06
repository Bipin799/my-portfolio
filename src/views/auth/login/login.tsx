import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

// third-party
import { motion } from 'framer-motion';

// material-ui
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// projects-imports
import { useAuth } from '../../../hooks/use-auth';

//--------------------- Login ---------------------

export function Login() {
  const { login, loading, error, isAuthenticated } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  // If already authenticated, go to dashboard
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login({ email, password });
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
            Welcome Back
          </Typography>
          <Typography color="textSecondary" sx={{ textAlign: 'center', mb: 4 }}>
            Sign in to continue to your dashboard
          </Typography>

          {error && (
            <Box
              sx={{
                bgcolor: 'error.light',
                color: 'error.main',
                p: 2,
                borderRadius: 1,
                mb: 3,
                textAlign: 'center',
              }}
            >
              <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                {error}
              </Typography>
            </Box>
          )}

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Email Address"
              type="email"
              margin="normal"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <TextField
              fullWidth
              label="Password"
              type="password"
              margin="normal"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              disabled={loading}
              sx={{ mt: 3, mb: 2, py: 1.5, fontWeight: 'bold' }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Login'}
            </Button>
          </form>

          <Typography variant="body2" sx={{ textAlign: 'center', mt: 2 }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: 'inherit', textDecoration: 'none' }}>
              <Typography
                component="span"
                color="primary.main"
                sx={{ '&:hover': { textDecoration: 'underline' } }}
              >
                Create one
              </Typography>
            </Link>
          </Typography>
        </Paper>
      </motion.div>
    </Stack>
  );
}

export default Login;
