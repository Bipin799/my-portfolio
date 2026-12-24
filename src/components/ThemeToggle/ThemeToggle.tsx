import React from 'react';

// third-party
import { Button } from '@/components/ui/button';
import { useAppTheme } from '@/contexts/theme-context';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle() {
  const { mode, toggleTheme } = useAppTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="rounded-full w-9 h-9 text-muted-foreground hover:text-foreground"
      title={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`}
    >
      {mode === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </Button>
  );
}

export default ThemeToggle;
