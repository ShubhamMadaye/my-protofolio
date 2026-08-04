import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projectsData } from '@/data/projects';
import { FadeIn } from '@/components/animations/FadeIn';
import { Badge } from '@/components/ui/Badge';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, ExternalLink, Cpu, CheckCircle2, AlertTriangle, Lightbulb } from 'lucide-react';
import { GithubIcon } from '@/components/ui/Icons';

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="max-w-5xl mx-auto px-6 space-y-12 py-8">
      {/* Back Navigation */}
      <FadeIn>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-xs font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Case Studies</span>
        </Link>
      </FadeIn>

      {/* Case Study Header */}
      <FadeIn className="space-y-6">
        <div className="flex items-center gap-3">
          <Badge variant="glass">{project.category}</Badge>
          <span className="text-xs text-indigo-400 font-mono">Case Study Protocol</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight">
          {project.title}
        </h1>

        <p className="text-xl text-slate-300 max-w-3xl leading-relaxed">
          {project.tagline}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="primary" size="md" icon={<GithubIcon className="w-4 h-4" />}>
              GitHub Repository
            </Button>
          </a>

          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="glass" size="md" icon={<ExternalLink className="w-4 h-4 text-cyan-400" />}>
                Live Application Demo
              </Button>
            </a>
          )}
        </div>
      </FadeIn>

      {/* Performance Metrics Bar */}
      {project.metrics && (
        <FadeIn delay={0.1}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {project.metrics.map((m, idx) => (
              <GlassCard key={idx} className="p-6 text-center space-y-1 border border-white/10">
                <div className="text-xs text-slate-400 font-mono">{m.label}</div>
                <div className="text-2xl font-bold text-cyan-300">{m.value}</div>
              </GlassCard>
            ))}
          </div>
        </FadeIn>
      )}

      {/* Overview & Problem Statement */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-8">
          <FadeIn delay={0.2}>
            <GlassCard className="p-8 space-y-4 border border-white/10">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-indigo-400" />
                <span>Executive Overview</span>
              </h2>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                {project.longDescription}
              </p>
            </GlassCard>
          </FadeIn>

          <FadeIn delay={0.3}>
            <GlassCard className="p-8 space-y-4 border border-white/10">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                <span>The Problem Statement</span>
              </h2>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                {project.problemStatement}
              </p>
            </GlassCard>
          </FadeIn>

          {/* Key Features */}
          <FadeIn delay={0.4}>
            <GlassCard className="p-8 space-y-4 border border-white/10">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-cyan-400" />
                <span>Core Capabilities & Features</span>
              </h2>
              <ul className="space-y-2.5 text-slate-300 text-sm">
                {project.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </FadeIn>
        </div>

        {/* Right Sidebar - System Architecture & Tech Stack */}
        <div className="lg:col-span-5 space-y-8">
          {/* Architecture Breakdown */}
          <FadeIn delay={0.3}>
            <GlassCard className="p-8 space-y-4 border border-white/10">
              <h2 className="text-lg font-bold text-white">System Architecture</h2>
              <div className="space-y-3">
                {project.architecture.map((arch, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-300 font-mono">
                    {arch}
                  </div>
                ))}
              </div>
            </GlassCard>
          </FadeIn>

          {/* Tech Stack List */}
          <FadeIn delay={0.4}>
            <GlassCard className="p-8 space-y-4 border border-white/10">
              <h2 className="text-lg font-bold text-white">Technologies Used</h2>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <Badge key={tech} variant="glass">
                    {tech}
                  </Badge>
                ))}
              </div>
            </GlassCard>
          </FadeIn>

          {/* Lessons Learned */}
          {project.lessonsLearned && (
            <FadeIn delay={0.5}>
              <GlassCard className="p-8 space-y-4 border border-indigo-500/30 bg-indigo-950/20">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-amber-400" />
                  <span>Engineering Insights</span>
                </h2>
                <ul className="space-y-2 text-xs text-slate-300">
                  {project.lessonsLearned.map((lesson, idx) => (
                    <li key={idx}>• {lesson}</li>
                  ))}
                </ul>
              </GlassCard>
            </FadeIn>
          )}
        </div>
      </div>
    </div>
  );
}
