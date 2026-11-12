import React from 'react';

// third-party
import { MainCard } from '@/components/MainCard';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { useAppTheme } from '@/contexts/theme-context';
import { motion } from 'framer-motion';

export const Settings = () => {
  const { mode, toggleTheme } = useAppTheme();

  return (
    <MainCard className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold font-heading tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your account preferences and notification controls.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Card className="glass-card border-border/70 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold font-heading">
              Application Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <label className="text-sm font-semibold text-foreground">Email Notifications</label>
                <p className="text-xs text-muted-foreground">
                  Receive digest summaries and alert updates.
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <label className="text-sm font-semibold text-foreground">Dark Theme Mode</label>
                <p className="text-xs text-muted-foreground">
                  Toggle application light or dark visual aesthetic.
                </p>
              </div>
              <Switch checked={mode === 'dark'} onCheckedChange={toggleTheme} />
            </div>

            <Separator />

            <div className="space-y-3">
              <label className="text-sm font-semibold text-foreground">Account Security</label>
              <p className="text-xs text-muted-foreground">
                Update password and configure two-factor authentication.
              </p>
              <Button variant="outline" size="sm" className="rounded-xl">
                Change Password
              </Button>
            </div>

            <Separator />

            <div className="flex justify-end pt-2">
              <Button variant="gradient" className="rounded-xl px-6">
                Save Changes
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </MainCard>
  );
};

export default Settings;
