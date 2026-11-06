import React, { useState } from 'react';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';

// third-party
import { motion, AnimatePresence } from 'framer-motion';

// material-ui
import { useMediaQuery, useTheme } from '@mui/material';
import Backdrop from '@mui/material/Backdrop';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import Container from '@mui/material/Container';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Theme } from '@mui/material/styles';
import Box from '@mui/material/Box';

// assets
import edit_user from '@/assets/images/edit_users.png';
import login from '@/assets/images/login.png';
import { Close, ZoomIn, ChevronLeft, ChevronRight, GitHub, Launch } from '@mui/icons-material';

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
  borderRadius: 6,
});

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-featured online store with payment integration.',
    tags: ['React', 'Node.js', 'Stripe'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    images: [{ src: login, alt: 'Login Page' }],
  },
  {
    id: 2,
    title: 'User Management Dashboard',
    description: 'Admin dashboard for managing user access and analytics.',
    tags: ['React', 'Material UI', 'Redux'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    images: [{ src: edit_user, alt: 'Dashboard' }],
  },
];

const Gallery = () => {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [currentProject, setCurrentProject] = useState<(typeof projects)[0] | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const glassStyles = getGlassStyles(theme);

  const handleOpen = (project: (typeof projects)[0], index = 0) => {
    setCurrentProject(project);
    setCurrentImageIndex(index);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setTimeout(() => setCurrentProject(null), 300); // delay to allow exit animation
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % currentProject.images.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex(
      (prevIndex) => (prevIndex - 1 + currentProject.images.length) % currentProject.images.length
    );
  };

  return (
    <Container maxWidth="xl" sx={{ mt: { xs: 2, md: 4 }, mb: 8, px: { xs: 2, sm: 3 } }}>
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
              Project Gallery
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
              Explore my portfolio of completed projects featuring modern design and scalable
              architecture.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {projects.map((project, index) => (
              <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={project.id}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <Stack
                    direction="column"
                    onClick={() => handleOpen(project)}
                    sx={{
                      ...glassStyles,
                      position: 'relative',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      height: '100%',
                      transition: 'all 0.4s ease',
                      '&:hover': {
                        transform: 'translateY(-10px)',
                        boxShadow: `0 20px 40px -10px ${theme.palette.primary.main}60`,
                        borderColor: 'primary.main',
                      },
                      '&:hover .project-image': { transform: 'scale(1.08)' },
                    }}
                  >
                    <Box
                      sx={{ position: 'relative', width: '100%', height: 260, overflow: 'hidden' }}
                    >
                      <LazyLoadImage
                        src={project.images[0].src}
                        alt={project.images[0].alt}
                        effect="blur"
                        className="project-image"
                        wrapperProps={{
                          style: { display: 'block', width: '100%', height: '100%' },
                        }}
                        style={{
                          display: 'block',
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          transition: 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)',
                        }}
                        placeholder={
                          <Stack
                            sx={{
                              alignItems: 'center',
                              justifyContent: 'center',
                              width: '100%',
                              height: '100%',
                              bgcolor: 'rgba(0,0,0,0.1)',
                            }}
                          >
                            <CircularProgress />
                          </Stack>
                        }
                      />
                      <Stack
                        direction="row"
                        sx={{ gap: 1, position: 'absolute', top: 12, right: 12 }}
                      >
                        {project.githubUrl && (
                          <IconButton
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener"
                            onClick={(e) => e.stopPropagation()}
                            sx={{
                              bgcolor: 'rgba(0,0,0,0.6)',
                              color: 'common.white',
                              backdropFilter: 'blur(5px)',
                              '&:hover': { bgcolor: 'primary.main' },
                              width: 36,
                              height: 36,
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
                            onClick={(e) => e.stopPropagation()}
                            sx={{
                              bgcolor: 'rgba(0,0,0,0.6)',
                              color: 'common.white',
                              backdropFilter: 'blur(5px)',
                              '&:hover': { bgcolor: 'primary.main' },
                              width: 36,
                              height: 36,
                            }}
                          >
                            <Launch fontSize="small" />
                          </IconButton>
                        )}
                      </Stack>
                    </Box>

                    <Stack direction="column" sx={{ p: 3, flexGrow: 1 }}>
                      <Typography variant="h5" sx={{ fontWeight: 800, mb: 1.5 }}>
                        {project.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          mb: 3,
                          flexGrow: 1,
                          display: '-webkit-box',
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {project.description}
                      </Typography>
                      <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
                        {project.tags.map((tag, i) => (
                          <Chip
                            key={i}
                            label={tag}
                            size="small"
                            sx={{
                              bgcolor:
                                theme.palette.mode === 'dark'
                                  ? 'rgba(255,255,255,0.1)'
                                  : 'rgba(0,0,0,0.05)',
                              fontWeight: 600,
                            }}
                          />
                        ))}
                      </Stack>
                    </Stack>
                  </Stack>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Box>
      </motion.div>

      {/* Modern Lightbox Dialog */}
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="lg"
        fullWidth
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            sx: {
              bgcolor: 'rgba(0,0,0,0.85)',
              backdropFilter: 'blur(15px)',
            },
            timeout: 500,
          },
          paper: {
            sx: {
              bgcolor: 'transparent',
              boxShadow: 'none',
              overflow: 'visible',
            },
          },
        }}
      >
        <AnimatePresence>
          {open && currentProject && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <DialogContent
                sx={{
                  p: 0,
                  position: 'relative',
                  height: '85vh',
                }}
              >
                <Stack
                  sx={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100%',
                    width: '100%',
                  }}
                >
                  <IconButton
                    onClick={handleClose}
                    sx={{
                      position: 'absolute',
                      top: -40,
                      right: 0,
                      color: 'common.white',
                      bgcolor: 'rgba(255,255,255,0.1)',
                      '&:hover': { bgcolor: 'rgba(255,255,255,0.2)', transform: 'rotate(90deg)' },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <Close />
                  </IconButton>

                  <Box
                    sx={{
                      position: 'relative',
                      maxWidth: '100%',
                      maxHeight: '100%',
                      borderRadius: 4,
                      overflow: 'hidden',
                      boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                    }}
                  >
                    <LazyLoadImage
                      src={currentProject.images[currentImageIndex].src}
                      alt={currentProject.images[currentImageIndex].alt}
                      effect="blur"
                      style={{
                        display: 'block',
                        maxWidth: '100%',
                        maxHeight: '85vh',
                        objectFit: 'contain',
                      }}
                    />

                    {currentProject.images.length > 1 && (
                      <>
                        <IconButton
                          onClick={handlePrev}
                          sx={{
                            position: 'absolute',
                            left: 16,
                            top: '50%',
                            transform: 'translateY(-50%)',
                            color: 'common.white',
                            bgcolor: 'rgba(0,0,0,0.5)',
                            backdropFilter: 'blur(5px)',
                            '&:hover': { bgcolor: 'primary.main' },
                          }}
                        >
                          <ChevronLeft fontSize="large" />
                        </IconButton>
                        <IconButton
                          onClick={handleNext}
                          sx={{
                            position: 'absolute',
                            right: 16,
                            top: '50%',
                            transform: 'translateY(-50%)',
                            color: 'common.white',
                            bgcolor: 'rgba(0,0,0,0.5)',
                            backdropFilter: 'blur(5px)',
                            '&:hover': { bgcolor: 'primary.main' },
                          }}
                        >
                          <ChevronRight fontSize="large" />
                        </IconButton>

                        <Stack
                          direction="row"
                          sx={{
                            justifyContent: 'center',
                            gap: 1,
                            position: 'absolute',
                            bottom: 16,
                            left: 0,
                            right: 0,
                          }}
                        >
                          {currentProject.images.map((_, idx) => (
                            <Box
                              key={idx}
                              sx={{
                                width: 8,
                                height: 8,
                                borderRadius: '50%',
                                bgcolor:
                                  idx === currentImageIndex
                                    ? 'primary.main'
                                    : 'rgba(255,255,255,0.5)',
                                transition: 'all 0.3s ease',
                              }}
                            />
                          ))}
                        </Stack>
                      </>
                    )}
                  </Box>
                </Stack>
              </DialogContent>
            </motion.div>
          )}
        </AnimatePresence>
      </Dialog>
    </Container>
  );
};

export default Gallery;
