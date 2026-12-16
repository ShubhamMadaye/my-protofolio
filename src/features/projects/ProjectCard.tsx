'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Project } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { ArrowUpRight, ExternalLink, ShieldCheck, Activity, Train, BarChart3, MapPin, CheckCircle2, Cpu } from 'lucide-react';
import { GithubIcon } from '@/components/ui/Icons';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), { stiffness: 260, damping: 24 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), { stiffness: 260, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Tailored Apple-style Visual Interface Mockups for each project
  const renderProjectMockup = (project: Project) => {
    switch (project.id) {
      case 'employee-sentiment-analysis':
        return (
          <div className="w-full space-y-3 font-mono text-xs text-left">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
                <Activity className="w-3.5 h-3.5" /> NLP Sentiment Engine
              </span>
              <span className="text-[10px] text-green-400 bg-green-500/10 px-2 py-0.5 rounded-full border border-green-500/20">
                94.2% Acc.
              </span>
            </div>

            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                  <span>Positive Morale</span>
                  <span className="text-cyan-300">78%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 w-[78%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                  <span>Neutral / Objective</span>
                  <span className="text-slate-400">16%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-slate-500 w-[16%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                  <span>Negative / Burnout Alert</span>
                  <span className="text-amber-400">6%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-amber-500 w-[6%]" />
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between text-[10px] text-slate-400 border-t border-white/10">
              <span>VADER Lexicon Model</span>
              <span className="text-indigo-300">FastAPI Microservice</span>
            </div>
          </div>
        );

      case 'certificate-verification-system':
        return (
          <div className="w-full space-y-3 font-mono text-xs text-left">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
                <ShieldCheck className="w-3.5 h-3.5 text-green-400" /> Ethereum Verification
              </span>
              <span className="text-[10px] text-green-400 bg-green-500/10 px-2 py-0.5 rounded-full border border-green-500/20">
                VERIFIED ON-CHAIN
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-950/80 border border-white/10 space-y-1.5">
              <div className="text-[10px] text-slate-400">Cryptographic Hash (SHA-256):</div>
              <div className="text-[11px] text-cyan-300 truncate font-bold">
                0x7f8a9b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-300">
                Network: <span className="text-indigo-300 font-bold">Ethereum Mainnet</span>
              </div>
              <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-300">
                Storage: <span className="text-cyan-300 font-bold">IPFS Immutable</span>
              </div>
            </div>
          </div>
        );

      case 'rail-connect':
        return (
          <div className="w-full space-y-3 font-mono text-xs text-left">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="flex items-center gap-1.5 text-indigo-400 font-bold">
                <Train className="w-3.5 h-3.5 text-cyan-400" /> Rail Reservation Engine
              </span>
              <span className="text-[10px] text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded-full border border-indigo-500/20">
                Concurrency Locks Active
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-950/80 border border-white/10 flex items-center justify-between">
              <div>
                <div className="text-[11px] font-bold text-white">Express Express #12951</div>
                <div className="text-[10px] text-slate-400">Mumbai Central ➔ New Delhi</div>
              </div>
              <span className="text-xs font-bold text-green-400 bg-green-500/10 px-2 py-1 rounded border border-green-500/20">
                Seat 14B Confirmed
              </span>
            </div>

            <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
              <span>PRISMA ORM SQLite Core</span>
              <span className="text-cyan-300">QR Ticket PDF Generated</span>
            </div>
          </div>
        );

      case 'datalens':
        return (
          <div className="w-full space-y-3 font-mono text-xs text-left">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
                <BarChart3 className="w-3.5 h-3.5 text-indigo-400" /> DataLens Visual Core
              </span>
              <span className="text-[10px] text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded-full border border-cyan-500/20">
                Web Worker Parser
              </span>
            </div>

            {/* Mini Chart Bars representation */}
            <div className="h-16 flex items-end gap-2 px-2 py-1 bg-slate-950/80 rounded-xl border border-white/10">
              <div className="flex-1 bg-indigo-500 h-[40%] rounded-t" />
              <div className="flex-1 bg-cyan-400 h-[85%] rounded-t" />
              <div className="flex-1 bg-indigo-600 h-[60%] rounded-t" />
              <div className="flex-1 bg-cyan-300 h-[100%] rounded-t" />
              <div className="flex-1 bg-indigo-400 h-[70%] rounded-t" />
            </div>

            <div className="flex items-center justify-between text-[10px] text-slate-400">
              <span>Parsed 50,000 XLSX Rows</span>
              <span className="text-green-400 font-bold">&lt; 120ms Latency</span>
            </div>
          </div>
        );

      case 'airbnb-clone':
        return (
          <div className="w-full space-y-3 font-mono text-xs text-left">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="flex items-center gap-1.5 text-pink-400 font-bold">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" /> Accommodation Booking
              </span>
              <span className="text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                4.95 ★ (120 reviews)
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-950/80 border border-white/10 flex items-center justify-between">
              <div>
                <div className="text-[11px] font-bold text-white">Luxury Oceanfront Villa</div>
                <div className="text-[10px] text-slate-400">Interactive Mapbox Marker</div>
              </div>
              <span className="text-xs font-bold text-cyan-300 bg-cyan-500/10 px-2.5 py-1 rounded border border-cyan-500/20">
                $120 / night
              </span>
            </div>

            <div className="flex items-center justify-between text-[10px] text-slate-400">
              <span>Leaflet Map Engine</span>
              <span className="text-indigo-300">NextAuth OAuth Active</span>
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center space-y-3 z-10">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/40 mx-auto flex items-center justify-center text-cyan-300 font-bold text-lg shadow-lg">
              <Cpu className="w-6 h-6" />
            </div>
            <div className="text-xs font-mono text-slate-400">{project.category} Core Architecture</div>
          </div>
        );
    }
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className="glass-card rounded-3xl p-8 lg:p-10 relative overflow-hidden group border border-white/10 hover:border-indigo-500/50 transition-colors duration-500 will-change-transform"
    >
      {/* Background Gradient Accent Glow */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-gradient-to-br from-indigo-600/10 via-cyan-500/10 to-transparent rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700 pointer-events-none" />

      <div className="flex flex-col lg:flex-row gap-8 items-stretch justify-between">
        {/* Left Column - Content */}
        <div className="flex-1 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Badge variant="glass">{project.category}</Badge>
              <span className="text-xs text-slate-400 font-mono">0{index + 1}</span>
            </div>

            <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors">
              {project.title}
            </h3>

            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Metrics Overview if available */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-3 gap-3 py-4 border-y border-white/10 my-2">
              {project.metrics.map((m, idx) => (
                <div key={idx} className="space-y-0.5">
                  <div className="text-xs text-slate-400 font-mono">{m.label}</div>
                  <div className="text-sm md:text-base font-bold text-indigo-400">{m.value}</div>
                </div>
              ))}
            </div>
          )}

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-2 pt-2">
            {project.techStack.map((tech) => (
              <Badge key={tech} variant="outline" className="text-xs">
                {tech}
              </Badge>
            ))}
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-600/25 border border-indigo-400/30 transition-all"
            >
              <span>View Case Study</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-xs font-medium border border-white/10 transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>Repository</span>
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-cyan-400 hover:text-cyan-300 text-xs font-medium border border-cyan-500/20 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>

        {/* Right Column - Tailored Visual Interface Mockup Preview */}
        <div className="lg:w-5/12 flex items-center justify-center p-6 rounded-2xl bg-slate-950/80 border border-white/10 relative overflow-hidden group-hover:border-indigo-500/40 transition-all duration-300 min-h-[220px]">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-slate-900/40 to-cyan-900/20 pointer-events-none" />
          <div className="w-full z-10 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
            {renderProjectMockup(project)}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
