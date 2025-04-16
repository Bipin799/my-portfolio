import React from 'react';
import { Container, Typography, Paper, Box } from '@mui/material';

const About = () => {
  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h3" gutterBottom>
          About Me
        </Typography>
        <Typography variant="body1" paragraph>
          I'm a frontend developer with 3 years of professional experience in building web applications.
          My journey in web development started when I was in college, and since then I've been passionate
          about creating intuitive and engaging user interfaces.
        </Typography>
        <Typography variant="body1" paragraph>
          I specialize in React.js and have worked with various state management solutions like Redux and Context API.
          I'm also proficient in modern JavaScript (ES6+), HTML5, CSS3, and have experience with backend technologies
          like Node.js and Express.
        </Typography>
        <Typography variant="body1" paragraph>
          When I'm not coding, you can find me contributing to open-source projects, learning new technologies,
          or sharing my knowledge through blog posts and tutorials.
        </Typography>
        
        <Box sx={{ mt: 4 }}>
          <Typography variant="h4" gutterBottom>
            Education
          </Typography>
          <Typography variant="h6">
            Bachelor of Science in Computer Science
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            University of Technology, 2015-2019
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default About;