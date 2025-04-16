import React from 'react';
import { Container, Typography, Paper, Grid, ImageList, ImageListItem } from '@mui/material';

// Import your images (you'll need to add these to your assets/images folder)
import img1 from '../../assets/images/photo.jpg';
// import img2 from '../../assets/images/image2.jpg';
// import img3 from '../../assets/images/image3.jpg';
// import img4 from '../../assets/images/image4.jpg';
// import img5 from '../../assets/images/image5.jpg';
// import img6 from '../../assets/images/image6.jpg';

const galleryImages = [
  { img: img1, title: 'Project 1' },
  // { img: img2, title: 'Project 2' },
  // { img: img3, title: 'Project 3' },
  // { img: img4, title: 'Project 4' },
  // { img: img5, title: 'Project 5' },
  // { img: img6, title: 'Project 6' },
];

const Gallery = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h3" gutterBottom>
          My Work Gallery
        </Typography>
        <Typography variant="body1" >
          Here are some screenshots of projects I've worked on.
        </Typography>
        
        <ImageList cols={3} gap={16} variant="masonry">
          {galleryImages.map((item, index) => (
            <ImageListItem key={index}>
              <img
                src={item.img}
                alt={item.title}
                loading="lazy"
                style={{ borderRadius: '8px' }}
              />
              <Typography variant="subtitle1" sx={{ mt: 1 }}>
                {item.title}
              </Typography>
            </ImageListItem>
          ))}
        </ImageList>
      </Paper>
    </Container>
  );
};

export default Gallery;