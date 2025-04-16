import React from 'react';
import { Container, Typography, Button, Box, Avatar, Paper } from '@mui/material';
import resume from '../../assets/resume.pdf';
import photo from '../../assets/images/photo.jpg'

const Home = () => {
  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
        <Avatar
          alt="Your Name"
          //src="photo.jpg"
          src={photo}
          sx={{ width: 150, height: 150, margin: '0 auto 20px' }}
        />
        <Typography variant="h3" gutterBottom>
          Hi, I'm Bipin Prajapati
        </Typography>
        <Typography variant="h5" color="text.secondary" gutterBottom>
          Frontend Developer
        </Typography>
        <Typography variant="body1">
          I'm a passionate frontend developer with expertise in React, JavaScript, and modern web technologies.
          I love creating beautiful, responsive, and user-friendly web applications.
        </Typography>
        <Box sx={{ mt: 3 }}>
          <Button
            variant="contained"
            color="primary"
            href={resume}
            download="resume.pdf"
            sx={{ mr: 2 }}
          >
            Download Resume
          </Button>
          <Button
            variant="outlined"
            color="secondary"
            component="a"
            href="/contact"
          >
            Contact Me
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default Home;