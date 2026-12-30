'use client';

import React, { useState, useEffect } from 'react';

// third-party
import { Button } from '@/components/ui/button';
import { cn } from 'cn';
import { motion } from 'framer-motion';
import {
  Menu as MenuIcon,
  X as CloseIcon,
  Home as HomeIcon,
  User as AboutIcon,
  Wrench as SkillsIcon,
  Layers as GalleryIcon,
  Mail as ContactIcon,
} from 'lucide-react';
import Link from 'next/link';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', path: '/', icon: <HomeIcon className="w-4 h-4" /> },
    { label: 'About', path: '/about', icon: <AboutIcon className="w-4 h-4" /> },
    { label: 'Skills', path: '/skills', icon: <SkillsIcon className="w-4 h-4" /> },
    { label: 'Portfolio', path: '/gallery', icon: <GalleryIcon className="w-4 h-4" /> },
    { label: 'Contact', path: '/contact', icon: <ContactIcon className="w-4 h-4" /> },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
        scrolled ? 'glass-nav py-3' : 'bg-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="font-heading font-extrabold text-xl tracking-wider gradient-brand"
          >
            BIPIN
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.path}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all font-heading"
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Button asChild variant="gradient" size="sm" className="rounded-full px-5">
              <Link href="/dashboard">Dashboard</Link>
            </Button>
          </div>

          {/* Mobile Button */}
          <div className="md:hidden flex items-center">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-lg"
            >
              {mobileMenuOpen ? (
                <CloseIcon className="w-5 h-5" />
              ) : (
                <MenuIcon className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden glass-nav border-t border-border mt-3 px-6 py-4 space-y-2"
        >
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.path}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2.5 py-2 px-3 rounded-lg text-sm font-medium hover:bg-muted text-foreground transition-colors"
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
          <div className="pt-2">
            <Button asChild variant="gradient" size="sm" className="w-full rounded-xl">
              <Link href="/dashboard">Dashboard</Link>
            </Button>
          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Navbar;
