import React from 'react';

// third-party
import resume from '@/assets/resume.pdf';
import { Github, Linkedin, Twitter } from '@/components/icons/social-icons';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { motion, Variants } from 'framer-motion';
import { ArrowRight, Monitor, Cpu, Zap, Download, Mail } from 'lucide-react';

// assets
import photo from '@/assets/images/photo.jpg';

// --------------------- Data ---------------------
const services = [
  {
    title: 'Frontend Development',
    description:
      'Building responsive, performant, and accessible web applications using modern React ecosystems.',
    icon: <Monitor className="w-8 h-8" />,
  },
  {
    title: 'API Integration',
    description: 'Connecting frontend interfaces with robust backend services and RESTful APIs.',
    icon: <Cpu className="w-8 h-8" />,
  },
  {
    title: 'Performance Optimization',
    description:
      'Ensuring lightning-fast load times and smooth animations for the best user experience.',
    icon: <Zap className="w-8 h-8" />,
  },
];

// --------------------- Animations ---------------------
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 12 },
  },
};

const Home = () => {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-2 mb-16">
      {/* ----------------- HERO SECTION ----------------- */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="glass-card rounded-3xl p-8 sm:p-12 md:p-16 mb-20 text-center relative overflow-hidden flex flex-col items-center"
      >
        {/* Subtle Decorative Grid Pattern */}
        <div
          className="absolute inset-0 pointer-events-none opacity-5 dark:opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
            backgroundSize: '32px 32px',
          }}
        />

        {/* Status Badge */}
        <motion.div variants={itemVariants} className="relative z-10 mb-6">
          <Badge
            variant="outline"
            className="px-4 py-1.5 gap-2 rounded-full border-primary/30 bg-primary/5 text-primary text-xs font-semibold backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Available for new opportunities
          </Badge>
        </motion.div>

        {/* Avatar with Animated Glow */}
        <motion.div variants={itemVariants} className="relative z-10 mb-8">
          <div className="relative inline-block">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-4 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-600 to-teal-400 opacity-60 blur-xl"
            />
            <motion.img
              whileHover={{ scale: 1.05, rotate: 2 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              src={photo}
              alt="Bipin Prajapati"
              className="relative z-10 w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 rounded-full object-cover border-4 border-background shadow-2xl"
            />
          </div>
        </motion.div>

        {/* Name & Titles */}
        <motion.div variants={itemVariants} className="relative z-10">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight mb-3">
            <span className="gradient-brand">Bipin Prajapati</span>
          </h1>
        </motion.div>

        <motion.div variants={itemVariants} className="relative z-10">
          <p className="text-sm sm:text-base md:text-lg font-semibold tracking-widest text-muted-foreground uppercase mb-6">
            Frontend &amp; React Developer
          </p>
        </motion.div>

        {/* Bio */}
        <motion.div variants={itemVariants} className="relative z-10 max-w-2xl mb-8">
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed">
            I craft responsive, accessible, and high-performance digital experiences. Specializing
            in the modern React ecosystem, clean component architecture, and striking UI design to
            bring ideas to life.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} className="relative z-10 mb-8">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              asChild
              variant="gradient"
              size="lg"
              className="gap-2 rounded-full shadow-lg shadow-teal-500/25 px-8"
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
              className="gap-2 rounded-full border-2 border-primary/40 text-foreground hover:bg-primary/10 px-8"
            >
              <Mail className="h-5 w-5 text-primary" />
              Contact Me
            </Button>
          </div>
        </motion.div>

        {/* Social Icons */}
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
            ].map((social, i) => (
              <a
                key={i}
                href={social.link}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="p-3 rounded-2xl border border-border/70 bg-background/50 hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/25"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* ----------------- SERVICES SECTION ----------------- */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            What I Do
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Comprehensive frontend engineering services built with cutting-edge tools and best
            practices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="glass-card glass-card-hover rounded-3xl p-8 flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-gradient-to-tr group-hover:from-blue-600 group-hover:to-teal-500 group-hover:text-white transition-all duration-300 shadow-md">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold font-heading mb-3">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ----------------- CTA SECTION ----------------- */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-card rounded-3xl p-8 sm:p-12 md:p-16 text-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-indigo-600/10 to-teal-500/10 pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            Let's Build Something Amazing.
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground mb-8">
            I'm currently available for freelance projects and full-time engineering roles. Let's
            discuss how I can help bring your ideas to life.
          </p>
          <Button
            size="lg"
            variant="gradient"
            onClick={scrollToContact}
            className="rounded-full px-8 py-6 text-base font-bold shadow-xl shadow-teal-500/25 gap-2"
          >
            Get In Touch Today
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default Home;
