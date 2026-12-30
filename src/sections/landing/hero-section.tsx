'use client';

import React from 'react';

// third-party
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function HeroSection() {
  const router = useRouter();

  return (
    <div className="min-h-[85vh] flex items-center justify-center text-center py-20 px-4">
      <div className="max-w-4xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold font-heading tracking-tight mb-4">
            <span className="gradient-brand">Build Faster. Scale Smarter.</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            The all-in-one platform for modern web engineering. Experience seamless state
            management, accessible UI primitives, and unmatched frontend performance.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4 pt-4"
        >
          <Button
            size="lg"
            variant="gradient"
            className="rounded-full px-8 gap-2 font-heading font-bold shadow-lg shadow-teal-500/25"
            onClick={() => router.push('/register')}
          >
            Get Started Free
            <ArrowRight className="w-5 h-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-full px-8 gap-2 font-heading font-semibold"
            onClick={() => router.push('/dashboard')}
          >
            <Play className="w-4 h-4 fill-current" />
            Live Preview
          </Button>
        </motion.div>
      </div>
    </div>
  );
}

export default HeroSection;
