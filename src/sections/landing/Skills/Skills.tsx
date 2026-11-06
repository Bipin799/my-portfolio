import React, { useState, useEffect } from 'react';

// third-party
import { motion, AnimatePresence } from 'framer-motion';

// material-ui
import { useTheme, useMediaQuery } from '@mui/material';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
import { Theme } from '@mui/material/styles';
import Box from '@mui/material/Box';

// assets
import {
  Code,
  Build,
  Settings,
  Language,
  DataObject,
  Storage,
  DesignServices,
  Terminal,
} from '@mui/icons-material';
const skillsData = [
  {
    name: 'React',
    level: 90,
    category: 'frameworks',
    description: 'Building scalable UI components.',
    icon: <Settings />,
  },
  {
    name: 'TypeScript',
    level: 85,
    category: 'languages',
    description: 'Static typing for robust code.',
    icon: <Code />,
  },
  {
    name: 'JavaScript',
    level: 95,
    category: 'languages',
    description: 'Core web programming.',
    icon: <Code />,
  },
  {
    name: 'HTML & CSS',
    level: 95,
    category: 'languages',
    description: 'Semantic markup and styling.',
    icon: <Code />,
  },
  {
    name: 'Node.js',
    level: 70,
    category: 'frameworks',
    description: 'Backend Javascript runtime.',
    icon: <Settings />,
  },
  {
    name: 'Material UI',
    level: 85,
    category: 'frameworks',
    description: 'UI component library.',
    icon: <DesignServices />,
  },
  {
    name: 'Git & GitHub',
    level: 85,
    category: 'tools',
    description: 'Version control systems.',
    icon: <Terminal />,
  },
];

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

const SkillCard = ({ skill, theme, index }: { skill: any; theme: Theme; index: number }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -8, scale: 1.02 }}
    >
      <Stack
        direction="column"
        sx={{
          ...getGlassStyles(theme),
          p: 4,
          height: '100%',
          position: 'relative',
          overflow: 'hidden',
          transition: 'all 0.3s ease',
          '&:hover': {
            borderColor: 'primary.main',
            boxShadow: `0 12px 28px -6px ${theme.palette.primary.main}`,
          },
          '&:hover .skill-icon': {
            transform: 'scale(1.1) rotate(5deg)',
            background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
            color: 'common.white',
          },
        }}
      >
        <Stack direction="row" sx={{ alignItems: 'center', gap: 2, mb: 2 }}>
          <Avatar
            className="skill-icon"
            sx={{
              bgcolor:
                theme.palette.mode === 'dark'
                  ? 'rgba(255,255,255,0.05)'
                  : 'rgba(25, 118, 210, 0.08)',
              color: 'primary.main',
              width: 50,
              height: 50,
              transition: 'all 0.4s ease',
            }}
          >
            {skill.icon}
          </Avatar>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              {skill.name}
            </Typography>
            <Chip
              label={skill.category}
              size="small"
              sx={{
                mt: 0.5,
                textTransform: 'capitalize',
                bgcolor:
                  theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
                fontWeight: 600,
                fontSize: '0.7rem',
              }}
            />
          </Box>
        </Stack>

        <Typography
          variant="body2"
          sx={{ mb: 3, color: 'text.secondary', flexGrow: 1, lineHeight: 1.6 }}
        >
          {skill.description}
        </Typography>

        <Box sx={{ mt: 'auto' }}>
          <Stack direction="row" sx={{ justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>
              Proficiency
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 800, color: 'primary.main' }}>
              {skill.level}%
            </Typography>
          </Stack>
          <Box
            sx={{
              height: 8,
              bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
              borderRadius: 4,
              overflow: 'hidden',
            }}
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${skill.level}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 + index * 0.1, ease: 'easeOut' }}
              style={{
                height: '100%',
                background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                borderRadius: 4,
              }}
            />
          </Box>
        </Box>
      </Stack>
    </motion.div>
  );
};

const Skills = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [tabValue, setTabValue] = useState('all');
  const [filteredSkills, setFilteredSkills] = useState(skillsData);
  const glassStyles = getGlassStyles(theme);

  useEffect(() => {
    if (tabValue === 'all') {
      setFilteredSkills(skillsData);
    } else {
      setFilteredSkills(skillsData.filter((skill) => skill.category === tabValue));
    }
  }, [tabValue]);

  const categories = [
    { id: 'all', label: 'All Skills', icon: <Build /> },
    { id: 'languages', label: 'Languages', icon: <Code /> },
    { id: 'frameworks', label: 'Frameworks', icon: <Settings /> },
    { id: 'tools', label: 'Tools', icon: <Terminal /> },
  ];

  return (
    <Container maxWidth="lg" sx={{ mt: { xs: 2, md: 4 }, mb: 8 }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <Box
          sx={{
            ...glassStyles,
            p: { xs: 3, md: 6 },
            borderRadius: 6,
          }}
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
              My Skills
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
              A comprehensive overview of my technical skills and proficiency levels across various
              technologies.
            </Typography>
          </Box>

          <Stack direction="row" sx={{ justifyContent: 'center', mb: 6 }}>
            <Tabs
              value={tabValue}
              onChange={(e, newValue) => setTabValue(newValue)}
              variant={isMobile ? 'scrollable' : 'standard'}
              scrollButtons="auto"
              allowScrollButtonsMobile
              sx={{
                bgcolor:
                  theme.palette.mode === 'dark' ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.4)',
                borderRadius: 8,
                p: 0.5,
                '& .MuiTabs-indicator': {
                  height: '100%',
                  borderRadius: 8,
                  zIndex: 0,
                  bgcolor:
                    theme.palette.mode === 'dark'
                      ? 'rgba(255,255,255,0.1)'
                      : 'rgba(255,255,255,0.8)',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
                },
                '& .MuiTab-root': {
                  zIndex: 1,
                  minHeight: 48,
                  textTransform: 'none',
                  fontWeight: 700,
                  fontSize: '1rem',
                  borderRadius: 8,
                  px: 3,
                  transition: 'all 0.3s ease',
                  '&.Mui-selected': {
                    color: 'primary.main',
                  },
                },
              }}
            >
              {categories.map((category) => (
                <Tab
                  key={category.id}
                  value={category.id}
                  label={category.label}
                  icon={category.icon}
                  iconPosition="start"
                />
              ))}
            </Tabs>
          </Stack>

          <motion.div layout>
            <Grid container spacing={4}>
              <AnimatePresence>
                {filteredSkills.map((skill, index) => (
                  <Grid size={{ xs: 12, sm: 6, md: 4 }} key={skill.name}>
                    <SkillCard skill={skill} theme={theme} index={index} />
                  </Grid>
                ))}
              </AnimatePresence>
            </Grid>
          </motion.div>
        </Box>
      </motion.div>
    </Container>
  );
};

export default Skills;
