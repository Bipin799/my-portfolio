import React from 'react';

// third-party
import { MainCard } from '@/components/MainCard';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { motion } from 'framer-motion';

export const Profile = () => {
  return (
    <MainCard className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold font-heading tracking-tight">User Profile</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Review and update your personal contact and identity information.
        </p>
      </div>

      <motion.div
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <Card className="glass-card text-center p-8 border-border/70 shadow-sm flex flex-col items-center">
          <Avatar className="w-24 h-24 mb-4 ring-4 ring-primary/20">
            <AvatarFallback className="bg-primary text-primary-foreground font-extrabold text-3xl">
              B
            </AvatarFallback>
          </Avatar>
          <h2 className="text-xl font-bold font-heading">Bipin Prajapati</h2>
          <p className="text-sm text-muted-foreground">bipin79it@gmail.com</p>
          <span className="mt-2 text-xs font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
            Frontend Engineer
          </span>
        </Card>
      </motion.div>

      <motion.div
        initial={{ y: 15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <Card className="glass-card border-border/70 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold font-heading">Personal Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase text-muted-foreground">
                  First Name
                </label>
                <Input defaultValue="Bipin" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase text-muted-foreground">
                  Last Name
                </label>
                <Input defaultValue="Prajapati" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase text-muted-foreground">Email</label>
              <Input type="email" defaultValue="bipin79it@gmail.com" />
            </div>

            <div className="flex justify-end pt-3">
              <Button variant="gradient" className="rounded-xl px-6">
                Update Profile
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </MainCard>
  );
};

export default Profile;
