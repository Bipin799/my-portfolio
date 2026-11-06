import React from 'react';
import { Link } from 'react-router-dom';

// third-party
import { motion, Variants } from 'framer-motion';

// material-ui
import { useTheme, useMediaQuery } from '@mui/material';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Theme } from '@mui/material/styles';
import Box from '@mui/material/Box';

// projects-imports
import resume from '../../../assets/resume.pdf';

// assets
import photo from '../../../assets/images/photo.jpg';
import {
  Code,
  Devices,
  GitHub,
  LinkedIn,
  Twitter,
  Email,
  Api,
  Security,
  Speed,
  ArrowForward,
} from '@mui/icons-material';

// --------------------- Data ---------------------
const skills = [
  { name: 'React', level: 90 },
  { name: 'TypeScript', level: 85 },
  { name: 'Material UI', level: 85 },
  { name: 'Redux Toolkit', level: 80 },
];

const services = [
  {
    title: 'Frontend Development',
    description:
      'Building responsive, performant, and accessible web applications using modern React ecosystems.',
    icon: <Devices fontSize="large" />,
  },
  {
    title: 'API Integration',
    description: 'Connecting frontend interfaces with robust backend services and RESTful APIs.',
    icon: <Api fontSize="large" />,
  },
  {
    title: 'Performance Optimization',
    description:
      'Ensuring lightning-fast load times and smooth animations for the best user experience.',
    icon: <Speed fontSize="large" />,
  },
];

// --------------------- Animations ---------------------
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 12 },
  },
};

// --------------------- Components ---------------------
const getGlassStyles = (theme: Theme) => ({
  background: theme.palette.mode === 'dark' ? 'rgba(15, 23, 42, 0.6)' : 'rgba(255, 255, 255, 0.7)',
  backdropFilter: 'blur(20px)',
  WebkitBackdropFilter: 'blur(20px)',
  border: `1px solid ${
    theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.5)'
  }`,
  boxShadow:
    theme.palette.mode === 'dark'
      ? '0 20px 40px -10px rgba(0, 0, 0, 0.5)'
      : '0 20px 40px -10px rgba(0, 0, 0, 0.05)',
  borderRadius: 4,
});

const Home = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const glassStyles = getGlassStyles(theme);

  return (
    <Container maxWidth="lg" sx={{ mt: 2, mb: 12 }}>
      {/* ----------------- HERO SECTION ----------------- */}
      <Stack
        component={motion.div as any}
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        direction="column"
        sx={{
          alignItems: 'center',
          ...glassStyles,
          p: { xs: 4, md: 10 },
          mb: 12,
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          borderRadius: 8,
        }}
      >
        {/* Decorative Grid Background */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 0,
            opacity: theme.palette.mode === 'dark' ? 0.05 : 0.03,
            backgroundImage: `linear-gradient(${theme.palette.text.primary} 1px, transparent 1px), linear-gradient(90deg, ${theme.palette.text.primary} 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
            maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
          }}
        />

        {/* Avatar */}
        <motion.div variants={itemVariants} style={{ zIndex: 1 }}>
          <Box sx={{ position: 'relative', display: 'inline-block', mb: 5 }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute',
                top: -15,
                left: -15,
                right: -15,
                bottom: -15,
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                opacity: 0.5,
                filter: 'blur(20px)',
                zIndex: 0,
              }}
            />
            <Avatar
              alt="Bipin Prajapati"
              src={photo}
              sx={{
                width: { xs: 150, md: 200 },
                height: { xs: 150, md: 200 },
                border: `4px solid ${theme.palette.background.paper}`,
                boxShadow: theme.shadows[10],
                position: 'relative',
                zIndex: 1,
              }}
              component={motion.div}
              whileHover={{ scale: 1.05, rotate: 2 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            />
          </Box>
        </motion.div>

        {/* Headlines */}
        <motion.div variants={itemVariants} style={{ zIndex: 1 }}>
          <Typography
            variant={isMobile ? 'h3' : 'h1'}
            gutterBottom
            sx={{
              fontWeight: 800,
              background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 2,
            }}
          >
            Bipin Prajapati
          </Typography>
        </motion.div>

        <motion.div variants={itemVariants} style={{ zIndex: 1 }}>
          <Typography
            variant={isMobile ? 'h6' : 'h5'}
            color="text.secondary"
            sx={{ fontWeight: 600, mb: 4, letterSpacing: '2px', textTransform: 'uppercase' }}
          >
            Frontend & React Developer
          </Typography>
        </motion.div>

        {/* Description */}
        <motion.div variants={itemVariants} style={{ maxWidth: '750px', zIndex: 1 }}>
          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: '1rem', md: '1.2rem' },
              lineHeight: 1.8,
              color: 'text.primary',
              mb: 5,
              opacity: 0.9,
            }}
          >
            I craft responsive, accessible, and highly interactive digital experiences. Specializing
            in the modern React ecosystem and striking UI design to bring ideas to life.
          </Typography>
        </motion.div>

        {/* Actions */}
        <motion.div variants={itemVariants} style={{ zIndex: 1 }}>
          <Stack direction="row" sx={{ justifyContent: 'center', flexWrap: 'wrap', gap: 3, mb: 6 }}>
            <Button
              variant="contained"
              href={resume}
              download="Bipin_Prajapati_Resume.pdf"
              size="large"
              endIcon={<ArrowForward />}
              sx={{
                px: 5,
                py: 1.8,
                borderRadius: 8,
                fontSize: '1.1rem',
                fontWeight: 700,
                background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                boxShadow: `0 10px 20px -5px ${theme.palette.primary.main}80`,
                '&:hover': {
                  transform: 'translateY(-3px)',
                  boxShadow: `0 15px 25px -5px ${theme.palette.primary.main}90`,
                },
                transition: 'all 0.3s ease',
              }}
            >
              Download Resume
            </Button>
            <Button
              variant="outlined"
              component={Link}
              to="/contact"
              size="large"
              sx={{
                px: 5,
                py: 1.8,
                borderRadius: 8,
                fontSize: '1.1rem',
                fontWeight: 700,
                borderWidth: 2,
                borderColor: theme.palette.primary.main,
                color: theme.palette.primary.main,
                '&:hover': {
                  borderWidth: 2,
                  transform: 'translateY(-3px)',
                  background: `${theme.palette.primary.main}10`,
                },
                transition: 'all 0.3s ease',
              }}
            >
              Contact Me
            </Button>
          </Stack>
        </motion.div>

        {/* Socials */}
        <motion.div variants={itemVariants} style={{ zIndex: 1 }}>
          <Stack direction="row" sx={{ gap: 2 }}>
            {[
              { icon: <GitHub />, link: 'https://github.com/Bipin799/' },
              { icon: <LinkedIn />, link: 'https://www.linkedin.com/in/bipin-prajapati-79au' },
              { icon: <Twitter />, link: 'https://x.com/BipinPra710' },
            ].map((social, i) => (
              <IconButton
                key={i}
                href={social.link}
                target="_blank"
                sx={{
                  bgcolor: 'action.hover',
                  color: 'text.primary',
                  p: 2,
                  '&:hover': {
                    bgcolor: 'primary.main',
                    color: 'common.white',
                    transform: 'translateY(-5px) scale(1.1)',
                    borderColor: 'transparent',
                    boxShadow: `0 10px 25px -5px ${theme.palette.primary.main}80`,
                    '&::before': {
                      opacity: 1,
                    },
                  },
                  '& svg': {
                    position: 'relative',
                    zIndex: 1,
                    fontSize: '1.8rem',
                  },
                  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                }}
              >
                {social.icon}
              </IconButton>
            ))}
          </Stack>
        </motion.div>
      </Stack>

      {/* ----------------- SERVICES SECTION ----------------- */}
      <Box sx={{ mb: 12 }}>
        <Typography variant="h3" align="center" sx={{ mb: 8, fontWeight: 800 }}>
          What I Do
        </Typography>
        <Grid container spacing={4}>
          {services.map((service, index) => (
            <Grid size={{ xs: 12, md: 4 }} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                style={{ height: '100%' }}
              >
                <Stack
                  direction="column"
                  sx={{
                    alignItems: 'center',
                    ...glassStyles,
                    p: 5,
                    height: '100%',
                    textAlign: 'center',
                    transition: 'all 0.4s ease',
                    '&:hover': {
                      transform: 'translateY(-10px)',
                      borderColor: 'primary.main',
                      boxShadow:
                        theme.palette.mode === 'dark'
                          ? `0 15px 35px -10px rgba(0,0,0,0.8)`
                          : `0 15px 35px -10px ${theme.palette.primary.main}40`,
                    },
                    '&:hover .icon-box': {
                      transform: 'scale(1.1) rotate(5deg)',
                      background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                      color: 'common.white',
                    },
                  }}
                >
                  <Stack
                    className="icon-box"
                    sx={{
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 80,
                      height: 80,
                      mb: 4,
                      borderRadius: '24px',
                      color: 'primary.main',
                      bgcolor:
                        theme.palette.mode === 'dark'
                          ? 'rgba(255,255,255,0.05)'
                          : 'rgba(0,0,0,0.03)',
                      transition: 'all 0.4s ease',
                    }}
                  >
                    {service.icon}
                  </Stack>
                  <Typography variant="h5" sx={{ mb: 2, fontWeight: 700 }}>
                    {service.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                    {service.description}
                  </Typography>
                </Stack>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* ----------------- CTA SECTION ----------------- */}
      <Box sx={{ textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Box
            sx={{
              ...glassStyles,
              p: { xs: 5, md: 10 },
              position: 'relative',
              overflow: 'hidden',
              borderRadius: 8,
            }}
          >
            <Box
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                zIndex: 0,
                background: `linear-gradient(45deg, ${theme.palette.primary.main}15, ${theme.palette.secondary.main}15)`,
              }}
            />
            <Box sx={{ position: 'relative', zIndex: 1 }}>
              <Typography variant="h2" sx={{ mb: 3, fontWeight: 800 }}>
                Let's Build Something Amazing.
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  mb: 6,
                  maxWidth: 600,
                  mx: 'auto',
                  fontSize: '1.2rem',
                  color: 'text.secondary',
                }}
              >
                I'm currently available for freelance work and full-time positions. Let's discuss
                how I can help bring your project to life.
              </Typography>
              <Button
                variant="contained"
                component={Link}
                to="/contact"
                size="large"
                sx={{
                  px: 8,
                  py: 2.5,
                  borderRadius: 8,
                  fontSize: '1.2rem',
                  fontWeight: 800,
                  background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  boxShadow: `0 10px 25px -5px ${theme.palette.primary.main}80`,
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: `0 15px 35px -5px ${theme.palette.primary.main}99`,
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Get In Touch Today
              </Button>
            </Box>
          </Box>
        </motion.div>
      </Box>
    </Container>
  );
};

export default Home;
