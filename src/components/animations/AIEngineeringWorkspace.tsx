'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '@/components/ui/Icons';

interface ConstellationNode {
  id: string;
  code: string;
  title: string;
  category: string;
  status: string;
  description: string;
  technologies: string[];
  areas: string[];
  href: string;
  githubUrl: string;
  accentColor: string;
  borderColor: string;
  dotColor: string;
  // Coordinates in the SVG/constellation viewBox (0..400 x 0..260)
  x: number;
  y: number;
}

const PROJECT_NODES: ConstellationNode[] = [
  {
    id: 'cognicompanion',
    code: 'NODE 01',
    title: 'CogniCompanion',
    category: 'Healthcare Technology',
    status: 'Implemented',
    description:
      'Integrated elderly medication adherence and medication safety platform with Android patient app and caregiver web portal.',
    technologies: ['Python', 'FastAPI', 'Kotlin', 'Jetpack Compose', 'React', 'TypeScript', 'PostgreSQL', 'pgvector'],
    areas: ['Medication safety rules', 'Adherence tracking', 'Caregiver portal', 'WhatsApp integration'],
    href: '/projects/cognicompanion',
    githubUrl: 'https://github.com/ShubhamMadaye/cognicompanion-',
    accentColor: 'text-cyan-300',
    borderColor: 'border-cyan-400/50',
    dotColor: 'bg-cyan-400',
    x: 82,
    y: 62,
  },
  {
    id: 'customer-intelligence-causal-decision-engine',
    code: 'NODE 02',
    title: 'Customer Intelligence & Causal Decision Engine',
    category: 'Data Science & ML',
    status: 'Completed',
    description:
      'Customer analytics pipeline combining data preprocessing, ML experimentation, causal analysis, and SHAP explainability.',
    technologies: ['Python', 'Scikit-Learn', 'SHAP', 'Pandas', 'Causal Inference'],
    areas: ['Data preprocessing', 'Customer analytics', 'Causal analysis', 'SHAP explainability'],
    href: '/projects/customer-intelligence-causal-decision-engine',
    githubUrl: 'https://github.com/ShubhamMadaye/Customer-Intelligence-Causal-Decision-Engine',
    accentColor: 'text-sky-300',
    borderColor: 'border-sky-400/50',
    dotColor: 'bg-sky-400',
    x: 318,
    y: 62,
  },
  {
    id: 'aegis',
    code: 'NODE 03',
    title: 'AEGIS',
    category: 'AI Agent Engineering',
    status: 'Partially implemented',
    description:
      'Experimental AI agent system exploring structured task execution, tool-calling interfaces, and modular orchestration.',
    technologies: ['Python', 'LLMs', 'AI Agents', 'FastAPI'],
    areas: ['Agent execution API (Implemented)', 'Structured request/response (Implemented)', 'Extended connectors (Planned)'],
    href: '/projects/aegis',
    githubUrl: 'https://github.com/ShubhamMadaye/AEGIS',
    accentColor: 'text-violet-300',
    borderColor: 'border-violet-400/50',
    dotColor: 'bg-violet-400',
    x: 200,
    y: 208,
  },
];

const CENTER = { x: 200, y: 120 };

export function AIEngineeringWorkspace() {
  const [selectedId, setSelectedId] = useState<string>(PROJECT_NODES[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  const activeId = hoveredId ?? selectedId;
  const activeNode = PROJECT_NODES.find((n) => n.id === activeId) ?? PROJECT_NODES[0];

  return (
    <div
      className="relative w-full rounded-2xl bg-[#060916]/95 border border-white/10 p-5 sm:p-6 overflow-hidden"
      aria-label="Project Constellation — My Engineering Work"
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
        <span className="text-[11px] font-mono tracking-widest text-slate-300 uppercase">
          Project Constellation
        </span>
        <span className="text-[10px] font-mono text-slate-500">MY ENGINEERING WORK</span>
      </div>

      {/* Interactive Network Canvas */}
      <div className="relative w-full h-[230px] sm:h-[250px]">
        <svg
          viewBox="0 0 400 260"
          className="w-full h-full overflow-visible"
          aria-hidden="true"
        >
          {PROJECT_NODES.map((node) => {
            const isHighlighted = activeId === node.id;
            return (
              <g key={node.id}>
                <line
                  x1={CENTER.x}
                  y1={CENTER.y}
                  x2={node.x}
                  y2={node.y}
                  stroke={isHighlighted ? 'rgba(56, 189, 248, 0.55)' : 'rgba(255, 255, 255, 0.12)'}
                  strokeWidth={isHighlighted ? 1.5 : 1}
                  strokeDasharray={node.status === 'Partially implemented' ? '4 4' : undefined}
                />
                {!reducedMotion && isHighlighted && (
                  <motion.circle
                    r="2.5"
                    fill="#38bdf8"
                    initial={{ cx: CENTER.x, cy: CENTER.y, opacity: 0 }}
                    animate={{
                      cx: [CENTER.x, node.x],
                      cy: [CENTER.y, node.y],
                      opacity: [0, 1, 0],
                    }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Central Identity Node */}
        <div
          style={{ left: '50%', top: '46%' }}
          className="absolute -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg bg-[#0b1124] border border-white/15 text-center pointer-events-none"
        >
          <div className="text-[10px] font-mono font-bold tracking-wider text-white">SM</div>
          <div className="text-[9px] font-mono text-slate-400">SYSTEMS</div>
        </div>

        {/* 3 Independent Project Nodes */}
        {PROJECT_NODES.map((node) => {
          const isActive = activeId === node.id;
          const leftPct = `${(node.x / 400) * 100}%`;
          const topPct = `${(node.y / 260) * 100}%`;

          return (
            <motion.button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              onMouseEnter={() => setHoveredId(node.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(node.id)}
              onBlur={() => setHoveredId(null)}
              whileHover={reducedMotion ? undefined : { scale: 1.04 }}
              whileTap={reducedMotion ? undefined : { scale: 0.98 }}
              style={{ left: leftPct, top: topPct }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 px-3 py-2 rounded-xl border text-left transition-colors cursor-pointer focus:outline-none focus:ring-1 focus:ring-cyan-400/60 max-w-[145px] sm:max-w-[165px] ${
                isActive
                  ? `bg-[#0f172a] ${node.borderColor}`
                  : 'bg-[#090e1f]/90 border-white/10 hover:border-white/25'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${node.dotColor}`} />
                <span className="text-[9px] font-mono text-slate-400">{node.code}</span>
              </div>
              <div className={`text-[11px] font-semibold truncate mt-0.5 ${isActive ? node.accentColor : 'text-white'}`}>
                {node.title}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Selected / Hovered Project Details */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeNode.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="mt-3 pt-4 border-t border-white/10 space-y-3"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-mono">
                <span className={activeNode.accentColor}>{activeNode.category}</span>
                <span className="text-slate-600">•</span>
                <span className="text-slate-400">{activeNode.status}</span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white mt-0.5">{activeNode.title}</h3>
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">{activeNode.description}</p>

          <div className="flex flex-wrap gap-1.5">
            {activeNode.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-[10px] font-mono text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3 pt-1">
            <Link
              href={activeNode.href}
              className="inline-flex items-center gap-1 text-xs font-medium text-cyan-300 hover:text-cyan-200 transition-colors"
            >
              <span>View Case Study</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href={activeNode.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
