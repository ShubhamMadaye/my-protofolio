import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'accent' | 'outline' | 'glass';
  children: React.ReactNode;
}

export function Badge({ variant = 'default', className, children, ...props }: BadgeProps) {
  const variants = {
    default: 'bg-white/10 text-white/90 border border-white/10',
    accent: 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30',
    outline: 'bg-transparent text-slate-400 border border-white/10',
    glass: 'bg-slate-900/60 text-cyan-300 border border-cyan-500/30 backdrop-blur-md',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
