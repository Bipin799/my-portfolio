import React, { useState } from 'react';
import {
  Container,
  Typography,
  Paper,
  Grid,
  ImageList,
  ImageListItem,
  Box,
  IconButton,
  Dialog,
  DialogContent,
  DialogActions,
  useMediaQuery,
  useTheme,
  Chip,
  CircularProgress
} from '@mui/material';
import {
  Close,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  GitHub,
  Launch
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import login from '../../assets/images/login.png';
import edit_user from '../../assets/images/edit_users.png';
// Sample project data with metadata
const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    images: [
      { src: login, alt: 'login page' },
      { src: edit_user, alt: 'edit users' },
      // { src: img3, alt: 'Checkout Flow' }
    ],
    description: 'A full-featured e-commerce solution with React, Node.js, and Stripe integration.',
    tags: ['React', 'Node.js', 'MongoDB', 'MUI',],
    githubUrl: '#',
    liveUrl: 'https://admin-dashboard-fe-black.vercel.app/',
    year: '2023'
  },
  // Add more projects following the same structure
];

const Gallery = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [open, setOpen] = useState(false);
  const [currentProject, setCurrentProject] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleOpen = (project, index = 0) => {
    setCurrentProject(project);
    setCurrentImageIndex(index);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setCurrentProject(null);
  };

  const handleNext = () => {
    setCurrentImageIndex((prevIndex) => 
      (prevIndex + 1) % currentProject.images.length
    );
  };

  const handlePrev = () => {
    setCurrentImageIndex((prevIndex) => 
      (prevIndex - 1 + currentProject.images.length) % currentProject.images.length
    );
  };

  return (
    <Container maxWidth="xl" sx={{ mt: { xs: 2, md: 4 }, mb: 8, px: { xs: 2, sm: 3 } }}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Paper
          elevation={isMobile ? 0 : 3}
          sx={{
            p: { xs: 2, md: 4 },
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
              Project Gallery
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
              Explore my portfolio of completed projects with detailed case studies and screenshots.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {projects.map((project) => (
              <Grid item xs={12} sm={6} md={4} key={project.id}>
                <Paper
                  elevation={3}
                  sx={{
                    borderRadius: 3,
                    overflow: 'hidden',
                    transition: 'transform 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)'
                    }
                  }}
                >
                  <Box
                    sx={{
                      position: 'relative',
                      cursor: 'pointer',
                      '&:hover .overlay': {
                        opacity: 1
                      }
                    }}
                    onClick={() => handleOpen(project)}
                  >
                    <LazyLoadImage
                      src={project.images[0].src}
                      alt={project.images[0].alt}
                      effect="blur"
                      width="100%"
                      height="auto"
                      style={{
                        display: 'block',
                        width: '100%',
                        height: '240px',
                        objectFit: 'cover'
                      }}
                      placeholder={
                        <Box
                          sx={{
                            width: '100%',
                            height: 240,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            bgcolor: 'background.paper'
                          }}
                        >
                          <CircularProgress />
                        </Box>
                      }
                    />
                    <Box
                      className="overlay"
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        bgcolor: 'rgba(0,0,0,0.7)',
                        opacity: 0,
                        transition: 'opacity 0.3s ease',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <ZoomIn sx={{ fontSize: 48, color: 'white' }} />
                    </Box>
                  </Box>
                  <Box sx={{ p: 3 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {project.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {project.year}
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                      {project.tags.map((tag, index) => (
                        <Chip
                          key={index}
                          label={tag}
                          size="small"
                          sx={{
                            bgcolor: theme.palette.action.selected,
                            fontWeight: 500
                          }}
                        />
                      ))}
                    </Box>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      {project.githubUrl && (
                        <IconButton
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener"
                          size="small"
                          sx={{
                            bgcolor: 'background.paper',
                            '&:hover': { bgcolor: 'action.hover' }
                          }}
                        >
                          <GitHub fontSize="small" />
                        </IconButton>
                      )}
                      {project.liveUrl && (
                        <IconButton
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener"
                          size="small"
                          sx={{
                            bgcolor: 'background.paper',
                            '&:hover': { bgcolor: 'action.hover' }
                          }}
                        >
                          <Launch fontSize="small" />
                        </IconButton>
                      )}
                    </Box>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Paper>
      </motion.div>

      {/* Image Lightbox Dialog */}
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            bgcolor: 'background.paper',
            borderRadius: 4,
            overflow: 'hidden'
          }
        }}
      >
        {currentProject && (
          <>
            <DialogContent sx={{ p: 0, position: 'relative' }}>
              <IconButton
                onClick={handleClose}
                sx={{
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  zIndex: 1,
                  bgcolor: 'rgba(0,0,0,0.5)',
                  color: 'white',
                  '&:hover': {
                    bgcolor: 'rgba(0,0,0,0.7)'
                  }
                }}
              >
                <Close />
              </IconButton>

              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: { xs: 'auto', md: '70vh' },
                  overflow: 'hidden'
                }}
              >
                <LazyLoadImage
                  src={currentProject.images[currentImageIndex].src}
                  alt={currentProject.images[currentImageIndex].alt}
                  effect="blur"
                  style={{
                    width: '100%',
                    height: 'auto',
                    maxHeight: '70vh',
                    objectFit: 'contain'
                  }}
                />
              </Box>

              {currentProject.images.length > 1 && (
                <>
                  <IconButton
                    onClick={handlePrev}
                    sx={{
                      position: 'absolute',
                      left: 8,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      zIndex: 1,
                      bgcolor: 'rgba(0,0,0,0.5)',
                      color: 'white',
                      '&:hover': {
                        bgcolor: 'rgba(0,0,0,0.7)'
                      }
                    }}
                  >
                    <ChevronLeft />
                  </IconButton>
                  <IconButton
                    onClick={handleNext}
                    sx={{
                      position: 'absolute',
                      right: 8,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      zIndex: 1,
                      bgcolor: 'rgba(0,0,0,0.5)',
                      color: 'white',
                      '&:hover': {
                        bgcolor: 'rgba(0,0,0,0.7)'
                      }
                    }}
                  >
                    <ChevronRight />
                  </IconButton>
                </>
              )}
            </DialogContent>
            <DialogActions
              sx={{
                p: 3,
                borderTop: `1px solid ${theme.palette.divider}`,
                justifyContent: 'space-between'
              }}
            >
              <Box>
                <Typography variant="h6">{currentProject.title}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {currentProject.images[currentImageIndex].alt}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1 }}>
                {currentProject.githubUrl && (
                  <IconButton
                    href={currentProject.githubUrl}
                    target="_blank"
                    rel="noopener"
                    size="small"
                  >
                    <GitHub />
                  </IconButton>
                )}
                {currentProject.liveUrl && (
                  <IconButton
                    href={currentProject.liveUrl}
                    target="_blank"
                    rel="noopener"
                    size="small"
                  >
                    <Launch />
                  </IconButton>
                )}
              </Box>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Container>
  );
};

export default Gallery;