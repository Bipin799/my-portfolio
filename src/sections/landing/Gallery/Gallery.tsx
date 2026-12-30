import React, { useEffect, useState } from 'react';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';

// third-party
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Eye } from 'lucide-react';

// assets
import edit_user from '@/assets/images/edit_users.png';
import login from '@/assets/images/login.png';

const projects = [
  {
    id: 'login-interface',
    title: 'Authentication Interface',
    description:
      'A responsive login interface focused on clear form layout, input hierarchy, and reusable UI elements.',
    tags: ['React', 'TypeScript', 'Responsive UI'],
    images: [
      {
        src: typeof login === 'string' ? login : login.src,
        alt: 'Authentication interface screenshot',
      },
    ],
  },
  {
    id: 'user-management',
    title: 'User Management Interface',
    description:
      'An admin-style user management screen demonstrating data presentation, table layout, and reusable interface components.',
    tags: ['React', 'Redux Toolkit', 'TypeScript', 'Admin UI'],
    images: [
      {
        src: typeof edit_user === 'string' ? edit_user : edit_user.src,
        alt: 'User management dashboard screenshot',
      },
    ],
  },
];

export const Gallery = () => {
  const [currentProject, setCurrentProject] = useState<(typeof projects)[number] | null>(null);

  useEffect(() => {
    if (!currentProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setCurrentProject(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentProject]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card rounded-3xl p-6 sm:p-10 md:p-14"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            <span className="gradient-brand">Selected Work</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            A look at interface work and frontend patterns. Repository and live-demo links will be
            added when individual project URLs are available.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <motion.article
              key={project.id}
              whileHover={{ y: -4 }}
              className="glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col border border-border/70 group"
            >
              <button
                type="button"
                onClick={() => setCurrentProject(project)}
                aria-label={`View ${project.title} details`}
                className="relative block w-full h-64 sm:h-72 overflow-hidden bg-slate-900/10 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <LazyLoadImage
                  src={project.images[0].src}
                  alt={project.images[0].alt}
                  effect="blur"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  wrapperProps={{ style: { display: 'block', width: '100%', height: '100%' } }}
                />
                <span className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <Eye className="w-6 h-6" />
                  <span className="sr-only">Open project preview</span>
                </span>
              </button>
              <div className="p-6 sm:p-7 flex-1">
                <h3 className="text-xl sm:text-2xl font-bold font-heading mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-4 border-t border-border/40">
                  {project.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="glass"
                      className="text-xs font-medium px-3 py-1 rounded-full"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>

      <AnimatePresence>
        {currentProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/85 backdrop-blur-md"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setCurrentProject(null);
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-dialog-title"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className="relative max-w-4xl w-full max-h-[85vh] rounded-3xl overflow-auto shadow-2xl bg-background border border-border"
            >
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setCurrentProject(null)}
                aria-label="Close project details"
                className="absolute top-3 right-3 z-20 rounded-full bg-background/90"
              >
                <X className="w-5 h-5" />
              </Button>
              <div className="w-full max-h-[60vh] bg-black/20 flex items-center justify-center">
                <img
                  src={currentProject.images[0].src}
                  alt={currentProject.images[0].alt}
                  className="max-h-[60vh] max-w-full object-contain"
                />
              </div>
              <div className="p-6 bg-card border-t border-border">
                <h3 id="project-dialog-title" className="font-heading font-bold text-xl">
                  {currentProject.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-2">{currentProject.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
