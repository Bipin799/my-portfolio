import React, { useState } from 'react';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';

// third-party
import { Github } from '@/components/icons/social-icons';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ChevronLeft, ChevronRight, X, Eye } from 'lucide-react';

// assets
import edit_user from '@/assets/images/edit_users.png';
import login from '@/assets/images/login.png';

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description:
      'A full-featured online store with payment integration, cart state management, and real-time inventory updates.',
    tags: ['React', 'Node.js', 'Stripe', 'Tailwind'],
    githubUrl: 'https://github.com/Bipin799',
    liveUrl: 'https://example.com',
    images: [{ src: login, alt: 'Login Page' }],
  },
  {
    id: 2,
    title: 'User Management Dashboard',
    description:
      'Admin dashboard with comprehensive user access controls, analytics visualization, and CRUD operations.',
    tags: ['React', 'shadcn/ui', 'Redux Toolkit', 'TypeScript'],
    githubUrl: 'https://github.com/Bipin799',
    liveUrl: 'https://example.com',
    images: [{ src: edit_user, alt: 'Dashboard' }],
  },
];

export const Gallery = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentProject, setCurrentProject] = useState<(typeof projects)[0] | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleOpen = (project: (typeof projects)[0], index = 0) => {
    setCurrentProject(project);
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const handleClose = () => {
    setLightboxOpen(false);
    setTimeout(() => setCurrentProject(null), 300);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!currentProject) return;
    setCurrentImageIndex((prev) => (prev + 1) % currentProject.images.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!currentProject) return;
    setCurrentImageIndex(
      (prev) => (prev - 1 + currentProject.images.length) % currentProject.images.length
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-card rounded-3xl p-6 sm:p-10 md:p-14"
      >
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            <span className="gradient-brand">Featured Projects</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            Explore a curated selection of web applications showcasing modern interface
            architecture, reactive state patterns, and clean aesthetics.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col group border border-border/70 cursor-pointer"
              onClick={() => handleOpen(project)}
            >
              {/* Project Image Preview */}
              <div className="relative w-full h-64 sm:h-72 overflow-hidden bg-slate-900/10">
                <LazyLoadImage
                  src={project.images[0].src}
                  alt={project.images[0].alt}
                  effect="blur"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  wrapperProps={{
                    style: { display: 'block', width: '100%', height: '100%' },
                  }}
                />

                {/* Hover Overlay with Quick Actions */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-xs">
                  <span className="p-3 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white hover:text-black transition-all">
                    <Eye className="w-5 h-5" />
                  </span>
                </div>

                {/* External Action Links (top right) */}
                <div className="absolute top-3 right-3 flex items-center gap-2 z-10">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-2 rounded-xl bg-black/60 text-white backdrop-blur-md hover:bg-primary transition-all"
                      title="View GitHub repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-2 rounded-xl bg-black/60 text-white backdrop-blur-md hover:bg-primary transition-all"
                      title="View Live Demo"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Project Details */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold font-heading mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-border/40">
                  {project.tags.map((tag, i) => (
                    <Badge
                      key={i}
                      variant="glass"
                      className="text-xs font-medium px-3 py-1 rounded-full border-primary/20 text-foreground"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && currentProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/85 backdrop-blur-md"
            onClick={handleClose}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-4xl w-full max-h-[85vh] rounded-3xl overflow-hidden shadow-2xl bg-background/95 border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={handleClose}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 text-white hover:bg-primary transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image Container */}
              <div className="relative w-full h-[60vh] bg-black/20 flex items-center justify-center">
                <img
                  src={currentProject.images[currentImageIndex].src}
                  alt={currentProject.images[currentImageIndex].alt}
                  className="max-h-full max-w-full object-contain"
                />

                {currentProject.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="absolute left-4 p-2.5 rounded-full bg-black/60 text-white hover:bg-primary transition-all"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="absolute right-4 p-2.5 rounded-full bg-black/60 text-white hover:bg-primary transition-all"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </>
                )}
              </div>

              {/* Modal Info Footer */}
              <div className="p-6 bg-card border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="font-heading font-bold text-xl">{currentProject.title}</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {currentProject.description}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {currentProject.githubUrl && (
                    <Button asChild variant="outline" size="sm" className="gap-1.5 rounded-xl">
                      <a href={currentProject.githubUrl} target="_blank" rel="noreferrer">
                        <Github className="w-4 h-4" />
                        Code
                      </a>
                    </Button>
                  )}
                  {currentProject.liveUrl && (
                    <Button asChild variant="gradient" size="sm" className="gap-1.5 rounded-xl">
                      <a href={currentProject.liveUrl} target="_blank" rel="noreferrer">
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
