import React, { useState } from 'react';

// third-party
import { Badge } from '@/components/ui/badge';
import { cn } from 'cn';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Wrench,
  Code,
  Settings,
  Terminal,
  Layers,
  Palette,
  GitBranch,
  Server,
  FileCode,
} from 'lucide-react';

interface SkillItem {
  name: string;
  level: number;
  category: 'languages' | 'frameworks' | 'tools';
  description: string;
  icon: React.ReactNode;
}

const skillsData: SkillItem[] = [
  {
    name: 'React',
    level: 90,
    category: 'frameworks',
    description: 'Building modular, performant, and reactive UI component architectures.',
    icon: <Code className="w-5 h-5" />,
  },
  {
    name: 'TypeScript',
    level: 85,
    category: 'languages',
    description: 'Strong static typing, interfaces, and scalable codebases.',
    icon: <FileCode className="w-5 h-5" />,
  },
  {
    name: 'JavaScript (ES6+)',
    level: 95,
    category: 'languages',
    description: 'Modern asynchronous programming, DOM APIs, and functional patterns.',
    icon: <Code className="w-5 h-5" />,
  },
  {
    name: 'Tailwind CSS & shadcn',
    level: 92,
    category: 'frameworks',
    description: 'Utility-first styling, design token systems, and accessible primitives.',
    icon: <Palette className="w-5 h-5" />,
  },
  {
    name: 'HTML5 & CSS3',
    level: 95,
    category: 'languages',
    description: 'Semantic markup, modern layouts (Grid/Flexbox), and responsive UX.',
    icon: <Layers className="w-5 h-5" />,
  },
  {
    name: 'Node.js & Express',
    level: 70,
    category: 'frameworks',
    description: 'RESTful API endpoints, server-side logic, and middleware integrations.',
    icon: <Server className="w-5 h-5" />,
  },
  {
    name: 'Redux Toolkit',
    level: 85,
    category: 'tools',
    description: 'Centralized global state, slices, and asynchronous thunks.',
    icon: <Settings className="w-5 h-5" />,
  },
  {
    name: 'Git & GitHub',
    level: 88,
    category: 'tools',
    description: 'Version control workflows, branching strategies, and collaboration.',
    icon: <GitBranch className="w-5 h-5" />,
  },
];

const categories = [
  { id: 'all', label: 'All Skills', icon: <Wrench className="w-4 h-4" /> },
  { id: 'languages', label: 'Languages', icon: <Code className="w-4 h-4" /> },
  { id: 'frameworks', label: 'Frameworks & UI', icon: <Layers className="w-4 h-4" /> },
  { id: 'tools', label: 'Tools & State', icon: <Terminal className="w-4 h-4" /> },
];

export const Skills = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredSkills =
    selectedCategory === 'all'
      ? skillsData
      : skillsData.filter((s) => s.category === selectedCategory);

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
            <span className="gradient-brand">Technical Expertise</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            A comprehensive breakdown of technical proficiencies across frontend engineering, modern
            styling, and full-stack development.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={cn(
                  'flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 font-heading',
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-md shadow-primary/25 scale-105'
                    : 'bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground'
                )}
              >
                {cat.icon}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence>
            {filteredSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ y: -6 }}
                className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between group border border-border/70"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm">
                      {skill.icon}
                    </div>
                    <div>
                      <h3 className="font-bold font-heading text-base leading-tight">
                        {skill.name}
                      </h3>
                      <Badge
                        variant="secondary"
                        className="mt-1 text-[10px] uppercase font-semibold tracking-wider px-2 py-0"
                      >
                        {skill.category}
                      </Badge>
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed mb-6">
                    {skill.description}
                  </p>
                </div>

                {/* Progress Bar */}
                <div className="pt-2 border-t border-border/40">
                  <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                    <span className="text-muted-foreground">Proficiency</span>
                    <span className="text-primary font-bold">{skill.level}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 + index * 0.05, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-400"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Skills;
