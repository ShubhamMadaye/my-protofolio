import { FadeIn } from '@/components/animations/FadeIn';
import { Badge } from '@/components/ui/Badge';
import { GlassCard } from '@/components/ui/GlassCard';
import { experienceData } from '@/data/experience';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export default function ExperiencePage() {
  return (
    <div className="max-w-5xl mx-auto px-6 space-y-12 py-8">
      <FadeIn className="space-y-4 text-center max-w-3xl mx-auto">
        <Badge variant="glass">Career Timeline</Badge>
        <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
          Experience & Milestones
        </h1>
        <p className="text-slate-400 text-base md:text-lg">
          Internships, hackathon leadership, open-source projects, and academic foundations.
        </p>
      </FadeIn>

      <div className="space-y-8 relative before:absolute before:left-4 md:before:left-1/2 before:top-4 before:bottom-4 before:w-0.5 before:bg-white/10">
        {experienceData.map((item, idx) => (
          <FadeIn key={`${item.id}-${idx}`} delay={idx * 0.15}>
            <div className={`flex flex-col md:flex-row items-start gap-8 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className="w-full md:w-1/2 pl-10 md:pl-0">
                <GlassCard className="p-8 space-y-4 border border-white/10 relative">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                    <div>
                      <span className="text-xs font-mono text-cyan-400">{item.type}</span>
                      <h2 className="text-xl font-bold text-white">{item.role}</h2>
                      <p className="text-indigo-400 text-sm font-medium">{item.company}</p>
                    </div>
                    {item.badge && <Badge variant="accent">{item.badge}</Badge>}
                  </div>

                  <div className="flex items-center gap-4 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                      {item.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                      {item.location}
                    </span>
                  </div>

                  <ul className="space-y-2 text-slate-300 text-sm">
                    {item.description.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                    {item.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </GlassCard>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
