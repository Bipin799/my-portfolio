import React from 'react';
import {
  Container,
  Typography,
  Paper,
  Box,
  Grid,
  LinearProgress,
  useTheme,
  Avatar,
} from '@mui/material';
import { Code, Build, Settings } from '@mui/icons-material';

const skills = [
  { name: 'HTML/CSS', level: 90, category: 'Languages' },
  { name: 'JavaScript', level: 85, category: 'Languages' },
  { name: 'React', level: 80, category: 'Frameworks' },
  { name: 'Bootstrap', level: 75, category: 'Frameworks' },
  { name: 'Material-UI', level: 70, category: 'Frameworks' },
  { name: 'Git', level: 80, category: 'Tools' },
  { name: 'VS Code', level: 85, category: 'Tools' },
  { name: 'Postman', level: 70, category: 'Tools' },
  { name: 'JSON', level: 90, category: 'Languages' },
];

const SkillSection = ({ title, icon, data }) => {
  const theme = useTheme();

  return (
    <Box sx={{ mt: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <Avatar sx={{ bgcolor: theme.palette.primary.main, mr: 2 }}>
          {icon}
        </Avatar>
        <Typography variant="h5" fontWeight="bold">
          {title}
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {data.map((skill, index) => (
          <Grid item xs={12} sm={6} key={index}>
            <Typography variant="subtitle1" fontWeight="medium">
              {skill.name}
            </Typography>
            <LinearProgress
              variant="determinate"
              value={skill.level}
              sx={{
                height: 10,
                borderRadius: 5,
                backgroundColor: theme.palette.grey[300],
                '& .MuiLinearProgress-bar': {
                  backgroundColor: theme.palette.primary.main,
                  transition: 'width 1s ease-in-out',
                },
              }}
            />
            <Typography variant="caption" color="textSecondary">
              {skill.level}%
            </Typography>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

const Skills = () => {
  const languageSkills = skills.filter((s) => s.category === 'Languages');
  const frameworkSkills = skills.filter((s) => s.category === 'Frameworks');
  const toolSkills = skills.filter((s) => s.category === 'Tools');

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={4} sx={{ p: 5, borderRadius: 4 }}>
        <Typography variant="h3" gutterBottom align="center" fontWeight="bold">
          My Skills
        </Typography>
        <Typography variant="body1" align="center" sx={{ mb: 4 }}>
          Here are the languages, frameworks, and tools I regularly use in development.
        </Typography>

        <SkillSection title="Languages" icon={<Code />} data={languageSkills} />
        <SkillSection title="Frameworks & Libraries" icon={<Build />} data={frameworkSkills} />
        <SkillSection title="Tools & Platforms" icon={<Settings />} data={toolSkills} />
      </Paper>
    </Container>
  );
};

export default Skills;
