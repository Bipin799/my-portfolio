import React, { useState } from 'react';

// third-party
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { useAppTheme, ColorPreset } from '@/contexts/theme-context';
import { cn } from 'cn';
import { Settings, Sun, Moon, RotateCcw, X, Check } from 'lucide-react';

const COLOR_OPTIONS: { label: string; value: ColorPreset; hex: string }[] = [
  { label: 'Default (Blue)', value: 'default', hex: '#3b82f6' },
  { label: 'Purple', value: 'purple', hex: '#a855f7' },
  { label: 'Cyan', value: 'cyan', hex: '#06b6d4' },
  { label: 'Green', value: 'green', hex: '#22c55e' },
  { label: 'Orange', value: 'orange', hex: '#f97316' },
  { label: 'Red', value: 'red', hex: '#ef4444' },
];

interface ToggleOptionProps {
  label: string;
  selected: boolean;
  onClick: () => void;
  icon?: React.ReactNode;
}

function ToggleOption({ label, selected, onClick, icon }: ToggleOptionProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex flex-1 items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-sm font-medium transition-all duration-200',
        selected
          ? 'bg-primary/10 border-primary text-primary shadow-sm'
          : 'border-border/60 hover:bg-muted/60 text-muted-foreground hover:text-foreground'
      )}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

export function ThemeCustomizer() {
  const [open, setOpen] = useState(false);
  const {
    mode,
    toggleTheme,
    colorPreset,
    setColorPreset,
    themeWidth,
    setThemeWidth,
    drawerType,
    setDrawerType,
    resetTheme,
  } = useAppTheme();

  return (
    <>
      {/* Floating Settings Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              onClick={() => setOpen(true)}
              className="h-12 w-12 rounded-full shadow-xl bg-primary hover:bg-primary/90 text-primary-foreground transition-transform hover:scale-105 active:scale-95"
            >
              <Settings className="h-6 w-6 animate-spin [animation-duration:8s]" />
              <span className="sr-only">Settings</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent side="left">Customize Theme</TooltipContent>
        </Tooltip>
      </div>

      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Slide-out Drawer */}
      <div
        className={cn(
          'fixed inset-y-0 right-0 z-50 w-80 max-w-full bg-background/95 backdrop-blur-2xl border-l border-border p-6 shadow-2xl flex flex-col justify-between transition-transform duration-300 ease-in-out',
          open ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        <div className="flex-1 overflow-y-auto pr-1">
          {/* Header */}
          <div className="flex items-center justify-between pb-4">
            <div>
              <h3 className="font-heading text-lg font-bold">Theme Settings</h3>
              <p className="text-xs text-muted-foreground">Customize your portfolio appearance</p>
            </div>
            <div className="flex items-center gap-1">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-foreground"
                    onClick={resetTheme}
                  >
                    <RotateCcw className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Reset settings</TooltipContent>
              </Tooltip>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-foreground"
                onClick={() => setOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <Separator className="my-3" />

          {/* Mode */}
          <div className="space-y-3 py-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Color Mode
            </label>
            <div className="flex gap-2">
              <ToggleOption
                label="Light"
                selected={mode === 'light'}
                onClick={() => mode !== 'light' && toggleTheme()}
                icon={<Sun className="h-4 w-4" />}
              />
              <ToggleOption
                label="Dark"
                selected={mode === 'dark'}
                onClick={() => mode !== 'dark' && toggleTheme()}
                icon={<Moon className="h-4 w-4" />}
              />
            </div>
          </div>

          <Separator className="my-3" />

          {/* Color Presets */}
          <div className="space-y-3 py-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Primary Color
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              {COLOR_OPTIONS.map((option) => {
                const isSelected = colorPreset === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setColorPreset(option.value)}
                    className={cn(
                      'flex items-center gap-2 p-2 rounded-xl border text-xs font-medium transition-all',
                      isSelected
                        ? 'border-primary bg-primary/10 shadow-sm'
                        : 'border-border/60 hover:bg-muted/60'
                    )}
                  >
                    <span
                      className="h-4 w-4 rounded-full flex items-center justify-center shrink-0 shadow-sm"
                      style={{ backgroundColor: option.hex }}
                    >
                      {isSelected && <Check className="h-2.5 w-2.5 text-white" />}
                    </span>
                    <span className="truncate">{option.label.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <Separator className="my-3" />

          {/* Layout Width */}
          <div className="space-y-3 py-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Layout Width
            </label>
            <div className="flex gap-2">
              <ToggleOption
                label="Boxed"
                selected={themeWidth === 'boxed'}
                onClick={() => setThemeWidth('boxed')}
              />
              <ToggleOption
                label="Fluid"
                selected={themeWidth === 'fluid'}
                onClick={() => setThemeWidth('fluid')}
              />
            </div>
          </div>

          <Separator className="my-3" />

          {/* Sidebar Drawer */}
          <div className="space-y-3 py-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Sidebar Drawer
            </label>
            <div className="flex gap-2">
              <ToggleOption
                label="Default"
                selected={drawerType === 'default'}
                onClick={() => setDrawerType('default')}
              />
              <ToggleOption
                label="Mini"
                selected={drawerType === 'mini'}
                onClick={() => setDrawerType('mini')}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ThemeCustomizer;
