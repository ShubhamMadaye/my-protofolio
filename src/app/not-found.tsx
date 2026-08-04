import Link from 'next/link';
import { FadeIn } from '@/components/animations/FadeIn';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Home, Terminal, Sparkles } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 text-center">
      <FadeIn className="space-y-6 max-w-lg mx-auto">
        <Badge variant="glass">System Error 404</Badge>
        <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tight font-mono">
          404
        </h1>
        <h2 className="text-2xl font-semibold text-slate-200">
          Page Not Found
        </h2>
        <p className="text-slate-400 text-sm leading-relaxed">
          The requested route does not exist or has been relocated. You can navigate back home or launch the developer terminal.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Link href="/">
            <Button variant="primary" size="md" icon={<Home className="w-4 h-4" />}>
              Back to Home
            </Button>
          </Link>
          <Link href="/projects">
            <Button variant="glass" size="md">
              View All Projects
            </Button>
          </Link>
        </div>
      </FadeIn>
    </div>
  );
}
