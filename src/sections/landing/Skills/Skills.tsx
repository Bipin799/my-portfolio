import React, { useState } from 'react';

// third-party
import { Badge } from '@/components/ui/badge';
import { cn } from 'cn';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Wrench,
  Code,
  Terminal,
  Layers,
  Palette,
  GitBranch,
  FileCode,
  Database,
} from 'lucide-react';

interface SkillItem {
  name: string;
  category: 'languages' | 'frameworks' | 'tools';
  description: string;
  icon: React.ReactNode;
}

const skillsData: SkillItem[] = [
  {
    name: 'React',
    category: 'frameworks',
    description: 'Reusable components, hooks, props, and building responsive interfaces.',
    icon: <Code className="w-5 h-5" />,
  },
  {
    name: 'JavaScript (ES6+)',
    category: 'languages',
    description: 'Core JavaScript, asynchronous code, arrays, objects, and modern syntax.',
    icon: <Code className="w-5 h-5" />,
  },
  {
    name: 'TypeScript',
    category: 'languages',
    description: 'Typed props, interfaces, and safer component development.',
    icon: <FileCode className="w-5 h-5" />,
  },
  {
    name: 'HTML5 & CSS3',
    category: 'languages',
    description: 'Semantic markup, responsive layouts, Flexbox, and CSS Grid.',
    icon: <Layers className="w-5 h-5" />,
  },
  {
    name: 'Tailwind CSS',
    category: 'frameworks',
    description: 'Utility-first styling and responsive UI implementation.',
    icon: <Palette className="w-5 h-5" />,
  },
  {
    name: 'Redux Toolkit',
    category: 'frameworks',
    description: 'Application state with slices and Redux Toolkit patterns.',
    icon: <Layers className="w-5 h-5" />,
  },
  {
    name: 'Node.js & Express',
    category: 'frameworks',
    description: 'Foundational backend knowledge and REST API concepts.',
    icon: <Database className="w-5 h-5" />,
  },
  {
    name: 'Git & GitHub',
    category: 'tools',
    description: 'Commits, branches, pull requests, and collaborative workflows.',
    icon: <GitBranch className="w-5 h-5" />,
  },
];

const categories = [
  { id: 'all', label: 'All Skills', icon: <Wrench className="w-4 h-4" /> },
  { id: 'languages', label: 'Languages', icon: <Code className="w-4 h-4" /> },
  { id: 'frameworks', label: 'Frameworks & UI', icon: <Layers className="w-4 h-4" /> },
  { id: 'tools', label: 'Tools', icon: <Terminal className="w-4 h-4" /> },
];

export const Skills = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const filteredSkills =
    selectedCategory === 'all'
      ? skillsData
      : skillsData.filter((skill) => skill.category === selectedCategory);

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
            <span className="gradient-brand">Technical Skills</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            Technologies I have used in projects and development practice. I focus on building
            maintainable React interfaces and keep strengthening my backend skills.
          </p>
        </div>

        <div
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
          role="group"
          aria-label="Filter skills by category"
        >
          {categories.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  'flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-colors',
                  active
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground'
                )}
              >
                {category.icon}
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.article
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="glass-card glass-card-hover rounded-2xl p-6 border border-border/70"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    {skill.icon}
                  </div>
                  <div>
                    <h3 className="font-bold font-heading text-base">{skill.name}</h3>
                    <Badge
                      variant="secondary"
                      className="mt-1 text-[10px] uppercase font-semibold tracking-wider"
                    >
                      {skill.category}
                    </Badge>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{skill.description}</p>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Skills;
