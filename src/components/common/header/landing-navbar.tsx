import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// third-party
import { Github, Linkedin } from '@/components/icons/social-icons';
import { Button } from '@/components/ui/button';
import { cn } from 'cn';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Menu, X, ArrowUpRight } from 'lucide-react';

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
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleDashboardClick = () => {
    setMobileMenuOpen(false);
    navigate('/dashboard');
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
          {/* LEFT: Socials */}
          <div className="hidden md:flex items-center gap-1.5 flex-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="flex items-center gap-1"
            >
              <a
                href="mailto:bipin79it@gmail.com"
                className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-all hover:-translate-y-0.5"
                title="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com/in/bipin-prajapati-79au"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-all hover:-translate-y-0.5"
                title="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://github.com/Bipin799/"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-all hover:-translate-y-0.5"
                title="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          {/* CENTER: Brand Logo */}
          <div
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <motion.img
              whileHover={{ scale: 1.08, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              src={logo}
              alt="Logo"
              className={cn('transition-all duration-300', scrolled ? 'h-8 w-8' : 'h-9 w-9')}
            />
            <span className="font-heading text-xl font-extrabold tracking-wider bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-400 bg-clip-text text-transparent">
              BIPIN
            </span>
          </div>

          {/* RIGHT: Desktop Nav Items + CTA */}
          <div className="hidden md:flex items-center justify-end gap-1 flex-1">
            <nav className="flex items-center gap-1 mr-3">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.label}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * index }}
                  onClick={() => scrollToSection(item.id)}
                  className="px-3.5 py-1.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all font-heading"
                >
                  {item.label}
                </motion.button>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Button
                variant="gradient"
                size="sm"
                onClick={handleDashboardClick}
                className="gap-1 font-heading font-semibold rounded-full px-4 shadow-md shadow-primary/20"
              >
                Dashboard
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Button>
            </motion.div>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-xl"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-nav border-t border-border mt-3 px-6 py-5 overflow-hidden"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left py-2 px-3 rounded-lg text-base font-semibold font-heading hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-2 border-t border-border/60 flex flex-col gap-3">
                <Button
                  variant="gradient"
                  onClick={handleDashboardClick}
                  className="w-full justify-center gap-1 font-heading font-semibold rounded-xl"
                >
                  Dashboard
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
                <div className="flex items-center justify-center gap-4 pt-1 text-muted-foreground">
                  <a href="mailto:bipin79it@gmail.com" className="hover:text-primary">
                    <Mail className="h-5 w-5" />
                  </a>
                  <a
                    href="https://linkedin.com/in/bipin-prajapati-79au"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-primary"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a
                    href="https://github.com/Bipin799/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-primary"
                  >
                    <Github className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default LandingNavbar;
