// third-party
import Footer from '@/components/Footer/Footer';
import { LandingNavbar } from '@/components/common/header/landing-navbar';
import About from '@/sections/landing/About/About';
import Contact from '@/sections/landing/Contact/Contact';
import Gallery from '@/sections/landing/Gallery/Gallery';
import Home from '@/sections/landing/Home/Home';
import Skills from '@/sections/landing/Skills/Skills';
import { useReducedMotion } from 'framer-motion';
import { motion } from 'framer-motion';

const BackgroundBlobs = () => {
  const shouldReduceMotion = useReducedMotion();
  const motionProps = shouldReduceMotion
    ? {}
    : {
        animate: { scale: [1, 1.12, 1], x: ['-4%', '4%', '-4%'] },
        transition: { duration: 24, repeat: Infinity, ease: 'easeInOut' as const },
      };

  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none -z-10 bg-radial-gradient"
      aria-hidden="true"
    >
      <motion.div
        {...motionProps}
        className="absolute -top-[15%] -left-[10%] w-[55vw] h-[55vw] rounded-full bg-gradient-to-br from-primary/20 via-blue-500/10 to-transparent blur-3xl opacity-70 dark:opacity-40"
      />
      <motion.div
        {...motionProps}
        className="absolute -bottom-[20%] -right-[10%] w-[65vw] h-[65vw] rounded-full bg-gradient-to-tl from-teal-500/20 via-emerald-500/10 to-transparent blur-3xl opacity-70 dark:opacity-40"
      />
    </div>
  );
};

export function LandingView() {
  return (
    <div className="overflow-x-hidden relative min-h-screen">
      <BackgroundBlobs />
      <LandingNavbar />
      <main>
        <section id="home" aria-label="Introduction" className="pt-24 md:pt-32 pb-16 scroll-mt-24">
          <Home />
        </section>
        <div
          className="w-full h-px bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-800 to-transparent"
          aria-hidden="true"
        />
        <section id="about" aria-label="About" className="py-16 sm:py-20 scroll-mt-24">
          <About />
        </section>
        <section id="skills" aria-label="Technical skills" className="py-16 sm:py-20 scroll-mt-24">
          <Skills />
        </section>
        <div
          className="w-full h-px bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-800 to-transparent"
          aria-hidden="true"
        />
        <section
          id="gallery"
          aria-label="Selected projects"
          className="py-16 sm:py-20 scroll-mt-24"
        >
          <Gallery />
        </section>
        <section id="contact" aria-label="Contact" className="py-16 sm:py-20 scroll-mt-24">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default LandingView;
