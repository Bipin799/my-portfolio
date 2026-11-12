// third-party
import Footer from '@/components/Footer/Footer';
import { LandingNavbar } from '@/components/common/header/landing-navbar';
import About from '@/sections/landing/About/About';
import Contact from '@/sections/landing/Contact/Contact';
import Gallery from '@/sections/landing/Gallery/Gallery';
import Home from '@/sections/landing/Home/Home';
import Skills from '@/sections/landing/Skills/Skills';
import { motion } from 'framer-motion';

//--------------------- Background Blobs ---------------------
const BackgroundBlobs = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 bg-radial-gradient">
      {/* Top Left Primary Blob */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
          x: ['-10%', '10%', '-10%'],
          y: ['-10%', '10%', '-10%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-[15%] -left-[10%] w-[55vw] h-[55vw] rounded-full bg-gradient-to-br from-primary/20 via-blue-500/10 to-transparent blur-3xl opacity-70 dark:opacity-40"
      />

      {/* Bottom Right Secondary Blob */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, -90, 0],
          x: ['10%', '-10%', '10%'],
          y: ['10%', '-10%', '10%'],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -bottom-[20%] -right-[10%] w-[65vw] h-[65vw] rounded-full bg-gradient-to-tl from-teal-500/20 via-emerald-500/10 to-transparent blur-3xl opacity-70 dark:opacity-40"
      />

      {/* Center Accent Blob */}
      <motion.div
        animate={{
          scale: [1, 1.4, 1],
          x: ['0%', '15%', '-15%', '0%'],
          y: ['0%', '-15%', '15%', '0%'],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[30%] left-[30%] w-[40vw] h-[40vw] rounded-full bg-gradient-to-tr from-indigo-500/15 via-purple-500/10 to-transparent blur-3xl opacity-60 dark:opacity-30"
      />
    </div>
  );
};

//--------------------- LandingView ---------------------
export function LandingView() {
  return (
    <div className="overflow-x-hidden relative min-h-screen">
      <BackgroundBlobs />
      <LandingNavbar />

      <main>
        <section id="home" className="pt-24 md:pt-32 pb-16">
          <Home />
        </section>

        {/* Decorative Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-800 to-transparent" />

        <section id="about" className="py-20">
          <About />
        </section>

        <section id="skills" className="py-20">
          <Skills />
        </section>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-800 to-transparent" />

        <section id="gallery" className="py-20">
          <Gallery />
        </section>

        <section id="contact" className="py-20">
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default LandingView;
