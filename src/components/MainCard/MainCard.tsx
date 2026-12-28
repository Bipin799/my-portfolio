import React, { ReactNode } from 'react';

// third-party
import { useAppTheme } from '@/contexts/theme-context';
import { cn } from 'cn';

export interface MainCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function MainCard({ children, className, ...other }: MainCardProps) {
  const { themeWidth } = useAppTheme();

  return (
    <div
      className={cn(
        'w-full transition-all duration-300',
        themeWidth === 'fluid' ? 'px-4 sm:px-6' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
        className
      )}
      {...other}
    >
      {children}
    </div>
  );
}

export default MainCard;
