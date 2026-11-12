import React, { useState } from 'react';

// third-party
import { MainCard } from '@/components/MainCard';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card';
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@/components/ui/table';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import {
  Sparkles,
  Send,
  Download,
  Trash2,
  Check,
  Search,
  Eye,
  EyeOff,
  Bell,
  Heart,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';

export function ComponentsView() {
  const [progressVal, setProgressVal] = useState(65);
  const [switchChecked, setSwitchChecked] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <MainCard className="space-y-10">
      {/* Page Title & Intro */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-border">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Design System & Primitives
          </div>
          <h1 className="text-3xl font-extrabold font-heading tracking-tight">
            Component Showcase
          </h1>
          <p className="text-sm text-muted-foreground mt-1 max-w-2xl">
            Explore every UI component primitive in the system, powered by Base UI and Tailwind CSS
            v4 with full variant, size, and interactive state coverage.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="blue" className="px-3 py-1 text-xs">
            Base UI Primitives
          </Badge>
          <Badge variant="emerald" className="px-3 py-1 text-xs">
            Tailwind CSS v4
          </Badge>
          <Badge variant="purple" className="px-3 py-1 text-xs">
            cn Engine
          </Badge>
        </div>
      </div>

      {/* 1. BUTTONS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold font-heading">Buttons</h2>
          <span className="text-xs text-muted-foreground font-mono">
            &lt;Button variant="..." size="..." /&gt;
          </span>
        </div>

        {/* Variants */}
        <Card className="p-6 space-y-6">
          <div>
            <h3 className="text-xs uppercase font-bold tracking-wider text-muted-foreground mb-3">
              Variants
            </h3>
            <div className="flex flex-wrap gap-3">
              <Button variant="default">Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="link">Link Style</Button>
              <Button variant="gradient">Brand Gradient</Button>
              <Button variant="glass">Glassmorphism</Button>
              <Button disabled>Disabled</Button>
            </div>
          </div>

          <Separator />

          {/* Sizes */}
          <div>
            <h3 className="text-xs uppercase font-bold tracking-wider text-muted-foreground mb-3">
              Sizes
            </h3>
            <div className="flex flex-wrap items-center gap-3">
              <Button size="xs" variant="outline">
                Extra Small (xs)
              </Button>
              <Button size="sm" variant="outline">
                Small (sm)
              </Button>
              <Button size="default" variant="outline">
                Default
              </Button>
              <Button size="lg" variant="gradient">
                Large (lg)
              </Button>
            </div>
          </div>

          <Separator />

          {/* With Icons & Icon Buttons */}
          <div>
            <h3 className="text-xs uppercase font-bold tracking-wider text-muted-foreground mb-3">
              With Icons & Icon Buttons
            </h3>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="gradient" className="gap-2">
                <Send className="w-4 h-4" /> Send Message
              </Button>
              <Button variant="outline" className="gap-2">
                <Download className="w-4 h-4" /> Download Report
              </Button>
              <Button variant="destructive" className="gap-2">
                <Trash2 className="w-4 h-4" /> Delete Item
              </Button>

              <div className="flex items-center gap-2 pl-4 border-l border-border">
                <Button size="icon-xs" variant="outline">
                  <Heart className="w-3 h-3 text-rose-500" />
                </Button>
                <Button size="icon-sm" variant="outline">
                  <Bell className="w-3.5 h-3.5 text-amber-500" />
                </Button>
                <Button size="icon" variant="outline">
                  <Sparkles className="w-4 h-4 text-primary" />
                </Button>
                <Button size="icon-lg" variant="gradient">
                  <Check className="w-5 h-5 text-white" />
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* 2. BADGES */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold font-heading">Badges</h2>
          <span className="text-xs text-muted-foreground font-mono">
            &lt;Badge variant="..." /&gt;
          </span>
        </div>

        <Card className="p-6 space-y-6">
          <div>
            <h3 className="text-xs uppercase font-bold tracking-wider text-muted-foreground mb-3">
              Standard Variants
            </h3>
            <div className="flex flex-wrap gap-2.5">
              <Badge variant="default">Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="ghost">Ghost</Badge>
              <Badge variant="destructive">Destructive</Badge>
              <Badge variant="link">Link</Badge>
              <Badge variant="glass">Glass</Badge>
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="text-xs uppercase font-bold tracking-wider text-muted-foreground mb-3">
              Semantic Color Variants
            </h3>
            <div className="flex flex-wrap gap-2.5">
              <Badge variant="success" className="gap-1.5">
                <CheckCircle2 className="w-3 h-3" /> Success
              </Badge>
              <Badge variant="warning" className="gap-1.5">
                <AlertCircle className="w-3 h-3" /> Warning
              </Badge>
              <Badge variant="blue">Blue</Badge>
              <Badge variant="purple">Purple</Badge>
              <Badge variant="emerald">Emerald</Badge>
              <Badge variant="amber">Amber</Badge>
              <Badge variant="rose">Rose</Badge>
            </div>
          </div>
        </Card>
      </section>

      {/* 3. CARDS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold font-heading">Cards</h2>
          <span className="text-xs text-muted-foreground font-mono">
            &lt;Card&gt; / .glass-card
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Default Card */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge variant="secondary">Standard</Badge>
                <span className="text-xs text-muted-foreground">#001</span>
              </div>
              <CardTitle className="text-lg mt-2">Standard Card</CardTitle>
              <CardDescription>
                Clean solid border and subtle card background tokens.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Designed with high-contrast text and seamless adaptation between Light and Dark mode.
            </CardContent>
            <CardFooter className="flex justify-between items-center">
              <Button variant="ghost" size="sm">
                Cancel
              </Button>
              <Button size="sm">Action</Button>
            </CardFooter>
          </Card>

          {/* Glass Card */}
          <div className="glass-card rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <Badge variant="glass">Glassmorphism</Badge>
                <Sparkles className="w-4 h-4 text-teal-400" />
              </div>
              <h3 className="font-heading font-bold text-lg mb-1">Glass Card</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Frosted glass effect with backdrop blur and translucent surface.
              </p>
              <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 text-xs text-primary font-medium">
                Uses the reusable <code>.glass-card</code> class.
              </div>
            </div>
            <div className="pt-4 mt-4 border-t border-border flex justify-end">
              <Button variant="gradient" size="sm">
                Explore Glass
              </Button>
            </div>
          </div>

          {/* Interactive Metric Card */}
          <Card className="hover:border-primary/50 transition-all">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge variant="emerald">Live Metric</Badge>
                <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <CardTitle className="text-2xl font-extrabold font-heading mt-2">
                $48,290.00
              </CardTitle>
              <CardDescription>Monthly Recurring Revenue</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-medium">
                  <span>Target ($50,000)</span>
                  <span className="text-emerald-500">96.5%</span>
                </div>
                <Progress value={96.5} />
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" size="sm" className="w-full gap-1.5">
                View Breakdown <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </CardFooter>
          </Card>
        </div>
      </section>

      {/* 4. FORM INPUTS & CONTROLS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold font-heading">Inputs & Form Controls</h2>
          <span className="text-xs text-muted-foreground font-mono">
            &lt;Input /&gt; &bull; &lt;Textarea /&gt;
          </span>
        </div>

        <Card className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-muted-foreground block mb-1.5">
                  Default Input
                </label>
                <Input placeholder="Enter your full name..." />
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground block mb-1.5">
                  Input with Start Icon
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <Input placeholder="Search records or projects..." className="pl-10" />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground block mb-1.5">
                  Password Input with Toggle
                </label>
                <div className="relative">
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    defaultValue="SuperSecret123"
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground block mb-1.5">
                  Disabled Input
                </label>
                <Input disabled value="readonly_value@system.internal" />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-muted-foreground block mb-1.5">
                  Textarea
                </label>
                <Textarea
                  placeholder="Type your message, notes, or descriptions here..."
                  rows={4}
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground block mb-1.5">
                  Disabled Textarea
                </label>
                <Textarea disabled value="This field is currently locked for review." rows={3} />
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* 5. SWITCH & PROGRESS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold font-heading">Switch & Progress</h2>
          <span className="text-xs text-muted-foreground font-mono">
            &lt;Switch /&gt; &bull; &lt;Progress /&gt;
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Switch */}
          <Card className="p-6 space-y-4">
            <h3 className="text-sm font-semibold font-heading">Switch Toggles</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-xl bg-muted/40 border border-border">
                <div>
                  <div className="text-sm font-semibold">Interactive Toggle</div>
                  <div className="text-xs text-muted-foreground">
                    State: {switchChecked ? 'Enabled' : 'Disabled'}
                  </div>
                </div>
                <Switch
                  checked={switchChecked}
                  onCheckedChange={(checked) => setSwitchChecked(!!checked)}
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-muted/40 border border-border">
                <div>
                  <div className="text-sm font-semibold">Disabled (Checked)</div>
                  <div className="text-xs text-muted-foreground">Locked by admin</div>
                </div>
                <Switch checked disabled />
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-muted/40 border border-border">
                <div>
                  <div className="text-sm font-semibold">Disabled (Unchecked)</div>
                  <div className="text-xs text-muted-foreground">Not available</div>
                </div>
                <Switch checked={false} disabled />
              </div>
            </div>
          </Card>

          {/* Progress */}
          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold font-heading">Progress Bar</h3>
              <span className="text-sm font-bold font-heading text-primary">{progressVal}%</span>
            </div>

            <Progress value={progressVal} />

            <div className="space-y-2 pt-2">
              <span className="text-xs text-muted-foreground font-medium">Quick Presets:</span>
              <div className="flex gap-2">
                {[0, 25, 50, 75, 100].map((val) => (
                  <Button
                    key={val}
                    variant={progressVal === val ? 'default' : 'outline'}
                    size="xs"
                    onClick={() => setProgressVal(val)}
                    className="flex-1 rounded-lg"
                  >
                    {val}%
                  </Button>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <span className="text-xs text-muted-foreground font-medium block mb-1">
                Slide to Adjust:
              </span>
              <input
                type="range"
                min="0"
                max="100"
                value={progressVal}
                onChange={(e) => setProgressVal(Number(e.target.value))}
                className="w-full accent-primary cursor-pointer"
              />
            </div>
          </Card>
        </div>
      </section>

      {/* 6. TABS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold font-heading">Tabs</h2>
          <span className="text-xs text-muted-foreground font-mono">&lt;Tabs /&gt; (Base UI)</span>
        </div>

        <Card className="p-6">
          <Tabs defaultValue="account" className="w-full">
            <TabsList className="grid w-full grid-cols-3 max-w-md">
              <TabsTrigger value="account">Account</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
              <TabsTrigger value="notifications">Alerts</TabsTrigger>
            </TabsList>

            <TabsContent value="account" className="pt-4 space-y-3">
              <h4 className="font-heading font-semibold text-base">Account Overview</h4>
              <p className="text-sm text-muted-foreground">
                Manage your public personal details, team organization, and profile picture.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <Avatar className="h-12 w-12">
                  <AvatarImage src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150" />
                  <AvatarFallback>BP</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-sm">Bipin Timalsina</div>
                  <div className="text-xs text-muted-foreground">bipin79it@gmail.com</div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="security" className="pt-4 space-y-3">
              <h4 className="font-heading font-semibold text-base">Security Settings</h4>
              <p className="text-sm text-muted-foreground">
                Update your authentication method and manage 2-factor authentication.
              </p>
              <Button variant="outline" size="sm">
                Change Password
              </Button>
            </TabsContent>

            <TabsContent value="notifications" className="pt-4 space-y-3">
              <h4 className="font-heading font-semibold text-base">Notification Preferences</h4>
              <p className="text-sm text-muted-foreground">
                Configure your email alerts and system activity digests.
              </p>
              <Badge variant="blue">Email Digest Active</Badge>
            </TabsContent>
          </Tabs>
        </Card>
      </section>

      {/* 7. DIALOG / MODAL */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold font-heading">Dialog / Modal</h2>
          <span className="text-xs text-muted-foreground font-mono">
            &lt;Dialog /&gt; (Base UI)
          </span>
        </div>

        <Card className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-heading font-bold text-base">Interactive Modal Dialog</h3>
            <p className="text-sm text-muted-foreground">
              Accessible popup dialog with backdrop blur, focus trapping, and animated entry.
            </p>
          </div>

          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger render={<Button variant="gradient">Open Dialog Preview</Button>} />
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit Profile Details</DialogTitle>
                <DialogDescription>
                  Make changes to your system profile here. Click save when you're done.
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 py-2">
                <div>
                  <label className="text-xs font-semibold text-muted-foreground block mb-1">
                    Display Name
                  </label>
                  <Input defaultValue="Bipin Timalsina" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted-foreground block mb-1">
                    Email Address
                  </label>
                  <Input defaultValue="bipin79it@gmail.com" />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-border">
                <Button variant="outline" size="sm" onClick={() => setDialogOpen(false)}>
                  Cancel
                </Button>
                <Button variant="gradient" size="sm" onClick={() => setDialogOpen(false)}>
                  Save Changes
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </Card>
      </section>

      {/* 8. AVATAR & TOOLTIPS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold font-heading">Avatars & Tooltips</h2>
          <span className="text-xs text-muted-foreground font-mono">
            &lt;Avatar /&gt; &bull; &lt;Tooltip /&gt;
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Avatars */}
          <Card className="p-6 space-y-4">
            <h3 className="text-sm font-semibold font-heading">Avatar Sizes & Fallbacks</h3>
            <div className="flex items-center gap-4">
              <Avatar className="h-8 w-8">
                <AvatarImage src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150" />
                <AvatarFallback>SM</AvatarFallback>
              </Avatar>
              <Avatar className="h-10 w-10">
                <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150" />
                <AvatarFallback>MD</AvatarFallback>
              </Avatar>
              <Avatar className="h-12 w-12 ring-2 ring-primary">
                <AvatarImage src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150" />
                <AvatarFallback>LG</AvatarFallback>
              </Avatar>
              <Avatar className="h-14 w-14 ring-2 ring-teal-500">
                <AvatarFallback className="bg-primary text-white font-bold">BP</AvatarFallback>
              </Avatar>
            </div>
          </Card>

          {/* Tooltips */}
          <Card className="p-6 space-y-4">
            <h3 className="text-sm font-semibold font-heading">Tooltips (Hover each button)</h3>
            <div className="flex flex-wrap gap-3">
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button variant="outline" size="sm">
                      Top
                    </Button>
                  }
                />
                <TooltipContent side="top">Tooltip positioned at Top</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button variant="outline" size="sm">
                      Bottom
                    </Button>
                  }
                />
                <TooltipContent side="bottom">Tooltip positioned at Bottom</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button variant="outline" size="sm">
                      Left
                    </Button>
                  }
                />
                <TooltipContent side="left">Tooltip positioned at Left</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button variant="outline" size="sm">
                      Right
                    </Button>
                  }
                />
                <TooltipContent side="right">Tooltip positioned at Right</TooltipContent>
              </Tooltip>
            </div>
          </Card>
        </div>
      </section>

      {/* 9. DATA TABLE */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold font-heading">Table Component</h2>
          <span className="text-xs text-muted-foreground font-mono">&lt;Table /&gt;</span>
        </div>

        <Card className="overflow-hidden border border-border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Component Name</TableHead>
                <TableHead>Primitive Engine</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Variants Available</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                {
                  name: 'Button',
                  engine: 'Base UI',
                  status: 'Stable',
                  variants: '8 variants, 8 sizes',
                },
                {
                  name: 'Badge',
                  engine: 'Native CSS',
                  status: 'Stable',
                  variants: '14 color variants',
                },
                {
                  name: 'Card',
                  engine: 'Native CSS',
                  status: 'Stable',
                  variants: 'Default, Glass (.glass-card)',
                },
                {
                  name: 'Input & Textarea',
                  engine: 'Native HTML',
                  status: 'Stable',
                  variants: 'Icons, Error, Password',
                },
                {
                  name: 'Switch',
                  engine: 'Base UI',
                  status: 'Stable',
                  variants: 'Interactive, Checked, Disabled',
                },
                {
                  name: 'Tabs',
                  engine: 'Base UI',
                  status: 'Stable',
                  variants: 'Root, List, Tab, Panel',
                },
                {
                  name: 'Dialog',
                  engine: 'Base UI',
                  status: 'Stable',
                  variants: 'Popup, Backdrop, Portal',
                },
                {
                  name: 'Progress',
                  engine: 'Base UI',
                  status: 'Stable',
                  variants: 'Track, Indicator',
                },
                {
                  name: 'Tooltip',
                  engine: 'Base UI',
                  status: 'Stable',
                  variants: 'Top, Right, Bottom, Left',
                },
                {
                  name: 'Avatar',
                  engine: 'Base UI',
                  status: 'Stable',
                  variants: 'Image, Fallback',
                },
              ].map((comp, idx) => (
                <TableRow key={idx}>
                  <TableCell className="font-semibold text-foreground">
                    &lt;{comp.name} /&gt;
                  </TableCell>
                  <TableCell>
                    <Badge variant={comp.engine === 'Base UI' ? 'blue' : 'secondary'}>
                      {comp.engine}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="emerald" className="gap-1">
                      <CheckCircle2 className="w-3 h-3" /> {comp.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-mono text-xs text-muted-foreground">
                    {comp.variants}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </section>
    </MainCard>
  );
}

export default ComponentsView;
