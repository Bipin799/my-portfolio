'use client';

import React, { useEffect, useRef, useState } from 'react';

// third-party
import { Github, Linkedin } from '@/components/icons/social-icons';
import { Button } from '@/components/ui/button';
import { cn } from 'cn';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Menu, X, ArrowUpRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

// assets
import logo from '@/logo.svg';

const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Portfolio', id: 'gallery' },
  { label: 'Contact', id: 'contact' },
];

export function LandingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleDashboardClick = () => {
    setMobileMenuOpen(false);
    router.push('/dashboard');
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
        scrolled ? 'glass-nav py-3' : 'bg-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="hidden md:flex items-center gap-1.5 flex-1">
            <a
              href="mailto:bipin79it@gmail.com"
              aria-label="Email Bipin"
              className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/60"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="https://linkedin.com/in/bipin-prajapati-79au"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/60"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/Bipin799/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/60"
            >
              <Github className="h-4 w-4" />
            </a>
          </div>

          <a
            href="#home"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2.5 group"
            aria-label="Bipin Prajapati home"
          >
            <motion.img
              whileHover={{ scale: 1.04 }}
              src={typeof logo === 'string' ? logo : logo.src}
              alt=""
              aria-hidden="true"
              className={cn('transition-all duration-300', scrolled ? 'h-8 w-8' : 'h-9 w-9')}
            />
            <span className="font-heading text-xl font-extrabold tracking-wider bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-400 bg-clip-text text-transparent">
              BIPIN
            </span>
          </a>

          <div className="hidden md:flex items-center justify-end gap-1 flex-1">
            <nav aria-label="Main navigation" className="flex items-center gap-1 mr-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <Button
              variant="gradient"
              size="sm"
              onClick={handleDashboardClick}
              className="gap-1 font-heading font-semibold rounded-full px-4"
            >
              Dashboard <ArrowUpRight className="h-3.5 w-3.5" />
            </Button>
          </div>

          <div className="flex md:hidden items-center">
            <Button
              ref={menuButtonRef}
              variant="ghost"
              size="icon"
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              className="rounded-xl"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-nav border-t border-border mt-3 px-6 py-5 overflow-hidden"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="text-left py-2 px-3 rounded-lg text-base font-semibold hover:bg-primary/10 hover:text-primary"
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-2 border-t border-border/60">
                <Button
                  variant="gradient"
                  onClick={handleDashboardClick}
                  className="w-full justify-center gap-1 rounded-xl"
                >
                  Dashboard <ArrowUpRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export default LandingNavbar;
