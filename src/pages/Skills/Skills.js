import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Paper,
  Box,
  Grid,
  LinearProgress,
  useTheme,
  Avatar,
  Tabs,
  Tab,
  Chip,
  useMediaQuery,
  Fade,
  Grow
} from '@mui/material';
import {
  Code,
  Build,
  Settings,
  Language,
  DataObject,
  Storage,
  DesignServices,
  Terminal
} from '@mui/icons-material';
import { motion } from 'framer-motion';

// Skill data with icons and descriptions
const skillsData = [
  {
    name: 'HTML/CSS',
    level: 95,
    category: 'languages',
    icon: <Language />,
    description: 'Semantic HTML5, CSS3, Sass, responsive design'
  },
  {
    name: 'JavaScript',
    level: 90,
    category: 'languages',
    icon: <DataObject />,
    description: 'ES6+, TypeScript, functional programming'
  },
  {
    name: 'React',
    level: 88,
    category: 'frameworks',
    icon: <Code />,
    description: 'Hooks, Context API, performance optimization'
  },
  {
    name: 'Material-UI',
    level: 85,
    category: 'frameworks',
    icon: <DesignServices />,
    description: 'Theming, custom components, responsive layouts'
  },
  {
    name: 'Node.js',
    level: 75,
    category: 'frameworks',
    icon: <Terminal />,
    description: 'Express, REST APIs, middleware'
  },
  {
    name: 'Git',
    level: 85,
    category: 'tools',
    icon: <Settings />,
    description: 'Version control, GitHub, GitLab'
  },
  {
    name: 'VS Code',
    level: 90,
    category: 'tools',
    icon: <Code />,
    description: 'Extensions, debugging, workspace configuration'
  },
  {
    name: 'Postman',
    level: 80,
    category: 'tools',
    icon: <Storage />,
    description: 'API testing, documentation, automation'
  },
  {
    name: 'Redux',
    level: 82,
    category: 'frameworks',
    icon: <Build />,
    description: 'State management, Redux Toolkit, middleware'
  }
];

const SkillCard = ({ skill, theme, index }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <Grow in timeout={500 + index * 100}>
      <Grid item xs={12} sm={6} md={4}>
        <Paper
          elevation={hovered ? 6 : 2}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          sx={{
            p: 3,
            height: '100%',
            borderRadius: 4,
            transition: 'all 0.3s ease',
            borderLeft: `4px solid ${theme.palette.primary.main}`
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Avatar
              sx={{
                bgcolor: theme.palette.primary.light,
                color: theme.palette.primary.dark,
                mr: 2
              }}
            >
              {skill.icon}
            </Avatar>
            <Typography variant="h6" fontWeight="bold">
              {skill.name}
            </Typography>
          </Box>

          <Fade in={hovered} timeout={300}>
            <Typography variant="body2" sx={{ mb: 2, minHeight: 40 }}>
              {skill.description}
            </Typography>
          </Fade>

          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
            <LinearProgress
              variant="determinate"
              value={skill.level}
              sx={{
                flexGrow: 1,
                height: 8,
                borderRadius: 4,
                backgroundColor: theme.palette.grey[300],
                '& .MuiLinearProgress-bar': {
                  backgroundColor: theme.palette.primary.main,
                  borderRadius: 4
                }
              }}
            />
            <Typography
              variant="body2"
              sx={{ ml: 2, minWidth: 40, textAlign: 'right' }}
            >
              {skill.level}%
            </Typography>
          </Box>

          <Chip
            label={skill.category}
            size="small"
            sx={{
              mt: 1,
              textTransform: 'capitalize',
              bgcolor: theme.palette.action.selected,
              fontWeight: 500
            }}
          />
        </Paper>
      </Grid>
    </Grow>
  );
};

const Skills = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [tabValue, setTabValue] = useState('all');
  const [filteredSkills, setFilteredSkills] = useState(skillsData);

  useEffect(() => {
    if (tabValue === 'all') {
      setFilteredSkills(skillsData);
    } else {
      setFilteredSkills(skillsData.filter(skill => skill.category === tabValue));
    }
  }, [tabValue]);

  const categories = [
    { id: 'all', label: 'All Skills', icon: <Build /> },
    { id: 'languages', label: 'Languages', icon: <Code /> },
    { id: 'frameworks', label: 'Frameworks', icon: <Settings /> },
    { id: 'tools', label: 'Tools', icon: <Terminal /> }
  ];

  return (
    <Container maxWidth="lg" sx={{ mt: { xs: 2, md: 4 }, mb: 8 }}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Paper
          elevation={isMobile ? 0 : 4}
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: 4,
            backgroundImage: 'none'
          }}
        >
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography
              variant="h3"
              gutterBottom
              sx={{
                fontWeight: 700,
                background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.secondary.main} 90%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              My Skills
            </Typography>
            <Typography
              variant="body1"
              sx={{
                maxWidth: 700,
                mx: 'auto',
                fontSize: '1.1rem',
                lineHeight: 1.7
              }}
            >
              Here's a comprehensive overview of my technical skills and proficiency
              levels across various technologies I work with.
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 6 }}>
            <Tabs
              value={tabValue}
              onChange={(e, newValue) => setTabValue(newValue)}
              variant={isMobile ? 'scrollable' : 'standard'}
              scrollButtons="auto"
              allowScrollButtonsMobile
              sx={{
                '& .MuiTabs-indicator': {
                  height: 4,
                  borderRadius: 2
                }
              }}
            >
              {categories.map(category => (
                <Tab
                  key={category.id}
                  value={category.id}
                  label={category.label}
                  icon={category.icon}
                  iconPosition="start"
                  sx={{
                    minHeight: 48,
                    textTransform: 'none',
                    fontWeight: 600,
                    '&.Mui-selected': {
                      color: theme.palette.primary.main
                    }
                  }}
                />
              ))}
            </Tabs>
          </Box>

          <Grid container spacing={3}>
            {filteredSkills.map((skill, index) => (
              <SkillCard
                key={skill.name}
                skill={skill}
                theme={theme}
                index={index}
              />
            ))}
          </Grid>
        </Paper>
      </motion.div>
    </Container>
  );
};

export default Skills;