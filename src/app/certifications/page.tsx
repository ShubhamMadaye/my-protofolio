import { FadeIn } from '@/components/animations/FadeIn';
import { Badge } from '@/components/ui/Badge';
import { GlassCard } from '@/components/ui/GlassCard';
import { certificationsData } from '@/data/certifications';
import { Award, ExternalLink, Calendar, CheckCircle } from 'lucide-react';

export default function CertificationsPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 space-y-12 py-8">
      <FadeIn className="space-y-4 text-center max-w-3xl mx-auto">
        <Badge variant="glass">Verified Credentials</Badge>
        <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
          Certifications & Accreditation
        </h1>
        <p className="text-slate-400 text-base md:text-lg">
          Professional certifications in Artificial Intelligence, Machine Learning, Full Stack Engineering, and Technology Consulting.
        </p>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {certificationsData.map((cert, idx) => (
          <FadeIn key={cert.id} delay={idx * 0.1}>
            <GlassCard className="p-8 space-y-6 border border-white/10 h-full flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-cyan-300">
                      <Award className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-white leading-snug">{cert.title}</h2>
                      <p className="text-sm text-indigo-400 font-medium">{cert.issuer}</p>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-slate-400 flex items-center gap-1 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                    <Calendar className="w-3 h-3 text-cyan-400" />
                    {cert.issueDate}
                  </span>
                </div>

                {cert.credentialId && (
                  <div className="text-xs font-mono text-slate-400 bg-slate-950/60 p-2.5 rounded-xl border border-white/5 flex items-center justify-between">
                    <span>Credential ID:</span>
                    <span className="text-cyan-300 font-bold">{cert.credentialId}</span>
                  </div>
                )}

                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-400">Validated Skills:</span>
                  <div className="flex flex-wrap gap-2">
                    {cert.skills.map((skill) => (
                      <Badge key={skill} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {cert.credentialUrl && (
                <div className="pt-4 border-t border-white/10">
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <span>View Official Certificate</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </GlassCard>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
