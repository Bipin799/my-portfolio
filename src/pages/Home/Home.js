import React from 'react';
import { 
  Container, 
  Typography, 
  Button, 
  Box, 
  Avatar, 
  Paper, 
  Grid,
  Chip,
  Divider,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import resume from '../../assets/resume.pdf';
import photo from '../../assets/images/photo.jpg';
import { 
  Code, 
  DesignServices, 
  Devices, 
  GitHub, 
  LinkedIn, 
  Twitter,
  Email 
} from '@mui/icons-material';

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5
    }
  }
};

const skills = [
  { name: 'React', level: 90 },
  { name: 'JavaScript', level: 95 },
  { name: 'TypeScript', level: 85 },
  { name: 'HTML/CSS', level: 95 },
  { name: 'Material-UI', level: 90 },
  { name: 'Redux', level: 85 },
  { name: 'Node.js', level: 75 },
  { name: 'Git', level: 85 },
];

const services = [
  {
    icon: <DesignServices fontSize="large" />,
    title: 'UI/UX Design',
    description: 'Creating intuitive and beautiful user interfaces with a focus on user experience.'
  },
  {
    icon: <Code fontSize="large" />,
    title: 'Web Development',
    description: 'Building responsive, performant web applications using modern technologies.'
  },
  {
    icon: <Devices fontSize="large" />,
    title: 'Mobile Responsive',
    description: 'Ensuring your application looks and works perfectly on all devices.'
  }
];

const Home = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>
      {/* Hero Section */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <Paper elevation={isMobile ? 0 : 3} sx={{ p: { xs: 2, md: 6 }, mb: 6, borderRadius: 4 }}>
          <motion.div variants={itemVariants}>
            <Avatar
              alt="Bipin Prajapati"
              src={photo}
              sx={{ 
                width: 150, 
                height: 150, 
                margin: '0 auto 20px',
                border: `4px solid ${theme.palette.primary.main}`,
                boxShadow: theme.shadows[4]
              }}
              component={motion.div}
              whileHover={{ scale: 1.05 }}
            />
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <Typography 
              variant={isMobile ? 'h4' : 'h3'} 
              gutterBottom 
              sx={{ 
                fontWeight: 700,
                background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.secondary.main} 90%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              Hi, I'm Bipin Prajapati
            </Typography>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <Typography 
              variant={isMobile ? 'h6' : 'h5'} 
              color="text.secondary" 
              gutterBottom 
              sx={{ fontWeight: 500 }}
            >
              Senior Frontend Developer | React Specialist
            </Typography>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <Typography 
              variant="body1" 
              sx={{ 
                maxWidth: '800px', 
                margin: '0 auto',
                fontSize: isMobile ? '1rem' : '1.1rem',
                lineHeight: 1.6
              }}
            >
              I'm a passionate frontend developer with 5+ years of experience building exceptional digital experiences. 
              I specialize in React, TypeScript, and modern web technologies to create beautiful, responsive, 
              and user-friendly web applications that drive business results.
            </Typography>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                color="primary"
                href={resume}
                download="Bipin_Prajapati_Resume.pdf"
                size="large"
                startIcon={<Email />}
                sx={{ 
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  boxShadow: theme.shadows[4],
                  '&:hover': {
                    boxShadow: theme.shadows[8]
                  }
                }}
              >
                Download Resume
              </Button>
              <Button
                variant="outlined"
                color="secondary"
                component={Link}
                to="/contact"
                size="large"
                sx={{ 
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  borderWidth: 2,
                  '&:hover': {
                    borderWidth: 2
                  }
                }}
              >
                Contact Me
              </Button>
            </Box>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center', gap: 2 }}>
              <IconButton href="https://github.com/yourusername" target="_blank">
                <GitHub fontSize="large" />
              </IconButton>
              <IconButton href="https://linkedin.com/in/yourusername" target="_blank">
                <LinkedIn fontSize="large" />
              </IconButton>
              <IconButton href="https://twitter.com/yourusername" target="_blank">
                <Twitter fontSize="large" />
              </IconButton>
            </Box>
          </motion.div>
        </Paper>
      </motion.div>

      {/* Skills Section */}
      <Box sx={{ mb: 8 }}>
        <Typography variant="h4" align="center" sx={{ mb: 4, fontWeight: 700 }}>
          My Skills
        </Typography>
        <Grid container spacing={3}>
          {skills.map((skill, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Paper elevation={3} sx={{ p: 3, borderRadius: 3, height: '100%' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="subtitle1" fontWeight={600}>
                      {skill.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {skill.level}%
                    </Typography>
                  </Box>
                  <Box sx={{ 
                    height: 8, 
                    bgcolor: 'divider', 
                    borderRadius: 4,
                    overflow: 'hidden'
                  }}>
                    <Box 
                      sx={{ 
                        height: '100%', 
                        bgcolor: 'primary.main',
                        width: `${skill.level}%`
                      }}
                    />
                  </Box>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Services Section */}
      <Box sx={{ mb: 8 }}>
        <Typography variant="h4" align="center" sx={{ mb: 4, fontWeight: 700 }}>
          What I Do
        </Typography>
        <Grid container spacing={4}>
          {services.map((service, index) => (
            <Grid item xs={12} md={4} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Paper elevation={3} sx={{ 
                  p: 4, 
                  borderRadius: 3, 
                  height: '100%',
                  transition: 'transform 0.3s, box-shadow 0.3s',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: theme.shadows[8]
                  }
                }}>
                  <Box sx={{ 
                    display: 'flex', 
                    justifyContent: 'center', 
                    mb: 3,
                    color: 'primary.main'
                  }}>
                    {service.icon}
                  </Box>
                  <Typography variant="h6" align="center" sx={{ mb: 2, fontWeight: 600 }}>
                    {service.title}
                  </Typography>
                  <Typography variant="body1" align="center" color="text.secondary">
                    {service.description}
                  </Typography>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Recent Projects/Experience Preview */}
      <Box sx={{ mb: 8 }}>
        <Typography variant="h4" align="center" sx={{ mb: 4, fontWeight: 700 }}>
          Recent Experience
        </Typography>
        <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Senior Frontend Developer @ TechCompany Inc.
              </Typography>
              <Chip label="2021 - Present" size="small" sx={{ mb: 2 }} />
              <Typography variant="body1" sx={{ mb: 2 }}>
                Leading the frontend development team to build scalable React applications with TypeScript and Redux.
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                <Chip label="React" size="small" />
                <Chip label="TypeScript" size="small" />
                <Chip label="Redux Toolkit" size="small" />
                <Chip label="Material-UI" size="small" />
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Frontend Developer @ StartupSolutions
              </Typography>
              <Chip label="2019 - 2021" size="small" sx={{ mb: 2 }} />
              <Typography variant="body1" sx={{ mb: 2 }}>
                Developed and maintained multiple React applications, improving performance by 40%.
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                <Chip label="React" size="small" />
                <Chip label="JavaScript" size="small" />
                <Chip label="CSS-in-JS" size="small" />
                <Chip label="REST APIs" size="small" />
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Box>

      {/* Call to Action */}
      <Box sx={{ textAlign: 'center' }}>
        <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>
          Interested in working together?
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 600, mx: 'auto' }}>
          I'm currently available for freelance work and full-time positions. Let's discuss how I can help bring your project to life.
        </Typography>
        <Button
          variant="contained"
          color="primary"
          component={Link}
          to="/contact"
          size="large"
          sx={{ 
            px: 6,
            py: 1.5,
            borderRadius: 2,
            fontSize: '1.1rem',
            boxShadow: theme.shadows[4],
            '&:hover': {
              boxShadow: theme.shadows[8]
            }
          }}
        >
          Get In Touch
        </Button>
      </Box>
    </Container>
  );
};

// Custom styled IconButton
const IconButton = ({ href, children }) => (
  <Button
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    sx={{ 
      minWidth: 0,
      p: 1.5,
      borderRadius: '50%',
      color: 'text.primary',
      '&:hover': {
        bgcolor: 'action.hover'
      }
    }}
  >
    {children}
  </Button>
);

export default Home;