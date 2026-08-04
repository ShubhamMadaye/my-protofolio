import React from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverEffect?: boolean;
  glow?: boolean;
}

export function GlassCard({
  children,
  className,
  hoverEffect = true,
  glow = false,
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        'glass-card rounded-2xl p-6 relative overflow-hidden',
        hoverEffect && 'hover:-translate-y-1 transition-all duration-300',
        glow && 'before:absolute before:inset-0 before:-z-10 before:bg-gradient-to-br before:from-indigo-500/10 before:to-cyan-500/10 before:opacity-0 hover:before:opacity-100 before:transition-opacity',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
