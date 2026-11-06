import React, { useState } from 'react';

// third-party
import { motion } from 'framer-motion';

// material-ui
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Snackbar from '@mui/material/Snackbar';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { TextFieldProps } from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { useTheme, Theme } from '@mui/material/styles';
import Box from '@mui/material/Box';

// assets
import { Email, Phone, LocationOn, Send, GitHub, LinkedIn, Twitter } from '@mui/icons-material';

const CustomTextField = ({ theme, ...props }: TextFieldProps & { theme: Theme }) => (
  <TextField
    {...props}
    variant="filled"
    fullWidth
    sx={{
      '& .MuiFilledInput-root': {
        bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.4)',
        borderRadius: 2,
        transition: 'all 0.3s ease',
        '&:hover': {
          bgcolor:
            theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.6)',
        },
        '&.Mui-focused': {
          bgcolor:
            theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.8)',
          boxShadow: `0 4px 20px -5px ${theme.palette.primary.main}40`,
        },
        '&:before, &:after': {
          display: 'none', // Remove the default underline
        },
      },
      '& .MuiInputLabel-root': {
        color: 'text.secondary',
        '&.Mui-focused': {
          color: 'primary.main',
          fontWeight: 600,
        },
      },
    }}
  />
);

const getGlassStyles = (theme: Theme) => ({
  background: theme.palette.mode === 'dark' ? 'rgba(18, 18, 18, 0.4)' : 'rgba(255, 255, 255, 0.5)',
  backdropFilter: 'blur(16px)',
  WebkitBackdropFilter: 'blur(16px)',
  border: `1px solid ${theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.4)'}`,
  boxShadow: `0 8px 32px 0 ${theme.palette.mode === 'dark' ? 'rgba(0, 0, 0, 0.3)' : 'rgba(31, 38, 135, 0.05)'}`,
  borderRadius: 4,
});

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 100, damping: 12 },
  },
};

const Contact = () => {
  const theme = useTheme();
  const glassStyles = getGlassStyles(theme);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ open: false, message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setToast({ open: true, message: 'Message sent successfully! I will get back to you soon.' });
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  const contactInfo = [
    {
      icon: <Email fontSize="large" />,
      title: 'Email',
      value: 'bipinprajapati374@gmail.com',
      link: 'mailto:bipinprajapati374@gmail.com',
    },
    {
      icon: <Phone fontSize="large" />,
      title: 'Phone',
      value: '+91 8238699119',
      link: 'tel:+918238699119',
    },
    {
      icon: <LocationOn fontSize="large" />,
      title: 'Location',
      value: 'Ankleshwar, Gujarat, India',
      link: '#',
    },
  ];

  return (
    <Container maxWidth="lg" sx={{ mt: { xs: 2, md: 4 }, mb: 8, px: { xs: 2, sm: 3 } }}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography
            variant="h2"
            gutterBottom
            sx={{
              fontWeight: 800,
              background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.secondary.main} 90%)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '0px 2px 10px rgba(0,0,0,0.1)',
            }}
          >
            Get In Touch
          </Typography>
          <Typography
            variant="body1"
            sx={{
              maxWidth: 700,
              mx: 'auto',
              fontSize: '1.2rem',
              lineHeight: 1.8,
              color: 'text.secondary',
            }}
          >
            Have a project in mind, a question, or just want to say hi? I'd love to hear from you.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 5 }}>
            <motion.div variants={itemVariants} style={{ height: '100%' }}>
              <Stack
                direction="column"
                sx={{
                  ...glassStyles,
                  p: { xs: 3, md: 5 },
                  height: '100%',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <Box
                  sx={{
                    position: 'absolute',
                    top: -50,
                    right: -50,
                    width: 200,
                    height: 200,
                    borderRadius: '50%',
                    background: `radial-gradient(circle, ${theme.palette.primary.main}20 0%, transparent 70%)`,
                    filter: 'blur(30px)',
                  }}
                />

                <Typography variant="h4" sx={{ fontWeight: 800, mb: 4 }}>
                  Contact Information
                </Typography>

                <Stack direction="column" sx={{ gap: 3, mb: 6 }}>
                  {contactInfo.map((info, idx) => (
                    <Stack
                      direction="row"
                      key={idx}
                      sx={{
                        alignItems: 'center',
                        p: 2.5,
                        borderRadius: 3,
                        background:
                          theme.palette.mode === 'dark'
                            ? 'rgba(255,255,255,0.03)'
                            : 'rgba(255,255,255,0.6)',
                        border: `1px solid ${theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.4)'}`,
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'translateX(10px)',
                          background:
                            theme.palette.mode === 'dark'
                              ? 'rgba(255,255,255,0.08)'
                              : 'rgba(255,255,255,1)',
                          borderColor: 'primary.main',
                          boxShadow: `0 8px 24px -5px ${theme.palette.primary.main}40`,
                        },
                      }}
                    >
                      <Stack
                        sx={{
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: 50,
                          height: 50,
                          borderRadius: '12px',
                          background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                          color: 'common.white',
                          mr: 3,
                          boxShadow: `0 4px 15px -3px ${theme.palette.primary.main}`,
                        }}
                      >
                        {React.cloneElement(info.icon as React.ReactElement<any>, {
                          fontSize: 'medium',
                        })}
                      </Stack>
                      <Box>
                        <Typography
                          variant="subtitle2"
                          color="text.secondary"
                          sx={{ fontWeight: 600, mb: 0.5, letterSpacing: 0.5 }}
                        >
                          {info.title.toUpperCase()}
                        </Typography>
                        <Typography
                          variant="body1"
                          component="a"
                          href={info.link}
                          sx={{
                            color: 'text.primary',
                            textDecoration: 'none',
                            fontWeight: 700,
                            '&:hover': { color: 'primary.main' },
                            transition: 'color 0.2s',
                          }}
                        >
                          {info.value}
                        </Typography>
                      </Box>
                    </Stack>
                  ))}
                </Stack>

                <Box sx={{ mt: 'auto' }}>
                  <Typography
                    variant="subtitle2"
                    color="text.secondary"
                    sx={{ mb: 2, fontWeight: 600 }}
                  >
                    Connect with me
                  </Typography>
                  <Stack direction="row" sx={{ gap: 2 }}>
                    {[
                      { icon: <GitHub />, link: 'https://github.com/Bipin799/' },
                      {
                        icon: <LinkedIn />,
                        link: 'https://www.linkedin.com/in/bipin-prajapati-79au',
                      },
                      { icon: <Twitter />, link: 'https://x.com/BipinPra710' },
                    ].map((social, i) => (
                      <IconButton
                        key={i}
                        href={social.link}
                        target="_blank"
                        rel="noreferrer"
                        sx={{
                          bgcolor:
                            theme.palette.mode === 'dark'
                              ? 'rgba(255,255,255,0.05)'
                              : 'rgba(255,255,255,0.5)',
                          backdropFilter: 'blur(5px)',
                          color: 'text.primary',
                          '&:hover': {
                            bgcolor: 'primary.main',
                            color: 'common.white',
                            transform: 'translateY(-4px)',
                            boxShadow: `0 8px 15px -5px ${theme.palette.primary.main}`,
                          },
                          transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                        }}
                      >
                        {social.icon}
                      </IconButton>
                    ))}
                  </Stack>
                </Box>
              </Stack>
            </motion.div>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <motion.div variants={itemVariants} style={{ height: '100%' }}>
              <Box
                component="form"
                onSubmit={handleSubmit}
                sx={{
                  ...glassStyles,
                  p: { xs: 3, md: 5 },
                  height: '100%',
                }}
              >
                <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
                  Send me a message
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                  Feel free to reach out using the form below. I will respond as soon as possible.
                </Typography>

                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <CustomTextField
                      theme={theme}
                      label="Your Name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <CustomTextField
                      theme={theme}
                      label="Your Email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <CustomTextField
                      theme={theme}
                      label="Subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <CustomTextField
                      theme={theme}
                      label="Message"
                      name="message"
                      multiline
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <Button
                      type="submit"
                      variant="contained"
                      disabled={loading}
                      endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <Send />}
                      sx={{
                        px: 5,
                        py: 1.8,
                        borderRadius: 3,
                        fontSize: '1.1rem',
                        fontWeight: 700,
                        background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                        boxShadow: `0 8px 20px -6px ${theme.palette.primary.main}`,
                        '&:hover': {
                          boxShadow: `0 15px 30px -6px ${theme.palette.primary.main}`,
                          transform: 'translateY(-2px)',
                        },
                        transition: 'all 0.3s ease',
                        width: { xs: '100%', sm: 'auto' },
                      }}
                    >
                      {loading ? 'Sending...' : 'Send Message'}
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </motion.div>
          </Grid>
        </Grid>
      </motion.div>

      <Snackbar
        open={toast.open}
        autoHideDuration={6000}
        onClose={() => setToast({ ...toast, open: false })}
        message={toast.message}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </Container>
  );
};

export default Contact;
