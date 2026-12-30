import React, { createContext, useContext, useState, useMemo, useEffect, ReactNode } from 'react';

export type ThemeMode = 'light' | 'dark';
export type ColorPreset = 'default' | 'purple' | 'cyan' | 'green' | 'orange' | 'red';
export type ThemeWidth = 'fluid' | 'boxed';
export type DrawerType = 'default' | 'mini';

export interface ThemeContextType {
  mode: ThemeMode;
  toggleTheme: () => void;
  setMode: (mode: ThemeMode) => void;
  colorPreset: ColorPreset;
  setColorPreset: (preset: ColorPreset) => void;
  themeWidth: ThemeWidth;
  setThemeWidth: (width: ThemeWidth) => void;
  drawerType: DrawerType;
  setDrawerType: (type: DrawerType) => void;
  resetTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const getStorageItem = (key: string): string | null => {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
};

export function AppThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>(() => {
    const savedMode = getStorageItem('themeMode');
    if (savedMode === 'light' || savedMode === 'dark') return savedMode;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
    ) {
      return 'dark';
    }
    return 'dark'; // default to modern dark theme for portfolios
  });

  const [colorPreset, setColorPreset] = useState<ColorPreset>(() => {
    const savedColor = getStorageItem('themeColorPreset');
    const validColors: ColorPreset[] = ['default', 'purple', 'cyan', 'green', 'orange', 'red'];
    return validColors.includes(savedColor as ColorPreset)
      ? (savedColor as ColorPreset)
      : 'default';
  });

  const [themeWidth, setThemeWidth] = useState<ThemeWidth>(() => {
    const savedWidth = getStorageItem('themeWidth');
    return savedWidth === 'fluid' || savedWidth === 'boxed' ? savedWidth : 'boxed';
  });

  const [drawerType, setDrawerType] = useState<DrawerType>(() => {
    const savedDrawer = getStorageItem('drawerType');
    return savedDrawer === 'mini' || savedDrawer === 'default' ? savedDrawer : 'default';
  });

  useEffect(() => {
    localStorage.setItem('themeMode', mode);
    document.documentElement.setAttribute('data-color-scheme', mode);
    if (mode === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [mode]);

  useEffect(() => {
    localStorage.setItem('themeColorPreset', colorPreset);
    document.documentElement.setAttribute('data-color-preset', colorPreset);
  }, [colorPreset]);

  useEffect(() => {
    localStorage.setItem('themeWidth', themeWidth);
  }, [themeWidth]);

  useEffect(() => {
    localStorage.setItem('drawerType', drawerType);
  }, [drawerType]);

  const toggleTheme = () => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const resetTheme = () => {
    setMode('dark');
    setColorPreset('default');
    setThemeWidth('boxed');
    setDrawerType('default');
  };

  const value = useMemo(
    () => ({
      mode,
      toggleTheme,
      setMode,
      colorPreset,
      setColorPreset,
      themeWidth,
      setThemeWidth,
      drawerType,
      setDrawerType,
      resetTheme,
    }),
    [mode, colorPreset, themeWidth, drawerType]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useAppTheme must be used within an AppThemeProvider');
  }
  return context;
}
