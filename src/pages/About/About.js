
import React from 'react';
import { 
  Container, 
  Typography, 
  Paper, 
  Box, 
  Grid,
  Divider,
  Chip,
  Avatar,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { motion } from 'framer-motion';
import { 
  School, 
  Work, 
  Code, 
  DesignServices, 
  Terminal,
  Book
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
  { name: 'React', icon: <Code /> },
  { name: 'JavaScript', icon: <Code /> },
  { name: 'TypeScript', icon: <Code /> },
  { name: 'Material-UI', icon: <DesignServices /> },
  { name: 'Redux', icon: <Terminal /> },
  { name: 'Node.js', icon: <Terminal /> },
  { name: 'HTML/CSS', icon: <DesignServices /> },
  { name: 'Git', icon: <Terminal /> }
];

const experience = [
  {
    role: 'Frontend Developer',
    company: 'Tech Solutions Inc.',
    period: '2021 - Present',
    description: 'Developing and maintaining React applications with TypeScript and Redux.'
  },
  {
    role: 'Junior Web Developer',
    company: 'Digital Creations',
    period: '2019 - 2021',
    description: 'Built responsive UIs and collaborated with backend teams on REST APIs.'
  }
];

const About = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Container 
      maxWidth="lg" 
      sx={{ 
        mt: { xs: 2, sm: 4 }, 
        mb: 8,
        px: { xs: 2, sm: 3 }
      }}
      component={motion.div}
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <Paper 
        elevation={isMobile ? 0 : 3} 
        sx={{ 
          p: { xs: 3, sm: 6 },
          borderRadius: 4,
          backgroundImage: 'none'
        }}
      >
        {/* Introduction Section */}
        <Box component={motion.div} variants={itemVariants}>
          <Typography 
            variant={isMobile ? 'h4' : 'h3'} 
            gutterBottom 
            sx={{ 
              fontWeight: 700,
              mb: 4,
              background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.secondary.main} 90%)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            About Me
          </Typography>
          
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.7 }}>
                I'm a frontend developer with 3+ years of professional experience building scalable web applications. 
                My journey began in college where I discovered my passion for creating intuitive digital experiences.
              </Typography>
              
              <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.7 }}>
                I specialize in <strong>React</strong> ecosystem and modern JavaScript, with extensive experience in 
                state management, performance optimization, and component architecture.
              </Typography>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.7 }}>
                Beyond coding, I actively contribute to <strong>open-source</strong> projects and write technical 
                articles to share knowledge with the developer community.
              </Typography>
              
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
                {skills.map((skill, index) => (
                  <Chip
                    key={index}
                    icon={skill.icon}
                    label={skill.name}
                    variant="outlined"
                    sx={{ 
                      borderRadius: 2,
                      borderWidth: 1.5,
                      '& .MuiChip-icon': { color: 'primary.main' }
                    }}
                  />
                ))}
              </Box>
            </Grid>
          </Grid>
        </Box>

        <Divider sx={{ my: 6 }} component={motion.div} variants={itemVariants} />

        {/* Experience Section */}
        <Box component={motion.div} variants={itemVariants}>
          <Typography 
            variant="h4" 
            gutterBottom 
            sx={{ 
              fontWeight: 700,
              mb: 4,
              display: 'flex',
              alignItems: 'center',
              gap: 2
            }}
          >
            <Work fontSize="large" color="primary" />
            Professional Experience
          </Typography>
          
          <Grid container spacing={4}>
            {experience.map((exp, index) => (
              <Grid item xs={12} key={index}>
                <Paper 
                  elevation={2} 
                  sx={{ 
                    p: 3,
                    borderRadius: 3,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-5px)',
                      boxShadow: theme.shadows[6]
                    }
                  }}
                >
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {exp.role}
                  </Typography>
                  <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 1 }}>
                    {exp.company} • {exp.period}
                  </Typography>
                  <Typography variant="body1">
                    {exp.description}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Divider sx={{ my: 6 }} component={motion.div} variants={itemVariants} />

        {/* Education Section */}
        <Box component={motion.div} variants={itemVariants}>
          <Typography 
            variant="h4" 
            gutterBottom 
            sx={{ 
              fontWeight: 700,
              mb: 4,
              display: 'flex',
              alignItems: 'center',
              gap: 2
            }}
          >
            <School fontSize="large" color="primary" />
            Education
          </Typography>
          
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Paper 
                sx={{ 
                  p: 3,
                  borderRadius: 3,
                  height: '100%',
                  borderLeft: `4px solid ${theme.palette.primary.main}`
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Bachelor of Science in Computer Science
                </Typography>
                <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 2 }}>
                  University of Technology • 2015-2019
                </Typography>
                <Typography variant="body2">
                  Graduated with honors. Specialized in Web Technologies and Human-Computer Interaction.
                </Typography>
              </Paper>
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <Paper 
                sx={{ 
                  p: 3,
                  borderRadius: 3,
                  height: '100%',
                  borderLeft: `4px solid ${theme.palette.secondary.main}`
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Certifications
                </Typography>
                <Typography variant="body2" sx={{ mt: 2 }}>
                  • Advanced React (Meta, 2023)
                </Typography>
                <Typography variant="body2">
                  • JavaScript Algorithms (freeCodeCamp, 2022)
                </Typography>
                <Typography variant="body2">
                  • UX Design Principles (Google, 2021)
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Container>
  );
};

export default About;