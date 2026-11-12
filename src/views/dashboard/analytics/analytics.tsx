import React from 'react';

// third-party
import { MainCard } from '@/components/MainCard';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Users, Activity } from 'lucide-react';

const metrics = [
  {
    title: 'User Engagement',
    icon: <Activity className="w-5 h-5 text-primary" />,
    desc: 'Weekly active sessions up 24%',
  },
  {
    title: 'Conversion Rate',
    icon: <TrendingUp className="w-5 h-5 text-emerald-500" />,
    desc: '3.8% checkout conversion',
  },
  {
    title: 'Audience Demographics',
    icon: <Users className="w-5 h-5 text-teal-500" />,
    desc: '68% international visitors',
  },
  {
    title: 'Traffic Distribution',
    icon: <BarChart3 className="w-5 h-5 text-indigo-500" />,
    desc: 'Organic search & direct traffic',
  },
];

export const Analytics = () => {
  return (
    <MainCard className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold font-heading tracking-tight">Analytics Overview</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Real-time performance indicators and user engagement metrics.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {metrics.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
          >
            <Card className="glass-card border-border/70 shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-bold font-heading">{item.title}</CardTitle>
                <div className="p-2 rounded-xl bg-muted/60">{item.icon}</div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-xs text-muted-foreground font-medium">{item.desc}</p>
                <div className="h-44 rounded-xl bg-muted/30 border border-dashed border-border flex items-end justify-between p-4 gap-2">
                  {[40, 65, 30, 85, 55, 95, 75].map((val, idx) => (
                    <div
                      key={idx}
                      className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end"
                    >
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${val}%` }}
                        transition={{ duration: 0.6, delay: 0.2 + idx * 0.05 }}
                        className="w-full rounded-t-lg bg-gradient-to-t from-blue-600 to-teal-400 opacity-80 hover:opacity-100 transition-opacity"
                      />
                      <span className="text-[10px] text-muted-foreground font-semibold">
                        {['M', 'T', 'W', 'T', 'F', 'S', 'S'][idx]}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </MainCard>
  );
};

export default Analytics;
