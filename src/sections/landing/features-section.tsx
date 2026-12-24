import React from 'react';

// third-party
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, RefreshCw } from 'lucide-react';

const features = [
  {
    icon: <Zap className="w-8 h-8 text-primary" />,
    title: 'Lightning Fast',
    desc: 'Built on modern architecture ensuring blazing fast load times and optimized bundles.',
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
    title: 'Enterprise Security',
    desc: 'Bank-grade encryption protecting user credentials and transaction data at all times.',
  },
  {
    icon: <RefreshCw className="w-8 h-8 text-primary" />,
    title: 'Real-time Sync',
    desc: 'Collaborate with your team seamlessly with instant updates across all active sessions.',
  },
];

export function FeaturesSection() {
  return (
    <div className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-center mb-12">
          Why Choose Us?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feat, index) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glass-card glass-card-hover text-center p-8 border-border/70 h-full flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                  {feat.icon}
                </div>
                <CardHeader className="p-0 mb-3">
                  <CardTitle className="text-xl font-bold font-heading">{feat.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 text-sm text-muted-foreground leading-relaxed">
                  {feat.desc}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FeaturesSection;
