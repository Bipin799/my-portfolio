import React from 'react';

// third-party
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import {
  Briefcase,
  GraduationCap,
  Code,
  Terminal,
  Layers,
  Award,
  Calendar,
  Building,
} from 'lucide-react';

const skills = [
  { name: 'React', icon: <Code className="w-4 h-4" /> },
  { name: 'JavaScript', icon: <Code className="w-4 h-4" /> },
  { name: 'TypeScript', icon: <Code className="w-4 h-4" /> },
  { name: 'shadcn/ui', icon: <Layers className="w-4 h-4" /> },
  { name: 'Tailwind CSS', icon: <Layers className="w-4 h-4" /> },
  { name: 'Redux', icon: <Terminal className="w-4 h-4" /> },
  { name: 'Node.js', icon: <Terminal className="w-4 h-4" /> },
  { name: 'Git & GitHub', icon: <Terminal className="w-4 h-4" /> },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 100, damping: 12 },
  },
};

const experience = [
  {
    role: 'React JS Intern',
    company: 'IT Idol Technologies - Valsad',
    period: 'Jun 2024 - Apr 2025',
    description:
      'Gained hands-on experience with React.js, building dynamic and responsive web applications. Implemented React hooks, state management with Redux, dynamic routing, and modular UI components. Collaborated with senior engineers on debugging, performance optimization, and clean architectural patterns.',
  },
  {
    role: 'MERN Stack Trainee',
    company: 'Websycode IT Consulting & Service - Ankleshwar',
    period: 'Apr 2024 - May 2024',
    description:
      'Hands-on experience in React, Node.js, Express, and SQL/NoSQL databases. Built full-stack applications with user authentication, RESTful APIs, and responsive layouts.',
  },
];

const education = [
  {
    degree: 'B.Tech in Information Technology',
    institution: 'PP Savani University, Surat',
    period: '2021 - 2025',
    description:
      'Graduated with focus on Web Technologies, Software Engineering, and UI/UX. Explored responsive design, web performance, and scalable architectures.',
  },
  {
    degree: 'HSC with Science Stream',
    institution: 'Shaswat Academy, Ankleshwar',
    period: '2019 - 2021',
    description:
      'Completed Higher Secondary Certificate in Science stream, establishing analytical thinking and technical foundations.',
  },
];

const certifications = [
  'Full stack web development - Infosys Springboard',
  'Web development course - Coursera',
  'Crash Course on Python - Coursera',
];

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        variants={containerVariants}
        className="glass-card rounded-3xl p-6 sm:p-10 md:p-14"
      >
        {/* Header & Bio Section */}
        <motion.div variants={itemVariants} className="mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-8">
            <span className="gradient-brand">About Me</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <div className="space-y-4 text-muted-foreground text-base sm:text-lg leading-relaxed">
              <p>
                I'm a dedicated frontend engineer with hands-on professional experience building
                modern web applications. My journey started in college, driven by curiosity for
                crafting intuitive, beautiful, and accessible user interfaces.
              </p>
              <p>
                I specialize in the{' '}
                <span className="text-foreground font-semibold">React ecosystem</span>, TypeScript,
                Tailwind CSS, and robust state management. I care deeply about clean code, component
                modularity, and lightning-fast user experiences.
              </p>
            </div>

            <div className="space-y-6">
              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
                Beyond day-to-day coding, I stay active in the developer ecosystem by building
                open-source tools, exploring new frontend paradigms, and constantly refining my
                craft.
              </p>

              <div>
                <h4 className="text-sm font-semibold tracking-wider uppercase text-foreground mb-3">
                  Core Technologies
                </h4>
                <div className="flex flex-wrap gap-2.5">
                  {skills.map((skill, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Badge
                        variant="glass"
                        className="gap-2 px-3.5 py-1.5 rounded-full border-primary/30 text-sm font-medium hover:bg-primary hover:text-white transition-all cursor-default"
                      >
                        <span className="text-primary group-hover:text-white">{skill.icon}</span>
                        {skill.name}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Experience Section */}
        <motion.div variants={itemVariants} className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 rounded-2xl bg-primary/10 text-primary">
              <Briefcase className="w-6 h-6" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold font-heading">Professional Experience</h3>
          </div>

          <div className="relative pl-6 sm:pl-8 border-l-2 border-primary/30 ml-4 space-y-8">
            {experience.map((exp, index) => (
              <motion.div
                key={index}
                whileHover={{ x: 6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="relative"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-primary border-4 border-background shadow-md shadow-primary/50" />

                <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7 border border-border/70">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                    <h4 className="text-lg sm:text-xl font-bold font-heading text-primary">
                      {exp.role}
                    </h4>
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-muted-foreground bg-muted/60 px-3 py-1 rounded-full w-fit">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-1.5">
                    <Building className="w-4 h-4 text-primary/70" />
                    {exp.company}
                  </p>

                  <p className="text-muted-foreground text-sm leading-relaxed">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Education & Certifications */}
        <motion.div variants={itemVariants}>
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 rounded-2xl bg-secondary/10 text-secondary">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold font-heading">
              Education &amp; Credentials
            </h3>
          </div>

          <div className="relative pl-6 sm:pl-8 border-l-2 border-secondary/30 ml-4 space-y-8">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                whileHover={{ x: 6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="relative"
              >
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-secondary border-4 border-background shadow-md shadow-secondary/50" />

                <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7 border border-border/70">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                    <h4 className="text-lg sm:text-xl font-bold font-heading text-secondary">
                      {edu.degree}
                    </h4>
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-muted-foreground bg-muted/60 px-3 py-1 rounded-full w-fit">
                      <Calendar className="w-3.5 h-3.5" />
                      {edu.period}
                    </span>
                  </div>

                  <p className="text-sm font-medium text-muted-foreground mb-3">
                    {edu.institution}
                  </p>

                  <p className="text-muted-foreground text-sm leading-relaxed">{edu.description}</p>
                </div>
              </motion.div>
            ))}

            {/* Certifications Block */}
            <div className="relative pt-2">
              <div className="absolute -left-[31px] sm:-left-[39px] top-3.5 w-4 h-4 rounded-full bg-secondary border-4 border-background shadow-md shadow-secondary/50" />

              <div className="glass-card rounded-2xl p-6 sm:p-7 border border-border/70">
                <div className="flex items-center gap-2 mb-4">
                  <Award className="w-5 h-5 text-secondary" />
                  <h4 className="text-lg font-bold font-heading">Certifications</h4>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {certifications.map((cert, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="px-3.5 py-1.5 rounded-xl border-secondary/30 bg-secondary/5 text-xs sm:text-sm font-medium text-foreground"
                    >
                      {cert}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default About;
