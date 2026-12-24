import React from 'react';

// third-party
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Sarah Jenkins',
    role: 'CTO, TechCorp',
    text: 'This platform completely revolutionized our workflow. Absolutely incredible visual design and speed.',
  },
  {
    name: 'David Chen',
    role: 'Lead Developer',
    text: 'The best developer experience I have had. Responsive, clean, and intuitive component structure.',
  },
];

export function TestimonialsSection() {
  return (
    <div className="py-20 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-center mb-12">
          Trusted by Leaders
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <Card className="glass-card p-6 sm:p-8 rounded-2xl border-border/70 flex flex-col justify-between h-full">
                <CardContent className="p-0 space-y-6">
                  <Quote className="w-8 h-8 text-primary/40" />
                  <p className="text-sm sm:text-base text-muted-foreground italic leading-relaxed">
                    "{review.text}"
                  </p>
                  <div className="flex items-center gap-3 pt-2">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary/10 text-primary font-bold text-xs">
                        {review.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-heading font-bold text-sm">{review.name}</h4>
                      <p className="text-xs text-muted-foreground">{review.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TestimonialsSection;
