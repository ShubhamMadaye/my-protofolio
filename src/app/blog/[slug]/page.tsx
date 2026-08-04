import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogPostsData } from '@/data/blog';
import { FadeIn } from '@/components/animations/FadeIn';
import { Badge } from '@/components/ui/Badge';
import { GlassCard } from '@/components/ui/GlassCard';
import { ArrowLeft, Calendar, Clock, BookOpen, Share2 } from 'lucide-react';

export async function generateStaticParams() {
  return blogPostsData.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPostsData.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Simple Markdown to JSX Parser for Clean Typography Rendering
  const renderFormattedMarkdown = (content: string) => {
    const lines = content.trim().split('\n');
    const elements: React.ReactNode[] = [];
    let currentList: string[] = [];

    const flushList = (keyPrefix: string) => {
      if (currentList.length > 0) {
        elements.push(
          <ul key={`ul-${keyPrefix}`} className="space-y-2.5 my-4 pl-2">
            {currentList.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-300 text-base leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        );
        currentList = [];
      }
    };

    lines.forEach((line, index) => {
      const trimmed = line.trim();

      if (trimmed.startsWith('# ')) {
        flushList(`${index}`);
        elements.push(
          <h1 key={index} className="text-3xl md:text-5xl font-bold text-white tracking-tight mt-10 mb-6 border-b border-white/10 pb-4">
            {trimmed.replace('# ', '')}
          </h1>
        );
      } else if (trimmed.startsWith('## ')) {
        flushList(`${index}`);
        elements.push(
          <h2 key={index} className="text-2xl md:text-3xl font-bold text-white tracking-tight mt-8 mb-4 border-b border-white/10 pb-2">
            {trimmed.replace('## ', '')}
          </h2>
        );
      } else if (trimmed.startsWith('### ')) {
        flushList(`${index}`);
        elements.push(
          <h3 key={index} className="text-xl md:text-2xl font-bold text-cyan-300 tracking-tight mt-6 mb-3">
            {trimmed.replace('### ', '')}
          </h3>
        );
      } else if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        currentList.push(trimmed.substring(2));
      } else if (trimmed === '') {
        flushList(`${index}`);
      } else {
        flushList(`${index}`);
        elements.push(
          <p key={index} className="text-slate-300 text-base md:text-lg leading-relaxed my-4">
            {trimmed}
          </p>
        );
      }
    });

    flushList('final');
    return elements;
  };

  return (
    <div className="max-w-4xl mx-auto px-6 space-y-10 py-8">
      {/* Back Navigation */}
      <FadeIn>
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-xs font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Technical Journal</span>
        </Link>
      </FadeIn>

      {/* Article Header */}
      <FadeIn className="space-y-6">
        <div className="flex items-center gap-3">
          <Badge variant="glass">{post.category}</Badge>
          <span className="text-xs text-cyan-400 font-mono">Article</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight">
          {post.title}
        </h1>

        <div className="flex items-center gap-6 text-xs font-mono text-slate-400 border-y border-white/10 py-4">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-cyan-400" />
            {post.date}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-indigo-400" />
            {post.readTime}
          </span>
        </div>
      </FadeIn>

      {/* Main Article Body with Formatted Typography */}
      <FadeIn delay={0.1}>
        <GlassCard className="p-8 md:p-12 border border-white/10 bg-slate-950/60 shadow-2xl">
          <article className="space-y-2">
            {renderFormattedMarkdown(post.content)}
          </article>
        </GlassCard>
      </FadeIn>

      {/* Footer Navigation */}
      <FadeIn delay={0.2} className="pt-6 border-t border-white/10 flex justify-between items-center">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-white text-xs font-medium border border-white/10 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Explore More Articles</span>
        </Link>

        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-600/25 border border-indigo-400/30 transition-all"
        >
          <span>Discuss this Project</span>
        </Link>
      </FadeIn>
    </div>
  );
}
