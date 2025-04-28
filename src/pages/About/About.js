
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
    role: 'React JS Intern',
    company: 'IT Idol Technologies - Valsad',
    period: 'Jun 2025 - Apr 2025',
    description: 'During my internship at IT Idol Technologies,I gained hands-on experience with React.js, working on building dynamic and responsive web applications. I collaborated closely with senior developers to implement best practices and improve code quality. I learned to work with React hooks, state management, and routing. Additionally, I developed UI components using Material UI and integrated them into the app. I was also involved in debugging and optimizing existing code for better performance. Throughout the internship, I received valuable feedback on my work and continuously improved my skills in front-end development.'
  },  
  {
    role: 'MERN Stack Trainee',
    company: 'Websycode IT Consulting & Service - Ankleshwar',
    period: 'Apr 2024 - May 2024',
    description: 'As a MERN Stack Trainee, I gained hands-on experience in React, Node.js, Express, and basic MySQL databases. I worked on building full-stack applications, collaborating with teams, and learning best practices for both front-end and back-end development.'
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
              I'm a frontend developer with 6 months of professional experience building web applications. 
              My journey began in college, where I discovered my passion for creating intuitive digital experiences. 
              Over the past few months, I've honed my skills in React, JavaScript, and front-end technologies, 
              working on live projects to gain hands-on experience in building dynamic user interfaces. 
              I'm eager to continue learning and contributing to projects that make an impact.
            </Typography>   
            <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.7 }}>
                I specialize in <strong>React</strong> ecosystem and modern JavaScript, with 6 months of hands-on experience in 
                state management, performance optimization, and component architecture. 
                During this time, I have worked on building scalable web applications, 
                focusing on efficient state handling and delivering optimized performance for smooth user experiences.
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
                  Bachelor of Technology (B.Tech) in Information Technology (IT)
                </Typography>
                <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 2 }}>
                   PP Savani University, Surat • 2021-2025
                </Typography>
                <Typography variant="body2">
                  Graduated with a focus on Web Technologies and Human-Computer Interaction.
                   During my studies, I developed a deep understanding of front-end and 
                   back-end web development, including React, Node.js, and databases.
                   I also explored the design principles behind creating intuitive user 
                   interfaces and enhancing user experience (UX). As part of my coursework,
                   I worked on several projects that involved designing and developing responsive websites and web applications.
                   My education has equipped me with strong problem-solving skills, and I am passionate about creating seamless digital experiences.
                </Typography>
                <Box sx={{ my: 4 }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  HSC with Science Stream (A Group)
                </Typography>
                <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 2 }}>
                  Shaswat Academy, Ankleshwar • 2019-2021
                </Typography>
                <Typography variant="body2">
                  I completed my Higher Secondary Certificate (HSC) in the Science stream with a focus on subjects such as Physics, Chemistry, and Mathematics. 
                  This academic journey laid a strong foundation for my interest in technology and problem-solving. 
                  During these two years, I developed a keen interest in digital technologies, which ultimately led me to pursue web development. 
                  Through various projects and coursework, I honed my analytical skills and learned the importance of logical thinking and precision. 
                  My HSC education helped me understand the value of interdisciplinary knowledge, which I continue to apply in my development work today.
                </Typography>
                <Box sx={{ my: 4 }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                   Secondary School Certificate (SSC)
                </Typography>
                <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 2 }}>
                  Shaswat Academy, Ankleshwar • 2018-2019
                </Typography>
                <Typography variant="body2">
                    I completed my Secondary School Certificate (SSC) in 10th grade from Shaswat Academy, Ankleshwar. 
                    During my time in school, I focused on developing a strong foundation in core subjects, including Mathematics, Science, and English. 
                    This education helped me build analytical and problem-solving skills that I apply today in my work as a web developer. 
                    My schooling experience taught me the importance of discipline, time management, and collaboration, all of which have contributed to my growth as a developer. 
                    It was during this period that I first started developing an interest in technology and computers, which eventually led me to pursue web development as a career. 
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
                  • Full stack web development course from Infosys springboard.
                </Typography>
                <Typography variant="body2">
                  • Completed the web development course from Coursera.
                </Typography>
                <Typography variant="body2">
                  • Completed Principles of Crash Course on Python course from Coursera.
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