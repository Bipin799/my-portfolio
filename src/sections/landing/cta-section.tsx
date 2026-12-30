'use client';

import React from 'react';

// third-party
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function CtaSection() {
  const router = useRouter();

  return (
    <div className="py-20 bg-primary text-primary-foreground text-center relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading tracking-tight">
            Ready to get started?
          </h2>
          <p className="text-base sm:text-lg opacity-90 max-w-xl mx-auto">
            Join thousands of developers and elevate your digital experience today.
          </p>
          <div className="pt-2">
            <Button
              size="lg"
              variant="secondary"
              className="rounded-full px-8 font-heading font-bold gap-2 text-foreground shadow-xl"
              onClick={() => router.push('/register')}
            >
              Create Free Account
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default CtaSection;
