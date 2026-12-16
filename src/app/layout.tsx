'use client';

import { useState } from 'react';
import './globals.css';
import SmoothScroll from '@/components/layout/SmoothScroll';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CommandPalette } from '@/features/command-palette/CommandPalette';
import { AIChatbot } from '@/features/chatbot/AIChatbot';
import { Preloader } from '@/components/animations/Preloader';
import { PageTransition } from '@/components/animations/PageTransition';
import { CustomCursor } from '@/components/animations/CustomCursor';
import { personalBio } from '@/data/bio';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  return (
    <html lang="en" className="dark" data-scroll-behavior="smooth">
      <head>
        <title>{`${personalBio.name} — ${personalBio.role}`}</title>
        <meta name="description" content={personalBio.tagline} />
        <meta name="keywords" content="Shubham Madaye, AI Engineer, Full Stack Developer, Machine Learning, Next.js, React, Python, Portfolio, Computer Engineering" />
        <meta name="author" content="Shubham Madaye" />
        <meta property="og:title" content={`${personalBio.name} — Portfolio`} />
        <meta property="og:description" content={personalBio.tagline} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://shubhammadaye.xyz" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${personalBio.name} — Portfolio`} />
        <meta name="twitter:description" content={personalBio.tagline} />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: personalBio.name,
              jobTitle: personalBio.role,
              url: 'https://shubhammadaye.xyz',
              sameAs: [personalBio.socials.github, personalBio.socials.linkedin],
              knowsAbout: [
                'Artificial Intelligence',
                'Machine Learning',
                'Full Stack Web Development',
                'Next.js',
                'Python',
                'Blockchain',
              ],
            }),
          }}
        />
      </head>
      <body className="bg-[#050816] text-white selection:bg-indigo-500/30 selection:text-cyan-300">
        <Preloader />
        <CustomCursor />
        <SmoothScroll>
          <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden bg-grid-subtle">
            {/* Global Navbar */}
            <Navbar
              onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
            />

            {/* Main Page Body */}
            <main className="flex-1 pt-24 pb-16">
              <PageTransition>{children}</PageTransition>
            </main>

            {/* Global Interactive Extras */}
            <CommandPalette
              isOpen={isCommandPaletteOpen}
              onClose={() => setIsCommandPaletteOpen(false)}
            />

            <AIChatbot />

            {/* Global Footer */}
            <Footer />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
