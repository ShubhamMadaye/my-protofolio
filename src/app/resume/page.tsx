import { FadeIn } from '@/components/animations/FadeIn';
import { Badge } from '@/components/ui/Badge';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { personalBio } from '@/data/bio';
import { Download, FileText, ExternalLink, CheckCircle2, Eye, ShieldCheck } from 'lucide-react';

export default function ResumePage() {
  return (
    <div className="max-w-5xl mx-auto px-6 space-y-12 py-8">
      {/* Header & Download Bar */}
      <FadeIn className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-3">
          <Badge variant="glass">Official Document</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Curriculum Vitae / Resume
          </h1>
          <p className="text-slate-400 text-sm max-w-xl">
            Shubham Madaye — Computer Engineering Student, AI Engineer & Full Stack Developer.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a href="/resume.pdf" download="Shubham_Madaye_Resume.pdf">
            <Button variant="primary" size="lg" icon={<Download className="w-4 h-4" />}>
              Download PDF Resume
            </Button>
          </a>
        </div>
      </FadeIn>

      {/* PDF Interactive Preview Container */}
      <FadeIn delay={0.1}>
        <GlassCard className="p-8 md:p-12 space-y-8 border border-white/10 relative overflow-hidden bg-slate-950/80">
          {/* Header section of resume */}
          <div className="border-b border-white/10 pb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h2 className="text-3xl font-bold text-white tracking-tight">{personalBio.name}</h2>
              <p className="text-indigo-400 font-medium text-base">{personalBio.role}</p>
              <p className="text-xs text-slate-400 mt-1">{personalBio.socials.location} • {personalBio.socials.email}</p>
            </div>
            <div className="text-right text-xs text-slate-400 font-mono space-y-1">
              <div>GitHub: github.com/shubhammadaye</div>
              <div>LinkedIn: linkedin.com/in/shubhammadaye</div>
              <div>CGPA: 7.87  (Computer Engineering)</div>
            </div>
          </div>

          {/* Core Technical Highlights */}
          <div className="space-y-4">
            <h3 className="text-sm font-mono font-bold text-cyan-300 uppercase tracking-wider">Executive Summary</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {personalBio.aboutParagraphs[0]} {personalBio.aboutParagraphs[1]}
            </p>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h3 className="text-sm font-mono font-bold text-cyan-300 uppercase tracking-wider">Education</h3>
            <div className="flex justify-between items-start text-sm">
              <div>
                <strong className="text-white font-bold">Bachelor of Engineering in Computer Engineering</strong>
                <div className="text-xs text-slate-400">University of Mumbai</div>
              </div>
              <div className="text-right text-xs font-mono text-indigo-400">
                2023 – 2027<br />CGPA: 7.87
              </div>
            </div>
          </div>

          {/* Technical Projects Summary */}
          <div className="space-y-4">
            <h3 className="text-sm font-mono font-bold text-cyan-300 uppercase tracking-wider">Key Projects</h3>
            <div className="space-y-3 text-xs text-slate-300">
              <div>
                <strong className="text-white text-sm">Employee Sentiment Analysis</strong> — Python, NLTK, Scikit-Learn, Pandas
                <p className="text-slate-400">Built NLP classification pipeline extracting workforce morale sentiment with 94.2% accuracy.</p>
              </div>
              <div>
                <strong className="text-white text-sm">Certificate Verification System</strong> — Next.js, Solidity, Ethereum, MongoDB
                <p className="text-slate-400">Architected decentralized credential verification network guaranteeing 100% tamper-proof record integrity.</p>
              </div>
              <div>
                <strong className="text-white text-sm">Rail Connect</strong> — Next.js 15, Node.js, Prisma, SQLite
                <p className="text-slate-400">Developed high-concurrency train ticket reservation portal with real-time seat matrix allocation.</p>
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="space-y-3">
            <h3 className="text-sm font-mono font-bold text-cyan-300 uppercase tracking-wider">Technical Competencies</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300 font-mono">
              <div><strong>Languages:</strong> Python, TypeScript, JavaScript, Java, Solidity, SQL</div>
              <div><strong>Frameworks:</strong> Next.js 15, React 19, FastAPI, Node.js, Express, Tailwind CSS</div>
              <div><strong>AI / ML:</strong> TensorFlow, Scikit-Learn, Pandas, NumPy, NLTK, OpenAI API</div>
              <div><strong>Tools & DB:</strong> Git, GitHub, Vercel, MongoDB, SQLite, Prisma ORM, Docker</div>
            </div>
          </div>
        </GlassCard>
      </FadeIn>
    </div>
  );
}
