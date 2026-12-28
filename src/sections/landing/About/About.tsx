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
  { name: 'Tailwind CSS', icon: <Layers className="w-4 h-4" /> },
  { name: 'Redux Toolkit', icon: <Terminal className="w-4 h-4" /> },
  { name: 'Git & GitHub', icon: <Terminal className="w-4 h-4" /> },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const experience = [
  {
    role: 'React JS Intern',
    company: 'IT Idol Technologies - Valsad',
    period: 'Jun 2024 - Apr 2025',
    description:
      'Worked on admin-template interfaces using React. Focused on UI implementation, reusable components, responsive layouts, and frontend state management with Redux. Collaborated on improving and maintaining existing screens.',
  },
  {
    role: 'MERN Stack Trainee',
    company: 'Websycode IT Consulting & Service - Ankleshwar',
    period: 'Apr 2024 - May 2024',
    description:
      'Completed practical training covering React and the MERN stack, with exposure to frontend development, application structure, and the fundamentals of working with web APIs.',
  },
];

const education = [
  {
    degree: 'B.Tech in Information Technology',
    institution: 'PP Savani University, Surat',
    period: '2021 - 2025',
    description:
      'Studied information technology with a focus on software development and web technologies.',
  },
  {
    degree: 'HSC with Science Stream',
    institution: 'Shaswat Academy, Ankleshwar',
    period: '2019 - 2021',
    description: 'Completed Higher Secondary Certificate in the Science stream.',
  },
];

const certifications = [
  'Full stack web development - Infosys Springboard',
  'Web development course - Coursera',
  'Crash Course on Python - Coursera',
];

const About = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={containerVariants}
      className="glass-card rounded-3xl p-6 sm:p-10 md:p-14"
    >
      <motion.div variants={itemVariants} className="mb-14">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-8">
          <span className="gradient-brand">About Me</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-4 text-muted-foreground text-base sm:text-lg leading-relaxed">
            <p>
              I’m a frontend developer with professional experience building React-based admin
              interfaces and reusable UI components.
            </p>
            <p>
              I enjoy translating product requirements into clean, responsive screens. My main tools
              include React, JavaScript, TypeScript, Redux Toolkit, and Tailwind CSS.
            </p>
          </div>
          <div className="space-y-5">
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
              I value readable code, thoughtful component design, and steady improvement through
              hands-on projects and collaboration.
            </p>
            <div>
              <h3 className="text-sm font-semibold tracking-wider uppercase text-foreground mb-3">
                Core Technologies
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {skills.map((skill) => (
                  <Badge
                    key={skill.name}
                    variant="glass"
                    className="gap-2 px-3.5 py-1.5 rounded-full border-primary/30 text-sm font-medium"
                  >
                    {skill.icon}
                    {skill.name}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.section
        variants={itemVariants}
        aria-labelledby="experience-heading"
        className="mb-14"
      >
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 rounded-2xl bg-primary/10 text-primary">
            <Briefcase className="w-6 h-6" />
          </div>
          <h3 id="experience-heading" className="text-2xl sm:text-3xl font-bold font-heading">
            Professional Experience
          </h3>
        </div>
        <div className="relative pl-6 sm:pl-8 border-l-2 border-primary/30 ml-4 space-y-8">
          {experience.map((item) => (
            <article key={item.company} className="relative">
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-primary border-4 border-background" />
              <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7 border border-border/70">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <h4 className="text-lg sm:text-xl font-bold font-heading text-primary">
                    {item.role}
                  </h4>
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground bg-muted/60 px-3 py-1 rounded-full w-fit">
                    <Calendar className="w-3.5 h-3.5" />
                    {item.period}
                  </span>
                </div>
                <p className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-1.5">
                  <Building className="w-4 h-4 text-primary/70" />
                  {item.company}
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </motion.section>

      <motion.section variants={itemVariants} aria-labelledby="education-heading">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 rounded-2xl bg-secondary/10 text-secondary">
            <GraduationCap className="w-6 h-6" />
          </div>
          <h3 id="education-heading" className="text-2xl sm:text-3xl font-bold font-heading">
            Education & Credentials
          </h3>
        </div>
        <div className="relative pl-6 sm:pl-8 border-l-2 border-secondary/30 ml-4 space-y-8">
          {education.map((item) => (
            <article key={item.degree} className="relative">
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-secondary border-4 border-background" />
              <div className="glass-card rounded-2xl p-6 sm:p-7 border border-border/70">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <h4 className="text-lg sm:text-xl font-bold font-heading text-secondary">
                    {item.degree}
                  </h4>
                  <span className="text-xs sm:text-sm text-muted-foreground bg-muted/60 px-3 py-1 rounded-full w-fit">
                    {item.period}
                  </span>
                </div>
                <p className="text-sm font-medium text-muted-foreground mb-3">{item.institution}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </div>
            </article>
          ))}
          <div className="relative pt-2">
            <div className="absolute -left-[31px] sm:-left-[39px] top-3.5 w-4 h-4 rounded-full bg-secondary border-4 border-background" />
            <div className="glass-card rounded-2xl p-6 sm:p-7 border border-border/70">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-secondary" />
                <h4 className="text-lg font-bold font-heading">Certifications</h4>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {certifications.map((cert) => (
                  <Badge
                    key={cert}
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
      </motion.section>
    </motion.div>
  </div>
);

export default About;
