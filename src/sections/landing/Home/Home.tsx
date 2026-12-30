import React from 'react';

// third-party
import resume from '@/assets/resume.pdf';
import { Github, Linkedin, Twitter } from '@/components/icons/social-icons';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { motion, useReducedMotion, Variants } from 'framer-motion';
import { ArrowRight, Monitor, Blocks, GitBranch, Download, Mail } from 'lucide-react';

// assets
import photo from '@/assets/images/photo.jpg';

const services = [
  {
    title: 'React UI Development',
    description:
      'Building reusable components, responsive layouts, and maintainable interfaces with React and TypeScript.',
    icon: <Monitor className="w-8 h-8" />,
  },
  {
    title: 'Component & State Management',
    description:
      'Organizing UI into reusable components and managing application state with Redux Toolkit.',
    icon: <Blocks className="w-8 h-8" />,
  },
  {
    title: 'Frontend Collaboration',
    description:
      'Working with Git, GitHub, and established codebases to deliver consistent interface improvements.',
    icon: <GitBranch className="w-8 h-8" />,
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

const Home = () => {
  const shouldReduceMotion = useReducedMotion();
  const scrollToContact = () => {
    document
      .getElementById('contact')
      ?.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-2 mb-16">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="glass-card rounded-3xl p-6 sm:p-10 md:p-16 mb-16 text-center relative overflow-hidden flex flex-col items-center"
      >
        <div
          className="absolute inset-0 pointer-events-none opacity-5 dark:opacity-10"
          aria-hidden="true"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
            backgroundSize: '32px 32px',
          }}
        />
        <motion.div variants={itemVariants} className="relative z-10 mb-6">
          <Badge
            variant="outline"
            className="px-4 py-1.5 rounded-full border-primary/30 bg-primary/5 text-primary text-xs font-semibold"
          >
            React.js Developer · Open to opportunities
          </Badge>
        </motion.div>
        <motion.div variants={itemVariants} className="relative z-10 mb-7">
          <motion.img
            whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
            src={typeof photo === 'string' ? photo : photo.src}
            alt="Portrait of Bipin Prajapati"
            className="relative z-10 w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full object-cover border-4 border-background shadow-2xl"
          />
        </motion.div>
        <motion.div variants={itemVariants} className="relative z-10">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight mb-3">
            <span className="gradient-brand">Bipin Prajapati</span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg font-semibold tracking-widest text-muted-foreground uppercase mb-6">
            Frontend Developer · React.js · TypeScript
          </p>
        </motion.div>
        <motion.div variants={itemVariants} className="relative z-10 max-w-2xl mb-8">
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed">
            I build responsive user interfaces with React, TypeScript, and Redux Toolkit. I enjoy
            turning product requirements into reusable components and clear, accessible user
            experiences.
          </p>
        </motion.div>
        <motion.div variants={itemVariants} className="relative z-10 mb-8">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              asChild
              variant="gradient"
              size="lg"
              className="gap-2 rounded-full shadow-lg px-7"
            >
              <a href={resume} download="Bipin_Prajapati_Resume.pdf">
                <Download className="h-5 w-5" />
                Download Resume
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={scrollToContact}
              className="gap-2 rounded-full border-2 border-primary/40 px-7"
            >
              <Mail className="h-5 w-5 text-primary" />
              Contact Me
            </Button>
          </div>
        </motion.div>
        <motion.div variants={itemVariants} className="relative z-10">
          <div className="flex items-center justify-center gap-3">
            {[
              {
                icon: <Github className="h-5 w-5" />,
                link: 'https://github.com/Bipin799/',
                label: 'GitHub',
              },
              {
                icon: <Linkedin className="h-5 w-5" />,
                link: 'https://www.linkedin.com/in/bipin-prajapati-79au',
                label: 'LinkedIn',
              },
              {
                icon: <Twitter className="h-5 w-5" />,
                link: 'https://x.com/BipinPra710',
                label: 'Twitter',
              },
            ].map((social) => (
              <a
                key={social.label}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="p-3 rounded-2xl border border-border/70 bg-background/50 hover:bg-primary hover:text-white transition-colors"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </motion.div>
      </motion.div>

      <section aria-labelledby="services-heading" className="mb-16">
        <div className="text-center mb-10">
          <h2
            id="services-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4"
          >
            What I Work On
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Frontend development strengths and tools I use in day-to-day work and projects.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              className="glass-card glass-card-hover rounded-3xl p-7 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold font-heading mb-3">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <motion.section
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card rounded-3xl p-8 sm:p-12 md:p-14 text-center"
      >
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Let’s Build Something Useful.
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground mb-8">
            I’m interested in React and frontend developer opportunities where I can contribute,
            learn, and grow with a team.
          </p>
          <Button
            size="lg"
            variant="gradient"
            onClick={scrollToContact}
            className="rounded-full px-8 gap-2"
          >
            Get In Touch <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </motion.section>
    </div>
  );
};

export default Home;
