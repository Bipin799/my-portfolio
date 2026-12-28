import React from 'react';

// third-party
import { Github, Linkedin } from '@/components/icons/social-icons';
import { Separator } from '@/components/ui/separator';
import { motion } from 'framer-motion';
import { Mail, Phone, Heart, Code2, MessageCircle } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  const socialLinks = [
    {
      icon: <MessageCircle className="w-4 h-4" />,
      label: 'WhatsApp',
      href: 'https://wa.me/7990081209',
    },
    { icon: <Mail className="w-4 h-4" />, label: 'Email', href: 'mailto:bipin79it@gmail.com' },
    { icon: <Github className="w-4 h-4" />, label: 'GitHub', href: 'https://github.com/Bipin799/' },
    {
      icon: <Linkedin className="w-4 h-4" />,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/bipin-prajapati-79au',
    },
  ];
  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Portfolio', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="border-t border-border/80 bg-background/80 backdrop-blur-md pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
          <div className="md:col-span-5 space-y-4">
            <h2 className="font-heading font-extrabold text-2xl tracking-wide bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-400 bg-clip-text text-transparent">
              BIPIN PRAJAPATI
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              Frontend developer focused on React, TypeScript, Redux Toolkit, and responsive user
              interfaces.
            </p>
            <div className="flex items-center gap-2 pt-2">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  whileHover={{ y: -2 }}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                  className="p-2.5 rounded-xl border border-border/70 bg-card hover:bg-primary hover:text-white transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer navigation" className="md:col-span-3 space-y-3">
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-foreground">
              Navigation
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors font-medium"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4 space-y-3">
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-foreground">
              Direct Contact
            </h3>
            <div className="space-y-2.5 text-sm text-muted-foreground">
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <a href="mailto:bipin79it@gmail.com" className="hover:text-foreground">
                  bipin79it@gmail.com
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <a href="tel:+918238699119" className="hover:text-foreground">
                  +91 8238699119
                </a>
              </p>
              <p className="text-xs text-muted-foreground/80 pt-1">Based in Gujarat, India</p>
            </div>
          </div>
        </div>
        <Separator className="my-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground pt-4">
          <p>© {currentYear} Bipin Prajapati. All rights reserved.</p>
          <div className="flex items-center gap-1.5">
            <span>Built with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
            <span>and</span>
            <Code2 className="w-3.5 h-3.5 text-primary" />
            <span>using React, Vite, and Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
