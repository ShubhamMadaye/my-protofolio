import { FadeIn } from '@/components/animations/FadeIn';
import { Badge } from '@/components/ui/Badge';
import { GlassCard } from '@/components/ui/GlassCard';
import { skillsData } from '@/data/skills';
import { BrainCircuit, Code, Server, Database, Wrench, Sparkles } from 'lucide-react';

export default function SkillsPage() {
  const icons = [<BrainCircuit key="0" />, <Code key="1" />, <Server key="2" />, <Database key="3" />, <Wrench key="4" />];

  return (
    <div className="max-w-6xl mx-auto px-6 space-y-12 py-8">
      <FadeIn className="space-y-4 text-center max-w-3xl mx-auto">
        <Badge variant="glass">Technical Arsenal</Badge>
        <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
          Skills & Core Competencies
        </h1>
        <p className="text-slate-400 text-base md:text-lg">
          A breakdown of languages, frameworks, AI libraries, databases, and engineering tools I utilize to craft scalable applications.
        </p>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillsData.map((category, idx) => (
          <FadeIn key={idx} delay={idx * 0.1}>
            <GlassCard className="p-8 space-y-6 border border-white/10 h-full flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-cyan-300">
                    {icons[idx]}
                  </div>
                  <h2 className="text-xl font-bold text-white">{category.title}</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {category.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between hover:bg-white/10 hover:border-cyan-500/40 transition-colors"
                    >
                      <span className="text-sm font-medium text-slate-200">{skill.name}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-500/20 text-cyan-300 border border-indigo-500/30">
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
