import React, { useState } from 'react';
import { 
  Container, 
  Typography, 
  Box, 
  TextField, 
  Button, 
  Grid, 
  IconButton,
  useTheme,
  useMediaQuery,
  CircularProgress,
  Snackbar,
  Alert
} from '@mui/material';
import { 
  Send, 
  Close,
  EmailRounded,
  PhoneRounded,
  LocationOnRounded,
  GitHub,
  LinkedIn,
  Twitter,
  Instagram
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setLoading(true);

  //   try {
  //     await emailjs.send(
  //       process.env.REACT_APP_EMAILJS_SERVICE_ID,
  //       process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
  //       formData,
  //       process.env.REACT_APP_EMAILJS_USER_ID
  //     );

  //     setSnackbar({
  //       open: true,
  //       message: 'Message sent successfully!',
  //       severity: 'success'
  //     });
  //     setFormData({
  //       name: '',
  //       email: '',
  //       message: ''
  //     });
  //   } catch (error) {
  //     setSnackbar({
  //       open: true,
  //       message: 'Failed to send message. Please try again.',
  //       severity: 'error'
  //     });
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
  
    // Simulate sending (no actual email sent)
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay
    
    setSnackbar({
      open: true,
      message: 'Message sent successfully!',
      severity: 'success'
    });
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      message: ''
    });
    
    setLoading(false);
  };

  const handleCloseSnackbar = () => {
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  const contactMethods = [
    {
      icon: <EmailRounded fontSize="large" />,
      title: "Email Me",
      subtitle: "bipin79it@gmail.com",
      action: "mailto:bipin79it@gmail.com"
    },
    {
      icon: <PhoneRounded fontSize="large" />,
      title: "Call Me",
      subtitle: "+91 7990081209",
      action: "tel:+917990081209"
    },
    {
      icon: <LocationOnRounded fontSize="large" />,
      title: "Location",
      subtitle: "India",
      action: "https://maps.google.com"
    }
  ];

  const socialLinks = [
    { icon: <GitHub />, url: "https://github.com/Bipin799/" },
    { icon: <LinkedIn />, url: "https://www.linkedin.com/in/bipin-prajapati-79au" },
    { icon: <Twitter />, url: "https://x.com/BipinPra710?t=p8HvxLU0Tzj__-56j_H_Nw&s=08" },
    { icon: <Instagram />, url: "https://www.instagram.com/bipin.prajapati__?igsh=Y2hiM20wdXFscnM4" }
  ];

  return (
    <Container maxWidth="xl" sx={{ py: 8 }}>
      <Grid container spacing={6} alignItems="center">
        {/* Left Side - Contact Form */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Box sx={{ 
              bgcolor: 'background.paper',
              p: 6,
              borderRadius: 4,
              boxShadow: theme.shadows[10],
              position: 'relative',
              overflow: 'hidden',
              '&:before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '5px',
                background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`
              }
            }}>
              <Typography variant="h3" sx={{ 
                fontWeight: 800,
                mb: 2,
                background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Let's Connect
              </Typography>
              
              <Typography variant="body1" sx={{ 
                mb: 4,
                color: 'text.secondary',
                fontSize: '1.1rem'
              }}>
                Have a project in mind or want to chat? Fill out the form and I'll get back to you within 24 hours.
              </Typography>

              <Box component="form" onSubmit={handleSubmit}>
                <TextField
                  fullWidth
                  label="Your Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  sx={{ mb: 3 }}
                  InputProps={{
                    sx: {
                      borderRadius: 2,
                      bgcolor: 'background.default'
                    }
                  }}
                />
                
                <TextField
                  fullWidth
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  sx={{ mb: 3 }}
                  InputProps={{
                    sx: {
                      borderRadius: 2,
                      bgcolor: 'background.default'
                    }
                  }}
                />
                
                <TextField
                  fullWidth
                  label="Your Message"
                  name="message"
                  multiline
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  sx={{ mb: 4 }}
                  InputProps={{
                    sx: {
                      borderRadius: 2,
                      bgcolor: 'background.default'
                    }
                  }}
                />
                
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={loading}
                  endIcon={loading ? <CircularProgress size={24} /> : <Send />}
                  sx={{
                    px: 5,
                    py: 1.5,
                    borderRadius: 2,
                    fontWeight: 700,
                    fontSize: '1rem',
                    background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: theme.shadows[8]
                    },
                    transition: 'all 0.3s ease'
                  }}
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </Button>
              </Box>
            </Box>
          </motion.div>
        </Grid>

        {/* Right Side - Contact Info */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Box sx={{ 
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              pl: { md: 6 }
            }}>
              <Typography variant="h4" sx={{ 
                fontWeight: 800,
                mb: 4,
                color: 'text.primary'
              }}>
                Other Ways to Reach Me
              </Typography>

              <Box sx={{ mb: 6 }}>
                {contactMethods.map((method, index) => (
                  <Box key={index} sx={{ 
                    display: 'flex',
                    alignItems: 'center',
                    mb: 3,
                    p: 3,
                    borderRadius: 3,
                    bgcolor: 'background.default',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateX(10px)',
                      boxShadow: theme.shadows[4]
                    }
                  }}>
                    <Box sx={{
                      mr: 3,
                      width: 60,
                      height: 60,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: 'primary.light',
                      color: 'primary.main'
                    }}>
                      {method.icon}
                    </Box>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        {method.title}
                      </Typography>
                      <Typography variant="body1" sx={{ 
                        color: 'text.secondary',
                        mb: 1
                      }}>
                        {method.subtitle}
                      </Typography>
                      <Button 
                        href={method.action} 
                        size="small" 
                        sx={{ 
                          textTransform: 'none',
                          fontWeight: 600,
                          px: 0,
                          '&:hover': {
                            color: 'primary.main'
                          }
                        }}
                      >
                        Contact Now →
                      </Button>
                    </Box>
                  </Box>
                ))}
              </Box>

              <Box>
                <Typography variant="h6" sx={{ 
                  fontWeight: 700,
                  mb: 3
                }}>
                  Follow Me On
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  {socialLinks.map((social, index) => (
                    <IconButton
                      key={index}
                      href={social.url}
                      target="_blank"
                      sx={{
                        width: 50,
                        height: 50,
                        bgcolor: 'background.paper',
                        color: 'text.primary',
                        '&:hover': {
                          bgcolor: 'primary.main',
                          color: 'common.white'
                        },
                        transition: 'all 0.3s ease'
                      }}
                    >
                      {social.icon}
                    </IconButton>
                  ))}
                </Box>
              </Box>
            </Box>
          </motion.div>
        </Grid>
      </Grid>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert
          severity={snackbar.severity}
          elevation={6}
          variant="filled"
          action={
            <IconButton
              size="small"
              aria-label="close"
              color="inherit"
              onClick={handleCloseSnackbar}
            >
              <Close fontSize="small" />
            </IconButton>
          }
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Contact;