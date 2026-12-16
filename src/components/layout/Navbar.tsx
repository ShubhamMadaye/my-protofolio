'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Command, FileText, Menu, X, Search } from 'lucide-react';

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Projects', href: '/projects' },
    { name: 'Skills', href: '/skills' },
    { name: 'Experience', href: '/experience' },
    { name: 'About', href: '/about' },
    { name: 'Certifications', href: '/certifications' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-3 sm:px-4 pt-3 sm:pt-4 transition-all duration-300">
      <nav
        className={cn(
          'glass-pill flex items-center justify-between w-full max-w-5xl transition-all duration-300',
          isScrolled ? 'py-2 px-4 sm:px-5 rounded-full shadow-2xl scale-[0.98]' : 'py-2.5 sm:py-3 px-4 sm:px-6 rounded-full'
        )}
      >
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-cyan-400 flex items-center justify-center font-bold text-white text-xs shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            SM
          </div>
          <span className="font-semibold text-white tracking-tight text-sm sm:text-base group-hover:text-cyan-400 transition-colors">
            Shubham<span className="text-indigo-400">Madaye</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-1 bg-white/5 rounded-full p-1 border border-white/5">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors duration-200',
                  isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-indigo-600 shadow-sm -z-10"
                  />
                )}
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Mobile Search Button */}
          <button
            onClick={onOpenCommandPalette}
            className="flex lg:hidden items-center justify-center p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-cyan-400 transition-colors cursor-pointer"
            aria-label="Search Palette"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Desktop Resume Button */}
          <Link
            href="/resume"
            className="hidden md:flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium shadow-md shadow-indigo-600/20 border border-indigo-400/30 transition-all cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </Link>

          {/* Mobile Navigation Drawer Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-300 hover:text-white rounded-full hover:bg-white/5 transition-colors cursor-pointer"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-3 top-16 sm:top-20 z-50 glass-panel rounded-3xl p-5 flex flex-col gap-3 shadow-2xl border border-white/15 animate-fadeIn max-h-[85vh] overflow-y-auto scroll-smooth">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'px-4 py-3 rounded-2xl text-sm font-medium transition-colors flex items-center justify-between',
                  pathname === link.href ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-white/5'
                )}
              >
                <span>{link.name}</span>
                {pathname === link.href && <span className="w-2 h-2 rounded-full bg-cyan-300" />}
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCommandPalette();
              }}
              className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-white/5 text-slate-200 text-sm font-medium border border-white/10 hover:bg-white/10 transition-colors"
            >
              <Search className="w-4 h-4 text-cyan-400" />
              <span>Search Portfolio (Command Palette)</span>
            </button>

            <Link
              href="/resume"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-indigo-600 text-white text-sm font-medium shadow-lg shadow-indigo-600/30"
            >
              <FileText className="w-4 h-4" />
              <span>View & Download Resume</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
