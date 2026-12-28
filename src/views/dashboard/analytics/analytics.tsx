import React from 'react';

// third-party
import { MainCard } from '@/components/MainCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { Activity, BarChart3, TrendingUp, Users } from 'lucide-react';

const previewMetrics = [
  {
    title: 'User Engagement',
    icon: <Activity className="h-5 w-5 text-primary" />,
    description: 'Illustrative engagement metric',
  },
  {
    title: 'Conversion Rate',
    icon: <TrendingUp className="h-5 w-5 text-emerald-500" />,
    description: 'Illustrative conversion metric',
  },
  {
    title: 'Audience Demographics',
    icon: <Users className="h-5 w-5 text-teal-500" />,
    description: 'Illustrative audience metric',
  },
  {
    title: 'Traffic Distribution',
    icon: <BarChart3 className="h-5 w-5 text-indigo-500" />,
    description: 'Illustrative traffic metric',
  },
];

export const Analytics = () => (
  <MainCard className="space-y-6">
    <div>
      <h1 className="text-3xl font-extrabold font-heading tracking-tight">Analytics UI Preview</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Sample visualizations only. Live metrics require an analytics API connection.
      </p>
    </div>

    <div className="rounded-xl border border-border bg-muted/30 p-3 text-sm text-muted-foreground">
      Demo content — these charts do not represent real user activity or business performance.
    </div>

    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {previewMetrics.map((item, index) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1, duration: 0.4 }}
        >
          <Card className="glass-card border-border/70 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="font-heading text-lg font-bold">{item.title}</CardTitle>
              <div className="rounded-xl bg-muted/60 p-2">{item.icon}</div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-xs font-medium text-muted-foreground">{item.description}</p>
              <div
                className="flex h-44 items-end justify-between gap-2 rounded-xl border border-dashed border-border bg-muted/30 p-4"
                aria-label="Illustrative chart"
              >
                {[40, 65, 30, 85, 55, 95, 75].map((value, barIndex) => (
                  <div
                    key={barIndex}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                  >
                    <div
                      style={{ height: `${value}%` }}
                      className="w-full rounded-t-lg bg-gradient-to-t from-blue-600 to-teal-400 opacity-80"
                    />
                    <span className="text-[10px] font-semibold text-muted-foreground">
                      {['M', 'T', 'W', 'T', 'F', 'S', 'S'][barIndex]}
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

export default Analytics;
