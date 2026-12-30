'use client';

import React, { useState, type ReactNode } from 'react';

// third-party
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useAppTheme } from '@/contexts/theme-context';
import { useAuth } from '@/hooks/use-auth';
import { cn } from 'cn';
import {
  LayoutDashboard,
  BarChart2,
  Users,
  Settings,
  LogOut,
  User,
  Menu,
  X,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Layers,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const menuItems = [
  { text: 'Overview', icon: <LayoutDashboard className="w-5 h-5" />, path: '/dashboard' },
  { text: 'Analytics', icon: <BarChart2 className="w-5 h-5" />, path: '/dashboard/analytics' },
  { text: 'Users', icon: <Users className="w-5 h-5" />, path: '/dashboard/users' },
  { text: 'Components', icon: <Layers className="w-5 h-5" />, path: '/dashboard/components' },
  { text: 'Settings', icon: <Settings className="w-5 h-5" />, path: '/dashboard/settings' },
];

export function DashboardLayout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { performLogout } = useAuth();
  const { drawerType, setDrawerType } = useAppTheme();

  const isMini = drawerType === 'mini';

  const handleLogout = () => {
    setUserDropdownOpen(false);
    performLogout();
  };

  const handleNavigate = (path: string) => {
    router.push(path);
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col sm:flex-row">
      {/* Mobile Header */}
      <header className="sm:hidden flex items-center justify-between px-4 py-3 bg-card border-b border-border sticky top-0 z-30">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
          <span className="font-heading font-extrabold text-lg gradient-brand">MyApp</span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setUserDropdownOpen(!userDropdownOpen)}
            className="rounded-full p-1 h-auto"
          >
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-primary text-primary-foreground text-xs font-bold">
                A
              </AvatarFallback>
            </Avatar>
          </Button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 sm:hidden backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={cn(
          'fixed sm:sticky top-0 h-screen z-50 sm:z-20 bg-card border-r border-border transition-all duration-300 flex flex-col justify-between',
          mobileOpen ? 'left-0 w-64' : '-left-64 sm:left-0',
          isMini ? 'sm:w-20' : 'sm:w-64'
        )}
      >
        <div>
          {/* Logo / Header */}
          <div className="h-16 flex items-center justify-between px-4 border-b border-border">
            {!isMini && (
              <span className="font-heading font-extrabold text-xl gradient-brand tracking-wider">
                MyApp
              </span>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setDrawerType(isMini ? 'default' : 'mini')}
              className={cn('rounded-lg hidden sm:flex text-muted-foreground', isMini && 'mx-auto')}
              title={isMini ? 'Expand Sidebar' : 'Collapse Sidebar'}
            >
              {isMini ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileOpen(false)}
              className="sm:hidden"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Links */}
          <nav className="p-3 space-y-1">
            {menuItems.map((item) => {
              const active = pathname === item.path;
              return (
                <button
                  key={item.text}
                  onClick={() => handleNavigate(item.path)}
                  className={cn(
                    'w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all',
                    active
                      ? 'bg-primary text-primary-foreground shadow-sm font-semibold'
                      : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground',
                    isMini && 'sm:justify-center sm:px-0'
                  )}
                  title={isMini ? item.text : undefined}
                >
                  <span
                    className={cn(active ? 'text-primary-foreground' : 'text-muted-foreground')}
                  >
                    {item.icon}
                  </span>
                  {!isMini && <span className="truncate">{item.text}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-border space-y-1">
          <Link
            href="/"
            className={cn(
              'w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-semibold text-muted-foreground hover:bg-muted/70 hover:text-foreground transition-all',
              isMini && 'sm:justify-center sm:px-0'
            )}
            title="Portfolio"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            {!isMini && <span>Back to Portfolio</span>}
          </Link>
          <button
            onClick={handleLogout}
            className={cn(
              'w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-semibold text-destructive hover:bg-destructive/10 transition-all',
              isMini && 'sm:justify-center sm:px-0'
            )}
            title="Log out"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!isMini && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar on desktop */}
        <header className="hidden sm:flex items-center justify-between h-16 px-6 bg-card/60 backdrop-blur-md border-b border-border sticky top-0 z-10">
          <div>
            <h2 className="font-heading font-bold text-lg capitalize">
              {pathname.split('/').filter(Boolean).pop() || 'Overview'}
            </h2>
          </div>

          <div className="relative">
            <button
              onClick={() => setUserDropdownOpen(!userDropdownOpen)}
              className="flex items-center gap-3 p-1.5 rounded-full hover:bg-muted/60 transition-colors"
            >
              <Avatar className="h-8 w-8 ring-2 ring-primary/20">
                <AvatarFallback className="bg-primary text-primary-foreground text-xs font-bold">
                  A
                </AvatarFallback>
              </Avatar>
              <span className="text-sm font-semibold pr-2 hidden md:inline">Administrator</span>
            </button>

            {/* User Dropdown Menu */}
            {userDropdownOpen && (
              <div
                className="absolute right-0 mt-2 w-48 rounded-xl bg-card border border-border shadow-xl p-1 z-50 animate-in fade-in-0 zoom-in-95"
                onMouseLeave={() => setUserDropdownOpen(false)}
              >
                <button
                  onClick={() => {
                    setUserDropdownOpen(false);
                    router.push('/dashboard/profile');
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-lg hover:bg-muted text-foreground transition-colors"
                >
                  <User className="w-4 h-4 text-muted-foreground" />
                  Profile
                </button>
                <Separator className="my-1" />
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-lg hover:bg-destructive/10 text-destructive transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 sm:p-6 lg:p-8 flex-1">{children}</main>
      </div>
    </div>
  );
}

export default DashboardLayout;
