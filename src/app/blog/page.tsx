'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FadeIn } from '@/components/animations/FadeIn';
import { Badge } from '@/components/ui/Badge';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { blogPostsData } from '@/data/blog';
import { BlogPost } from '@/types';
import { BookOpen, Calendar, Clock, ArrowRight, X, ExternalLink } from 'lucide-react';

export default function BlogPage() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  // Markdown Formatter helper for modal preview
  const renderFormattedMarkdown = (content: string) => {
    const lines = content.trim().split('\n');
    const elements: React.ReactNode[] = [];
    let currentList: string[] = [];

    const flushList = (keyPrefix: string) => {
      if (currentList.length > 0) {
        elements.push(
          <ul key={`ul-${keyPrefix}`} className="space-y-2 my-3 pl-2">
            {currentList.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5 text-slate-300 text-sm leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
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
          <h1 key={index} className="text-2xl md:text-3xl font-bold text-white tracking-tight mt-6 mb-4 border-b border-white/10 pb-2">
            {trimmed.replace('# ', '')}
          </h1>
        );
      } else if (trimmed.startsWith('## ')) {
        flushList(`${index}`);
        elements.push(
          <h2 key={index} className="text-xl md:text-2xl font-bold text-white tracking-tight mt-6 mb-3 border-b border-white/10 pb-2">
            {trimmed.replace('## ', '')}
          </h2>
        );
      } else if (trimmed.startsWith('### ')) {
        flushList(`${index}`);
        elements.push(
          <h3 key={index} className="text-lg font-bold text-cyan-300 tracking-tight mt-4 mb-2">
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
          <p key={index} className="text-slate-300 text-sm md:text-base leading-relaxed my-3">
            {trimmed}
          </p>
        );
      }
    });

    flushList('final');
    return elements;
  };

  return (
    <div className="max-w-5xl mx-auto px-6 space-y-12 py-8">
      <FadeIn className="space-y-4 text-center max-w-3xl mx-auto">
        <Badge variant="glass">Technical Journal</Badge>
        <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
          Engineering Insights & Blog
        </h1>
        <p className="text-slate-400 text-base md:text-lg">
          Documenting lessons learned while building AI web applications, decentralized networks, and machine learning models.
        </p>
      </FadeIn>

      {/* Blog Cards List */}
      <div className="space-y-6">
        {blogPostsData.map((post, idx) => (
          <FadeIn key={post.slug} delay={idx * 0.1}>
            <GlassCard className="p-8 space-y-4 border border-white/10 group hover:border-indigo-500/50 transition-all duration-300">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <Badge variant="glass">{post.category}</Badge>
                <div className="flex items-center gap-4 text-xs text-slate-400 font-mono">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-indigo-400" />
                    {post.readTime}
                  </span>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                <Link href={`/blog/${post.slug}`}>
                  {post.title}
                </Link>
              </h2>

              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                {post.excerpt}
              </p>

              <div className="pt-2 flex items-center gap-4">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md transition-all"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <button
                  onClick={() => setSelectedPost(post)}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Quick Preview</span>
                </button>
              </div>
            </GlassCard>
          </FadeIn>
        ))}
      </div>

      {/* Reader Modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedPost(null)}
        >
          <div
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            className="glass-panel w-full max-w-3xl rounded-2xl max-h-[80vh] flex flex-col p-6 md:p-8 border border-white/15 relative shadow-2xl overflow-hidden"
          >
            {/* Modal Header */}
            <div className="space-y-3 pb-4 border-b border-white/10 shrink-0">
              <div className="flex items-center justify-between">
                <Badge variant="glass">{selectedPost.category}</Badge>
                <button
                  onClick={() => setSelectedPost(null)}
                  className="p-2 text-slate-400 hover:text-white rounded-full bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Close Article"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight">
                {selectedPost.title}
              </h2>
              <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
                <span>{selectedPost.date}</span>
                <span>•</span>
                <span>{selectedPost.readTime}</span>
              </div>
            </div>

            {/* Scrollable Content Body with Lenis Prevent */}
            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto scroll-smooth py-4 pr-3 space-y-2 text-slate-300"
            >
              {renderFormattedMarkdown(selectedPost.content)}
            </div>

            {/* Modal Footer */}
            <div className="pt-4 border-t border-white/10 flex items-center justify-between shrink-0">
              <Link
                href={`/blog/${selectedPost.slug}`}
                onClick={() => setSelectedPost(null)}
                className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <span>Open Dedicated Full Page</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>

              <Button variant="glass" size="sm" onClick={() => setSelectedPost(null)}>
                Close Preview
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
