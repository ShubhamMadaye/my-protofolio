import Link from 'next/link';
import { FadeIn } from '@/components/animations/FadeIn';
import { Badge } from '@/components/ui/Badge';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { personalBio } from '@/data/bio';
import { FileText, GraduationCap, BrainCircuit, Code2, Sparkles, CheckCircle2 } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 space-y-16 py-8">
      {/* Header */}
      <FadeIn className="space-y-4">
        <Badge variant="glass">About Me</Badge>
        <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
          Engineering Intelligence into Modern Software.
        </h1>
        <p className="text-slate-400 text-lg max-w-3xl">
          Learn more about my background in Computer Engineering, machine learning research, and full-stack web architecture.
        </p>
      </FadeIn>

      {/* Main Bio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Profile Summary */}
        <div className="lg:col-span-7 space-y-8">
          <GlassCard className="p-8 space-y-6 border border-white/10">
            <h2 className="text-2xl font-bold text-white">{personalBio.aboutHeadline}</h2>
            <div className="space-y-4 text-slate-300 leading-relaxed text-sm md:text-base">
              {personalBio.aboutParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-white/10 space-y-3">
              <h3 className="text-sm font-bold text-indigo-400">Current Focus Areas:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span>Agentic AI & LLM Systems</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span>Next.js 15 Server Components</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span>Decentralized Web3 Verification</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span>High-concurrency Microservices</span>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Education Card */}
          <GlassCard className="p-8 space-y-4 border border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-cyan-300">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Computer Engineering Student</h3>
                <p className="text-xs text-slate-400">University of Mumbai • 2023 - 2027</p>
              </div>
            </div>
            <p className="text-slate-300 text-sm">
              Pursuing a Bachelor of Engineering with a CGPA of <strong className="text-cyan-300 font-mono">7.87</strong>. Specializing in machine learning algorithms, database query optimization, and software design principles.
            </p>
          </GlassCard>
        </div>

        {/* Right Stats & Highlights */}
        <div className="lg:col-span-5 space-y-6">
          <GlassCard className="p-6 space-y-4 border border-white/10 text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-indigo-600 to-cyan-400 mx-auto flex items-center justify-center font-bold text-white text-2xl shadow-xl shadow-indigo-500/25">
              SM
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">{personalBio.name}</h3>
              <p className="text-xs text-indigo-400 font-medium">{personalBio.role}</p>
              <p className="text-xs text-slate-400 mt-1">{personalBio.socials.location}</p>
            </div>
            <div className="pt-2">
              <Link href="/resume">
                <Button variant="primary" size="sm" className="w-full" icon={<FileText className="w-4 h-4" />}>
                  Download Full Resume
                </Button>
              </Link>
            </div>
          </GlassCard>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            {personalBio.stats.map((stat, idx) => (
              <GlassCard key={idx} className="p-5 text-center space-y-1 border border-white/10">
                <div className="text-2xl md:text-3xl font-bold text-cyan-300 font-mono">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-xs text-slate-400">{stat.label}</div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
