'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { TextReveal } from '@/components/animations/TextReveal';
import { AIEngineeringWorkspace } from '@/components/animations/AIEngineeringWorkspace';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { GlassCard } from '@/components/ui/GlassCard';
import { ProjectCard } from '@/features/projects/ProjectCard';
import { GithubIcon } from '@/components/ui/Icons';
import { personalBio } from '@/data/bio';
import { projectsData } from '@/data/projects';
import { skillsData } from '@/data/skills';
import { experienceData } from '@/data/experience';
import { FileText, Mail, ArrowRight, Sparkles, BrainCircuit, Code, Database, Server, Terminal } from 'lucide-react';

export default function Home() {
  const [subtitleIndex, setSubtitleIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [githubStats, setGithubStats] = useState<{
    publicRepos: number | string;
    followers: number | string;
    totalStars: number | string;
    languages: string;
  }>({
    publicRepos: '—',
    followers: '—',
    totalStars: '—',
    languages: 'Python / TS',
  });

  useEffect(() => {
    fetch('/api/github')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.publicRepos === 'number') {
          setGithubStats(data);
        }
      })
      .catch(() => {});
  }, []);

  // Subtitle typing / cycling interval
  useEffect(() => {
    const interval = setInterval(() => {
      setSubtitleIndex((prev) => (prev + 1) % personalBio.subtitles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const categories = ['All', 'AI/ML', 'Full Stack', 'Blockchain', 'Data Science'];

  const filteredProjects = activeCategory === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === activeCategory);

  return (
    <div className="space-y-24 md:space-y-32">
      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center px-4 sm:px-6 max-w-7xl mx-auto overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full z-10 pt-4 sm:pt-0">
          {/* Left Hero Story Content */}
          <div className="col-span-12 lg:col-span-7 space-y-6 sm:space-y-8 text-left">
            <FadeIn delay={0.1}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-white/[0.04] border border-white/10 text-[11px] sm:text-xs font-mono text-cyan-300">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>{personalBio.name} — AI / ML Engineer</span>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="space-y-2">
                <TextReveal
                  text={personalBio.heroHeadline}
                  className="text-3xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]"
                />
              </div>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="min-h-10 flex flex-wrap items-center text-base sm:text-lg md:text-xl font-medium text-slate-400">
                <span>Specializing as an&nbsp;</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={subtitleIndex}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="text-cyan-300 font-mono font-bold underline decoration-indigo-500/50 underline-offset-4 inline-block"
                  >
                    {personalBio.subtitles[subtitleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </FadeIn>

            <FadeIn delay={0.5}>
              <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-xl leading-relaxed">
                {personalBio.tagline} Focused on developing practical AI systems, LLM-powered applications, retrieval pipelines and scalable software solutions. Currently pursuing B.E. in Computer Engineering.
              </p>
            </FadeIn>

            <FadeIn delay={0.6}>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link href="/projects" className="w-full sm:w-auto">
                  <Button variant="primary" size="lg" className="w-full sm:w-auto" icon={<ArrowRight className="w-4 h-4" />}>
                    View Projects
                  </Button>
                </Link>

                <Link href="/resume" className="w-full sm:w-auto">
                  <Button variant="glass" size="lg" className="w-full sm:w-auto" icon={<FileText className="w-4 h-4" />}>
                    Download Resume
                  </Button>
                </Link>

                <Link href="/contact" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto" icon={<Mail className="w-4 h-4" />}>
                    Contact
                  </Button>
                </Link>
              </div>
              <div className="flex items-center gap-4 pt-4 text-xs font-mono text-slate-400">
                <a
                  href={personalBio.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <span className="text-white/15">/</span>
                <a
                  href={personalBio.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            </FadeIn>
          </div>

          {/* Right Hero Interactive AI Engineering Workspace */}
          <div className="col-span-12 lg:col-span-5 relative flex items-center justify-center">
            <FadeIn delay={0.4} direction="left" className="w-full">
              <AIEngineeringWorkspace />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW & STATS COUNTERS */}
      <ScrollReveal className="px-4 sm:px-6 max-w-7xl mx-auto">
        <GlassCard hoverEffect={false} className="p-6 sm:p-10 md:p-14 border border-white/10 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              <Badge variant="glass">About Shubham</Badge>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
                {personalBio.aboutHeadline}
              </h2>
              <div className="space-y-3 sm:space-y-4 text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed">
                <p>{personalBio.aboutParagraphs[0]}</p>
                <p>{personalBio.aboutParagraphs[1]}</p>
              </div>
              <Link href="/about" className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 text-xs sm:text-sm font-semibold transition-colors">
                <span>Read Full Biography</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Statistics Grid */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-4">
              {personalBio.stats.map((stat, idx) => (
                <div key={idx} className="glass-panel p-4 sm:p-6 rounded-2xl border border-white/10 text-center space-y-1">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-cyan-300 font-mono">
                    {stat.value}{stat.suffix}
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-400 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </ScrollReveal>

      {/* FEATURED PROJECTS SHOWCASE */}
      <section className="px-4 sm:px-6 max-w-7xl mx-auto space-y-8 sm:space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <Badge variant="accent">Product Showcase</Badge>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white tracking-tight">
              Featured Case Studies
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm md:text-base max-w-xl">
              Deep dive into engineering architectures, problem statements, and live metrics for AI, Web3, and Full Stack applications.
            </p>
          </div>

          {/* Category Filter Tabs - Scrollable on Mobile */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none bg-white/5 p-1.5 rounded-full border border-white/10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 shrink-0 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards List */}
        <div className="space-y-6 sm:space-y-8">
          {filteredProjects.map((project, index) => (
            <FadeIn key={project.id} delay={index * 0.15}>
              <ProjectCard project={project} index={index} />
            </FadeIn>
          ))}
        </div>

        <div className="text-center pt-2 sm:pt-4">
          <Link href="/projects">
            <Button variant="glass" size="lg" className="w-full sm:w-auto" icon={<ArrowRight className="w-4 h-4" />}>
              Explore All Case Studies & Architectures
            </Button>
          </Link>
        </div>
      </section>

      {/* SKILLS OVERVIEW */}
      <section className="px-4 sm:px-6 max-w-7xl mx-auto space-y-8 sm:space-y-10">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <Badge variant="glass">Core Stack</Badge>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white tracking-tight">
            Technical Proficiency
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm">
            Curated set of technologies used daily to architect reliable machine learning microservices and modern web products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {skillsData.map((cat, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <GlassCard className="p-6 space-y-4 border border-white/10 h-full flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-cyan-300 shrink-0">
                      {idx === 0 ? <BrainCircuit className="w-5 h-5" /> : idx === 1 ? <Code className="w-5 h-5" /> : idx === 2 ? <Server className="w-5 h-5" /> : idx === 3 ? <Database className="w-5 h-5" /> : <Terminal className="w-5 h-5" />}
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white">{cat.title}</h3>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {cat.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-slate-300 hover:text-white hover:border-cyan-500/40 transition-colors"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* EXPERIENCE TIMELINE */}
      <section className="px-4 sm:px-6 max-w-7xl mx-auto space-y-8 sm:space-y-10">
        <div className="space-y-3">
          <Badge variant="accent">Career Trajectory</Badge>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white tracking-tight">
            Experience & Milestones
          </h2>
        </div>

        <div className="space-y-6">
          {experienceData.map((exp, idx) => (
            <FadeIn key={`${exp.id}-${idx}`} delay={idx * 0.15}>
              <GlassCard className="p-6 sm:p-8 border border-white/10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-white/10 pb-4 mb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                      <h3 className="text-lg sm:text-xl font-bold text-white">{exp.role}</h3>
                      {exp.badge && <Badge variant="glass">{exp.badge}</Badge>}
                    </div>
                    <p className="text-indigo-400 font-medium text-xs sm:text-sm mt-0.5">{exp.company} • {exp.location}</p>
                  </div>
                  <span className="text-xs font-mono text-slate-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/10 self-start md:self-auto">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-2 text-slate-300 text-xs sm:text-sm list-disc list-inside">
                  {exp.description.map((desc, dIdx) => (
                    <li key={dIdx}>{desc}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-4">
                  {exp.technologies.map((t) => (
                    <Badge key={t} variant="outline" className="text-xs">
                      {t}
                    </Badge>
                  ))}
                </div>
              </GlassCard>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ENGINEERING EVIDENCE */}
      <ScrollReveal className="px-4 sm:px-6 max-w-7xl mx-auto space-y-8">
        <div className="space-y-2 max-w-2xl">
          <Badge variant="glass">Verifiable Proof</Badge>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
            Engineering Evidence
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            A closer look at what I&apos;ve built and how I&apos;ve validated it—connecting core skills directly to source code, experiments, tests, and working systems.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <GlassCard className="p-5 sm:p-6 space-y-2">
            <div className="text-xs font-mono text-cyan-300 uppercase tracking-wider">Source Code</div>
            <h3 className="text-base font-semibold text-white">Repositories &amp; APIs</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              FastAPI backends, Kotlin + Jetpack Compose mobile apps, and PostgreSQL + pgvector schemas in CogniCompanion and AEGIS.
            </p>
          </GlassCard>

          <GlassCard className="p-5 sm:p-6 space-y-2">
            <div className="text-xs font-mono text-indigo-300 uppercase tracking-wider">Experiments</div>
            <h3 className="text-base font-semibold text-white">Model Evaluation</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Preprocessing pipelines, causal analysis, model comparisons, and SHAP explainability in Customer Intelligence &amp; Causal Decision Engine.
            </p>
          </GlassCard>

          <GlassCard className="p-5 sm:p-6 space-y-2">
            <div className="text-xs font-mono text-emerald-300 uppercase tracking-wider">Testing</div>
            <h3 className="text-base font-semibold text-white">Validation &amp; Rules</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Deterministic medication safety rules, structured request/response validation, and automated backend tests.
            </p>
          </GlassCard>

          <GlassCard className="p-5 sm:p-6 space-y-2">
            <div className="text-xs font-mono text-amber-300 uppercase tracking-wider">Live Systems</div>
            <h3 className="text-base font-semibold text-white">End-to-End Demos</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Working caregiver portal, WhatsApp doctor connectivity, and interactive case studies with architecture breakdowns.
            </p>
          </GlassCard>
        </div>
      </ScrollReveal>

      {/* GITHUB STATS & METRICS */}
      <section className="px-4 sm:px-6 max-w-7xl mx-auto space-y-6 sm:space-y-8">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <Badge variant="glass">Open Source Activity</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">GitHub Contribution Metrics</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          <GlassCard className="p-5 sm:p-6 text-center space-y-1">
            <div className="text-2xl sm:text-3xl font-bold text-indigo-400 font-mono">{githubStats.publicRepos}</div>
            <div className="text-[11px] sm:text-xs text-slate-400">Public Repositories</div>
          </GlassCard>
          <GlassCard className="p-5 sm:p-6 text-center space-y-1">
            <div className="text-2xl sm:text-3xl font-bold text-cyan-400 font-mono">{githubStats.totalStars}</div>
            <div className="text-[11px] sm:text-xs text-slate-400">Total Stars</div>
          </GlassCard>
          <GlassCard className="p-5 sm:p-6 text-center space-y-1">
            <div className="text-2xl sm:text-3xl font-bold text-amber-400 font-mono">{githubStats.followers}</div>
            <div className="text-[11px] sm:text-xs text-slate-400">GitHub Followers</div>
          </GlassCard>
          <GlassCard className="p-5 sm:p-6 text-center space-y-1">
            <div className="text-lg sm:text-xl font-bold text-green-400 font-mono truncate">{githubStats.languages}</div>
            <div className="text-[11px] sm:text-xs text-slate-400">Top Languages</div>
          </GlassCard>
        </div>
      </section>

      {/* CONTACT CTA BANNER */}
      <section className="px-4 sm:px-6 max-w-7xl mx-auto">
        <GlassCard className="p-8 sm:p-12 text-center space-y-5 sm:space-y-6 bg-gradient-to-br from-indigo-950/40 via-slate-900/60 to-cyan-950/40 border border-indigo-500/30">
          <Badge variant="accent">Let's Connect</Badge>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight max-w-2xl mx-auto">
            Let's build something meaningful.
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm md:text-base max-w-xl mx-auto">
            Whether you are looking for an AI Engineer, Full Stack Developer, or collaborator for an innovative project, my inbox is always open.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link href="/contact" className="w-full sm:w-auto">
              <Button variant="primary" size="lg" className="w-full sm:w-auto" icon={<Mail className="w-4 h-4" />}>
                Send a Message
              </Button>
            </Link>
            <a href={personalBio.socials.linkedin} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button variant="glass" size="lg" className="w-full sm:w-auto">
                Connect on LinkedIn
              </Button>
            </a>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
