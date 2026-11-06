import React from 'react';

// third-party
import { motion } from 'framer-motion';

// material-ui
import { useTheme, useMediaQuery } from '@mui/material';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Theme } from '@mui/material/styles';
import Box from '@mui/material/Box';

// assets
import { School, Work, Code, DesignServices, Terminal } from '@mui/icons-material';

const getGlassStyles = (theme: Theme) => ({
  background: theme.palette.mode === 'dark' ? 'rgba(18, 18, 18, 0.4)' : 'rgba(255, 255, 255, 0.5)',
  backdropFilter: 'blur(16px)',
  WebkitBackdropFilter: 'blur(16px)',
  border: `1px solid ${
    theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.4)'
  }`,
  boxShadow: `0 8px 32px 0 ${
    theme.palette.mode === 'dark' ? 'rgba(0, 0, 0, 0.3)' : 'rgba(31, 38, 135, 0.05)'
  }`,
  borderRadius: 4,
});

const skills = [
  { name: 'React', icon: <Code /> },
  { name: 'JavaScript', icon: <Code /> },
  { name: 'TypeScript', icon: <Code /> },
  { name: 'Material-UI', icon: <DesignServices /> },
  { name: 'Redux', icon: <Terminal /> },
  { name: 'Node.js', icon: <Terminal /> },
  { name: 'HTML/CSS', icon: <DesignServices /> },
  { name: 'Git', icon: <Terminal /> },
];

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

const experience = [
  {
    role: 'React JS Intern',
    company: 'IT Idol Technologies - Valsad',
    period: 'Jun 2025 - Apr 2025',
    description:
      'During my internship at IT Idol Technologies, I gained hands-on experience with React.js, working on building dynamic and responsive web applications. I collaborated closely with senior developers to implement best practices and improve code quality. I learned to work with React hooks, state management, and routing. Additionally, I developed UI components using Material UI and integrated them into the app. I was also involved in debugging and optimizing existing code for better performance. Throughout the internship, I received valuable feedback on my work and continuously improved my skills in front-end development.',
  },
  {
    role: 'MERN Stack Trainee',
    company: 'Websycode IT Consulting & Service - Ankleshwar',
    period: 'Apr 2024 - May 2024',
    description:
      'As a MERN Stack Trainee, I gained hands-on experience in React, Node.js, Express, and basic MySQL databases. I worked on building full-stack applications, collaborating with teams, and learning best practices for both front-end and back-end development.',
  },
];

const About = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const glassStyles = getGlassStyles(theme);

  return (
    <Container
      maxWidth="lg"
      sx={{
        mt: { xs: 2, sm: 4 },
        mb: 8,
        px: { xs: 2, sm: 3 },
      }}
      component={motion.div}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={containerVariants}
    >
      <Box
        sx={{
          ...glassStyles,
          p: { xs: 3, sm: 8 },
          borderRadius: 6,
        }}
      >
        <Box component={motion.div} variants={itemVariants} sx={{ mb: 10 }}>
          <Typography
            variant={isMobile ? 'h3' : 'h2'}
            gutterBottom
            sx={{
              fontWeight: 800,
              mb: 5,
              background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.secondary.main} 90%)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '0px 2px 10px rgba(0,0,0,0.1)',
            }}
          >
            About Me
          </Typography>

          <Grid container spacing={6}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="body1" sx={{ mb: 3, fontSize: '1.1rem', lineHeight: 1.8 }}>
                I'm a frontend developer with 6 months of professional experience building web
                applications. My journey began in college, where I discovered my passion for
                creating intuitive digital experiences. Over the past few months, I've honed my
                skills in React, JavaScript, and front-end technologies, working on live projects to
                gain hands-on experience in building dynamic user interfaces. I'm eager to continue
                learning and contributing to projects that make an impact.
              </Typography>
              <Typography variant="body1" sx={{ mb: 3, fontSize: '1.1rem', lineHeight: 1.8 }}>
                I specialize in <strong>React</strong> ecosystem and modern JavaScript, with 6
                months of hands-on experience in state management, performance optimization, and
                component architecture. During this time, I have worked on building scalable web
                applications, focusing on efficient state handling and delivering optimized
                performance for smooth user experiences.
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="body1" sx={{ mb: 4, fontSize: '1.1rem', lineHeight: 1.8 }}>
                Beyond coding, I actively contribute to <strong>open-source</strong> projects and
                write technical articles to share knowledge with the developer community.
              </Typography>

              <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 2, mt: 2 }}>
                {skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Chip
                      icon={skill.icon}
                      label={skill.name}
                      variant="outlined"
                      sx={{
                        px: 1,
                        py: 2.5,
                        borderRadius: 8,
                        borderWidth: 2,
                        fontSize: '1rem',
                        fontWeight: 600,
                        borderColor: 'primary.main',
                        color: 'text.primary',
                        bgcolor:
                          theme.palette.mode === 'dark'
                            ? 'rgba(0,0,0,0.2)'
                            : 'rgba(255,255,255,0.4)',
                        backdropFilter: 'blur(10px)',
                        '& .MuiChip-icon': { color: 'primary.main' },
                        '&:hover': {
                          background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                          color: 'common.white',
                          borderColor: 'transparent',
                          boxShadow: `0 8px 20px -5px ${theme.palette.primary.main}`,
                          '& .MuiChip-icon': { color: 'common.white' },
                        },
                        transition: 'all 0.3s ease',
                      }}
                    />
                  </motion.div>
                ))}
              </Stack>
            </Grid>
          </Grid>
        </Box>

        <Box component={motion.div} variants={itemVariants} sx={{ mb: 10 }}>
          <Stack direction="row" sx={{ alignItems: 'center', gap: 2, mb: 6 }}>
            <Work sx={{ fontSize: 40, color: 'primary.main' }} />
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
              }}
            >
              Professional Experience
            </Typography>
          </Stack>

          <Box sx={{ position: 'relative', ml: { xs: 2, md: 4 } }}>
            {/* Vertical Line */}
            <Box
              sx={{
                position: 'absolute',
                left: 0,
                top: 10,
                bottom: 0,
                width: 4,
                background: `linear-gradient(to bottom, ${theme.palette.primary.main}, transparent)`,
                borderRadius: 4,
              }}
            />
            {experience.map((exp, index) => (
              <Box
                key={index}
                sx={{
                  position: 'relative',
                  pl: 5,
                  pb: 6,
                }}
              >
                {/* Timeline Dot */}
                <Box
                  sx={{
                    position: 'absolute',
                    left: -8,
                    top: 10,
                    width: 20,
                    height: 20,
                    borderRadius: '50%',
                    background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                    boxShadow: `0 0 10px ${theme.palette.primary.main}`,
                    zIndex: 1,
                  }}
                />
                <motion.div whileHover={{ x: 10 }} transition={{ type: 'spring', stiffness: 300 }}>
                  <Box
                    sx={{
                      ...glassStyles,
                      p: 4,
                      position: 'relative',
                      overflow: 'hidden',
                      '&:hover': {
                        borderColor: 'primary.main',
                        boxShadow: `0 10px 30px -10px ${theme.palette.primary.main}`,
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, color: 'primary.main' }}>
                      {exp.role}
                    </Typography>
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: 600, mb: 2, color: 'text.secondary' }}
                    >
                      {exp.company} • {exp.period}
                    </Typography>
                    <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
                      {exp.description}
                    </Typography>
                  </Box>
                </motion.div>
              </Box>
            ))}
          </Box>
        </Box>

        <Box component={motion.div} variants={itemVariants}>
          <Stack direction="row" sx={{ alignItems: 'center', gap: 2, mb: 6 }}>
            <School sx={{ fontSize: 40, color: 'secondary.main' }} />
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
              }}
            >
              Education
            </Typography>
          </Stack>

          <Box sx={{ position: 'relative', ml: { xs: 2, md: 4 } }}>
            {/* Vertical Line */}
            <Box
              sx={{
                position: 'absolute',
                left: 0,
                top: 10,
                bottom: 0,
                width: 4,
                background: `linear-gradient(to bottom, ${theme.palette.secondary.main}, transparent)`,
                borderRadius: 4,
              }}
            />

            <Box sx={{ position: 'relative', pl: 5, pb: 6 }}>
              {/* Timeline Dot */}
              <Box
                sx={{
                  position: 'absolute',
                  left: -8,
                  top: 10,
                  width: 20,
                  height: 20,
                  borderRadius: '50%',
                  bgcolor: 'secondary.main',
                  boxShadow: `0 0 10px ${theme.palette.secondary.main}`,
                  zIndex: 1,
                }}
              />
              <motion.div whileHover={{ x: 10 }} transition={{ type: 'spring', stiffness: 300 }}>
                <Box
                  sx={{
                    ...glassStyles,
                    p: 4,
                    '&:hover': {
                      borderColor: 'secondary.main',
                      boxShadow: `0 10px 30px -10px ${theme.palette.secondary.main}`,
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, color: 'secondary.main' }}>
                    B.Tech in Information Technology
                  </Typography>
                  <Typography
                    variant="subtitle1"
                    sx={{ fontWeight: 600, mb: 2, color: 'text.secondary' }}
                  >
                    PP Savani University, Surat • 2021-2025
                  </Typography>
                  <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
                    Graduated with a focus on Web Technologies and Human-Computer Interaction.
                    Developed a deep understanding of front-end and back-end web development,
                    including React, Node.js, and databases. Explored design principles for creating
                    intuitive UI/UX.
                  </Typography>
                </Box>
              </motion.div>
            </Box>

            <Box sx={{ position: 'relative', pl: 5, pb: 6 }}>
              <Box
                sx={{
                  position: 'absolute',
                  left: -8,
                  top: 10,
                  width: 20,
                  height: 20,
                  borderRadius: '50%',
                  bgcolor: 'secondary.main',
                  boxShadow: `0 0 10px ${theme.palette.secondary.main}`,
                  zIndex: 1,
                }}
              />
              <motion.div whileHover={{ x: 10 }} transition={{ type: 'spring', stiffness: 300 }}>
                <Box
                  sx={{
                    ...glassStyles,
                    p: 4,
                    '&:hover': {
                      borderColor: 'secondary.main',
                      boxShadow: `0 10px 30px -10px ${theme.palette.secondary.main}`,
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, color: 'secondary.main' }}>
                    HSC with Science Stream
                  </Typography>
                  <Typography
                    variant="subtitle1"
                    sx={{ fontWeight: 600, mb: 2, color: 'text.secondary' }}
                  >
                    Shaswat Academy, Ankleshwar • 2019-2021
                  </Typography>
                  <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
                    Completed Higher Secondary Certificate in Science stream, laying a strong
                    foundation for analytical skills and technology interest.
                  </Typography>
                </Box>
              </motion.div>
            </Box>

            <Box sx={{ position: 'relative', pl: 5 }}>
              <Box
                sx={{
                  position: 'absolute',
                  left: -8,
                  top: 10,
                  width: 20,
                  height: 20,
                  borderRadius: '50%',
                  bgcolor: 'secondary.main',
                  boxShadow: `0 0 10px ${theme.palette.secondary.main}`,
                  zIndex: 1,
                }}
              />
              <motion.div whileHover={{ x: 10 }} transition={{ type: 'spring', stiffness: 300 }}>
                <Box
                  sx={{
                    ...glassStyles,
                    p: 4,
                    '&:hover': {
                      borderColor: 'secondary.main',
                      boxShadow: `0 10px 30px -10px ${theme.palette.secondary.main}`,
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, color: 'secondary.main' }}>
                    Certifications
                  </Typography>
                  <Stack direction="column" sx={{ gap: 1, mt: 2 }}>
                    <Chip
                      label="Full stack web development - Infosys Springboard"
                      sx={{ alignSelf: 'flex-start', p: 1, fontWeight: 600 }}
                    />
                    <Chip
                      label="Web development course - Coursera"
                      sx={{ alignSelf: 'flex-start', p: 1, fontWeight: 600 }}
                    />
                    <Chip
                      label="Crash Course on Python - Coursera"
                      sx={{ alignSelf: 'flex-start', p: 1, fontWeight: 600 }}
                    />
                  </Stack>
                </Box>
              </motion.div>
            </Box>
          </Box>
        </Box>
      </Box>
    </Container>
  );
};

export default About;
