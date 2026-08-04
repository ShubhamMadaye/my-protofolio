'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, ArrowRight, X } from 'lucide-react';
import { useKeyboardShortcut } from '@/hooks/useKeyboardShortcut';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const router = useRouter();

  // Listen for Ctrl+K
  useKeyboardShortcut('k', () => {
    if (isOpen) {
      onClose();
    }
  }, { ctrlKey: true });

  // Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const commandItems = [
    { title: 'Go to Home Page', href: '/' },
    { title: 'View All Projects & Case Studies', href: '/projects' },
    { title: 'Explore Core Skills & Tech Stack', href: '/skills' },
    { title: 'Experience & Career Timeline', href: '/experience' },
    { title: 'About Shubham Madaye', href: '/about' },
    { title: 'Certifications & Credentials', href: '/certifications' },
    { title: 'Technical Journal & Blog', href: '/blog' },
    { title: 'Download Resume (PDF)', href: '/resume' },
    { title: 'Contact Shubham', href: '/contact' },
  ];

  const filteredItems = commandItems.filter(item =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (item: typeof commandItems[0]) => {
    if (item.href) {
      router.push(item.href);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-3 sm:px-4 bg-black/80 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="glass-panel w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl border border-white/15 max-h-[80vh] flex flex-col"
      >
        {/* Search Header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10 bg-white/5 shrink-0">
          <Search className="w-5 h-5 text-cyan-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search portfolio sections or pages..."
            className="w-full bg-transparent text-white placeholder-slate-400 text-sm focus:outline-none"
            autoFocus
          />
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white rounded-full bg-white/5 shrink-0">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Command Items List */}
        <div data-lenis-prevent className="flex-1 overflow-y-auto p-2 space-y-1 scroll-smooth">
          {filteredItems.length === 0 ? (
            <div className="p-6 text-center text-slate-400 text-xs">
              No matching pages found for "{query}"
            </div>
          ) : (
            filteredItems.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleSelect(item)}
                className="w-full flex items-center justify-between px-4 py-3.5 rounded-2xl hover:bg-white/10 text-left transition-colors group cursor-pointer"
              >
                <span className="text-sm text-slate-200 group-hover:text-white font-medium">
                  {item.title}
                </span>
                <ArrowRight className="w-4 h-4 text-cyan-400 opacity-60 group-hover:opacity-100 transition-opacity" />
              </button>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-3 bg-slate-950/80 border-t border-white/5 text-[11px] text-slate-400 flex items-center justify-between shrink-0">
          <span>Tap any item to navigate</span>
          <span className="text-indigo-400 font-mono">Shubhammadaye Navigation</span>
        </div>
      </div>
    </div>
  );
}
